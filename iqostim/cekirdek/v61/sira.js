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
const NO_RE=/(^|[^0-9A-Za-zÀ-ɏ])(Ö\d{1,2}|[A-G]\d{1,2})(?![0-9A-Za-zÀ-ɏ])/g;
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
 'Aşamasında geçilir':['Qismida o‘tiladi','Проходится в разделе','Passed in section'],'Yapılış sırası':['Bajarilish tartibi','Порядок выполнения','Order of work']
});

/* Yol haritası: onay noktaları yapılış sırasıyla; her biri kendi aşamasının harfini taşır.
   Her kartta önce geçilmesi gereken ve geçilince açtığı onay noktası, ondan önce yapılan adımlar. */
const yhDurum=id=>{ const d=KAPI[id]?S.kapi[id].d:(HAT[ADIM[id].hat].aktif||bitti(id)?S.adim[id].d:'plan'); return ipDurumR[DGRUP[d]||'kilit']||'k'; };
const hcol=h=>AKH[h]||'#5b6a64';
function yhRef(id){ const n=dugum(id), k=!!KAPI[id];
  return `<button class="yh-rf s-${yhDurum(id)} ${k?'kp':''}" data-act="${k?'yhgit':'git'}" data-id="${id}" title="${esc(n.ad)}"><i></i>${id}${k?`<small>${esc(n.ad)}</small>`:''}</button>`; }
// Onay noktası satırındaki açık bağ: "Önce: C · Onay 2 (Kuruluş kararı çıktı) bekleniyor"
function kapiBag(k){ const L=NO_ONCE[k.id]; if(!L.length) return '';
  return `<span class="kbag">${ic('gate')}Önce: ${L.map(p=>`<b class="${bitti(p)?'ok':''}">${p} (${esc(KAPI[p].ad)}) ${bitti(p)?'geçildi':'bekleniyor'}</b>`).join(', ')}</span>`; }
function yolSayfa(){
  const K=SABLON.kapilar, pos={}; SABLON.sira.forEach((id,i)=>pos[id]=i);
  const seg=K.map(()=>[]), son=[];
  SABLON.adimlar.forEach(a=>{ const j=K.findIndex(k=>k.pos>pos[a.id]); (j<0?son:seg[j]).push(a); });
  const gec=K.filter(k=>bitti(k.id)).length, si=K.find(k=>!bitti(k.id));
  const adimC=a=>`<button class="yh-a s-${yhDurum(a.id)}" data-act="git" data-id="${a.id}" style="--hc:${hcol(a.hat)}"><span class="n">${a.id}</span><span class="t">${esc(a.ad)}</span><i></i></button>`;
  const hat=`<div class="yh-hat">${K.map(k=>{ const d=yhDurum(k.id);
    return `<button class="yh-d s-${d} ${si&&si.id===k.id?'simdi':''}" data-act="yhgit" data-id="${k.id}" title="${esc(k.ad)}" style="--hc:${hcol(k.hat)}"><span class="o"><b>${k.hat}</b></span><span class="l"><strong data-nono>${noKisa(k.id)}</strong>${esc(k.ad)}</span></button>`; }).join('')}</div>`;
  const leg=`<div class="yh-lg">${SABLON.hatlar.map(h=>{ const l=SABLON.adimlar.filter(a=>a.hat===h.id), kk=K.filter(k=>k.hat===h.id).length; return l.length?`<span style="--hc:${hcol(h.id)}"><b>${h.id}</b>${esc(h.kisa)}<small>${l.length} adım${kk?' · '+kk+' onay':''}</small></span>`:''; }).join('')}</div>`;
  const kart=(k,i)=>{ const st=S.kapi[k.id].d, A=seg[i], on=NO_ONCE[k.id], sn=NO_SONRA[k.id];
    return `<section class="yh-k s-${yhDurum(k.id)} ${si&&si.id===k.id?'simdi':''}" id="yh-${k.id}" style="--hc:${hcol(k.hat)}">
      <div class="yh-kn"><span class="o"><b>${k.hat}</b></span>${i<K.length-1?'<span class="c"></span>':''}</div>
      <div class="yh-kb"><header><div><small class="yh-ust2"><span class="yh-ah">${k.hat}</span>${esc(HAT[k.hat].kisa)} aşaması · ${k.sira}. onay noktası</small><h3><span class="yh-no">${k.id}</span>${esc(k.ad)}</h3><small>Onay makamı: ${esc(k.makam)}</small></div>${pill(st)}</header>
        <div class="yh-bg"><span class="yh-bl">${ic('gate')}Önce geçilmesi gereken</span>${on.length?on.map(yhRef).join(''):'<span class="yh-yok">Yok, ilk onay noktası</span>'}</div>
        ${sn.length?`<div class="yh-bg"><span class="yh-bl">${ic('arrow')}Geçilince açtığı</span>${sn.map(yhRef).join('')}</div>`:''}
        ${A.length?`<div class="yh-al"><div class="yh-bl">Bu onay noktasına kadar yapılan adımlar <span>${A.filter(a=>bitti(a.id)).length}/${A.length}</span></div><div class="yh-ag">${A.map(adimC).join('')}</div></div>`:''}</div></section>`; };
  const sonK=son.length?`<section class="yh-k son"><div class="yh-kn"><span class="o">${ic('flag')}</span></div><div class="yh-kb"><header><div><h3>Son onay noktasından sonra</h3><small>İşletime devir</small></div></header>
      <div class="yh-al"><div class="yh-ag">${son.map(adimC).join('')}</div></div></div></section>`:'';
  return `<div class="page-h"><span class="ico">${ic('route')}</span><div><h1>Yol haritası</h1><p>Kurulum 13 onay noktasından geçer. Adımlar her aşamada yapılış sırasıyla numaralı (A1, A2…); onay noktaları da aşamasının harfini taşır (A · Onay 1, A · Onay 2…).</p></div><span class="yh-say num">${gec}/${K.length}</span></div>
    <section class="yh-ust">${hat}${leg}</section><div class="yh-ls">${K.map(kart).join('')}${sonK}</div>`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-act="yhgit"]'); if(!b) return; e.stopImmediatePropagation();
  const id=b.dataset.id; if(ui.sayfa!=='yol'){ git('yol',null); }
  const el=document.getElementById('yh-'+id); if(el){ el.scrollIntoView({block:'center',behavior:'smooth'}); el.classList.remove('fx'); void el.offsetWidth; el.classList.add('fx'); } },true);
// Onay noktası simgesi: kapı kemeri yerine onay mührü
IC.gate='M9 12l2 2 4-4M12 3l2.4 1.8 3 .2.9 2.9 2.2 2-1 2.9 1 2.9-2.2 2-.9 2.9-3 .2L12 21l-2.4-1.8-3-.2-.9-2.9L3.5 14l1-2.9-1-2.9 2.2-2 .9-2.9 3-.2z';
