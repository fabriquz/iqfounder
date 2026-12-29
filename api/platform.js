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

const BAS = '<!doctype html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex">\n<link rel=\"icon\" type=\"image/svg+xml\" href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NiA1NiI+PHJlY3Qgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iMTQiIGZpbGw9IiNiODRhMDgiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4IDgpIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjUuNCIgc3Ryb2tlLWRhc2hhcnJheT0iNC41NSAxLjczMyIgdHJhbnNmb3JtPSJyb3RhdGUoLTggMjAgMjApIi8+PHBhdGggZD0iTTIwIDEyTDI3LjUgMTZMMjAgMjBMMTIuNSAxNloiIGZpbGw9IiNmZmZmZmYiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMS45IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMi44IDIwLjJMMjAgMjRMMjcuMiAyMC4yIi8+PHBhdGggZD0iTTEyLjggMjQuNEwyMCAyOC4yTDI3LjIgMjQuNCIvPjwvZz48L2c+PC9zdmc+Cg==\">\n';

function girisSayfasi(hata) {
  return BAS + `<title>IQFounder · Platforma giriş</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@85,800;100,700&family=Inter:wght@400;500;600&display=swap">
<style>
:root{--bg:#e4f0f8;--ink:#0c2a44;--muted:#46627a;--accent:#b84a08;--accent-ink:#8f3906;--late:#c0392b}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:16px;font-family:'Inter',system-ui,sans-serif;font-size:15px;color:var(--ink);background-color:var(--bg);
 background-image:radial-gradient(rgba(12,42,68,.08) 1px,transparent 1.3px),radial-gradient(70vw 46vh at 0% 0%,rgba(184,74,8,.24),transparent 62%),radial-gradient(60vw 50vh at 100% 6%,rgba(36,103,201,.17),transparent 62%),radial-gradient(80vw 55vh at 50% 108%,rgba(28,135,87,.2),transparent 62%);background-size:16px 16px,auto,auto,auto;background-attachment:fixed}
.kart{width:min(380px,100%);background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-radius:12px;box-shadow:0 1px 2px rgba(12,42,68,.05),0 18px 50px rgba(12,42,68,.12);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);padding:26px 24px;display:flex;flex-direction:column;gap:16px}
.lw{display:inline-flex;align-items:center;font-family:'Archivo','Arial Narrow',sans-serif;font-weight:800;font-stretch:85%;font-size:26px;line-height:1;color:var(--ink);text-decoration:none}
.lw .lq{color:var(--accent)}
.lw .d{display:inline-flex;gap:.12em;margin-left:.2em}
.lw .d i{width:.17em;height:.17em;border-radius:.03em;background:var(--accent)}
.lw .iql{display:block;height:36px;width:auto}
.lw .d i:nth-child(2){opacity:.72}.lw .d i:nth-child(3){opacity:.46}.lw .d i:nth-child(4){opacity:.24}
h1{font-family:'Archivo','Inter',sans-serif;font-size:22px;margin:0;letter-spacing:-.015em}
p{margin:0;color:var(--muted);font-size:14px}
label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600}
input{font:inherit;font-size:16px;min-height:46px;padding:0 13px;border-radius:12px;border:1px solid rgba(12,42,68,.18);background:#fff;color:var(--ink);width:100%}
input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
button{font:inherit;font-weight:600;min-height:46px;border-radius:8px;border:0;background:var(--accent);color:#fff;cursor:pointer;box-shadow:0 8px 22px rgba(184,74,8,.32)}
button:hover{background:var(--accent-ink)}
.hata{color:var(--late);font-size:13.5px;font-weight:600}
a.geri{color:var(--muted);font-size:13.5px;text-underline-offset:3px}
</style>
</head>
<body>
<form class="kart" method="post" action="/platform" autocomplete="off">
  <a class="lw" href="/" aria-label="IQFounder"><svg class="iql" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 137.6 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="16" fill="none" style="stroke:var(--lgv,#b84a08)" stroke-width="5.4" stroke-dasharray="4.55 1.733" transform="rotate(-8 20 20)"/><path d="M20 12L27.5 16L20 20L12.5 16Z" style="fill:var(--lgk,#0c2a44)"/><g fill="none" style="stroke:var(--lgk,#0c2a44)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 20.2L20 24L27.2 20.2"/><path d="M12.8 24.4L20 28.2L27.2 24.4"/></g><path style="fill:var(--lgv,#b84a08)" d="M49.37 26.4V14.05H52.05V26.4ZM62.63 28.74 60.62 26.58Q60.49 26.6 60.35 26.61Q60.2 26.62 60.08 26.62Q58.15 26.62 56.760 25.91Q55.36 25.19 54.62 23.77Q53.87 22.35 53.87 20.23Q53.87 18.05 54.62 16.64Q55.38 15.22 56.8 14.53Q58.22 13.84 60.19 13.84Q62.18 13.84 63.6 14.53Q65.01 15.22 65.77 16.64Q66.52 18.05 66.52 20.23Q66.52 22.48 65.69 23.92Q64.87 25.36 63.35 26.04L66.13 28.74ZM60.19 24.42Q61.07 24.42 61.73 24.17Q62.4 23.92 62.85 23.41Q63.3 22.91 63.53 22.18Q63.77 21.45 63.77 20.51V19.96Q63.77 19 63.53 18.26Q63.3 17.53 62.85 17.03Q62.4 16.54 61.73 16.28Q61.07 16.03 60.19 16.03Q59.32 16.03 58.66 16.28Q57.99 16.54 57.54 17.03Q57.09 17.530 56.87 18.26Q56.64 19 56.64 19.96V20.51Q56.64 21.45 56.87 22.18Q57.09 22.91 57.54 23.41Q57.99 23.92 58.66 24.17Q59.32 24.42 60.19 24.42Z"/><path style="fill:var(--lgk,#0c2a44)" d="M68.34 26.4V14.05H77.45V16.25H71.02V19.31H76.76V21.49H71.02V26.4ZM83.32 26.62Q81.77 26.62 80.69 26.09Q79.61 25.55 79.05 24.45Q78.49 23.34 78.49 21.67Q78.49 19.96 79.05 18.87Q79.61 17.78 80.69 17.25Q81.77 16.72 83.32 16.72Q84.9 16.72 85.97 17.25Q87.04 17.78 87.6 18.87Q88.16 19.96 88.16 21.67Q88.16 23.34 87.6 24.45Q87.04 25.55 85.97 26.09Q84.9 26.62 83.32 26.62ZM83.32 24.67Q84.14 24.67 84.64 24.37Q85.13 24.06 85.37 23.43Q85.6 22.8 85.6 21.88V21.45Q85.6 20.53 85.37 19.9Q85.13 19.27 84.64 18.96Q84.14 18.64 83.32 18.64Q82.51 18.64 82.01 18.96Q81.52 19.27 81.28 19.9Q81.05 20.53 81.05 21.45V21.88Q81.05 22.8 81.28 23.43Q81.52 24.06 82.01 24.37Q82.51 24.67 83.32 24.67ZM92.69 26.62Q91.25 26.62 90.41 25.82Q89.56 25.03 89.56 23.27V16.93H92.06V22.85Q92.06 23.32 92.17 23.64Q92.28 23.95 92.49 24.15Q92.69 24.35 93 24.44Q93.31 24.53 93.68 24.53Q94.24 24.53 94.69 24.26Q95.14 23.99 95.39 23.51Q95.65 23.03 95.65 22.44V16.93H98.15V26.4H96.1L95.92 25.1H95.79Q95.45 25.55 94.99 25.9Q94.53 26.24 93.95 26.43Q93.38 26.62 92.69 26.62ZM100.09 26.4V16.93H102.16L102.36 18.23H102.49Q102.81 17.76 103.27 17.42Q103.73 17.08 104.3 16.9Q104.88 16.72 105.56 16.72Q106.5 16.72 107.2 17.06Q107.9 17.4 108.29 18.14Q108.68 18.88 108.68 20.06V26.4H106.18V20.46Q106.18 20.01 106.07 19.7Q105.96 19.38 105.75 19.17Q105.55 18.97 105.24 18.88Q104.93 18.79 104.56 18.79Q104 18.79 103.55 19.06Q103.1 19.33 102.85 19.79Q102.59 20.26 102.59 20.87V26.4ZM113.92 26.62Q112.75 26.62 111.89 26.09Q111.04 25.55 110.57 24.46Q110.1 23.36 110.1 21.65Q110.1 19.94 110.58 18.85Q111.05 17.76 111.89 17.24Q112.73 16.72 113.83 16.72Q114.44 16.72 114.97 16.85Q115.5 16.99 115.91 17.27Q116.31 17.56 116.6 17.98H116.71V13.39H119.21V26.4H117.16L116.96 25.12H116.83Q116.36 25.88 115.61 26.25Q114.85 26.62 113.92 26.62ZM114.71 24.56Q115.41 24.56 115.85 24.24Q116.29 23.92 116.51 23.3Q116.72 22.69 116.72 21.85V21.52Q116.72 20.89 116.61 20.37Q116.49 19.85 116.24 19.5Q115.99 19.15 115.61 18.96Q115.23 18.77 114.71 18.77Q113.95 18.77 113.5 19.06Q113.05 19.36 112.85 19.96Q112.66 20.57 112.66 21.47V21.88Q112.66 22.78 112.85 23.38Q113.05 23.97 113.5 24.27Q113.95 24.56 114.71 24.56ZM125.45 26.62Q123.89 26.62 122.83 26.09Q121.76 25.55 121.22 24.46Q120.68 23.36 120.68 21.67Q120.68 19.96 121.22 18.87Q121.76 17.78 122.82 17.25Q123.87 16.72 125.4 16.72Q126.84 16.72 127.83 17.23Q128.82 17.74 129.32 18.81Q129.83 19.88 129.83 21.58V22.22H123.22Q123.26 23.05 123.48 23.63Q123.71 24.2 124.19 24.48Q124.66 24.76 125.45 24.76Q125.89 24.76 126.24 24.65Q126.59 24.55 126.84 24.33Q127.09 24.11 127.24 23.79Q127.38 23.47 127.38 23.05H129.83Q129.83 23.95 129.5 24.62Q129.18 25.28 128.6 25.72Q128.03 26.17 127.23 26.39Q126.43 26.62 125.45 26.62ZM123.26 20.64H127.25Q127.25 20.1 127.12 19.7Q126.98 19.31 126.75 19.06Q126.52 18.8 126.18 18.69Q125.85 18.57 125.44 18.57Q124.75 18.57 124.29 18.8Q123.83 19.02 123.59 19.48Q123.35 19.94 123.26 20.64ZM131.3 26.4V16.93H133.37L133.57 18.41H133.7Q133.88 17.94 134.17 17.55Q134.45 17.17 134.89 16.93Q135.32 16.7 135.89 16.7Q136.2 16.7 136.45 16.76Q136.7 16.82 136.83 16.88V19.15H136.06Q135.5 19.15 135.07 19.3Q134.65 19.45 134.36 19.78Q134.08 20.1 133.94 20.57Q133.81 21.04 133.81 21.67V26.4Z"/></svg>
</a>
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
