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
   tema: PALET'te ülkenin meşhur rengi (açık zemin). null = platformun kendi laciverti (Özbekistan).
   mevzuat: resmî mevzuat sitesi; profil hazırlanırken o ülkenin kaynağından yazılır (boşsa kutuda gösterilmez). */
const ULKE_LISTE=[
 {kod:'uz',ad:'Özbekistan',pid:'UZD',renk:['#0099b5','#ffffff','#1eb53a'],mevzuat:'lex.uz',tema:null}, // platformun kendi lacivert-turuncu görünümü
 {kod:'tr',ad:'Türkiye',pid:'TRD',renk:['#e30a17'],mevzuat:'mevzuat.gov.tr',tema:'tr'},
 {kod:'kg',ad:'Kırgızistan',pid:'KG',renk:['#e8112d','#ffef00','#e8112d'],mevzuat:'cbd.minjust.gov.kg',tema:'kg'},
 {kod:'ci',ad:'Fildişi Sahili',pid:'CI',renk:['#f77f00','#ffffff','#009e60'],mevzuat:'faolex.fao.org',tema:'ci'},
 {kod:'az',ad:'Azerbaycan',pid:'AZ',renk:['#00b5e2','#ef3340','#509e2f'],mevzuat:'e-qanun.az',tema:'az'},
 {kod:'gh',ad:'Gana',pid:'GH',renk:['#ce1126','#fcd116','#006b3f'],mevzuat:'faolex.fao.org',tema:'gh'},
 {kod:'iq',ad:'Irak',pid:'IQ',renk:['#ce1126','#ffffff','#000000'],mevzuat:'faolex.fao.org',tema:'iq'},
 {kod:'eg',ad:'Mısır',pid:'EG',renk:['#ce1126','#ffffff','#000000'],mevzuat:'faolex.fao.org',tema:'eg'},
 {kod:'rw',ad:'Ruanda',pid:'RW',renk:['#20603d','#fad201','#00a1de'],mevzuat:'rdb.rw',tema:'rw'},
 {kod:'mn',ad:'Moğolistan',pid:'MN',renk:['#c4272f','#015197','#c4272f'],mevzuat:'legalinfo.mn',tema:'mn'},
 {kod:'id',ad:'Endonezya',pid:'ID',renk:['#ff0000','#ffffff'],mevzuat:'peraturan.go.id',tema:'id'},
 {kod:'sa',ad:'Suudi Arabistan',pid:'SA',renk:['#006c35'],mevzuat:'faolex.fao.org',tema:'sa'},
 {kod:'ng',ad:'Nijerya',pid:'NG',renk:['#008751','#ffffff','#008751'],mevzuat:'nepza.gov.ng',tema:'ng'},
 {kod:'ge',ad:'Acara (Gürcistan)',pid:'GE',renk:['#ffffff','#ff0000','#ffffff'],mevzuat:'matsne.gov.ge',tema:'ge'},
 {kod:'kz',ad:'Kazakistan',pid:'KZ',renk:['#00afca','#fec50c','#00afca'],mevzuat:'adilet.zan.kz',tema:'kz'},
 {kod:'tn',ad:'Tunus',pid:'TN',renk:['#e70013','#ffffff','#e70013'],mevzuat:'iort.gov.tn',tema:'tn'},
 {kod:'qa',ad:'Katar',pid:'QA',renk:['#ffffff','#8a1538','#8a1538'],mevzuat:'faolex.fao.org',tema:'qa'},
 {kod:'al',ad:'Arnavutluk',pid:'AL',renk:['#e41e20','#000000','#e41e20'],mevzuat:'qbz.gov.al',tema:'al'},
 {kod:'so',ad:'Somali',pid:'SO',renk:['#4189dd','#ffffff','#4189dd'],tema:null},
 {kod:'ly',ad:'Libya',pid:'LY',renk:['#e70013','#000000','#239e46'],tema:'ly'},
 {kod:'sd',ad:'Sudan',pid:'SD',renk:['#d21034','#ffffff','#000000','#007229'],tema:'sd'},
 {kod:'ye',ad:'Yemen',pid:'YE',renk:['#ce1126','#ffffff','#000000'],tema:'ye'},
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
  /* Temizlik turu (10): içeride ülke yalnız gösterilir; ülke girişte seçilir */
  if(!b){ b=document.createElement('span'); b.id='btn-ulke'; b.className='btn ul-tus ul-gos'; kp.parentNode.insertBefore(b,kp); }
  const u=ulkeSimdi(), s=ulkeSay(u.pid);
  b.innerHTML=`${bayrak(u.kod)}<span class="t"><b>${esc(u.ad)}</b></span>`; /* fabriq: düğmede yalnız ülke adı (bayrakla) */
  b.title='Platform bu ülke için çalışıyor. Ülke giriş ekranında seçilir.'; b.setAttribute('aria-label','Ülke: '+u.ad);
  const r=document.documentElement; r.style.setProperty('--ul-serit',ulkeSerit(u)); r.dataset.ulke=u.kod;
}
/* Giriş ekranında kıta ve ülke seçimi (fabriq 2027-01-01: "kıta ve ülke seçimi"): iki düğme yan yana; kıta seçilince o kıtanın ülkeleri açılır. */
const ULKE_KITA=[{id:'asya',ad:'Asya',ul:['uz','kz','kg','az','ge','mn','id']},{id:'avrupa',ad:'Avrupa',ul:['tr','al']},{id:'od',ad:'Orta Doğu',ul:['iq','qa','sa','ye']},{id:'afrika',ad:'Afrika',ul:['eg','tn','gh','ci','ng','rw','ly','sd','so']}]
 .map(k=>Object.assign({},k,{ul:k.ul.filter(x=>ULKE_HAZIR.some(u=>u.kod===x))})).filter(k=>k.ul.length);
const ulkeKita=()=>ULKE_KITA.find(k=>k.id===ui.ulKita)||ULKE_KITA.find(k=>k.ul.includes(ulkeSimdi().kod))||ULKE_KITA[0];
const ulkeGirisTus=()=>{ const u=ulkeSimdi(), k=ulkeKita();
  return `<div class="ul-ks"><button class="ul-kb" data-act="ulkekitasec" aria-label="Kıta seç">${ic('globe')}<span><small>Kıta</small><b>${esc(k.ad)}</b></span>${ic('chev')}</button>`
   +`<button class="ul-kb" data-act="ulkesec" aria-label="Ülke seç">${k.ul.includes(u.kod)?bayrak(u.kod):ic('flag')}<span><small>Ülke</small><b>${k.ul.includes(u.kod)?esc(u.ad):'Ülke seçin'}</b></span>${ic('chev')}</button></div>`; };
const ulkeYer=act=>{ const b=[...document.querySelectorAll(`[data-act="${act}"]`)].find(x=>x.offsetParent), r=b?b.getBoundingClientRect():null;
  return r?`top:${Math.round(r.bottom+6)}px;left:${Math.max(8,Math.min(Math.round(r.left),innerWidth-270))}px;min-width:${Math.max(200,Math.round(r.width))}px`:'top:64px;right:16px'; };
function ulkeKitaSheet(){
  const k=ulkeKita();
  return `<div class="ul-scr" data-act="kapat"></div><div class="ul-dd" role="listbox" aria-label="Kıta seç" style="${ulkeYer('ulkekitasec')}">${ULKE_KITA.map(x=>`<button class="ul-r ${x.id===k.id?'on':''}" data-act="ulkekita" data-id="${x.id}" aria-pressed="${x.id===k.id}">${ic('globe')}<span class="nm">${esc(x.ad)}</span><small class="ul-n">${x.ul.length}</small></button>`).join('')}</div>`;
}
function ulkeSheet(){
  // Seçili kıtanın ülkeleri: her satırda küçük bayrak ve ülke adı. Başlık, kart, sayı yok.
  const su=ulkeSimdi(), k=ulkeKita(), L=k.ul.map(x=>ULKE_HAZIR.find(u=>u.kod===x)).filter(Boolean).sort((a,b)=>a.ad.localeCompare(b.ad,'tr'));
  const hz=L.map(x=>{ const on=x.pid===su.pid;
    return `<button class="ul-r ${on?'on':''}" data-act="ulke" data-id="${x.kod}" aria-pressed="${on}">${bayrak(x.kod)}<span class="nm">${esc(x.ad)}</span>${on?ic('check'):''}</button>`; }).join('');
  return `<div class="ul-scr" data-act="kapat"></div><div class="ul-dd" role="listbox" aria-label="Ülke seç" style="${ulkeYer('ulkesec')}">${hz}</div>`;
}
// Ülkeye geç: profil seçimi saklanır, sayfa yeni profille yeniden kurulur; açık adım ve simülasyon adresi bırakılır (adımlar ülkeye göre farklı).
function ulkeGec(kod,adres){
  const x=ULKE_HAZIR.find(u=>u.kod===kod); if(!x) return false;
  if(x.pid===SABLON.pid){ ui.sheet=null; ciz(); return true; }
  const h=adres||(/^(adim|sim)\//.test(yerH())?ui.sayfa:yerH());
  try{ localStorage.setItem('iq60-profil',x.pid); sessionStorage.setItem('ul-yeni',x.kod); history.replaceState(null,'','#'+h); }catch(e){}
  ipIcYenile(); location.reload(); return true;
}
// Adres #ulke ve #ulke/<kod> (adresGit buradan çağırır)
function ulkeAdres(h){
  const m=h.match(/^ulke(?:\/([a-z]{2}))?$/i); if(!m) return false;
  const k=(m[1]||'').toLowerCase(), x=ULKE_HAZIR.find(u=>u.kod===k);
  if(x&&x.pid!==SABLON.pid) return ulkeGec(k,'ulke/'+k);
  git(IP?'pano':'ana',null);
  if(!IP){ ui.sheet='ulke'; ui.fx.sheet=1; ciz(); } /* IQPark kalıbında ülke kutusu yalnız girişte */
  return true;
}
function ulkeOlay(act,id){
  if(act==='ulkesec'){ ui.sheet=ui.sheet==='ulke'?null:'ulke'; ui.fx.sheet=1; ciz(); return true; }
  if(act==='ulkekitasec'){ ui.sheet=ui.sheet==='kita'?null:'kita'; ui.fx.sheet=1; ciz(); return true; }
  if(act==='ulkekita'){ ui.ulKita=id; ui.sheet='ulke'; ui.fx.sheet=1; ciz(); return true; }
  if(act==='ulke'){ ulkeGec(id); return true; }
  return false;
}

// Ülke renk teması (fabriq 2026-12-31: "ülke seçilince tüm platform rengi değişmeli"; "çıkan renkler o kadar kötü ki").
// Hazır renk aileleri: her biri koyu kabukta denenmiş, göz yormayan bir ton. Ülke bayrağına en yakın aileyi alır.
// Dönüşüm OKLCH'ta yapılır: lacivert kabuğun açıklığı aynen kalır, yalnız tonu ve doygunluğu aileninkine geçer (HSL'deki gibi kahverengi/çamur çıkmaz).
// Değişmeyenler: marka turuncusu (--ipa) ve durum renkleri (tamam yeşil, sürüyor turuncu, başlanabilir mavi, risk kırmızı), belgeler (.paper), logo.
const PALET={ // Her ülkenin meşhur rengi, açık zeminde (fabriq 2027-01-01: "her ülkede meşhur olan güzel bir renk vardır"; "beyaz buza yakın, açık renkler, dijital görünümü bozmadan").
  // h = rengin tonu, c = zemindeki yoğunluk. Kırmızı ve yeşil yok: onlar durum rengi.
  tr:{h:195,c:.045,ad:'Turkuaz'},              // türkuaz taşı adını Türklerden alır
  kz:{h:220,c:.045,ad:'Kazak gök mavisi'},     // bayraktaki gök
  kg:{h:85, c:.014,ad:'Ak kalpak beyazı'},     // keçe ak kalpak
  az:{h:226,c:.035,ad:'Hazar mavisi'},
  mn:{h:236,c:.05, ad:'Hadak mavisi'},         // Moğol ipek hadak, "sonsuz gök"
  id:{h:65, c:.035,ad:'Batik sogası'},         // batiğin toprak rengi
  sa:{h:80, c:.04, ad:'Necd kumu'},
  ng:{h:278,c:.04, ad:'Adire çividi'},         // Yoruba çivit boyası
  gh:{h:90, c:.045,ad:'Kente altını'},         // kente kumaşı
  ci:{h:95, c:.02, ad:'Fildişi'},              // ülkenin adı
  iq:{h:264,c:.045,ad:'Babil mavisi'},         // İştar kapısı sırlı tuğlaları
  eg:{h:244,c:.05, ad:'Mısır mavisi'},         // eski Mısır boya pigmenti
  rw:{h:230,c:.04, ad:'Ruanda gök mavisi'},
  qa:{h:285,c:.012,ad:'İnci'},                 // inci avcılığı geleneği
  tn:{h:248,c:.05, ad:'Sidi Bou Said mavisi'}, // beyaz-mavi kıyı kasabası
  al:{h:208,c:.045,ad:'İyon denizi mavisi'},
  ge:{h:70, c:.04, ad:'Batum çayı'},           // Acara çay bahçeleri
  ye:{h:60, c:.035,ad:'Moka'},                 // kahve adını Yemen'in Moka limanından alır
  ly:{h:78, c:.035,ad:'Sahra kumu'},
  sd:{h:214,c:.04, ad:'Nil mavisi'}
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
  // Kabuk = html.ip/html.dj/:root.dj/.dj/.ip-/.ul- kuralları. Dijital düzen aynı kalır, yalnız açıklık tersine döner:
  // koyu lacivert zeminler ülkenin açık tonuna (buz, şeftali, lavanta…), açık yazılar koyuya geçer. Marka turuncusu ve durum renkleri değişmez.
  const don=(r,g,b)=>{ const [L,C,H]=lch(r,g,b); if(L<.04) return null; // siyah gölgeler kalır
    const kabuk=(H>=200&&H<=290&&C<.13)||C<.02;
    if(!kabuk){ if(L>.8&&C>=.02) return rgb(L-.42,C,H); return null; } // koyu zemin için açık yazılmış durum renkleri koyulaşır
    let Y; if(L<=.35) Y=.99-.35*Math.max(0,L-.12); else if(L<.65) Y=.91-(L-.35)/.3*.36; else Y=.55-(L-.65)/.35*.37;
    const c=Y>.8?t.c:Y>.5?Math.min(C,.07):Math.min(C,.055);
    let n=rgb(Y,c,Y>.5?t.h:(t.h+360*0)%360), k=c; for(let i=0;i<6&&n.some(v=>v===0||v===255)&&Y<.97;i++){ k*=.8; n=rgb(Y,k,t.h); } return n; };
  const hex=v=>v.map(x=>x.toString(16).padStart(2,'0')).join('');
  const guclu=css=>[...css.matchAll(/background[^;]*/gi)].some(d=>/var\(--ipa\)/.test(d[0])||[...d[0].matchAll(/#([0-9a-f]{6})\b|rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/gi)].some(m=>{ const v=m[1]?[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16)):[+m[2],+m[3],+m[4]]; return (m[5]===undefined||+m[5]>.6)&&lch(...v)[1]>.12; }));
  const renk=css0=>{ let css=css0.replace(/#([0-9a-f])([0-9a-f])([0-9a-f])\b/gi,'#$1$1$2$2$3$3'); const koru=guclu(css); // renkli (turuncu/durum) zemin üstündeki beyaz yazı beyaz kalır
    if(koru) css=css.replace(/#ffffff\b/gi,'§B§'); return renk2(css).replace(/§B§/g,'#ffffff'); };
  const renk2=css=>css.replace(/#([0-9a-f]{6})\b/gi,(m,x)=>{ const n=don(parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4),16)); return n?'#'+hex(n):m; })
    .replace(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g,(m,a,b2,c)=>{ const n=don(+a,+b2,+c); return n?m.replace(/\d+,\s*\d+,\s*\d+/,n.join(',')):m; });
  document.querySelectorAll('style').forEach(st=>{ const s=st.textContent;
    const y=s.replace(/([^{}]+)\{([^{}]*)\}/g,(m,sel,g)=>/html\.(ip|dj)|:root\.dj|\.dj[\s.:,]|\.ip-|\.ul-|\.isl2-|\.sh-/.test(sel)&&!/\.paper|\.ip-pl|logo|\.ul-kb|\.gi-/.test(sel)?sel+'{'+renk(g)+'}':m);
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
.ul-ks{display:flex;gap:var(--s-2);flex-wrap:wrap}
.ul-kb{display:inline-flex;align-items:center;gap:var(--s-3);min-width:220px;min-height:52px;padding:0 var(--s-4);border-radius:var(--r);border:1.5px solid var(--ipb);background:rgba(16,41,74,.72);color:#eaf4fb;text-align:left}
.ul-kb:hover{border-color:rgba(var(--ipa2),.6)}.ul-kb>svg.i:first-child{width:var(--ic-2);height:var(--ic-2);color:var(--ipa)}
.ul-kb .ul-b{width:30px;height:22px;border-radius:3px}.ul-kb span{flex:1;display:flex;flex-direction:column;line-height:1.2}
.ul-kb small{font-size:var(--fs-1);color:#a9c4dc}.ul-kb b{font-size:var(--fs-4);color:#fff;font-weight:600;white-space:nowrap}
.ul-kb>svg.i:last-child{width:var(--ic-1);height:var(--ic-1);color:#a9c4dc;transform:rotate(90deg)}
.ul-r .ul-n{font-size:var(--fs-1);color:#9fc0da}.ul-r>svg.i:first-child{width:var(--ic-1);height:var(--ic-1);color:#9fc0da;stroke-width:2}
.ul-dd{position:fixed;z-index:70;min-width:200px;max-height:70vh;overflow:auto;padding:var(--s-1);background:#0e2440;border:1px solid rgba(120,180,230,.22);border-radius:var(--r-s);box-shadow:0 10px 28px rgba(0,0,0,.38)}
.ul-r{display:flex;align-items:center;gap:var(--s-2);width:100%;min-height:32px;padding:0 var(--s-2);border-radius:var(--r-s);text-align:left;color:#e3eef8;font-size:var(--fs-2)}
.ul-r:hover{background:rgba(120,180,230,.12)}.ul-r.on{color:#ff9a52;font-weight:600}
.ul-r .ul-b{width:20px;height:15px;border-radius:2px}.ul-r .nm{flex:1;white-space:nowrap}.ul-r>svg.i{width:var(--ic-1);height:var(--ic-1);stroke-width:2.6}
`; document.head.appendChild(st); })();
ulkeTema();
