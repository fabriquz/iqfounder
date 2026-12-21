// Sunucuda /platform isteğini karşılar: api/platform.js (Vercel işlevi) aynen kullanılır.
// Statik sayfaları Caddy verir. Yeni yayında (.surum değişince) işlev yeniden yüklenir, yeniden başlatma gerekmez.
const http = require('http');
const fs = require('fs');
const path = require('path');

const KOK = path.join(__dirname, '..');
const ISLEV = path.join(KOK, 'api', 'platform.js');
process.chdir(KOK);

let surum = null;
let islev = null;
function yukle() {
  const s = fs.readFileSync(path.join(KOK, '.surum'), 'utf8');
  if (s !== surum) {
    delete require.cache[require.resolve(ISLEV)];
    islev = require(ISLEV);
    surum = s;
  }
  return islev;
}

http.createServer(async (req, res) => {
  try {
    await yukle()(req, res);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.statusCode = 500;
    res.end();
  }
}).listen(process.env.PORT || 8080);
