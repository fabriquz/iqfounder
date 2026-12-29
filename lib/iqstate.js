// IQState bağlantısı (iq-core 0.2.0): kurulum kaydı, kapı geçişleri, devir ve giden olaylar.
// Kural: olay, işin kaydıyla aynı veritabanı işleminde yazılır, sonra gönderilir. Hata olursa aynı id ile
// yeniden denenir; IQState aynı id'yi ikinci kez saymaz. Ad, kişi, belge, tutar ve serbest metin gönderilmez.
// Şimdilik yalnız örnek kayıt var ve olaylar yalnız IQState deneme adresine gider (IQSTATE_DENEME_ADRESI).
const crypto = require('crypto');
const Ajv2020 = require('ajv/dist/2020').default;
const SEMA = require('./iq-core/event.json');
const BOLGE_VILAYET = require('./iq-core/zones.json');
const VILAYETLER = require('./iq-core/regions.json');
const { kapilar: KAPILAR } = require('./iqfounder-kapilar.json');

const ajv = new Ajv2020({ strict: false, allErrors: true, validateFormats: false });
const semaGecer = ajv.compile(SEMA);

class Hata extends Error { constructor(kod, mesaj) { super(mesaj); this.kod = kod; } }

/** iq-core'un JSON Schema denetimi + şemada olmayan çapraz kurallar (src/events.ts superRefine). */
function denetle(e) {
  const h = [];
  if (!semaGecer(e)) h.push('Olay iq-core şemasına uymuyor');
  if (e.tenancy === 'private') for (const k of ['parcel', 'org', 'ref']) if (e[k] !== undefined) h.push(`Özel bölge olayı ${k} taşıyamaz`);
  if (e.zone && Object.hasOwn(BOLGE_VILAYET, e.zone) && BOLGE_VILAYET[e.zone] !== e.region) h.push(`${e.zone} bölgesi ${BOLGE_VILAYET[e.zone]} vilayetinde`);
  return h;
}

/** Platformun gün tarihi (2026-07-20) Taşkent saatiyle günün başı olur; tam zaman olduğu gibi kalır. */
function zaman(t) {
  if (typeof t === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(t)) return `${t}T00:00:00+05:00`;
  const d = new Date(t);
  if (typeof t !== 'string' || Number.isNaN(d.getTime())) throw new Hata(400, 'Geçersiz tarih');
  return d.toISOString();
}

const KURULUM_ID = /^[A-Za-z0-9_-]{1,64}$/;
const BOLGE_KODU = /^[a-z]{1,4}\d{0,5}$/;

const TABLOLAR = `
create table if not exists iqf_kurulum (
  id text primary key, region text not null, tenancy text not null check (tenancy in ('state','private')),
  area_ha numeric check (area_ha > 0), zone text, ornek boolean not null default true,
  acilis timestamptz not null, guncelleme timestamptz not null default now());
create table if not exists iqf_kapi (
  kurulum_id text not null references iqf_kurulum(id), gate text not null, at timestamptz not null,
  primary key (kurulum_id, gate));
create table if not exists iqf_devir (
  kurulum_id text primary key references iqf_kurulum(id), parcels int not null check (parcels >= 0), at timestamptz not null);
create table if not exists iqf_olay (
  id uuid primary key, kurulum_id text not null references iqf_kurulum(id), anahtar text not null, type text not null,
  body jsonb not null, durum text not null default 'bekliyor' check (durum in ('bekliyor','gonderildi','hata','reddedildi')),
  deneme int not null default 0, sonraki timestamptz not null default now(), son_hata text, gonderim timestamptz,
  olusturma timestamptz not null default clock_timestamp(), unique (kurulum_id, anahtar));`;

let havuz = null, hazir = null;
function db() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) return null;
  if (!havuz) {
    const { Pool } = require('pg');
    havuz = new Pool({ connectionString: url, max: 3 });
    hazir = havuz.query(TABLOLAR).catch((e) => { hazir = null; havuz = null; throw e; });
  }
  return hazir.then(() => havuz);
}

async function islem(p, fn) {
  const c = await p.connect();
  try { await c.query('begin'); const r = await fn(c); await c.query('commit'); return r; }
  catch (e) { await c.query('rollback').catch(() => {}); throw e; }
  finally { c.release(); }
}

/** Giden olayı yazar. Aynı iş (anahtar) için ikinci olay yazılmaz. */
async function olayYaz(c, k, anahtar, type, at, data) {
  const e = { id: crypto.randomUUID(), version: 1, type, source: 'iqfounder', at, region: k.region, tenancy: k.tenancy, data };
  if (k.zone) e.zone = k.zone;
  if (k.tenancy === 'state') e.ref = k.id; // özel bölgede kayıt numarası gitmez
  const h = denetle(e);
  if (h.length) throw new Hata(400, h.join('; '));
  await c.query('insert into iqf_olay (id, kurulum_id, anahtar, type, body) values ($1,$2,$3,$4,$5) on conflict (kurulum_id, anahtar) do nothing',
    [e.id, k.id, anahtar, type, e]);
}

/** Devir olayı bölge kodu olmadan gönderilemez: kod gelince yazılır. */
async function devirOlayi(c, k) {
  if (!k.zone) return;
  const d = (await c.query('select parcels, at from iqf_devir where kurulum_id=$1', [k.id])).rows[0];
  if (d) await olayYaz(c, k, 'devir', 'founding.handed_over', new Date(d.at).toISOString(), { parcels: d.parcels });
}

const satir = (r) => r && { id: r.id, region: r.region, tenancy: r.tenancy, areaHa: r.area_ha == null ? null : Number(r.area_ha), zone: r.zone, acilis: r.acilis };

async function kurulumKaydet(p, g) {
  if (!KURULUM_ID.test(g.id || '')) throw new Hata(400, 'Kurulum numarası geçersiz');
  if (!Object.hasOwn(VILAYETLER, g.region || '')) throw new Hata(400, 'Vilayet seçilmeli');
  if (!['state', 'private'].includes(g.tenancy)) throw new Hata(400, 'Özel ya da devlet seçilmeli');
  const area = g.areaHa === '' || g.areaHa == null ? null : Number(g.areaHa);
  if (area !== null && !(area > 0)) throw new Hata(400, 'Alan sıfırdan büyük olmalı');
  const zone = g.zone ? String(g.zone).trim() : null;
  if (zone && !BOLGE_KODU.test(zone)) throw new Hata(400, 'Bölge kodu z1, zsa ya da m937 biçiminde olmalı');
  if (zone && Object.hasOwn(BOLGE_VILAYET, zone) && BOLGE_VILAYET[zone] !== g.region) throw new Hata(400, `${zone} bölgesi başka vilayette`);
  const acilis = zaman(g.acilis);
  return islem(p, async (c) => {
    const r = (await c.query(`insert into iqf_kurulum (id, region, tenancy, area_ha, zone, acilis) values ($1,$2,$3,$4,$5,$6)
      on conflict (id) do update set region=excluded.region, tenancy=excluded.tenancy, area_ha=excluded.area_ha, zone=excluded.zone, guncelleme=now()
      returning *`, [g.id, g.region, g.tenancy, area, zone, acilis])).rows[0];
    const k = satir(r);
    await olayYaz(c, k, 'basladi', 'founding.started', new Date(r.acilis).toISOString(), area ? { areaHa: area } : {});
    await devirOlayi(c, k);
    return k;
  });
}

/** Platformda geçilen kapıları ve devri sunucuya yazar. Daha önce yazılan kapı yeniden olay doğurmaz. */
async function esitle(p, g) {
  if (!KURULUM_ID.test(g.id || '')) throw new Hata(400, 'Kurulum numarası geçersiz');
  const kapilar = Array.isArray(g.kapilar) ? g.kapilar.slice(0, 50) : [];
  for (const x of kapilar) if (!KAPILAR.includes(x && x.gate)) throw new Hata(400, `Bilinmeyen kapı kodu: ${x && x.gate}`);
  let devir = null;
  if (g.devir) {
    const n = Number(g.devir.parcels);
    if (!Number.isInteger(n) || n < 0) throw new Hata(400, 'Devredilen parsel sayısı geçersiz');
    devir = { parcels: n, at: zaman(g.devir.at) };
  }
  return islem(p, async (c) => {
    const r = (await c.query('select * from iqf_kurulum where id=$1 for update', [g.id])).rows[0];
    if (!r) return { kurulumYok: true };
    const k = satir(r);
    for (const x of kapilar) {
      const at = zaman(x.at);
      const yeni = await c.query('insert into iqf_kapi (kurulum_id, gate, at) values ($1,$2,$3) on conflict do nothing returning gate', [k.id, x.gate, at]);
      if (yeni.rowCount) await olayYaz(c, k, 'kapi:' + x.gate, 'founding.gate_passed', new Date(at).toISOString(), { gate: x.gate });
    }
    if (devir) {
      await c.query('insert into iqf_devir (kurulum_id, parcels, at) values ($1,$2,$3) on conflict do nothing', [k.id, devir.parcels, devir.at]);
      await devirOlayi(c, k);
    }
    return {};
  });
}

const ayar = () => ({ adres: (process.env.IQSTATE_DENEME_ADRESI || '').replace(/\/+$/, ''), anahtar: process.env.IQSTATE_ANAHTAR || '' });

/** Sırası gelen olayları gönderir. hepsi: elle "Yeniden dene", reddedilenler dahil hemen. */
async function gonder(p, hepsi = false) {
  const { adres, anahtar } = ayar();
  if (!adres || !anahtar) return { gonderilen: 0 };
  const durumlar = hepsi ? ['bekliyor', 'hata', 'reddedildi'] : ['bekliyor', 'hata'];
  return islem(p, async (c) => {
    const L = (await c.query(`select id, body, deneme from iqf_olay where durum = any($1) ${hepsi ? '' : 'and sonraki <= now()'}
      order by olusturma limit 10 for update skip locked`, [durumlar])).rows;
    let n = 0;
    for (const o of L) {
      let durum, hata = null;
      try {
        const y = await fetch(adres + '/api/events', {
          method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + anahtar },
          body: JSON.stringify(o.body), signal: AbortSignal.timeout(5000),
        });
        if (y.ok || y.status === 409) durum = 'gonderildi';
        else { durum = y.status >= 500 || y.status === 408 || y.status === 429 ? 'hata' : 'reddedildi'; hata = `IQIndustry ${y.status}`; }
      } catch (e) { durum = 'hata'; hata = e.name === 'TimeoutError' ? 'Zaman aşımı' : 'Bağlantı kurulamadı'; }
      const d = o.deneme + 1, bekle = Math.min(2 ** d, 360); // dakika: 2, 4, 8 … en çok 6 saat
      await c.query(`update iqf_olay set durum=$2, deneme=$3, son_hata=$4, gonderim=case when $2='gonderildi' then now() else gonderim end,
        sonraki=now() + make_interval(mins => $5) where id=$1`, [o.id, durum, d, hata, bekle]);
      if (durum === 'gonderildi') n++;
    }
    return { gonderilen: n };
  });
}

async function durum(p, id) {
  const k = KURULUM_ID.test(id || '') ? satir((await p.query('select * from iqf_kurulum where id=$1', [id])).rows[0]) : null;
  const olaylar = k ? (await p.query(`select id, type, body->'data' as data, body->>'at' as at, durum, deneme, son_hata, gonderim
    from iqf_olay where kurulum_id=$1 order by body->>'at', olusturma`, [id])).rows : [];
  const devir = k ? (await p.query('select parcels, at from iqf_devir where kurulum_id=$1', [id])).rows[0] || null : null;
  const { adres, anahtar } = ayar();
  return { db: true, kurulum: k || null, devir, olaylar, ayar: { adres: !!adres, anahtar: !!anahtar } };
}

module.exports = { db, kurulumKaydet, esitle, gonder, durum, denetle, zaman, Hata, KAPILAR };
