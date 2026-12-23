// IQState bağlantısı: platform kurulum kaydını, geçilen kapıları ve devri buraya yazar; olaylar buradan gönderilir.
// Yalnız platforma giriş yapmış tarayıcı kullanabilir (aynı parola çerezi). Ayrıntı: lib/iqstate.js
const { girisVar } = require('./platform.js');
const IQ = require('../lib/iqstate.js');

function oku(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return Promise.resolve(req.body);
  return new Promise((coz, red) => {
    if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) return coz(JSON.parse(String(req.body) || '{}'));
    let d = '';
    req.on('data', (c) => { d += c; if (d.length > 65536) req.destroy(); });
    req.on('end', () => { try { coz(JSON.parse(d || '{}')); } catch (e) { red(new IQ.Hata(400, 'Geçersiz istek')); } });
    req.on('error', red);
  });
}

function yaz(res, kod, j) {
  res.statusCode = kod;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(j));
}

module.exports = async (req, res) => {
  if (!girisVar(req)) return yaz(res, 401, { hata: 'Giriş gerekli' });
  try {
    const p = await IQ.db();
    if (!p) return yaz(res, 503, { db: false, hata: 'Veritabanı bağlı değil' });
    const url = new URL(req.url, 'http://x');
    let id = url.searchParams.get('kurulum');
    if (req.method === 'POST') {
      const g = await oku(req);
      id = g.id;
      if (g.is === 'kurulum') await IQ.kurulumKaydet(p, g);
      else if (g.is === 'esitle') await IQ.esitle(p, g);
      else if (g.is !== 'gonder') return yaz(res, 400, { hata: 'Bilinmeyen iş' });
      await IQ.gonder(p, g.is === 'gonder');
    } else if (req.method === 'GET') {
      await IQ.gonder(p, false);
    } else return yaz(res, 405, { hata: 'Yöntem desteklenmiyor' });
    return yaz(res, 200, await IQ.durum(p, id));
  } catch (e) {
    if (e instanceof IQ.Hata) return yaz(res, e.kod, { hata: e.message });
    console.error(e);
    return yaz(res, 500, { hata: 'Sunucu hatası' });
  }
};
