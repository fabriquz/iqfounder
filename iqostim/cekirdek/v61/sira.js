/* ---------- Sıra numaraları ve yol haritası (deneme, 2026-12-31) ----------
   İç kimlikler (A12, D15, Ö13…) DEĞİŞMEZ: kayıt, mevzuat bağı, evrak, sayaç ve IQIndustry olayları onlarla çalışır.
   Ekranda her aşamada yapılış sırasına göre A1, A2, A3…; kapılar "onay noktası" adıyla, aşama harfiyle ve aşama içinde
   baştan sayılarak görünür: A · Onay 1, A · Onay 2, B · Onay 1… (fabriq 2026-12-31: K1–K13 ayrı aşama sanılıyordu).
   Çeviri gibi, çizimden sonra ekrandaki metinde iç kimlik görünen numaraya çevrilir (noCevir). */
const NO={}, NO_IC={};
(function(){
  const pos={}; SABLON.sira.forEach((id,i)=>pos[id]=i);
  const kat=id=>MOTOR.KAPI_KAT.findIndex(k=>k.id===id);
  // Kapı, son önkoşul adımından hemen sonra gelir; kapılar bu yapılış sırasına dizilir (Kapı hattı ve listeler de bu sırada).
  SABLON.kapilar.forEach(k=>{ k.pos=k.onkosul.length?Math.max(...k.onkosul.map(p=>pos[p]!==undefined?pos[p]:-1))+.5:-.5; });
  SABLON.kapilar.sort((a,b)=>a.pos-b.pos||kat(a.id)-kat(b.id));
  const hs={}; SABLON.kapilar.forEach((k,i)=>{ k.sira=i+1; hs[k.hat]=(hs[k.hat]||0)+1; k.hno=hs[k.hat]; k.no=k.hat+'·'+k.hno; });
  SABLON.hatlar.forEach(h=>SABLON.adimlar.filter(a=>a.hat===h.id).forEach((a,i)=>{ a.no=h.id+(i+1); }));
  SABLON.adimlar.forEach(n=>{ NO[n.id]=n.no; NO_IC[n.no]=n.id; });
  SABLON.kapilar.forEach(k=>{ NO[k.id]=k; });
})();
const ONAY={tr:'Onay',uz:'Tasdiq',ru:'Утверждение',en:'Approval'};
const noKisa=id=>{ const k=KAPI[id]; return k?`${ONAY[ui.dil]||ONAY.tr} ${k.hno}`:(NO[id]||id); }; // aşama içinde: "Onay 1"
// Onay noktası adım gibi listelenmez: onu tamamlayan adımın satırında mühür olarak durur.
const kapiAdim=aId=>SABLON.kapilar.filter(k=>k.sonra===aId);
function muhur(k){ const st=S.kapi[k.id].d, ok=st==='gecildi'; return `<span class="muhur d-${st} ${ok?'ok':''}" data-nono title="Onay noktası · ${esc(k.ad)} · ${AD[st]||''}">${ic(ok?'check':'gate')}${esc(k.ad)}</span>`; }
const no=id=>{ const k=KAPI[id]; return k?`${k.hat} · ${noKisa(id)}`:(NO[id]||id); };             // tam: "A · Onay 1"
const noAd=id=>{ const n=dugum(id); return n?`${no(id)} (${tx(n.ad)})`:id; };
// Kapının doğrudan bağlı olduğu kapılar: önkoşul zinciri geriye yürünür, ilk rastlanan kapıda durulur; dolaylı olanlar atılır.
const NO_ONCE={}, NO_SONRA={};
(function(){
  const ust={}, KS=new Set(SABLON.kapilar.map(k=>k.id)); const N=id=>SABLON.adimlar.find(a=>a.id===id)||SABLON.kapilar.find(k=>k.id===id);
  SABLON.kapilar.forEach(k=>{ const out=new Set(), seen=new Set();
    (function g(id){ for(const p of (N(id)||{onkosul:[]}).onkosul){ if(seen.has(p)) continue; seen.add(p); if(KS.has(p)) out.add(p); else g(p); } })(k.id);
    ust[k.id]=out; });
  const atasi=(a,b,s=new Set())=>{ for(const x of ust[a]){ if(x===b) return true; if(!s.has(x)){ s.add(x); if(atasi(x,b,s)) return true; } } return false; };
  const sir=l=>l.sort((a,b)=>SABLON.kapilar.findIndex(k=>k.id===a)-SABLON.kapilar.findIndex(k=>k.id===b));
  SABLON.kapilar.forEach(k=>{ const l=[...ust[k.id]]; NO_ONCE[k.id]=sir(l.filter(x=>!l.some(y=>y!==x&&atasi(y,x)))); });
  SABLON.kapilar.forEach(k=>{ NO_SONRA[k.id]=[]; });
  SABLON.kapilar.forEach(k=>NO_ONCE[k.id].forEach(p=>NO_SONRA[p].push(k.id)));
})();
// Ekrandaki metinde iç kimliği numarayla değiştirir. Yalnız bu kurulumda açık adım ve kapılar çevrilir (ör. "A4 kâğıt" dokunulmaz).
const NO_RE=/(^|[^0-9A-Za-zÀ-ɏ])(Ö\d{1,2}|[A-G]\d{1,2}|[A-H][A-Z]{2,3}\d{1,2})(?![0-9A-Za-zÀ-ɏ])/g;
// Türkçe ekranda "kapı" sözcüğü "onay noktası" olur (kaynak metin ve çeviri anahtarları değişmez).
const KAPI_SOZ={'':'onay noktası',lar:'onay noktaları','ları':'onay noktaları','ların':'onay noktalarının',dan:'onay noktasından','sı':'onay noktası','sına':'onay noktasına','sını':'onay noktasını','yı':'onay noktasını',ya:'onay noktasına','nın':'onay noktasının',da:'onay noktasında',ysa:'onay noktasıysa'};
const KAPI_RE=/(^|[^A-Za-zçğıöşüÇĞİÖŞÜ])([Kk])apı(ların|ları|lar|dan|sına|sını|sı|yı|ya|nın|da|ysa)?(?![A-Za-zçğıöşü])/g;
const noSoz=s=>s.replace(KAPI_RE,(m,p,K,e)=>{ const v=KAPI_SOZ[e||'']; return p+(K==='K'?v[0].toUpperCase()+v.slice(1):v); }).replace(/(· Onay \d+) onay noktası(?=[\s.,:]|$)/g,'$1');
const noT=(s,yalnizSoz)=>{ let v=String(s); if(!yalnizSoz) v=v.replace(NO_RE,(m,p,id)=>NO[id]?p+no(id):m); return ui.dil==='tr'?noSoz(v):v; };
const NO_SEEN=new WeakMap(), NO_AT=new WeakMap();
function noCevir(root){
  if(!root) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{ const p=n.parentElement; return !p||p.closest('script,style,pre,code,textarea')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT; }});
  let n; while(n=w.nextNode()){ const v=n.nodeValue; if(NO_SEEN.get(n)===v) continue; const y=noT(v,!!n.parentElement.closest('[data-nono]')); if(y!==v) n.nodeValue=y; NO_SEEN.set(n,y); }
  const els=root.querySelectorAll?root.querySelectorAll('[title],[aria-label]'):[];
  els.forEach(e=>{ const m=NO_AT.get(e)||{}, ys=!!e.closest('[data-nono]');
    for(const a of ['title','aria-label']){ const v=e.getAttribute(a); if(!v||m[a]===v) continue; const y=noT(v,ys); if(y!==v) e.setAttribute(a,y); m[a]=y; }
    NO_AT.set(e,m); });
}
// Çizim dışında değişen yerler (bildirim, sayaç, canlı akış) için gözcü.
new MutationObserver(ms=>{ const s=new Set(); ms.forEach(m=>{ if(m.type==='characterData') s.add(m.target.parentNode); else m.addedNodes.forEach(x=>s.add(x.nodeType===3?x.parentNode:x)); });
  s.forEach(x=>{ if(x&&x.isConnected) noCevir(x); }); }).observe(document.documentElement,{childList:true,subtree:true,characterData:true});

Object.assign(DIL,{
 'Yol haritası':['Yo‘l xaritasi','Дорожная карта','Roadmap'],
 'Kurulum 13 onay noktasından geçer. Adımlar her aşamada yapılış sırasıyla numaralı (A1, A2…); onay noktaları da aşamasının harfini taşır (A · Onay 1, A · Onay 2…).':['Tashkil etish 13 tasdiq nuqtasidan o‘tadi. Qadamlar har qismda bajarilish tartibida raqamlangan (A1, A2…); tasdiq nuqtalari ham o‘z qismi harfini oladi (A · Tasdiq 1, A · Tasdiq 2…).','Создание проходит 13 точек утверждения. Шаги в каждом разделе пронумерованы по порядку (A1, A2…); точки утверждения несут букву своего раздела (A · Утверждение 1…).','The setup passes 13 approval points. Steps are numbered in order within each section (A1, A2…); approval points carry their section letter (A · Approval 1…).'],
 'Onay noktası':['Tasdiq nuqtasi','Точка утверждения','Approval point'],'Onay noktaları':['Tasdiq nuqtalari','Точки утверждения','Approval points'],
 'Önce geçilmesi gereken':['Avval o‘tilishi kerak','Сначала нужно пройти','Must be passed first'],'Geçilince açtığı':['O‘tilgach ochadi','После прохождения открывает','Opens when passed'],
 'Yok, ilk onay noktası':['Yo‘q, birinchi tasdiq nuqtasi','Нет, первая точка утверждения','None, first approval point'],'Önce geçilmesi gereken onay noktası':['Avval o‘tilishi kerak bo‘lgan tasdiq nuqtasi','Сначала нужно пройти точку утверждения','Approval point to pass first'],'Geçilince açtığı onay noktası':['O‘tilgach ochiladigan tasdiq nuqtasi','Открывает точку утверждения','Opens approval point'],'Geçilince açılan adımlar':['O‘tilgach ochiladigan qadamlar','Открывает шаги','Steps it opens'],
 'Bu onay noktasına kadar yapılan adımlar':['Shu tasdiq nuqtasigacha bajariladigan qadamlar','Шаги до этой точки утверждения','Steps up to this approval point'],
 'Son onay noktasından sonra':['Oxirgi tasdiq nuqtasidan keyin','После последней точки утверждения','After the last approval point'],'İşletime devir':['Foydalanishga topshirish','Передача в эксплуатацию','Handover to operation'],
 'bekleniyor':['kutilmoqda','ожидается','waiting'],'geçildi':['o‘tildi','пройдена','passed'],'Önce':['Avval','Сначала','First'],'Onay makamı':['Tasdiqlovchi organ','Утверждающий орган','Approving authority'],
 'Yedi aşama sırayla ilerler. Her aşamada adımlar (A1, A2…) ve o aşamanın onay noktaları (Onay 1, Onay 2…) yapılış sırasıyla durur.':['Yetti qism ketma-ket boradi. Har qismda qadamlar (A1, A2…) va shu qismning tasdiq nuqtalari (Tasdiq 1, Tasdiq 2…) bajarilish tartibida turadi.','Семь разделов идут по порядку. В каждом разделе шаги (A1, A2…) и точки утверждения этого раздела (Утверждение 1…) стоят в порядке выполнения.','Seven sections run in order. In each section the steps (A1, A2…) and that section’s approval points (Approval 1…) stand in the order they are done.'],'aşaması':['qismi','раздел','section'],'onay':['tasdiq','утв.','approvals'],'onay noktası geçildi':['tasdiq nuqtasi o‘tildi','точек утверждения пройдено','approval points passed'],'Bölge türü seçimi: SEZ veya sanayi bölgesi':['Hudud turini tanlash: EIZ yoki sanoat zonasi','Выбор типа зоны: СЭЗ или промышленная зона','Zone type choice: SEZ or industrial zone'],'Bölge türü seçimi notu (kuran makam, yetkili organ, arazi usulü)':['Hudud turini tanlash eslatmasi (tashkil etuvchi organ, vakolatli organ, yer tartibi)','Записка о выборе типа зоны (учредитель, уполномоченный орган, порядок земли)','Zone type choice note (founding body, authorised body, land procedure)'],'Heyet kararı ve bölge türü seçimi notu':['Kengash qarori va hudud turini tanlash eslatmasi','Решение совета и записка о выборе типа зоны','Board decision and zone type choice note'],
 'Yedi aşama sırayla ilerler. Her aşamada adımlar yapılış sırasıyla numaralı (A1, A2…); onay noktası, onu tamamlayan adımın altında mühür olarak durur.':['Yetti qism ketma-ket boradi. Har qismda qadamlar bajarilish tartibida raqamlangan (A1, A2…); tasdiq nuqtasi uni yakunlovchi qadam ostida muhr sifatida turadi.','Семь разделов идут по порядку. Шаги в каждом разделе пронумерованы (A1, A2…); точка утверждения стоит печатью под шагом, который её завершает.','Seven sections run in order. Steps are numbered in order within each section (A1, A2…); an approval point sits as a seal under the step that completes it.'],
 'Seçilen bölge türü (SEZ veya sanayi bölgesi); kuran makam; yetkili organ; arazi tahsis usulü; gerekçe':['Tanlangan hudud turi (MIZ yoki sanoat zonasi); tashkil etuvchi organ; vakolatli organ; yer ajratish tartibi; asos','Выбранный тип зоны (СЭЗ или промышленная зона); учреждающий орган; уполномоченный орган; порядок выделения земли; обоснование','Chosen zone type (SEZ or industrial zone); founding body; authorised body; land allocation procedure; justification'],'Heyet kararı; seçilen bölge türü; tarih':['Kengash qarori; tanlangan hudud turi; sana','Решение совета; выбранный тип зоны; дата','Board decision; chosen zone type; date'],'Bölge türünü araziye göre seç':['Hudud turini yerga qarab tanlash','Выбрать тип зоны по земле','Choose the zone type by the land'],
 'Aşamasında geçilir':['Qismida o‘tiladi','Проходится в разделе','Passed in section'],'Yapılış sırası':['Bajarilish tartibi','Порядок выполнения','Order of work']
});

// Onay noktaları kendi aşamasında kalır: aynı aşamadaki "Onay 1", başka aşamadaki ise yalnız "D aşaması" diye anılır.
const sayfaHat=()=>/^hat-/.test(ui.sayfa)?ui.sayfa.slice(4).toUpperCase():null;
function bagAd(id,hat){ const k=KAPI[id]; if(!k) return id; if(!hat) return no(id); return k.hat===hat?noKisa(id):`${k.hat} aşaması`; }
// Bir listeyi aşamaya göre sadeleştirir: aynı aşamadaki onaylar tek tek, başka aşamalar harfiyle bir kez.
function bagGrup(L,hat){ const out=[], seen={};
  L.forEach(id=>{ const k=KAPI[id];
    if(!k||k.hat===hat){ out.push({id,ad:k?noKisa(id):id,ok:bitti(id),hat:k?k.hat:null,tek:true}); return; }
    if(!seen[k.hat]){ seen[k.hat]={id,ad:`${k.hat} aşaması`,ok:true,hat:k.hat,ids:[]}; out.push(seen[k.hat]); }
    seen[k.hat].ids.push(id); if(!bitti(id)) seen[k.hat].ok=false; });
  return out; }
// Onay noktası satırındaki bağ: "Önce: Onay 1 geçildi, D aşaması bekleniyor"
function kapiBag(k){ const G=bagGrup(NO_ONCE[k.id],k.hat); if(!G.length) return '';
  return `<span class="kbag" data-nono>${ic('gate')}Önce: ${G.map(g=>`<b class="${g.ok?'ok':''}">${g.ad}${g.tek&&KAPI[g.id]?` (${esc(KAPI[g.id].ad)})`:''} ${g.ok?'geçildi':'bekleniyor'}</b>`).join(', ')}</span>`; }
// Bağ düğmeleri (açık satırda): aynı aşamadaki onay noktasına gider; başka aşama düğmesi o aşamanın sayfasını açar.
function bagDugme(L,hat){ return bagGrup(L,hat).map(g=>g.tek?ref(g.id)
  :`<button class="ref ${g.ok?'ok':'no'}" data-act="sayfa" data-id="hat-${g.hat.toLowerCase()}" data-nono title="${g.ids.map(x=>esc(KAPI[x].ad)).join(', ')}">${ic(g.ok?'check':'lock')}${g.ad}</button>`).join(''); }

/* Yol haritası: sekiz aşama sırayla; her aşamada adımlar ve o aşamanın onay noktaları yapılış sırasıyla.
   Başka aşamaya bağlı onay noktasında yalnız "Önce: D aşaması" yazar. */
const yhDurum=id=>{ const d=KAPI[id]?S.kapi[id].d:(HAT[ADIM[id].hat].aktif||bitti(id)?S.adim[id].d:'plan'); return ipDurumR[DGRUP[d]||'kilit']||'k'; };
const hcol=h=>AKH[h]||'#5b6a64';
function yolSayfa(){
  const H=akHatlar(), K=SABLON.kapilar, gec=K.filter(k=>bitti(k.id)).length, si=ipSimdi();
  const hs=h=>{ const a=h.it.filter(z=>z.a), o=h.it.filter(z=>z.k); return {ab:a.filter(z=>bitti(z.id)).length,am:a.length,ob:o.filter(z=>bitti(z.id)).length,om:o.length}; };
  const ust=`<div class="yh-hat">${H.map(h=>{ const x=hs(h), p=x.am?x.ab/x.am:0, g=x.ab===x.am&&x.ob===x.om?'t':si&&si.h.id===h.id?'d':x.ab?'a':'k';
    return `<button class="yh-h s-${g}" data-act="yhgit" data-id="${h.id}" style="--hc:${hcol(h.id)};--p:${Math.round(p*100)}"><span class="o"><b>${h.id}</b></span><span class="l"><strong>${esc(h.kisa)}</strong>${x.ab}/${x.am} adım</span></button>`; }).join('')}</div>`;
  const oge=(z,h)=>{ if(z.a){ const a=z.a, ko=kapiAdim(a.id); return `<button class="yh-a s-${yhDurum(a.id)} ${si&&si.z.id===a.id?'simdi':''}" data-act="git" data-id="${a.id}" style="--hc:${hcol(h.id)}"><span class="n">${a.id}</span><span class="t">${esc(a.ad)}${ko.length?`<span class="yh-m">${ko.map(muhur).join('')}</span>`:''}</span><i></i></button>`; }
    const k=z.k, dis=bagGrup(NO_ONCE[k.id],k.hat).filter(g=>!g.tek);
    return `<button class="yh-o s-${yhDurum(k.id)} ${si&&si.z.id===k.id?'simdi':''}" data-act="git" data-id="${k.id}" style="--hc:${hcol(h.id)}" data-nono><span class="d">${ic(bitti(k.id)?'check':'gate')}</span><span class="t"><b>${noKisa(k.id)}</b>${esc(k.ad)}${dis.length?`<small>Önce: ${dis.map(g=>`<em class="${g.ok?'ok':''}">${g.ad}</em>`).join(', ')}</small>`:''}</span></button>`; };
  const kart=h=>{ const x=hs(h), ac=!!ui.kutu['yh-'+h.id]; // varsayılan kapalı: yalnız aşama başlığı; tıklayınca adımlar açılır
    return `<section class="yh-as ${ac?'open':''} ${si&&si.h.id===h.id?'simdi':''}" id="yh-${h.id}" style="--hc:${hcol(h.id)}"><header><button class="yh-tg" data-act="kutu" data-id="yh-${h.id}" data-v="0" aria-expanded="${ac}"><span class="yh-ah b">${h.id}</span><div><h3>${esc(h.ad)}</h3><small class="gvyh">${gvNokta(x.ab,x.am,'adım tamam')}<b class="num">${x.ab}/${x.am}</b>${x.om?`<span class="gvym" title="${x.ob}/${x.om} onay noktası geçildi">${Array.from({length:x.om},(_,i)=>`<i class="${i<x.ob?'on':''}">${ic(i<x.ob?'check':'gate')}</i>`).join('')}</span>`:''}</small></div><span class="chev">${ic('chev')}</span></button><button class="btn sm" data-act="ipgit" data-id="${h.id}">Başlık sayfası${ic('chev')}</button></header>
      ${ac?`<div class="yh-ag">${h.it.filter(z=>z.a).map(z=>oge(z,h)).join('')}</div>`:''}</section>`; };
  return `<div class="page-h"><span class="ico">${ic('route')}</span><div><h1>Yol haritası</h1><p class="gvyp">A ${ic('arrow')} ${SABLON.hatlar[SABLON.hatlar.length-1].id} <span>·</span> <i class="gvnk on"></i> adım <span>·</span> ${ic('gate')} onay noktası</p></div><span class="yh-say num">${gec}/${K.length} onay</span></div>
    <section class="yh-ust">${ust}</section><div class="yh-ls">${H.map(kart).join('')}</div>`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-act="yhgit"]'); if(!b) return; e.stopImmediatePropagation();
  const id=b.dataset.id; if(ui.sayfa!=='yol'){ git('yol',null); } ui.kutu['yh-'+id]=true; ciz();
  const el=document.getElementById('yh-'+id); if(el){ el.scrollIntoView({block:'center',behavior:'smooth'}); el.classList.remove('fx'); void el.offsetWidth; el.classList.add('fx'); } },true);
// Onay noktası simgesi: kapı kemeri yerine onay mührü
IC.gate='M9 12l2 2 4-4M12 3l2.4 1.8 3 .2.9 2.9 2.2 2-1 2.9 1 2.9-2.2 2-.9 2.9-3 .2L12 21l-2.4-1.8-3-.2-.9-2.9L3.5 14l1-2.9-1-2.9 2.2-2 .9-2.9 3-.2z';
