// IQState bağlantısı denemesi: sahte IQState alıcısı + gerçek PostgreSQL.
// Çalıştırma: DATABASE_URL=postgres://... npm test   (DATABASE_URL yoksa atlanır)
const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const crypto = require('node:crypto');

const DB = process.env.DATABASE_URL;
const ANAHTAR = 'deneme-anahtari';

// Sahte IQState: /api/events, anahtar denetimi, aynı id'yi bir kez sayar; istenirse ilk istekleri 503 ile düşürür.
const gelen = new Map();
let dusur = 0, istek = 0;
const alici = http.createServer((req, res) => {
  let d = '';
  req.on('data', (c) => { d += c; });
  req.on('end', () => {
    istek++;
    if (req.url !== '/api/events' || req.headers.authorization !== 'Bearer ' + ANAHTAR) { res.statusCode = 401; return res.end(); }
    if (dusur > 0) { dusur--; res.statusCode = 503; return res.end(); }
    const e = JSON.parse(d);
    if (!gelen.has(e.id)) gelen.set(e.id, e);
    res.statusCode = 202; res.end();
  });
});

const yeniId = () => 'T-' + crypto.randomUUID().slice(0, 8);
const kapi = (gate, at) => ({ gate, at });

test('IQState bağlantısı', { skip: !DB && 'DATABASE_URL yok' }, async (t) => {
  await new Promise((r) => alici.listen(0, r));
  process.env.IQSTATE_DENEME_ADRESI = `http://127.0.0.1:${alici.address().port}/`;
  process.env.IQSTATE_ANAHTAR = ANAHTAR;
  const IQ = require('../lib/iqstate.js');
  const p = await IQ.db();
  t.after(async () => { alici.close(); await p.end(); });

  await t.test('devlet kurulumu: üç olay, tekrar yok, yeniden gönderim', async () => {
    const id = yeniId();
    assert.deepEqual(await IQ.esitle(p, { id, kapilar: [kapi('Ö1', '2026-06-30')] }), { kurulumYok: true });
    await IQ.kurulumKaydet(p, { id, region: 'tv', tenancy: 'state', areaHa: 100, acilis: '2026-06-15' });
    await IQ.esitle(p, { id, kapilar: [kapi('Ö1', '2026-06-30'), kapi('Ö13', '2026-08-01')] });
    await IQ.esitle(p, { id, kapilar: [kapi('Ö1', '2026-07-30')] }); // ikinci tarayıcı: yeni olay doğmaz
    await IQ.esitle(p, { id, devir: { parcels: 40, at: '2029-03-01' } });
    let d = await IQ.durum(p, id);
    assert.deepEqual(d.olaylar.map((o) => o.type), ['founding.started', 'founding.gate_passed', 'founding.gate_passed']);
    assert.equal(d.devir.parcels, 40); // bölge kodu yok: devir olayı bekler

    await IQ.kurulumKaydet(p, { id, region: 'tv', tenancy: 'state', areaHa: 100, zone: 'z40', acilis: '2026-06-15' });
    d = await IQ.durum(p, id);
    assert.deepEqual(d.olaylar.map((o) => o.type).sort(), ['founding.gate_passed', 'founding.gate_passed', 'founding.handed_over', 'founding.started']);

    dusur = 99;
    await IQ.gonder(p, true);
    d = await IQ.durum(p, id);
    assert.ok(d.olaylar.every((o) => o.durum === 'hata' && o.deneme === 1));
    await IQ.gonder(p, false); // sırası gelmedi: denenmez
    assert.ok((await IQ.durum(p, id)).olaylar.every((o) => o.deneme === 1));

    dusur = 0;
    await IQ.gonder(p, true);
    d = await IQ.durum(p, id);
    assert.ok(d.olaylar.every((o) => o.durum === 'gonderildi'));
    const benim = [...gelen.values()].filter((e) => e.ref === id);
    assert.equal(benim.length, 4);
    for (const e of benim) {
      assert.deepEqual(IQ.denetle(e), []);
      assert.equal(e.source, 'iqfounder'); assert.equal(e.tenancy, 'state'); assert.equal(e.region, 'tv');
    }
    const st = benim.find((e) => e.type === 'founding.started');
    assert.equal(st.data.areaHa, 100); assert.equal(st.at, '2026-06-14T19:00:00.000Z');
    assert.equal(benim.find((e) => e.type === 'founding.handed_over').data.parcels, 40);

    const n = istek;
    await IQ.gonder(p, true); // gönderilmiş olay yeniden gitmez
    assert.equal(istek, n);
  });

  await t.test('özel kurulum kayıt numarası göndermez', async () => {
    const id = yeniId();
    await IQ.kurulumKaydet(p, { id, region: 'sa', tenancy: 'private', acilis: '2026-09-01' });
    await IQ.esitle(p, { id, kapilar: [kapi('Ö4', '2026-10-01')] });
    const d = await IQ.durum(p, id);
    assert.equal(d.olaylar.length, 2);
    await IQ.gonder(p, true);
    const ids = new Set((await IQ.durum(p, id)).olaylar.map((o) => o.id));
    const ev = [...gelen.values()].filter((e) => ids.has(e.id));
    assert.equal(ev.length, 2);
    for (const e of ev) { assert.equal(e.ref, undefined); assert.equal(e.tenancy, 'private'); }
    assert.deepEqual(ev.find((e) => e.type === 'founding.started').data, {});
  });

  await t.test('yanlış veri reddedilir', async () => {
    const id = yeniId();
    await assert.rejects(IQ.kurulumKaydet(p, { id, region: 'xx', tenancy: 'state', acilis: '2026-06-15' }), /Vilayet/);
    await assert.rejects(IQ.kurulumKaydet(p, { id, region: 'fa', tenancy: 'state', zone: 'z40', acilis: '2026-06-15' }), /başka vilayette/);
    await assert.rejects(IQ.kurulumKaydet(p, { id, region: 'tv', tenancy: 'state', zone: 'Z 1', acilis: '2026-06-15' }), /Bölge kodu/);
    await IQ.kurulumKaydet(p, { id, region: 'tv', tenancy: 'state', acilis: '2026-06-15' });
    await assert.rejects(IQ.esitle(p, { id, kapilar: [kapi('K1', '2026-07-01')] }), /Bilinmeyen kapı/);
    await assert.rejects(IQ.esitle(p, { id, devir: { parcels: -1, at: '2026-07-01' } }), /parsel/);
  });
});

test('kapı kodları platform şablonuyla aynı', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const s = fs.readFileSync(path.join(__dirname, '../iqostim/cekirdek/v61/sablon.js'), 'utf8');
  const kodlar = [...s.matchAll(/^\['(Ö\d+)',/gm)].map((m) => m[1]);
  const { kapilar } = require('../lib/iqfounder-kapilar.json');
  assert.deepEqual([...new Set(kodlar)].sort(), [...kapilar].sort());
});
