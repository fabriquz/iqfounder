/* ---------- Akış: devlet akışı numaralı aşama kartlarıyla, sol-sağ zigzag ---------- */
// Her aşama = bir blok (SABLON adım sırası). Kart içinde adımlar ve kapılar sırasıyla, Geri/İleri ile gezilir.
const AKS={
 k:{ad:'Kurucu heyet',ik:'users',c:'#e5711f'},
 t:{ad:'Bölge türü ve tahsis ilkeleri',ik:'ruler',c:'#2467c9'},
 o:{ad:'Aday alan ve ön proje',ik:'pin',c:'#0f8f7e'},
 f:{ad:'Gelişim programı',ik:'chart',c:'#7c3aed'},
 v:{ad:'Arazi kullanım hakkı',ik:'hands',c:'#1c8757'},
 y:{ad:'Teklif ve kuruluş kararı',ik:'gavel',c:'#c0392b'},
 s:{ad:'Sınır ve kadastro kaydı',ik:'map',c:'#b7791f'},
 h:{ad:'Direksiya kuruluşu',ik:'building',c:'#0e7490'},
 i:{ad:'Planlama ve projeler',ik:'layout',c:'#4f46e5'},
 kr:{ad:'Altyapı bütçesi ve şebeke',ik:'zap',c:'#be185d'},
 yp:{ad:'Yapım',ik:'crane',c:'#a16207'},
 sd:{ad:'Arazi tahsisi ve işletime devir',ik:'key',c:'#15803d'}
};
const akAsamalar=()=>SABLON.etkin.bloklar.map(bid=>{
  const adim=SABLON.adimlar.filter(a=>a.blok===bid), it=[];
  adim.forEach(a=>{ it.push({id:a.id,a}); SABLON.kapilar.filter(k=>k.sonra===a.id).forEach(k=>it.push({id:k.id,k})); });
  const m=AKS[bid]||{ad:(MOTOR.BLOKLAR.find(b=>b.id===bid)||{}).ad||bid,ik:'list',c:'#5b6a64'};
  return Object.assign({id:bid,it,adim},m);
 }).filter(x=>x.it.length);
const akD=x=>x.a?(HAT[x.a.hat].aktif||bitti(x.id)?S.adim[x.id].d:'plan'):S.kapi[x.id].d;
function akDurum(as){
  const g=as.it.map(x=>DGRUP[akD(x)]||'kilit');
  if(g.every(v=>v==='tamam'||v==='gerekmez')) return 'tamam';
  if(g.some(v=>v==='devam'||v==='onay')) return 'devam';
  if(g.some(v=>v==='acik')||g.some(v=>v==='tamam')) return 'acik';
  return 'kilit';
}
function akSecili(as){
  const v=ui.akis&&ui.akis[as.id]; if(v!=null&&v<as.it.length) return v;
  let i=as.it.findIndex(x=>['devam','onayda'].includes(akD(x))); if(i<0) i=as.it.findIndex(x=>['acik','hazir'].includes(akD(x)));
  if(i<0) i=as.it.findIndex(x=>!bitti(x.id)); return i<0?as.it.length-1:i;
}
const akTey=n=>/^Öneri/.test(n.dayanak||'')?'':teyit(n);
const AKDL={tamam:['check','Tamamlandı'],devam:['play','Sürüyor'],acik:['unlock','Açık'],kilit:['lock','Sırada']};
function akAdim(x){
  const d=akD(x), g=DGRUP[d]||'kilit';
  if(x.k){ const k=x.k;
    return `<div class="ak-ah"><span class="ak-ai kp s-${g}">${ic(g==='tamam'?'check':'gate')}</span><div class="ak-an"><small>${k.id} · Kapı · karar makamı belirler</small><b>${esc(k.ad)}</b></div>${pill(d)}</div>
      <div class="ak-g"><div><small>${ic(kurumIk(k.makam))}Karar makamı</small><span>${esc(k.makam)}</span></div><div><small>${ic('file')}Kanıt belgesi</small><span>${esc(k.kanit)}</span></div>
      <div class="w"><small>${ic('book')}Dayanak</small><span>${esc(k.dayanak)} ${akTey(k)}</span></div></div>`; }
  const a=x.a, sor=birimKisi(a.birim), bek=a.onkosul.filter(z=>!bitti(z)), yk=a.belgeler.filter((_,i)=>S.adim[a.id].bel[i]).length;
  return `<div class="ak-ah"><span class="ak-ai s-${g}">${ic(g==='tamam'?'check':konuIk(a.ad,HAT[a.hat].ikon))}</span><div class="ak-an"><small>${a.id} · ${esc(a.birim)}</small><b>${esc(a.ad)}</b></div>${pill(d)}</div>
    <div class="ak-g"><div><small>${ic('user')}Sorumlu</small><span class="av2">${avatar(sor,18)}${esc(a.birim)}</span></div><div><small>${ic(kurumIk(a.muhatap))}Muhatap</small><span>${esc(a.muhatap)}</span></div>
    <div><small>${ic('file')}Belgeler <em class="num">${yk}/${a.belgeler.length}</em></small><span>${a.belgeler.length?esc(a.belgeler.slice(0,2).join(', '))+(a.belgeler.length>2?` +${a.belgeler.length-2}`:''):'Belge istenmiyor'}</span></div>
    <div><small>${ic(d==='kilitli'?'lock':'book')}${d==='kilitli'?'Bekliyor':'Dayanak'}</small><span>${d==='kilitli'?esc(bek.map(z=>z+' '+dugum(z).ad).join(', ')||'Önceki adımlar'):esc(a.dayanak)+' '+akTey(a)}</span></div></div>`;
}
function akKart(as,n,top){
  const dr=akDurum(as), sec=akSecili(as), x=as.it[sec], bit=as.it.filter(z=>bitti(z.id)).length, sim=dr==='devam'||dr==='acik';
  const dots=as.it.map((z,i)=>{ const g=DGRUP[akD(z)]||'kilit'; return `<button class="ak-dt s-${g} ${z.k?'kp':''} ${i===sec?'on':''}" data-act="akgit" data-id="${as.id}" data-i="${i}" title="${z.id} · ${esc((z.a||z.k).ad)}">${z.k?ic('gate'):''}<span>${z.id}</span></button>`; }).join('');
  return `<article class="ak-k d-${dr} ${n%2?'ak-l':'ak-r'} ${ui.fx.ak===as.id?'fx':''}" id="ak-${as.id}" style="--c:${as.c};grid-row:${n}/span 2">
    <header><span class="ak-ik">${ic(as.ik)}</span><div class="ak-t"><small>Aşama ${n} / ${top}</small><h3>${esc(as.ad)}</h3>
      <p class="num">${as.adim.length} adım${as.it.length>as.adim.length?` · ${as.it.length-as.adim.length} kapı`:''}</p></div>
      <div class="ak-pr"><span class="ak-st s-${dr}">${ic(AKDL[dr][0])}${sim&&dr==='devam'?'Şimdi burada':AKDL[dr][1]}</span><span class="ak-bar"><i style="width:${Math.round(bit/as.it.length*100)}%"></i></span><b class="num">${bit}/${as.it.length}</b></div></header>
    <div class="ak-dts">${dots}</div>
    <div class="ak-ad" ${ui.fx.ak===as.id?'data-fx':''}>${akAdim(x)}</div>
    <footer><button class="btn sm" data-act="akgeri" data-id="${as.id}" ${n===1&&sec===0?'disabled':''}>${ic('undo')}Geri</button>
      <span class="ak-say num">${sec+1} / ${as.it.length}</span>
      <button class="link" data-act="git" data-id="${x.id}">${x.k?'Kapıyı aç':'Adımı aç'}</button>
      <button class="btn sm ${dr==='devam'?'pri':''}" data-act="akileri" data-id="${as.id}" ${n===top&&sec===as.it.length-1?'disabled':''}>${sec===as.it.length-1&&n<top?'Sonraki aşama':'İleri'}${ic('chev')}</button></footer>
  </article>`;
}
function akisSayfa(){
  const L=akAsamalar(), top=L.length, ad=SABLON.adimlar.length, bt=SABLON.adimlar.filter(a=>bitti(a.id)).length, kp=SABLON.kapilar.filter(k=>bitti(k.id)).length;
  const ds=L.map(akDurum), sonT=ds.reduce((m,d,i)=>d==='tamam'&&i===m+1?i:m,-1);
  const ust=L.map((as,i)=>`<button class="ak-u s-${ds[i]}" data-act="akkart" data-id="${as.id}" style="--c:${as.c}" title="${esc(as.ad)}"><b class="num">${ds[i]==='tamam'?ic('check'):i+1}</b><span>${esc(as.ad)}</span></button>`).join('');
  const nums=L.map((as,i)=>`<span class="ak-no s-${ds[i]}" style="--c:${as.c};grid-row:${i+1}">${ds[i]==='tamam'?ic('check'):i+1}</span>`).join('');
  return `<div class="page-h"><span class="ico">${ic('route')}</span><div><h1>Akış</h1><p class="num">${top} aşama · ${bt}/${ad} adım tamam · ${kp}/${SABLON.kapilar.length} kapı geçildi</p></div></div>
    <div class="ak-ust">${ust}</div>
    <div class="ak-zz" style="grid-template-rows:repeat(${top+1},minmax(120px,auto))"><span class="ak-sp" style="grid-row:1/${top+2}"><i style="height:${sonT<0?0:Math.round((sonT+1)/top*100)}%"></i></span>${nums}${L.map((as,i)=>akKart(as,i+1,top)).join('')}</div>`;
}
function akTik(act,id,b){
  const L=akAsamalar(), j=L.findIndex(x=>x.id===id); if(j<0) return true;
  ui.akis=ui.akis||{}; const as=L[j], s=akSecili(as); let hedef=as.id;
  if(act==='akgit') ui.akis[as.id]=+b.dataset.i;
  else if(act==='akkart'){ ui.fx.ak=as.id; ciz(); const el=document.getElementById('ak-'+as.id); if(el) el.scrollIntoView({block:'center',behavior:'smooth'}); return true; }
  else if(act==='akileri'){ if(s<as.it.length-1) ui.akis[as.id]=s+1; else if(L[j+1]){ hedef=L[j+1].id; ui.akis[hedef]=0; } }
  else if(act==='akgeri'){ if(s>0) ui.akis[as.id]=s-1; else if(L[j-1]){ hedef=L[j-1].id; ui.akis[hedef]=L[j-1].it.length-1; } }
  ui.fx.ak=hedef; ciz();
  if(hedef!==as.id){ const el=document.getElementById('ak-'+hedef); if(el) el.scrollIntoView({block:'center',behavior:'smooth'}); }
  return true;
}
