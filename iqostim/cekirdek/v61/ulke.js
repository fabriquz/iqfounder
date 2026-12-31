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
   tema: ton = koyu kabuğun yeni rengi (derece, 0 kırmızı, 120 yeşil, 200 mavi), doy = doygunluk çarpanı, vurgu = seçili aşama, çerçeve başlıkları vb.
   mevzuat: resmî mevzuat sitesi; profil hazırlanırken o ülkenin kaynağından yazılır (boşsa kutuda gösterilmez). */
const ULKE_LISTE=[
 {kod:'uz',ad:'Özbekistan',pid:'UZD',renk:['#0099b5','#ffffff','#1eb53a'],mevzuat:'lex.uz',tema:null}, // platformun kendi lacivert-turuncu görünümü
 {kod:'tr',ad:'Türkiye',pid:'TR',renk:['#e30a17'],mevzuat:'mevzuat.gov.tr',tema:{ton:356,doy:.9,vurgu:'#ff7a80'}},
 {kod:'kg',ad:'Kırgızistan',pid:'KG',renk:['#e8112d','#ffef00','#e8112d'],mevzuat:'cbd.minjust.gov.kg',tema:{ton:352,doy:.85,vurgu:'#ffd84d'}},
 {kod:'ci',ad:'Fildişi Sahili',pid:'CI',renk:['#f77f00','#ffffff','#009e60'],tema:{ton:150,doy:.8,vurgu:'#ffa040'}},
 {kod:'az',ad:'Azerbaycan',pid:'AZ',renk:['#00b5e2','#ef3340','#509e2f'],mevzuat:'e-qanun.az',tema:{ton:193,doy:.95,vurgu:'#ff6f7a'}},
 {kod:'gh',ad:'Gana',pid:'GH',renk:['#ce1126','#fcd116','#006b3f'],tema:{ton:148,doy:.8,vurgu:'#fcd116'}},
 {kod:'iq',ad:'Irak',pid:'IQ',renk:['#ce1126','#ffffff','#000000'],tema:{ton:358,doy:.5,vurgu:'#ff6b6b'}},
 {kod:'eg',ad:'Mısır',pid:'EG',renk:['#ce1126','#ffffff','#000000'],tema:{ton:28,doy:.45,vurgu:'#e0b84a'}},
 {kod:'rw',ad:'Ruanda',pid:'RW',renk:['#20603d','#fad201','#00a1de'],tema:{ton:200,doy:.9,vurgu:'#fad201'}},
 {kod:'mn',ad:'Moğolistan',pid:'MN',renk:['#c4272f','#015197','#c4272f'],mevzuat:'legalinfo.mn',tema:{ton:350,doy:.8,vurgu:'#f9cf02'}},
 {kod:'id',ad:'Endonezya',pid:'ID',renk:['#ff0000','#ffffff'],mevzuat:'peraturan.go.id',tema:{ton:0,doy:.85,vurgu:'#ff8a8a'}},
 {kod:'sa',ad:'Suudi Arabistan',pid:'SA',renk:['#006c35'],tema:{ton:150,doy:.9,vurgu:'#7fe0a6'}},
 {kod:'ng',ad:'Nijerya',pid:'NG',renk:['#008751','#ffffff','#008751'],tema:{ton:145,doy:.85,vurgu:'#a6ecc0'}},
 {kod:'ge',ad:'Acara (Gürcistan)',pid:'GE',renk:['#ffffff','#ff0000','#ffffff'],tema:{ton:356,doy:.6,vurgu:'#ff5a64'}},
 {kod:'kz',ad:'Kazakistan',pid:'KZ',renk:['#00afca','#fec50c','#00afca'],mevzuat:'adilet.zan.kz',tema:{ton:190,doy:.95,vurgu:'#fec50c'}},
 {kod:'tn',ad:'Tunus',pid:'TN',renk:['#e70013','#ffffff','#e70013'],tema:{ton:357,doy:.9,vurgu:'#ff8080'}},
 {kod:'qa',ad:'Katar',pid:'QA',renk:['#ffffff','#8a1538','#8a1538'],tema:{ton:340,doy:.7,vurgu:'#e8a0b8'}},
 {kod:'al',ad:'Arnavutluk',pid:'AL',renk:['#e41e20','#000000','#e41e20'],tema:{ton:0,doy:.75,vurgu:'#ff6060'}},
 {kod:'so',ad:'Somali',pid:'SO',renk:['#4189dd','#ffffff','#4189dd'],tema:{ton:207,doy:1.1,vurgu:'#ffffff'}},
 {kod:'ly',ad:'Libya',pid:'LY',renk:['#e70013','#000000','#239e46'],tema:{ton:140,doy:.6,vurgu:'#ff6464'}},
 {kod:'sd',ad:'Sudan',pid:'SD',renk:['#d21034','#ffffff','#000000','#007229'],tema:{ton:140,doy:.6,vurgu:'#ff6b6b'}},
 {kod:'ye',ad:'Yemen',pid:'YE',renk:['#ce1126','#ffffff','#000000'],tema:{ton:0,doy:.5,vurgu:'#ff7070'}},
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
  const H=akHatlar(), su=ulkeSimdi();
  const hz=ULKE_HAZIR.map(x=>{ const s=ulkeSay(x.pid), on=x.pid===su.pid;
    return `<button class="ul-r ${on?'on':''}" data-act="ulke" data-id="${x.kod}" aria-pressed="${on}">${bayrak(x.kod,'bk')}
      <span class="nm"><b>${esc(x.ad)}</b><small><span>${s.a}</span> <span>adım</span> · <span>${s.k}</span> <span>onay noktası</span></small>
      ${x.mevzuat?`<small class="ul-mv">${ic('book')}<span>Mevzuat kaynağı:</span><span data-noc>${x.mevzuat}</span></small>`:''}</span>${on?`<span class="ul-ok">${ic('check')}</span>`:''}</button>`; }).join('');
  const ot=ULKE_LISTE.filter(x=>!ULKE_HAZIR.includes(x)).map(x=>{ const v=ULKELER.find(z=>z.ad===x.ad), r=v?((v.kv[2]||[])[1]||''):'', yr=/^(Yüksek|Çok yüksek|Yasak)/.test(r);
    return `<div class="ul-o" title="Profil hazırlanıyor">${bayrak(ULKE_KOD[x.ad])}<span class="t">${esc(x.ad)}</span>${yr?`<span class="ul-rk" title="Yüksek risk">${ic('alert')}</span>`:''}</div>`; }).join('');
  return `<div class="scrim ul-scr" data-act="kapat"></div><div class="sheet ul-sh ${ui.fx.sheet?'fx':''}" role="dialog" aria-label="Platform hangi ülke için çalışıyor?">
    <header class="ul-hd"><b>Platform hangi ülke için çalışıyor?</b><button class="x" data-act="kapat" aria-label="Kapat">${ic('x')}</button></header>
    <h3>Adım profili hazır</h3>${hz}
    <h3>OSTİM’in görüştüğü öteki ülkeler <span class="ul-n">${ULKE_LISTE.length-ULKE_HAZIR.length}</span></h3><div class="ul-og">${ot}</div>
    <p class="ul-nt">${ic('alert')}<span>Bu ülkelerin adım profili hazır olunca seçilebilir.</span></p></div>`;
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

// Ülke renk teması (fabriq 2026-12-31: "ülke seçilince tüm platform rengi değişmeli").
// Koyu kabuğun (html.ip, html.dj, .ip-, .ul- kuralları) lacivert zemin, çizgi ve açık yazı tonları ülkenin tonuna döndürülür, vurgu rengi (--ipa) ülkenin vurgusu olur.
// Durum renkleri (tamam yeşil, sürüyor turuncu, başlanabilir mavi, risk kırmızı), belgeler (.paper) ve logo değişmez.
function ulkeTema(){
  const t=ulkeSimdi().tema; if(!t) return;
  const hsl=(r,g,b)=>{ r/=255; g/=255; b/=255; const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2; let h=0,s=0;
      if(mx!==mn){ const d=mx-mn; s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4); h*=60; } return [h,s,l]; };
  const rgb=(h,s,l)=>{ const k=n=>(n+h/30)%12, a=s*Math.min(l,1-l), f=n=>Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1)))); return [f(0),f(8),f(4)]; };
  const don=(r,g,b)=>{ const [h,s,l]=hsl(r,g,b); if(h<195||h>232||s<.12||(l>=.32&&l<=.6)) return null; return rgb(t.ton,Math.min(1,s*t.doy),l); };
  const hex=v=>v.map(x=>x.toString(16).padStart(2,'0')).join('');
  const renk=css=>css.replace(/#([0-9a-f]{6})\b/gi,(m,x)=>{ const n=don(parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4),16)); return n?'#'+hex(n):m; })
    .replace(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g,(m,a,b2,c)=>{ const n=don(+a,+b2,+c); return n?m.replace(/\d+,\s*\d+,\s*\d+/,n.join(',')):m; });
  document.querySelectorAll('style').forEach(st=>{ const s=st.textContent;
    const y=s.replace(/([^{}]+)\{([^{}]*)\}/g,(m,sel,g)=>/html\.(ip|dj)|\.ip-|\.ul-/.test(sel)&&!/\.paper/.test(sel)?sel+'{'+renk(g)+'}':m);
    if(y!==s) st.textContent=y; });
  const v=t.vurgu, n=[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)), r=document.documentElement;
  const st=document.createElement('style'); st.textContent=`html.ip{--ipa:${v}!important;--ipa2:${n.join(',')}!important}`; document.head.appendChild(st);
}
// Geçişten sonra kısa bildirim: hangi ülkenin profili, kaç adım
setTimeout(()=>{ let k=''; try{ k=sessionStorage.getItem('ul-yeni')||''; sessionStorage.removeItem('ul-yeni'); }catch(e){} const u=ULKE_HAZIR.find(z=>z.kod===k); if(!u) return; const s=ulkeSay(u.pid); toast(`${u.ad} · ${s.a} adım · ${s.k} onay noktası`); },400);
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
.ul-scr{z-index:69}
.sheet.ul-sh{z-index:70;width:min(520px,calc(100% - 32px));max-height:84vh;padding-bottom:var(--s-2)}
.ul-hd{display:flex;align-items:center;gap:var(--s-2);padding:var(--s-3) var(--s-3) var(--s-1)}.ul-hd b{flex:1;font-size:var(--fs-4);font-weight:700}
.ul-hd .x{display:grid;place-items:center;width:32px;height:32px;border-radius:var(--r-s);color:var(--muted)}.ul-hd .x:hover{background:rgba(120,180,230,.12)}
.ul-sh h3{display:flex;align-items:center;gap:var(--s-2)}.ul-n{font-size:var(--fs-1);letter-spacing:0;padding:0 var(--s-2);border-radius:999px;background:rgba(120,180,230,.14);color:var(--muted)}
.ul-r{display:flex;align-items:flex-start;gap:var(--s-3);width:calc(100% - 2*var(--s-2));margin:0 var(--s-2) var(--s-2);padding:var(--s-3);border:1px solid rgba(120,180,230,.2);border-radius:var(--r);text-align:left;background:rgba(120,180,230,.04)}
.ul-r:hover{border-color:rgba(255,154,82,.55)}.ul-r.on{border-color:#ff9a52;background:rgba(255,154,82,.1)}
.ul-r .nm{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--s-1)}.ul-r .nm b{font-size:var(--fs-4)}.ul-r .nm small{font-size:var(--fs-1);color:var(--muted)}
.ul-hs{display:flex;flex-wrap:wrap;gap:var(--s-1)}
.ul-hs i{font-style:normal;display:inline-flex;align-items:center;gap:3px;padding:1px var(--s-2) 1px 2px;border-radius:999px;font-size:var(--fs-1);font-weight:600;background:color-mix(in srgb,var(--hc) 16%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--hc) 45%,transparent)}
.ul-hs em{font-style:normal;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--hc);color:#fff;font-size:11px}
.ul-mv{display:flex;align-items:center;gap:var(--s-1)}.ul-mv svg.i{width:var(--ic-1);height:var(--ic-1)}
.ul-ok{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#ff9a52;color:#06172c;flex:none}.ul-ok svg.i{width:var(--ic-1);height:var(--ic-1);stroke-width:2.6}
.ul-og{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-1);padding:0 var(--s-2)}
.ul-o{display:flex;align-items:center;gap:var(--s-2);min-height:36px;padding:var(--s-1) var(--s-2);border-radius:var(--r-s);color:var(--muted);opacity:.78;cursor:default}
.ul-o .ul-b{filter:grayscale(.55)}.ul-o .t{flex:1;min-width:0;font-size:var(--fs-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ul-rk{display:grid;place-items:center;color:#f2a33a}.ul-rk svg.i{width:var(--ic-1);height:var(--ic-1)}
.ul-nt{display:flex;align-items:center;gap:var(--s-2);margin:var(--s-2) var(--s-3) 0;font-size:var(--fs-1);color:var(--muted)}.ul-nt svg.i{width:var(--ic-1);height:var(--ic-1);flex:none}
`; document.head.appendChild(st); })();
ulkeTema();
