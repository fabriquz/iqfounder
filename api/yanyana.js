// V101 çalışma ekranı: özel sektör ve bakanlık akışı yan yana (iqostim/yan-yana/index.html).
// Platformla aynı parola kapısının arkasındadır; giriş yapılmamışsa /platform giriş sayfasına yollar.
const fs = require('fs');
const path = require('path');
const { kapi } = require('./platform.js');

const GERI = '<a href="/platform" style="display:inline-block;margin:0 0 10px;font:500 13px Inter,system-ui,sans-serif;color:inherit;opacity:.75">← Platforma dön</a>';
let ONBELLEK = null;
function sayfa() {
  if (!ONBELLEK) {
    const h = fs.readFileSync(path.join(process.cwd(), 'iqostim', 'yan-yana', 'index.html'), 'utf8');
    ONBELLEK = kapi.BAS + '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n' + h.replace('<div class="w">', '<div class="w">' + GERI);
  }
  return ONBELLEK;
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  const c = kapi.cerezOku(req);
  if (c && kapi.esit(c, kapi.jeton())) { res.statusCode = 200; return res.end(sayfa()); }
  res.statusCode = 302; res.setHeader('Location', '/platform'); return res.end();
};
