/* ---------- Ülke seçimi (fabriq, 2026-12-31) ----------
   Platformun hangi ülke için çalıştığı üst çubukta bayraklı düğmede görünür; oradan ülke seçilir.
   Seçilen ülkenin profili (adımlar, onay noktaları, kurumlar, dayanaklar, adlar) bütün ekranlara yansır: sablon.js MOTOR.kur(pid).
   Listede önce adım profili hazır ülkeler, sonra OSTİM'in görüştüğü öteki ülkeler (ULKELER, OSTİM sunumu s.14).
   Profili hazır olmayan ülke seçilemez: adım uydurulmaz, "profil hazırlanıyor" yazar.
   Adres: #ulke seçim kutusunu açar; #ulke/tr, #ulke/uz o ülkeye geçip kutuyu açar (adresGit). */
IC.globe='M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18';
/*BAYRAK*/
/* Ülke listesi: OSTİM'in görüştüğü ülkeler (sunum s.14) + Türkiye. Her ülkenin bayrağı, bayrak şeridi (renk), renk teması (tema) ve profil kodu (pid) hazır.
   YENİ ÜLKE NASIL AÇILIR: sablon.js'te MOTOR.PROFILLER[pid] tanımlanır (adımlar o ülkenin mevzuatından, uydurma yok) ve pid GORUNEN_PROFIL'e eklenir.
   Başka bir şey gerekmez: ülke kutuda kendiliğinden "Adım profili hazır" grubuna geçer, seçilince rengi ve bayrağı gelir.
   tema: PALET'teki hazır renk ailelerinden biri (bayrağa en yakın olan). null = platformun kendi laciverti.
   mevzuat: resmî mevzuat sitesi; profil hazırlanırken o ülkenin kaynağından yazılır (boşsa kutuda gösterilmez). */
const ULKE_LISTE=[
 {kod:'uz',ad:'Özbekistan',pid:'UZD',renk:['#0099b5','#ffffff','#1eb53a'],mevzuat:'lex.uz',tema:null}, // platformun kendi lacivert-turuncu görünümü
 {kod:'tr',ad:'Türkiye',pid:'TRD',renk:['#e30a17'],mevzuat:'mevzuat.gov.tr',tema:'yakut'},
 {kod:'kg',ad:'Kırgızistan',pid:'KG',renk:['#e8112d','#ffef00','#e8112d'],mevzuat:'cbd.minjust.gov.kg',tema:'yakut'},
 {kod:'ci',ad:'Fildişi Sahili',pid:'CI',renk:['#f77f00','#ffffff','#009e60'],mevzuat:'faolex.fao.org',tema:'zumrut'},
 {kod:'az',ad:'Azerbaycan',pid:'AZ',renk:['#00b5e2','#ef3340','#509e2f'],mevzuat:'e-qanun.az',tema:'petrol'},
 {kod:'gh',ad:'Gana',pid:'GH',renk:['#ce1126','#fcd116','#006b3f'],mevzuat:'faolex.fao.org',tema:'zumrut'},
 {kod:'iq',ad:'Irak',pid:'IQ',renk:['#ce1126','#ffffff','#000000'],mevzuat:'faolex.fao.org',tema:'murdum'},
 {kod:'eg',ad:'Mısır',pid:'EG',renk:['#ce1126','#ffffff','#000000'],mevzuat:'faolex.fao.org',tema:'murdum'},
 {kod:'rw',ad:'Ruanda',pid:'RW',renk:['#20603d','#fad201','#00a1de'],mevzuat:'rdb.rw',tema:'petrol'},
 {kod:'mn',ad:'Moğolistan',pid:'MN',renk:['#c4272f','#015197','#c4272f'],mevzuat:'legalinfo.mn',tema:'civit'},
 {kod:'id',ad:'Endonezya',pid:'ID',renk:['#ff0000','#ffffff'],mevzuat:'peraturan.go.id',tema:'yakut'},
 {kod:'sa',ad:'Suudi Arabistan',pid:'SA',renk:['#006c35'],mevzuat:'faolex.fao.org',tema:'zumrut'},
 {kod:'ng',ad:'Nijerya',pid:'NG',renk:['#008751','#ffffff','#008751'],mevzuat:'nepza.gov.ng',tema:'zumrut'},
 {kod:'ge',ad:'Acara (Gürcistan)',pid:'GE',renk:['#ffffff','#ff0000','#ffffff'],mevzuat:'matsne.gov.ge',tema:'yakut'},
 {kod:'kz',ad:'Kazakistan',pid:'KZ',renk:['#00afca','#fec50c','#00afca'],mevzuat:'adilet.zan.kz',tema:'petrol'},
 {kod:'tn',ad:'Tunus',pid:'TN',renk:['#e70013','#ffffff','#e70013'],mevzuat:'iort.gov.tn',tema:'yakut'},
 {kod:'qa',ad:'Katar',pid:'QA',renk:['#ffffff','#8a1538','#8a1538'],mevzuat:'faolex.fao.org',tema:'murdum'},
 {kod:'al',ad:'Arnavutluk',pid:'AL',renk:['#e41e20','#000000','#e41e20'],mevzuat:'qbz.gov.al',tema:'yakut'},
 {kod:'so',ad:'Somali',pid:'SO',renk:['#4189dd','#ffffff','#4189dd'],tema:null},
 {kod:'ly',ad:'Libya',pid:'LY',renk:['#e70013','#000000','#239e46'],tema:'zumrut'},
 {kod:'sd',ad:'Sudan',pid:'SD',renk:['#d21034','#ffffff','#000000','#007229'],tema:'zumrut'},
 {kod:'ye',ad:'Yemen',pid:'YE',renk:['#ce1126','#ffffff','#000000'],tema:'murdum'},
 {kod:'',ad:'Kırım',pid:'',renk:['#6f879b'],tema:null} // bayrak yok; yaptırım nedeniyle konu dışı (ulkeler-veri.js)
];
// Seçilebilen ülkeler: motorda profili olan ve GORUNEN_PROFIL'de bulunanlar
const ULKE_HAZIR=ULKE_LISTE.filter(u=>u.pid&&MOTOR.PROFILLER[u.pid]&&GORUNEN_PROFIL.includes(u.pid));
const ULKE_KOD=Object.fromEntries(ULKE_LISTE.map(u=>[u.ad,u.kod]));
Object.assign(DIL,{
 'Türkiye':['Turkiya','Турция','Türkiye'],'Kırgızistan':['Qirg‘iziston','Кыргызстан','Kyrgyzstan'],'Fildişi Sahili':['Kot-d’Ivuar','Кот-д’Ивуар','Côte d’Ivoire'],
 'Azerbaycan':['Ozarbayjon','Азербайджан','Azerbaijan'],'Gana':['Gana','Гана','Ghana'],'Irak':['Iroq','Ирак','Iraq'],'Mısır':['Misr','Египет','Egypt'],
 'Ruanda':['Ruanda','Руанда','Rwanda'],'Moğolistan':['Mo‘g‘uliston','Монголия','Mongolia'],'Endonezya':['Indoneziya','Индонезия','Indonesia'],
 'Suudi Arabistan':['Saudiya Arabistoni','Саудовская Аравия','Saudi Arabia'],'Nijerya':['Nigeriya','Нигерия','Nigeria'],'Acara (Gürcistan)':['Ajariya (Gruziya)','Аджария (Грузия)','Adjara (Georgia)'],
 'Kazakistan':['Qozog‘iston','Казахстан','Kazakhstan'],'Tunus':['Tunis','Тунис','Tunisia'],'Katar':['Qatar','Катар','Qatar'],'Arnavutluk':['Albaniya','Албания','Albania'],
 'Somali':['Somali','Сомали','Somalia'],'Libya':['Liviya','Ливия','Libya'],'Sudan':['Sudan','Судан','Sudan'],'Yemen':['Yaman','Йемен','Yemen'],'Kırım':['Qrim','Крым','Crimea'],
 'Platform hangi ülke için çalışıyor?':['Platforma qaysi davlat uchun ishlayapti?','Для какой страны работает платформа?','Which country is the platform working for?'],
 'Adım profili hazır':['Qadamlar profili tayyor','Профиль шагов готов','Step profile ready'],
 'OSTİM’in görüştüğü öteki ülkeler':['OSTİM muzokara olib borgan boshqa davlatlar','Другие страны, с которыми ведёт переговоры OSTİM','Other countries OSTİM is in talks with'],
 'Profil hazırlanıyor':['Profil tayyorlanmoqda','Профиль готовится','Profile in preparation'],
 'Bu ülkelerin adım profili hazır olunca seçilebilir.':['Bu davlatlarning qadamlar profili tayyor bo‘lgach, tanlash mumkin bo‘ladi.','Эти страны можно будет выбрать, когда профиль шагов будет готов.','These countries can be chosen once their step profile is ready.'],
 'onay noktası':['tasdiq nuqtasi','точек утверждения','approval points'],'aşama':['qism','разделов','sections'],
 'Yüksek risk':['Yuqori xavf','Высокий риск','High risk'],'Mevzuat kaynağı':['Huquqiy manba','Источник законодательства','Source of law'],
 'Ülke değiştir':['Davlatni almashtirish','Сменить страну','Change country'],'Örnek kurulum · Türkiye':['Namunaviy tashkil etish · Turkiya','Пример создания · Турция','Sample setup · Türkiye'],
 'Kurucu şirket':['Ta’sischi kompaniya','Компания-учредитель','Founder company'],
 'profiline geçildi':['profiliga o‘tildi','профиль включён','profile switched on']
});
const ulkeSimdi=()=>ULKE_HAZIR.find(u=>u.pid===SABLON.pid)||ULKE_HAZIR[0];
const bayrak=(kod,cl='')=>kod&&BAYRAK[kod]?`<img class="ul-b ${cl}" src="${BAYRAK[kod]}" alt="" aria-hidden="true">`:`<span class="ul-b ul-yok ${cl}" aria-hidden="true">${ic('globe')}</span>`;
const ULSAY={};
function ulkeSay(pid){
  if(ULSAY[pid]) return ULSAY[pid];
  const s=pid===SABLON.pid?SABLON:MOTOR.kur(pid,null), h={};
  s.adimlar.forEach(a=>{ h[a.hat]=(h[a.hat]||0)+1; });
  return ULSAY[pid]={a:s.adimlar.length,k:s.kapilar.length,h,hn:s.hatlar.length};
}
const ulkeSerit=u=>{ const r=u.renk, p=100/r.length; return 'linear-gradient(90deg,'+r.map((c,i)=>`${c} ${(i*p).toFixed(2)}% ${((i+1)*p).toFixed(2)}%`).join(',')+')'; };
// Üst çubuktaki ülke düğmesi: bayrak ve ülke adı (profilin hemen solunda); üst kenarda bayrak renklerinde ince şerit
function ulkeTus(){
  const kp=$('#who'); if(!kp) return;
  let b=$('#btn-ulke');
  if(!b){ b=document.createElement('button'); b.id='btn-ulke'; b.className='btn ul-tus'; b.dataset.act='ulkesec'; kp.parentNode.insertBefore(b,kp); }
  const u=ulkeSimdi(), s=ulkeSay(u.pid);
  b.innerHTML=`${bayrak(u.kod)}<span class="t"><b>${esc(u.ad)}</b></span>`; /* fabriq: düğmede yalnız ülke adı (bayrakla) */
  b.title='Platform hangi ülke için çalışıyor?'; b.setAttribute('aria-label','Ülke değiştir');
  const r=document.documentElement; r.style.setProperty('--ul-serit',ulkeSerit(u)); r.dataset.ulke=u.kod;
}
// Giriş ekranındaki küçük düğme (dil düğmesinin yanında)
const ulkeGirisTus=()=>{ const u=ulkeSimdi(); return `<button class="btn ul-gt" data-act="ulkesec" aria-label="Ülke değiştir">${bayrak(u.kod)}<span>${esc(u.ad)}</span>${ic('chev')}</button>`; };
function ulkeSheet(){
  // fabriq 2026-12-31: sade ve kompakt; düğmenin altında küçük açılır liste, her satırda küçük bayrak ve ülke adı. Başlık, kart, sayı yok.
  const su=ulkeSimdi(), b=[...document.querySelectorAll('[data-act="ulkesec"]')].find(x=>x.offsetParent), r=b?b.getBoundingClientRect():null;
  const yer=r?`top:${Math.round(r.bottom+6)}px;right:${Math.max(8,Math.round(innerWidth-r.right))}px`:'top:64px;right:16px';
  const ilk=['uz','tr'], L=[...ULKE_HAZIR].sort((a,b)=>((ilk.indexOf(a.kod)+1||9)-(ilk.indexOf(b.kod)+1||9))||a.ad.localeCompare(b.ad,'tr'));
  const hz=L.map(x=>{ const on=x.pid===su.pid;
    return `<button class="ul-r ${on?'on':''}" data-act="ulke" data-id="${x.kod}" aria-pressed="${on}">${bayrak(x.kod)}<span class="nm">${esc(x.ad)}</span>${on?ic('check'):''}</button>`; }).join('');
  return `<div class="ul-scr" data-act="kapat"></div><div class="ul-dd" role="listbox" aria-label="Ülke değiştir" style="${yer}">${hz}</div>`;
}
// Ülkeye geç: profil seçimi saklanır, sayfa yeni profille yeniden kurulur; açık adım ve simülasyon adresi bırakılır (adımlar ülkeye göre farklı).
function ulkeGec(kod,adres){
  const x=ULKE_HAZIR.find(u=>u.kod===kod); if(!x) return false;
  if(x.pid===SABLON.pid){ ui.sheet=null; ciz(); return true; }
  const h=adres||(/^(adim|sim)\//.test(yerH())?ui.sayfa:yerH());
  try{ localStorage.setItem('iq60-profil',x.pid); sessionStorage.setItem('ul-yeni',x.kod); history.replaceState(null,'','#'+h); }catch(e){}
  location.reload(); return true;
}
// Adres #ulke ve #ulke/<kod> (adresGit buradan çağırır)
function ulkeAdres(h){
  const m=h.match(/^ulke(?:\/([a-z]{2}))?$/i); if(!m) return false;
  const k=(m[1]||'').toLowerCase(), x=ULKE_HAZIR.find(u=>u.kod===k);
  if(x&&x.pid!==SABLON.pid) return ulkeGec(k,'ulke/'+k);
  git(IP?'pano':'ana',null);
  if(!(IP&&!ipGirdi())){ ui.sheet='ulke'; ui.fx.sheet=1; ciz(); }
  return true;
}
function ulkeOlay(act,id){
  if(act==='ulkesec'){ ui.sheet=ui.sheet==='ulke'?null:'ulke'; ui.fx.sheet=1; ciz(); return true; }
  if(act==='ulke'){ ulkeGec(id); return true; }
  return false;
}

// Ülke renk teması (fabriq 2026-12-31: "ülke seçilince tüm platform rengi değişmeli"; "çıkan renkler o kadar kötü ki").
// Hazır renk aileleri: her biri koyu kabukta denenmiş, göz yormayan bir ton. Ülke bayrağına en yakın aileyi alır.
// Dönüşüm OKLCH'ta yapılır: lacivert kabuğun açıklığı aynen kalır, yalnız tonu ve doygunluğu aileninkine geçer (HSL'deki gibi kahverengi/çamur çıkmaz).
// Değişmeyenler: marka turuncusu (--ipa) ve durum renkleri (tamam yeşil, sürüyor turuncu, başlanabilir mavi, risk kırmızı), belgeler (.paper), logo.
const PALET={ // h = ton, k = doygunluk çarpanı, a = koyu tonları açma payı (fabriq: "Özbekistan rengi güzel, diğerleri iç açıcı değil", "daha açık renkler kullan")
  petrol:{h:212,k:1.35,a:.09,ad:'Turkuaz'},        // Kazakistan, Azerbaycan, Ruanda
  civit: {h:284,k:1.35,a:.09,ad:'Çivit'},          // Moğolistan
  zumrut:{h:166,k:1.4, a:.09,ad:'Zümrüt'},         // Suudi Arabistan, Nijerya, Gana, Fildişi Sahili, Libya, Sudan
  yakut: {h:12, k:1.45,a:.09,ad:'Yakut'},          // Türkiye, Kırgızistan, Tunus, Endonezya, Arnavutluk, Acara
  murdum:{h:345,k:1.4, a:.09,ad:'Mürdüm'}          // Katar, Mısır, Irak, Yemen
};
function ulkeTema(){
  const t=PALET[ulkeSimdi().tema]; if(!t) return;
  const li=c=>{ c/=255; return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4); }, gm=c=>{ c=c<=.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055; return Math.round(255*Math.max(0,Math.min(1,c))); };
  const lch=(r,g,b)=>{ r=li(r); g=li(g); b=li(b);
    const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b), m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b), s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
    const L=.2104542553*l+.793617785*m-.0040720468*s, A=1.9779984951*l-2.428592205*m+.4505937099*s, B=.0259040371*l+.7827717662*m-.808675766*s;
    return [L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360]; };
  const rgb=(L,C,H)=>{ const A=C*Math.cos(H*Math.PI/180), B=C*Math.sin(H*Math.PI/180);
    const l=Math.pow(L+.3963377774*A+.2158037573*B,3), m=Math.pow(L-.1055613458*A-.0638541728*B,3), s=Math.pow(L-.0894841775*A-1.291485548*B,3);
    return [gm(4.0767416621*l-3.3077115913*m+.2309699292*s), gm(-1.2684380046*l+2.6097574011*m-.3413193965*s), gm(-.0041960863*l-.7034186147*m+1.707614701*s)]; };
  // Kabuk = html.ip/html.dj/:root.dj/.dj/.ip-/.ul- kuralları. Yalnız kabuğun lacivert tonları döner; doygun durum mavisi (başlanabilir) ve öteki renkler olduğu gibi kalır.
  const don=(r,g,b)=>{ let [L,C,H]=lch(r,g,b); if(H<228||H>268||C<.012||C>.125) return null;
    let c=C*t.k; if(L>.7) c=Math.min(c,.045); // açık yazı tonları neredeyse nötr kalır, okunur
    L=L+t.a*Math.max(0,(.55-L)/.55); // koyu zemin ve çizgiler biraz açılır, yazılar aynı kalır
    let n=rgb(L,c,t.h); for(let i=0;i<6&&n.some((v,j)=>v===0||v===255)&&L<.9;i++){ c*=.85; n=rgb(L,c,t.h); } return n; };
  const hex=v=>v.map(x=>x.toString(16).padStart(2,'0')).join('');
  const renk=css=>css.replace(/#([0-9a-f]{6})\b/gi,(m,x)=>{ const n=don(parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4),16)); return n?'#'+hex(n):m; })
    .replace(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g,(m,a,b2,c)=>{ const n=don(+a,+b2,+c); return n?m.replace(/\d+,\s*\d+,\s*\d+/,n.join(',')):m; });
  document.querySelectorAll('style').forEach(st=>{ const s=st.textContent;
    const y=s.replace(/([^{}]+)\{([^{}]*)\}/g,(m,sel,g)=>/html\.(ip|dj)|:root\.dj|\.dj[\s.:,]|\.ip-|\.ul-/.test(sel)&&!/\.paper/.test(sel)?sel+'{'+renk(g)+'}':m);
    if(y!==s) st.textContent=y; });
}
// Geçişten sonra kısa bildirim: hangi ülkenin profili, kaç adım
setTimeout(()=>{ let k=''; try{ k=sessionStorage.getItem('ul-yeni')||''; sessionStorage.removeItem('ul-yeni'); }catch(e){} const u=ULKE_HAZIR.find(z=>z.kod===k); if(!u) return; toast(u.ad); },400);
(function(){ const st=document.createElement('style'); st.textContent=`
.top::before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:var(--ul-serit,transparent);z-index:2;pointer-events:none}
.ul-b{width:24px;height:18px;border-radius:3px;object-fit:cover;flex:none;box-shadow:0 0 0 1px rgba(0,0,0,.28);display:inline-grid;place-items:center}
.ul-b.bk{width:40px;height:30px;border-radius:5px}
.ul-yok{background:rgba(120,180,230,.14);color:#9fc0da}.ul-yok svg.i{width:var(--ic-1);height:var(--ic-1)}
.ul-tus{display:inline-flex;align-items:center;gap:var(--s-2);min-height:38px;padding:0 var(--s-2);margin-right:var(--s-1);background:rgba(120,180,230,.07)!important;border:1px solid rgba(120,180,230,.22)!important;border-radius:var(--r-s);color:#e6f0f8}
.ul-tus:hover{background:rgba(120,180,230,.14)!important}
.ul-tus .t{display:flex;flex-direction:column;align-items:flex-start;line-height:1.15}
.ul-tus .t b{font-size:var(--fs-2);font-weight:600;white-space:nowrap}.ul-tus .t small{font-size:var(--fs-1);color:#9fc0da;white-space:nowrap}
.ul-tus>svg.i{width:var(--ic-1);height:var(--ic-1);color:#9fc0da;transform:rotate(90deg)}
.ip-grr .tr{display:flex;align-items:center;gap:var(--s-2);padding:0;border:0;min-height:0}.ul-gt{display:inline-flex;align-items:center;gap:var(--s-2)}.ul-gt>svg.i{width:var(--ic-1);height:var(--ic-1);transform:rotate(90deg)}
.ul-scr{position:fixed;inset:0;z-index:69;background:transparent}
.ul-dd{position:fixed;z-index:70;min-width:200px;max-height:70vh;overflow:auto;padding:var(--s-1);background:#0e2440;border:1px solid rgba(120,180,230,.22);border-radius:var(--r-s);box-shadow:0 10px 28px rgba(0,0,0,.38)}
.ul-r{display:flex;align-items:center;gap:var(--s-2);width:100%;min-height:32px;padding:0 var(--s-2);border-radius:var(--r-s);text-align:left;color:#e3eef8;font-size:var(--fs-2)}
.ul-r:hover{background:rgba(120,180,230,.12)}.ul-r.on{color:#ff9a52;font-weight:600}
.ul-r .ul-b{width:20px;height:15px;border-radius:2px}.ul-r .nm{flex:1;white-space:nowrap}.ul-r>svg.i{width:var(--ic-1);height:var(--ic-1);stroke-width:2.6}
`; document.head.appendChild(st); })();
ulkeTema();
