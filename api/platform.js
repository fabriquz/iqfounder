// Platform kapısı: parola doğruysa platformu (iqostim/cekirdek/v61/index.html) verir, değilse giriş sayfasını.
// Parola Vercel ortam değişkeni PLATFORM_PAROLA ile değiştirilebilir; yoksa aşağıdaki özet kullanılır.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const OZET = '3243a63b14eda31ce1ee78ce681d1108b3414c6d80848905297f8500cf6a725d';
const CEREZ = 'iqf_giris';
const ozet = (s) => crypto.createHash('sha256').update('iqf|' + s).digest('hex');
const beklenen = () => (process.env.PLATFORM_PAROLA ? ozet(process.env.PLATFORM_PAROLA) : OZET);
const esit = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const jeton = () => crypto.createHmac('sha256', beklenen()).update('platform').digest('hex');

function cerezOku(req) {
  const m = (req.headers.cookie || '').split(';').map((x) => x.trim().split('='));
  const c = m.find((x) => x[0] === CEREZ);
  return c ? c[1] || '' : '';
}
function govde(req) {
  return new Promise((coz) => {
    if (req.body !== undefined && req.body !== null) {
      if (typeof req.body === 'string') return coz(req.body);
      if (Buffer.isBuffer(req.body)) return coz(req.body.toString('utf8'));
      return coz(new URLSearchParams(req.body).toString());
    }
    let d = '';
    req.on('data', (c) => { d += c; if (d.length > 4096) req.destroy(); });
    req.on('end', () => coz(d));
    req.on('error', () => coz(''));
  });
}

const BAS = '<!doctype html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex">\n';

function girisSayfasi(hata) {
  return BAS + `<title>IQFounder · Platforma giriş</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@85,800&family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap">
<style>
:root{--bg:#edf2f0;--ink:#14201c;--muted:#52615b;--accent:#e5711f;--accent-ink:#b4530f;--late:#c0392b}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:16px;font-family:'Inter',system-ui,sans-serif;font-size:15px;color:var(--ink);background-color:var(--bg);
 background-image:radial-gradient(rgba(20,32,28,.08) 1px,transparent 1.3px),radial-gradient(70vw 46vh at 0% 0%,rgba(229,113,31,.24),transparent 62%),radial-gradient(60vw 50vh at 100% 6%,rgba(36,103,201,.17),transparent 62%),radial-gradient(80vw 55vh at 50% 108%,rgba(28,135,87,.2),transparent 62%);background-size:16px 16px,auto,auto,auto;background-attachment:fixed}
.kart{width:min(380px,100%);background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-radius:18px;box-shadow:0 1px 2px rgba(20,32,28,.05),0 18px 50px rgba(20,32,28,.12);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);padding:26px 24px;display:flex;flex-direction:column;gap:16px}
.lw{display:inline-flex;align-items:center;font-family:'Archivo','Arial Narrow',sans-serif;font-weight:800;font-stretch:85%;font-size:26px;line-height:1;color:var(--ink);text-decoration:none}
.lw .lq{color:var(--accent)}
.lw .d{display:inline-flex;gap:.12em;margin-left:.2em}
.lw .d i{width:.17em;height:.17em;border-radius:.03em;background:var(--accent)}
.lw .d i:nth-child(2){opacity:.72}.lw .d i:nth-child(3){opacity:.46}.lw .d i:nth-child(4){opacity:.24}
h1{font-family:'Space Grotesk','Inter',sans-serif;font-size:22px;margin:0;letter-spacing:-.015em}
p{margin:0;color:var(--muted);font-size:14px}
label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600}
input{font:inherit;font-size:16px;min-height:46px;padding:0 13px;border-radius:12px;border:1px solid rgba(20,32,28,.18);background:#fff;color:var(--ink);width:100%}
input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
button{font:inherit;font-weight:600;min-height:46px;border-radius:12px;border:0;background:var(--accent);color:#fff;cursor:pointer;box-shadow:0 8px 22px rgba(229,113,31,.32)}
button:hover{background:var(--accent-ink)}
.hata{color:var(--late);font-size:13.5px;font-weight:600}
a.geri{color:var(--muted);font-size:13.5px;text-underline-offset:3px}
</style>
</head>
<body>
<form class="kart" method="post" action="/platform" autocomplete="off">
  <a class="lw" href="/" aria-label="IQFounder"><span class="lq">IQ</span>Founder<span class="d"><i></i><i></i><i></i><i></i></span></a>
  <div><h1 data-t="b">Platforma giriş</h1><p data-t="a">Platform parola ile açılır.</p></div>
  <label><span data-t="p">Parola</span><input type="password" name="parola" inputmode="numeric" required autofocus></label>
  ${hata ? '<div class="hata" role="alert" data-t="h">Parola yanlış. Yeniden deneyin.</div>' : ''}
  <button type="submit" data-t="g">Giriş yap</button>
  <a class="geri" href="/" data-t="s">Tanıtım sitesine dön</a>
</form>
<script>
(function(){var T={b:['Platforma giriş','Platformaga kirish','Вход на платформу','Platform login'],a:['Platform parola ile açılır.','Platforma parol bilan ochiladi.','Платформа открывается по паролю.','The platform opens with a password.'],p:['Parola','Parol','Пароль','Password'],h:['Parola yanlış. Yeniden deneyin.','Parol noto‘g‘ri. Qayta urinib ko‘ring.','Неверный пароль. Попробуйте ещё раз.','Wrong password. Try again.'],g:['Giriş yap','Kirish','Войти','Sign in'],s:['Tanıtım sitesine dön','Saytga qaytish','Вернуться на сайт','Back to the site']};
var L=['tr','uz','ru','en'],d='tr';try{var x=localStorage.getItem('iqsite-dil');if(L.indexOf(x)>=0)d=x;}catch(e){}
try{if(/^#[a-z0-9-]+$/.test(location.hash))document.querySelector('form').action='/platform'+location.hash;}catch(e){}
var i=L.indexOf(d);document.documentElement.lang=d;[].forEach.call(document.querySelectorAll('[data-t]'),function(el){el.textContent=T[el.dataset.t][i];});})();
</script>
</body>
</html>`;
}

let ONBELLEK = null;
function platform() {
  if (!ONBELLEK) {
    const h = fs.readFileSync(path.join(process.cwd(), 'iqostim', 'cekirdek', 'v61', 'index.html'), 'utf8');
    ONBELLEK = BAS + '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n' + h;
  }
  return ONBELLEK;
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method === 'POST') {
    const p = new URLSearchParams(await govde(req)).get('parola') || '';
    if (esit(ozet(p), beklenen())) {
      res.setHeader('Set-Cookie', `${CEREZ}=${jeton()}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`);
      res.statusCode = 303; res.setHeader('Location', '/platform'); return res.end();
    }
    res.statusCode = 401; return res.end(girisSayfasi(true));
  }
  const c = cerezOku(req);
  if (c && esit(c, jeton())) { res.statusCode = 200; return res.end(platform()); }
  res.statusCode = 200; return res.end(girisSayfasi(false));
};
// Diğer sunucu işleri (api/iqstate.js) aynı giriş çerezini denetler.
module.exports.girisVar = (req) => { const c = cerezOku(req); return !!c && esit(c, jeton()); };
