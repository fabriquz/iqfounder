/* ---------- Sıra numaraları ve yol haritası (deneme, 2026-12-31) ----------
   İç kimlikler (A12, D15, Ö13…) DEĞİŞMEZ: kayıt, mevzuat bağı, evrak, sayaç ve IQIndustry olayları onlarla çalışır.
   Ekranda her aşamada yapılış sırasına göre A1, A2, A3… ve kapılar yapılış sırasına göre K1…K13 görünür.
   Çeviri gibi, çizimden sonra ekrandaki metinde iç kimlik görünen numaraya çevrilir (noCevir). */
const NO={}, NO_IC={};
(function(){
  const pos={}; SABLON.sira.forEach((id,i)=>pos[id]=i);
  const kat=id=>MOTOR.KAPI_KAT.findIndex(k=>k.id===id);
  // Kapı, son önkoşul adımından hemen sonra gelir; kapılar bu yapılış sırasına dizilir (Kapı hattı ve listeler de bu sırada).
  SABLON.kapilar.forEach(k=>{ k.pos=k.onkosul.length?Math.max(...k.onkosul.map(p=>pos[p]!==undefined?pos[p]:-1))+.5:-.5; });
  SABLON.kapilar.sort((a,b)=>a.pos-b.pos||kat(a.id)-kat(b.id));
  SABLON.kapilar.forEach((k,i)=>{ k.no='K'+(i+1); });
  SABLON.hatlar.forEach(h=>SABLON.adimlar.filter(a=>a.hat===h.id).forEach((a,i)=>{ a.no=h.id+(i+1); }));
  [...SABLON.adimlar,...SABLON.kapilar].forEach(n=>{ NO[n.id]=n.no; NO_IC[n.no]=n.id; });
})();
const no=id=>NO[id]||id;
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
const noT=s=>String(s).replace(NO_RE,(m,p,id)=>NO[id]?p+NO[id]:m);
const NO_SEEN=new WeakMap(), NO_AT=new WeakMap();
function noCevir(root){
  if(!root) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{ const p=n.parentElement; return !p||p.closest('script,style,pre,code,textarea,[data-nono]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT; }});
  let n; while(n=w.nextNode()){ const v=n.nodeValue; if(NO_SEEN.get(n)===v) continue; const y=noT(v); if(y!==v) n.nodeValue=y; NO_SEEN.set(n,y); }
  const els=root.querySelectorAll?root.querySelectorAll('[title],[aria-label]'):[];
  els.forEach(e=>{ if(e.closest('[data-nono]')) return; const m=NO_AT.get(e)||{};
    for(const a of ['title','aria-label']){ const v=e.getAttribute(a); if(!v||m[a]===v) continue; const y=noT(v); if(y!==v) e.setAttribute(a,y); m[a]=y; }
    NO_AT.set(e,m); });
}
// Çizim dışında değişen yerler (bildirim, sayaç, canlı akış) için gözcü.
new MutationObserver(ms=>{ const s=new Set(); ms.forEach(m=>{ if(m.type==='characterData') s.add(m.target.parentNode); else m.addedNodes.forEach(x=>s.add(x.nodeType===3?x.parentNode:x)); });
  s.forEach(x=>{ if(x&&x.isConnected) noCevir(x); }); }).observe(document.documentElement,{childList:true,subtree:true,characterData:true});

Object.assign(DIL,{
 'Yol haritası':['Yo‘l xaritasi','Дорожная карта','Roadmap'],
 'Kurulum 13 kapıdan geçer. Her aşamada adımlar yapılış sırasıyla numaralı (A1, A2…), kapılar K1–K13.':['Tashkil etish 13 bosqichdan o‘tadi. Har qismda qadamlar bajarilish tartibida raqamlangan (A1, A2…), bosqichlar K1–K13.','Создание проходит 13 вех. В каждом разделе шаги пронумерованы по порядку выполнения (A1, A2…), вехи K1–K13.','The setup passes 13 gates. In each section steps are numbered in the order they are done (A1, A2…), gates K1–K13.'],
 'Kapı hattı':['Bosqichlar chizig‘i','Линия вех','Gate line'],'Bağlı olduğu kapı':['Bog‘liq bosqich','Зависит от вехи','Depends on gate'],
 'Geçilince açtığı kapı':['O‘tilgach ochadigan bosqich','Открывает веху','Opens gate'],'İlk kapı':['Birinchi bosqich','Первая веха','First gate'],
 'Bu kapıya kadar yapılan adımlar':['Shu bosqichgacha bajariladigan qadamlar','Шаги до этой вехи','Steps up to this gate'],
 'Son kapıdan sonra':['Oxirgi bosqichdan keyin','После последней вехи','After the last gate'],'İşletime devir':['Foydalanishga topshirish','Передача в эксплуатацию','Handover to operation'],
 'bağlı':['bog‘liq','зависит','depends'],'Aşama':['Qism','Раздел','Section'],'Onay makamı':['Tasdiqlovchi organ','Утверждающий орган','Approving authority'],
 'Numara':['Raqam','Номер','Number'],'Aşamalar ve adım numaraları':['Qismlar va qadam raqamlari','Разделы и номера шагов','Sections and step numbers']
});

/* Yol haritası: K1–K13 sırayla; her kapının altında ondan önce yapılan adımlar, bağlı olduğu ve açtığı kapılar. */
const yhDurum=id=>{ const d=KAPI[id]?S.kapi[id].d:(HAT[ADIM[id].hat].aktif||bitti(id)?S.adim[id].d:'plan'); return ipDurumR[DGRUP[d]||'kilit']||'k'; };
function yhRef(id){ const n=dugum(id), k=!!KAPI[id];
  return `<button class="yh-rf s-${yhDurum(id)} ${k?'kp':''}" data-act="${k?'yhgit':'git'}" data-id="${id}" title="${esc(n.ad)}"><i></i>${id}</button>`; }
function yolSayfa(){
  const K=SABLON.kapilar, pos={}; SABLON.sira.forEach((id,i)=>pos[id]=i);
  const seg=K.map(()=>[]), son=[];
  SABLON.adimlar.forEach(a=>{ const j=K.findIndex(k=>k.pos>pos[a.id]); (j<0?son:seg[j]).push(a); });
  const gec=K.filter(k=>bitti(k.id)).length, si=K.find(k=>!bitti(k.id));
  const hc=h=>AKH[h]||'#5b6a64';
  const adimC=a=>`<button class="yh-a s-${yhDurum(a.id)}" data-act="git" data-id="${a.id}" style="--hc:${hc(a.hat)}"><span class="n">${a.id}</span><span class="t">${esc(a.ad)}</span><i></i></button>`;
  const hat=`<div class="yh-hat">${K.map((k,i)=>{ const d=yhDurum(k.id);
    return `<button class="yh-d s-${d} ${si&&si.id===k.id?'simdi':''}" data-act="yhgit" data-id="${k.id}" title="${esc(k.ad)}"><span class="o">${d==='t'?ic('check'):''}<b>${k.id}</b></span><span class="l">${esc(k.ad)}</span></button>`; }).join('')}</div>`;
  const leg=`<div class="yh-lg">${SABLON.hatlar.map(h=>{ const l=SABLON.adimlar.filter(a=>a.hat===h.id); return l.length?`<span style="--hc:${hc(h.id)}"><b>${h.id}</b>${esc(h.kisa)}<small>${l.length} adım</small></span>`:''; }).join('')}</div>`;
  const kart=(k,i)=>{ const st=S.kapi[k.id].d, A=seg[i], on=NO_ONCE[k.id], sn=NO_SONRA[k.id];
    return `<section class="yh-k s-${yhDurum(k.id)} ${si&&si.id===k.id?'simdi':''}" id="yh-${k.id}">
      <div class="yh-kn"><span class="o"><b>${k.id}</b></span>${i<K.length-1?'<span class="c"></span>':''}</div>
      <div class="yh-kb"><header><div><h3>${esc(k.ad)}</h3><small><span class="yh-ah" style="--hc:${hc(k.hat)}">${k.hat}</span>${esc(HAT[k.hat].kisa)} · Onay makamı: ${esc(k.makam)}</small></div>${pill(st)}</header>
        <div class="yh-bg"><span class="yh-bl">${ic('gate')}Bağlı olduğu kapı</span>${on.length?on.map(yhRef).join(''):'<span class="yh-yok">İlk kapı</span>'}
          ${sn.length?`<span class="yh-bl s">${ic('arrow')}Geçilince açtığı kapı</span>${sn.map(yhRef).join('')}`:''}</div>
        ${A.length?`<div class="yh-al"><div class="yh-bl">Bu kapıya kadar yapılan adımlar <span>${A.filter(a=>bitti(a.id)).length}/${A.length}</span></div><div class="yh-ag">${A.map(adimC).join('')}</div></div>`:''}</div></section>`; };
  const sonK=son.length?`<section class="yh-k son"><div class="yh-kn"><span class="o">${ic('flag')}</span></div><div class="yh-kb"><header><div><h3>Son kapıdan sonra</h3><small>İşletime devir</small></div></header>
      <div class="yh-al"><div class="yh-ag">${son.map(adimC).join('')}</div></div></div></section>`:'';
  return `<div class="page-h"><span class="ico">${ic('route')}</span><div><h1>Yol haritası</h1><p>Kurulum 13 kapıdan geçer. Her aşamada adımlar yapılış sırasıyla numaralı (A1, A2…), kapılar K1–K13.</p></div><span class="yh-say num">${gec}/${K.length} kapı</span></div>
    <section class="yh-ust">${hat}${leg}</section><div class="yh-ls">${K.map(kart).join('')}${sonK}</div>`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-act="yhgit"]'); if(!b) return; e.stopImmediatePropagation();
  const id=b.dataset.id; if(ui.sayfa!=='yol'){ git('yol',null); }
  const el=document.getElementById('yh-'+id); if(el){ el.scrollIntoView({block:'center',behavior:'smooth'}); el.classList.remove('fx'); void el.offsetWidth; el.classList.add('fx'); } },true);
