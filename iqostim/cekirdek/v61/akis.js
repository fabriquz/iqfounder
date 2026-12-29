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
// Adımın bütün işi kartın içinde: başlat, belge yükle, onaya gönder, onayla, kapı kanıtı. Sayfa değişmez.
function akRef(id){ const L=akHatlar(); for(const h of L){ const i=h.it.findIndex(z=>z.id===id); if(i>=0){ const z=h.it[i], g=DGRUP[akD(z)]||'kilit'; return `<button class="ak-rf t-${AKTR[g]||'k'}" data-act="akgit" data-id="${h.id}" data-i="${i}" title="${esc((z.a||z.k).ad)}">${ic(z.k?'gate':g==='tamam'?'check':'lock')}${id}</button>`; } } return `<span class="ak-rf">${id}</span>`; }
function akRol(k,ne){ return `<div class="ak-rol">${avatar(k,18)}<span>${ne}${ben().id===k.id?'':` <button class="link" data-act="kisi" data-id="${k.id}" data-kal="1">${esc(k.ad)} olarak geç</button>`}</span></div>`; }
function akAdim(x){
  const d=akD(x), g=DGRUP[d]||'kilit', u=ben();
  const bas=(ik,ust,ad)=>`<div class="ak-ah"><span class="ak-ai ${x.k?'kp':''} s-${g}">${ic(ik)}</span><div class="ak-an"><small>${ust}</small><b>${esc(ad)}</b></div><span class="ak-tlw">${akIsik(g,1)}<small>${AD[d]||''}</small></span></div>`;
  if(x.k){ const k=x.k, st=S.kapi[k.id], aktif=HAT[k.hat].aktif, sor=birimKisi(ADIM[k.sonra].birim), yr=u.birimler.includes(ADIM[k.sonra].birim);
    let btn='';
    if(!aktif&&st.d!=='gecildi') btn=`<span class="ak-not">Bu bölüm ilk sürümde yalnız görünür.</span>`;
    else if(st.d==='hazir') btn=yr?`<button class="btn sm pri" data-act="kanit" data-id="${k.id}">${ic('upload')}Kanıtı kaydet</button>`:akRol(sor,`Kanıtı ${esc(sor.rol)} kaydeder.`);
    else if(st.d==='onay_bekliyor') btn=onaylar(u)?`<button class="btn sm pri" data-act="gec" data-id="${k.id}">${ic('check')}Kapıyı onayla</button>`:akRol(YON,'Kapıyı kurucu yöneticisi onaylar.');
    else if(st.d==='gecildi') btn=`<span class="ak-not">${ic('check')}${tarih(st.t)} tarihinde geçildi.</span>`;
    else if(st.d==='kapali') btn=`<span class="ak-bk">${ic('lock')}Bekliyor ${k.onkosul.filter(z=>!bitti(z)).map(akRef).join('')}</span>`;
    return bas(st.d==='gecildi'?'check':'gate',`${k.id} · Kapı`,k.ad)+`
      <div class="ak-g"><div><small>${ic(kurumIk(k.makam))}Karar makamı</small><span>${esc(k.makam)}</span></div><div><small>${ic('user')}Kanıtı kaydeden</small><span class="av2">${avatar(sor,16)}${esc(sor.rol)}</span></div>
      <div class="w"><small>${ic('book')}Dayanak</small><span>${esc(k.dayanak)} ${akTey(k)}</span></div></div>
      <div class="ak-bls"><div class="ak-bl ${st.kanit?'var':''}">${ic(st.kanit?'check':'file')}<button class="ak-bn" data-act="evrak" data-id="${k.id}">${esc(k.kanit)}</button><small>${st.kanit?'Kaydedildi · '+tarih(st.kanit):'bekleniyor'}</small></div></div>
      <div class="ak-is">${btn}</div>`; }
  const a=x.a, st=S.adim[a.id], aktif=HAT[a.hat].aktif, sor=birimKisi(a.birim), yr=yurutur(u,a), yk=a.belgeler.filter((_,i)=>st.bel[i]).length;
  let btn='';
  if(!aktif) btn=`<span class="ak-not">Bu bölüm ilk sürümde yalnız görünür.</span>`;
  else if(st.d==='kilitli') btn=`<span class="ak-bk">${ic('lock')}Bekliyor ${a.onkosul.filter(z=>!bitti(z)).map(akRef).join('')||'önceki adımlar'}</span>`;
  else if(st.d==='acik') btn=yr?`<button class="btn sm pri" data-act="bas" data-id="${a.id}">${ic('play')}Başlat</button>`:akRol(sor,`Bu adımı ${esc(a.birim)} yürütür.`);
  else if(st.d==='devam'){ if(yr){ const e=eksik(a.id); btn=`<button class="btn sm pri" data-act="gonder" data-id="${a.id}" ${e.length?'disabled':''}>${ic('send')}Onaya gönder</button>${e.length?`<span class="ak-not">Eksik: ${esc(e.join(', '))}</span>`:''}`; } else btn=akRol(sor,`Bu adımı ${esc(a.birim)} yürütür.`); }
  else if(st.d==='onayda') btn=onaylar(u)?`<button class="btn sm pri" data-act="onay" data-id="${a.id}">${ic('check')}Onayla</button><button class="btn sm" data-act="geri" data-id="${a.id}">${ic('undo')}Geri gönder</button>`:akRol(YON,'Onayı kurucu yöneticisi verir.');
  else if(st.d==='tamam') btn=`<span class="ak-not">${ic('check')}${tarih(st.bit)} tarihinde tamamlandı.</span>`;
  else if(st.d==='atlandi') btn=`<span class="ak-not">Bu kurulumda gerekmiyor.</span>`;
  const bel=a.belgeler.map((b,i)=>{ const v=st.bel[i]; return `<div class="ak-bl ${v?'var':''}">${ic(v?'check':'file')}<button class="ak-bn" data-act="evrak" data-id="${a.id}" data-i="${i}">${esc(b)}</button>${v?`<small>${tarih(v.t)}</small>`:st.d==='devam'&&aktif&&yr?`<button class="btn xs" data-act="bel" data-id="${a.id}" data-i="${i}">${ic('upload')}Yükle</button>`:'<small>yüklenmedi</small>'}</div>`; }).join('');
  const acar=(ACAR[a.id]||[]);
  return bas(st.d==='tamam'?'check':konuIk(a.ad,HAT[a.hat].ikon),`${a.id} · ${esc(a.birim)}`,a.ad)+`
    <div class="ak-g"><div><small>${ic('user')}Sorumlu</small><span class="av2">${avatar(sor,16)}${esc(a.birim)}</span></div><div><small>${ic(kurumIk(a.muhatap))}Muhatap</small><span>${esc(a.muhatap)}</span></div>
    <div><small>${ic('out')}Üretir</small><span>${esc(MOTOR.ART[a.cikti]||a.cikti)}</span></div><div><small>${ic('book')}Dayanak</small><span>${esc(a.dayanak)} ${akTey(a)}</span></div></div>
    ${a.belgeler.length?`<div class="ak-bls"><div class="ak-bh">${ic('file')}Belgeler <em class="num">${yk}/${a.belgeler.length}</em></div>${bel}</div>`:''}
    <div class="ak-is">${btn}</div>${akEk(a)}
    ${acar.length&&st.d!=='tamam'?`<div class="ak-ac"><small>Bitince açılır</small>${acar.map(akRef).join('')}</div>`:''}`;
}
function akKart(as,n,top,et){
  const dr=akDurum(as), sec=akSecili(as), x=as.it[sec], bit=as.adim.filter(a=>bitti(a.id)).length; // sayı yalnız adımı sayar, kapılar ayrı
  const dots=as.it.map((z,i)=>{ const g=DGRUP[akD(z)]||'kilit'; return `<button class="ak-dt s-${g} ${z.k?'kp':''} ${i===sec?'on':''}" data-act="akgit" data-id="${as.id}" data-i="${i}" title="${z.id} · ${esc((z.a||z.k).ad)}">${z.k?ic('gate'):''}<span>${z.id}</span></button>`; }).join('');
  return `<article class="ak-k d-${dr} ${ui.fx.ak===as.id?'fx':''}" id="ak-${as.id}" style="--c:${as.c}">
    <header><span class="ak-ik">${ic(as.ik)}</span><div class="ak-t"><small>${et?esc(et):`Aşama ${n} / ${top}`}</small><h3>${esc(as.ad)}</h3>
      <p class="num">${as.adim.length} adım${as.it.length>as.adim.length?` · ${as.it.length-as.adim.length} kapı`:''}</p></div>
      <div class="ak-pr"><span class="ak-st s-${dr}">${ic(AKDL[dr][0])}${dr==='devam'?'Şimdi burada':AKDL[dr][1]}</span><span class="ak-bar"><i style="width:${Math.round(bit/Math.max(1,as.adim.length)*100)}%"></i></span><b class="num">${bit}/${as.adim.length}</b></div></header>
    <div class="ak-ad" ${ui.fx.ak?'data-fx':''}>${akAdim(x)}</div>
    <footer><button class="btn sm" data-act="akgeri" data-id="${as.id}" ${n===1&&sec===0?'disabled':''}>${ic('undo')}${sec===0&&n>1?(et?'Önceki başlık':'Önceki aşama'):'Geri'}</button>
      <span class="ak-say num">${sec+1} / ${as.it.length}</span>
      <button class="btn sm pri" data-act="akileri" data-id="${as.id}" ${n===top&&sec===as.it.length-1?'disabled':''}>${sec===as.it.length-1&&n<top?(et?'Sonraki başlık':'Sonraki aşama'):'İleri'}${ic('chev')}</button></footer>
    <div class="ak-ls"><div class="ak-lh">${et?'Bu başlıktaki adımlar':'Bu aşamadaki adımlar'}</div>${as.it.map((z,i)=>{ const d=akD(z), g=DGRUP[d]||'kilit'; return `<button class="ak-li s-${g} ${i===sec?'on':''}" data-act="akgit" data-id="${as.id}" data-i="${i}"><span class="ak-lk t-${AKTR[g]||'k'}">${ic(z.k?'gate':konuIk(z.a.ad,HAT[z.a.hat].ikon))}</span><em class="num">${z.id}</em><span class="ak-ln">${esc((z.a||z.k).ad)}</span><span class="ak-ld">${AD[d]||''}</span></button>`; }).join('')}</div>
  </article>`;
}
// Ortada sanayi bölgesi arazisi: her aşama araziye bir katman ekler; seçilen aşamaya kadar olan katmanlar çizilir.
// Biten aşamanın katmanı dolu, bitmemiş olanınki taslak (soluk, kesikli). Çizim şematiktir, gerçek bölge değildir.
const AKZ='230,118 520,92 612,188 592,380 420,432 252,402 200,250';
const AKZN=[[230,118],[520,92],[612,188],[592,380],[420,432],[252,402],[200,250]];
const AKMK={k:[118,452],t:[300,70],o:[566,128],f:[352,458],v:[300,330],y:[540,340],s:[200,250],h:[470,392],i:[330,196],kr:[700,176],yp:[512,214],sd:[282,150]};
function akParsel(){ const c=[]; for(let y=104;y<430;y+=46) for(let x=206;x<612;x+=58){ if(y+40>254&&y<270) continue; if(x+52>402&&x<418) continue; c.push([x,y]); } return c; }
const AKP=akParsel();
const akFab=(x,y,r)=>`<g transform="translate(${x} ${y})"><rect x="6" y="12" width="40" height="22" rx="2" fill="${r}"/><path d="M6 12l8-8v8l8-8v8l8-8v8l8-8v8z" fill="${r}"/><rect x="38" y="0" width="5" height="12" fill="#5b6a64"/></g>`;
function akArazi(L,ds,si){
  const ix=Object.fromEntries(L.map((a,i)=>[a.id,i]));
  const kat=(id,html)=>{ const i=ix[id]; if(i===undefined) return ''; if((id==='t'||id==='o')&&ix.y!==undefined&&ix.y<=si) return '';
    // Küre: konsept plan baştan çizili; biten aşama dolu, seçilen aşamaya kadar olanlar kurulmuş görünür, sonrası plan.
    if(L.kure){ const c=ds[i]==='tamam'?'ok':i<si?'gel':i===si?'tas':'plan'; return `<g class="ak-kt ${c} ${i===si?'yeni':''}" data-k="${id}">${html}</g>`; }
    if(i>si) return ''; return `<g class="ak-kt ${ds[i]==='tamam'?'ok':(L.simdi!=null&&si>L.simdi?'gel':'tas')} ${i===si?'yeni':''}">${html}</g>`; };
  const zemin=`<rect width="800" height="520" fill="#dfe8d6"/>
    <g opacity=".95"><path d="M0 0H260L200 90 0 110Z" fill="#d3e0c8"/><path d="M640 0H800V130L700 110Z" fill="#e6e0c8"/><path d="M0 300L150 330 120 520H0Z" fill="#d8e3cc"/><path d="M640 300L800 260V520H620Z" fill="#e3dcc4"/>
    <path d="M300 0H460L440 60 300 70Z" fill="#e8e1c9"/><path d="M640 400L800 380V520H600Z" fill="#d6e2c9"/></g>
    <g stroke="#cbd8bf" stroke-width="1.5" fill="none" opacity=".8"><path d="M0 160L180 150M0 220L170 230M620 60L800 70M630 240L800 210M660 330L800 320"/></g>
    <path d="M0 40C80 60 120 30 180 70S240 120 300 40" fill="none" stroke="#b5d3ea" stroke-width="12" stroke-linecap="round"/>
    <path d="M0 482H800" stroke="#b9c0bc" stroke-width="18"/><path d="M0 482H800" stroke="#fff" stroke-width="1.5" stroke-dasharray="14 12"/>
    <g fill="#c9b9a2">${[[40,410],[64,430],[30,445],[720,445],[744,430],[760,452],[700,30],[728,48]].map(([x,y])=>`<rect x="${x}" y="${y}" width="14" height="11" rx="1.5"/>`).join('')}</g>
    <g fill="#a9c49e">${[[180,30],[620,140],[650,290],[140,280],[690,400],[90,350],[260,470],[560,470]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8"/><circle cx="${x+10}" cy="${y+3}" r="6"/>`).join('')}</g>`;
  const P=AKP;
  const h=[
   kat('k',`<g transform="translate(96 418)"><path d="M0 30L22 6 44 30Z" fill="#e5711f"/><rect x="18" y="18" width="8" height="12" fill="#fff"/><path d="M22 6V-8h14l-4 4 4 4H22" fill="#e5711f" stroke="#b4530f" stroke-width="1.5"/></g>`),
   kat('t',`<ellipse cx="410" cy="262" rx="250" ry="200" fill="none" stroke="#2467c9" stroke-width="2.5" stroke-dasharray="10 8"/><text x="410" y="88" class="ak-tx" fill="#2467c9">Aranan büyüklük ve tür</text>`),
   kat('o',`<polygon points="${AKZ}" fill="rgba(15,143,126,.08)" stroke="#0f8f7e" stroke-width="3" stroke-dasharray="12 8"/>${[[260,170],[560,140],[470,400]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0 0l-7-14a8 8 0 1114 0z" fill="#0f8f7e"/><circle cy="-15" r="3" fill="#fff"/></g>`).join('')}`),
   kat('f',`<g transform="translate(330 432)"><rect x="0" y="0" width="44" height="26" rx="3" fill="#fff" stroke="#7c3aed" stroke-width="2"/><path d="M8 20v-6M16 20v-10M24 20v-4M32 20v-12" stroke="#7c3aed" stroke-width="3"/><path d="M14 26v12M30 26v12" stroke="#7c3aed" stroke-width="2"/></g>`),
   kat('v',`<g fill="rgba(28,135,87,.12)" stroke="#1c8757" stroke-width="2" stroke-dasharray="6 4"><path d="M240 290L330 280 345 350 260 370Z"/><path d="M450 300L560 290 570 360 470 372Z"/><path d="M300 120L380 112 386 170 310 178Z"/></g>${[[300,330],[510,334],[344,148]].map(([x,y])=>`<g transform="translate(${x-9} ${y-9})"><circle cx="9" cy="9" r="10" fill="#1c8757"/><path d="M4 9l4 4 7-8" stroke="#fff" stroke-width="2.4" fill="none"/></g>`).join('')}`),
   kat('y',`<polygon points="${AKZ}" fill="rgba(229,113,31,.06)" stroke="#c0392b" stroke-width="4"/><g transform="translate(540 300)"><circle r="24" fill="#fff" stroke="#c0392b" stroke-width="3"/><circle r="17" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M-8 0l5 5 11-11" stroke="#c0392b" stroke-width="3" fill="none"/></g>`),
   kat('s',AKZN.map(([x,y])=>`<rect x="${x-6}" y="${y-6}" width="12" height="12" fill="#b7791f" stroke="#fff" stroke-width="2" transform="rotate(45 ${x} ${y})"/>`).join('')),
   kat('h',`<g transform="translate(432 356)"><rect x="0" y="10" width="56" height="30" rx="2" fill="#0e7490"/><rect x="14" y="0" width="28" height="12" fill="#0e7490"/><g fill="#cdeef5">${[6,18,30,42].map(x=>`<rect x="${x}" y="17" width="7" height="7"/><rect x="${x}" y="28" width="7" height="7"/>`).join('')}</g><path d="M28 0v-12h12l-3 3 3 3H28" fill="#e5711f"/></g>`),
   kat('i',`<g clip-path="url(#akzc)"><g fill="none" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="4 3">${P.map(([x,y])=>`<rect x="${x}" y="${y}" width="52" height="40"/>`).join('')}</g><path d="M190 261H620M410 80V440" stroke="#4f46e5" stroke-width="10" stroke-dasharray="14 8" opacity=".55"/></g>`),
   kat('kr',`<path d="M800 150L612 196" stroke="#be185d" stroke-width="2.5"/>${[[760,160],[712,172],[664,184]].map(([x,y])=>`<g><path d="M${x} ${y+16}V${y-12}M${x-8} ${y-8}H${x+8}" stroke="#7a1d47" stroke-width="2.5"/></g>`).join('')}<rect x="598" y="180" width="26" height="22" rx="3" fill="#be185d"/><path d="M613 184l-5 8h6l-4 7" stroke="#fff" stroke-width="2" fill="none"/>
     <path d="M180 66C200 90 214 104 232 122" stroke="#2f80c9" stroke-width="5" stroke-dasharray="8 5" fill="none"/><path d="M420 482V432" stroke="#8a6410" stroke-width="5" stroke-dasharray="6 4"/>`),
   kat('yp',`<g clip-path="url(#akzc)"><path d="M190 261H620M410 80V440" stroke="#7d8783" stroke-width="12"/><path d="M190 261H620M410 80V440" stroke="#fff" stroke-width="1.2" stroke-dasharray="10 8"/><g fill="none" stroke="#fff" stroke-width="2.5">${P.map(([x,y])=>`<rect x="${x}" y="${y}" width="52" height="40" rx="2"/>`).join('')}</g></g><path d="M420 432V474" stroke="#7d8783" stroke-width="12"/>
     <g transform="translate(500 170)"><path d="M6 60V0M6 4H60M6 4l18 14M50 4v18" stroke="#a16207" stroke-width="3" fill="none"/><rect x="45" y="22" width="10" height="7" fill="#a16207"/><rect x="0" y="58" width="16" height="5" fill="#a16207"/></g>`),
   kat('sd',`<g clip-path="url(#akzc)">${P.map(([x,y],j)=>j%3===1?'':`<rect x="${x+1}" y="${y+1}" width="50" height="38" rx="2" fill="${j%3===0?'#f6c89f':'#bfe3cc'}"/>`).join('')}${P.map(([x,y],j)=>j%3===0?akFab(x+2,y+3,'#8a5a3b'):'').join('')}</g>`)
  ].join('');
  if(L.kure) return zemin+h;
  return `<div class="ak-ar"><svg viewBox="0 0 800 520" aria-hidden="true"><defs><clipPath id="akzc"><polygon points="${AKZ}"/></clipPath></defs>${zemin}${h}</svg>
    <div class="ak-arb"><b>Sanayi bölgesi arazisi</b><span>${ds.filter(d=>d==='tamam').length}/${L.length} aşama kuruldu · şematik</span></div>
    <div class="ak-arl"><span class="ok"><i></i>Yapıldı</span><span class="tas"><i></i>Yapılıyor</span></div></div>`;
}
// Saat düzeni: A–G kadranın etrafında (A tepede, saat yönünde); adımlar dakika çizgisi.
const AKH={A:'#e5711f',B:'#1c8757',C:'#c0392b',D:'#4f46e5',E:'#be185d',F:'#a16207',G:'#0e7490'};
const akHatlar=()=>SABLON.hatlar.map(h=>{ const adim=hatAdim(h.id), it=[];
  adim.forEach(a=>{ it.push({id:a.id,a}); SABLON.kapilar.filter(k=>k.sonra===a.id).forEach(k=>it.push({id:k.id,k})); });
  return {id:h.id,ad:h.ad,kisa:h.kisa,ik:h.ikon,c:AKH[h.id]||'#5b6a64',it,adim}; }).filter(x=>x.it.length);
// Küre: arazi çizimi kürenin ön yüzüne oturur; enlem-boylam çizgileri, ışık ve gölge ile dünya görünümü.
function akKure(S12,d12,si){
  const sm=d12.indexOf('devam')>=0?d12.indexOf('devam'):d12.findIndex(d=>d!=='tamam'), L=Object.assign(S12.slice(),{kure:1,simdi:sm<0?S12.length-1:sm}), ic2=akArazi(L,d12,si), r=300;
  const enlem=[-200,-120,-40,40,120,200].map(y=>{ const w=Math.sqrt(r*r-y*y); return `<ellipse cx="300" cy="${300+y}" rx="${w}" ry="${w*.18}"/>`; }).join('');
  const boylam=[60,130,200].map(w=>`<ellipse cx="300" cy="300" rx="${w}" ry="${r}"/>`).join('');
  const kur=d12.filter(d=>d==='tamam').length;
  return `<svg class="ak-kure" viewBox="-20 -20 640 640" aria-hidden="true"><defs>
    <clipPath id="akkc"><circle cx="300" cy="300" r="${r}"/></clipPath><clipPath id="akzc"><polygon points="${AKZ}"/></clipPath>
    <radialGradient id="akkg" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#0b3b2a" stop-opacity=".18"/><stop offset="1" stop-color="#062418" stop-opacity=".55"/></radialGradient>
     <radialGradient id="akgl" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf5a" stop-opacity="0"/></radialGradient>
    <radialGradient id="akka" cx="50%" cy="50%" r="50%"><stop offset=".86" stop-color="#7fc7e8" stop-opacity="0"/><stop offset=".94" stop-color="#7fc7e8" stop-opacity=".45"/><stop offset="1" stop-color="#7fc7e8" stop-opacity="0"/></radialGradient></defs>
    <circle cx="300" cy="300" r="${r+20}" fill="url(#akka)"/>
    <g clip-path="url(#akkc)"><rect x="0" y="0" width="600" height="600" fill="#cfdfc4"/><path d="M0 470C120 430 220 520 330 500S520 430 600 470V600H0Z" fill="#9fcbe3"/><path d="M0 90C90 120 140 60 220 80S330 40 360 0H0Z" fill="#a9d0e6"/>
      <g transform="translate(-167 -1) scale(1.15)">${ic2}<polygon points="${AKZ}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 6" opacity=".9"/></g>
      <g fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1.6">${enlem}${boylam}</g>
      <circle cx="300" cy="300" r="${r}" fill="url(#akkg)"/>
      <g class="ak-gece"><rect x="0" y="0" width="600" height="600" fill="#081a33" opacity=".62"/>
        <g transform="translate(-167 -1) scale(1.15)"><g clip-path="url(#akzc)">
          <polygon points="${AKZ}" fill="url(#akgl)"/>
          ${AKP.map(([x,y],j)=>`<g class="ak-pen" style="animation-delay:${(j*137%900)/1000}s">${[[6,8],[18,8],[30,8],[42,8],[6,22],[18,22],[30,22],[42,22]].filter((_,w)=>(j+w)%3).map(([a,b])=>`<rect x="${x+a}" y="${y+b}" width="5" height="5" rx="1"/>`).join('')}</g>`).join('')}
          <g class="ak-lmb">${Array.from({length:13},(_,i)=>`<circle cx="${200+i*34}" cy="261" r="3.2"/>`).join('')}${Array.from({length:12},(_,i)=>`<circle cx="410" cy="${86+i*30}" r="3.2"/>`).join('')}</g>
        </g><polygon points="${AKZ}" fill="none" stroke="#ffd36b" stroke-width="3" opacity=".9"/></g>
        <g transform="translate(300 556)"><rect x="-96" y="-16" width="192" height="32" rx="16" fill="#ffd36b"/><text y="5" text-anchor="middle" class="ak-kt1">Bölge işletimde · ışıklar yandı</text></g></g></g>
    <circle cx="300" cy="300" r="${r}" fill="none" stroke="#fff" stroke-width="6"/>
    <g transform="translate(300 54)"><rect x="-92" y="-17" width="184" height="34" rx="17" fill="rgba(255,255,255,.94)"/><text y="5" text-anchor="middle" class="ak-kt1">Sanayi bölgesi · ${kur}/${S12.length} aşama kuruldu</text></g></svg>`;
}
// Çalışan saat: her adım/kapı bir dakika. Yelkovan döner, geldiği dakikada o adımın kartı açılır.
// Trafik ışığı: bitti yeşil, sürüyor/onayda sarı, başlamadı kırmızı.
IC.pause='M8 5v14M16 5v14';
const AKTR={tamam:'y',gerekmez:'y',devam:'s',onay:'s',acik:'k',kilit:'k'};
const AKTRA={y:'Bitti',s:'Sürüyor',k:'Başlamadı'};
const akIsik=(g,buyuk)=>{ const t=AKTR[g]||'k'; return `<span class="ak-tl t-${t} ${buyuk?'b':''}" title="${AKTRA[t]}"><i class="r"></i><i class="s"></i><i class="g"></i></span>`; };
function akSaat(){
  // 60 dakika = 60 adım. Kapılar dakika değil, iki dakika arasında işarettir. A1 tam tepede (saat 12).
  const H=akHatlar(), D=[], K=[]; H.forEach((h,hi)=>h.it.forEach((z,zi)=>{ if(z.a) D.push({h,hi,zi,z}); else K.push({h,hi,zi,z,k:D.length-1}); }));
  const N=D.length, OF=-90-.5*360/N, bas={}, L={}; D.forEach((x,k)=>{ if(bas[x.hi]===undefined) bas[x.hi]=k; L[x.hi]=(L[x.hi]||0)+1; });
  let simK=D.findIndex(x=>['devam','onayda'].includes(akD(x.z))); if(simK<0) simK=D.findIndex(x=>['acik','hazir','onay_bekliyor'].includes(akD(x.z))); if(simK<0) simK=D.findIndex(x=>!bitti(x.z.id)); // dijitaldeki gorSimdi ile aynı sıra: önce süren, sonra açık iş
  return {H,D,K,N,OF,bas,L,simK,ac:k=>OF+(k+.5)*360/N};
}
const akYelA=(V,k)=>V.ac(k)+90, akAkrA=(V,k)=>{ const hi=V.D[k].hi; return V.OF+(V.bas[hi]+V.L[hi]/2)*360/V.N+90; };
// Karttaki seçili öğe (adım veya kapı) için yelkovanın duracağı dakika: kapıda önündeki adım.
const akKbul=(V,hi,zi)=>{ let r=-1; V.D.forEach((x,k)=>{ if(x.hi===hi&&x.zi<=zi) r=k; }); return r<0?(V.bas[hi]||0):r; };
function akBal(x){ const g=DGRUP[akD(x.z)]||'kilit'; return `${akIsik(g)}<em class="num">${x.z.id}</em><span>${esc((x.z.a||x.z.k).ad)}</span>`; }
// Saati belli bir dakikaya getirir: ibreler döner, o adımın kartı açılır (sayfa yeniden çizilmeden).
const akBlok=z=>z.a?z.a.blok:((SABLON.adimlar.find(a=>a.id===z.k.sonra)||{}).blok);
function akSaatGit(k,oyun){
  const V=akSaat(), x=V.D[k], hal=document.querySelector('.ak-hal'); if(!x||!hal) return;
  const sg=document.querySelector('.ak-sg'), kart=sg&&sg.querySelector('.ak-k'), ayni=kart&&kart.id==='ak-'+x.h.id, sabit=oyun&&bitti(x.z.id);
  ui.akis=ui.akis||{}; if(sabit){ if(!ayni) delete ui.akis[x.h.id]; } else ui.akis[x.h.id]=x.zi; ui.akSec=x.h.id; ui.akK=k;
  const bl=akBlok(x.z); document.querySelectorAll('.ak-kure .ak-kt').forEach(e=>e.classList.toggle('par',e.dataset.k===bl));
  const yv=hal.querySelector('.ak-yuv'); if(yv) yv.classList.toggle('isik',x.z.id==='G6'||bitti('G6'));
  const y=hal.querySelector('.ak-yel'), a=hal.querySelector('.ak-akr');
  if(y){ let na=akYelA(V,k); const ea=+y.dataset.a; while(na<ea-200) na+=360; while(na>ea+200) na-=360; y.dataset.a=na; y.style.transform=`rotate(${na}deg)`;  ui.akYA=na; }
  if(a){ let na=akAkrA(V,k); const ea=+a.dataset.a; while(na<ea-200) na+=360; while(na>ea+200) na-=360; a.dataset.a=na; a.style.transform=`rotate(${na}deg)`;  ui.akAA=na; }
  hal.querySelectorAll('.ak-dk.on').forEach(e=>e.classList.remove('on')); const t=hal.querySelectorAll('.ak-dk')[k]; if(t) t.classList.add('on');
  hal.querySelectorAll('.ak-hn').forEach(e=>e.classList.toggle('on',e.dataset.id===x.h.id));
  const b=hal.querySelector('.ak-bal'); if(b){ b.innerHTML=akBal(x); b.classList.remove('fx'); void b.offsetWidth; b.classList.add('fx'); }
  if(sg&&!(sabit&&ayni)){ sg.innerHTML=akKart(x.h,x.hi+1,V.H.length,`Başlık ${x.h.id} · ${x.hi+1} / ${V.H.length}`); ui.fx={}; const yk=sg.querySelector('.ak-k'); if(yk&&!ayni) yk.classList.add('kay'); else { const ad=sg.querySelector('.ak-ad'); if(ad) ad.classList.add('dg'); } if(typeof cevir==='function') cevir(sg); }
}
function akOynaDugme(){ const d=document.querySelector('[data-act="akoyna"]'); if(d) d.innerHTML=ui.akOyn?ic('pause')+'Durdur':ic('play')+'Oynat'; }
function akDur(){ clearTimeout(window.__akT); ui.akOyn=false; akOynaDugme(); }
// Oynatma: yelkovan dakika dakika ilerler; hedef dakikaya gelince durur.
function akOyna(bas,son){
  clearTimeout(window.__akT); ui.akOyn=true; ui.akHed=son; akOynaDugme();
  let k=bas; const adim=()=>{
    if(!ui.akOyn||!document.querySelector('.ak-hal')){ ui.akOyn=false; return; }
    akSaatGit(k,true); const V=akSaat(), z=V.D[k].z;
    if(k>=son){ ui.akOyn=false; akOynaDugme(); return; }
    k++; const sonraki=V.D[k]; window.__akT=setTimeout(adim,bitti(z.id)?(sonraki&&sonraki.hi!==V.D[k-1].hi?600:260):z.k?1300:1000);
  }; adim();
}
function akisSayfa(){
  const S12=akAsamalar(), d12=S12.map(akDurum), simdi=d12.indexOf('devam')>=0?d12.indexOf('devam'):d12.findIndex(d=>d!=='tamam');
  const H=akHatlar(), top=H.length, dh=H.map(akDurum), ad=SABLON.adimlar.length, bt=SABLON.adimlar.filter(a=>bitti(a.id)).length, kp=SABLON.kapilar.filter(k=>bitti(k.id)).length;
  const hs=dh.indexOf('devam')>=0?dh.indexOf('devam'):dh.findIndex(d=>d!=='tamam');
  let si=H.findIndex(x=>x.id===ui.akSec); if(si<0) si=hs<0?0:hs;
  const gor=ui.akGor!=null&&ui.akGor<S12.length?ui.akGor:(simdi<0?S12.length-1:simdi);
  // Saat: her adım ve kapı bir dakika çizgisi; A–G dilimleri saat rakamı gibi; yelkovan şimdiki adımı, akrep şimdiki başlığı gösterir.
  const V=akSaat(), {D,N,OF,bas,simK,ac}=V, pt=(a,r)=>[50+r*Math.cos(a*Math.PI/180),50+r*Math.sin(a*Math.PI/180)];
  let secK=akKbul(V,si,akSecili(H[si])); if(ui.akK!=null&&D[ui.akK]&&D[ui.akK].hi===si&&ui.akis&&ui.akis[H[si].id]===D[ui.akK].zi) secK=ui.akK;
  const ilk=!ui.akIlk; if(ilk){ ui.akIlk=true; secK=0; }
  const R=44, nod=H.map((h,i)=>{ const a=OF+(bas[i]+V.L[i]/2)*360/N, [x,y]=pt(a,R), d=dh[i], bit=h.adim.filter(z=>bitti(z.id)).length;
    return `<button class="ak-hn s-${d} ${i===si?'on':''}" data-act="aksec" data-id="${h.id}" style="--c:${h.c};left:${x}%;top:${y}%" aria-label="${h.id} ${esc(h.kisa)}">
      <span class="ak-hi">${ic(h.ik)}<em>${d==='tamam'?ic('check'):h.id}</em></span><span class="ak-hl"><b>${h.id} · ${esc(h.kisa)}</b><small class="num">${bit}/${h.adim.length}${d==='devam'?' · sürüyor':''}</small></span></button>`; }).join('');
  const dil=H.map((h,i)=>{ const a0=OF+bas[i]*360/N+.6, a1=OF+(bas[i]+V.L[i])*360/N-.6, [x0,y0]=pt(a0,37.6), [x1,y1]=pt(a1,37.6);
    return `<path d="M${x0} ${y0}A37.6 37.6 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}" class="ak-dl" style="stroke:${h.c}"/>`; }).join('');
  const cz=D.map((x,k)=>{ const a=ac(k), g=DGRUP[akD(x.z)]||'kilit', bes=(k+1)%5===0, [x0,y0]=pt(a,bes?31.6:32.6), [x1,y1]=pt(a,36);
    return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="ak-dk t-${AKTR[g]||'k'} s-${g} ${bes?'kp':''} ${k===secK?'on':''}" data-act="akdk" data-id="${k}"><title>${k+1}. dakika · ${x.z.id} · ${esc(x.z.a.ad)} · ${AKTRA[AKTR[g]||'k']}</title></line>`; }).join('')
    +V.K.map(x=>{ const a=ac(x.k)+.5*360/N, [cx,cy]=pt(a,37.6), g=DGRUP[akD(x.z)]||'kilit';
      return `<rect x="${cx-.8}" y="${cy-.8}" width="1.6" height="1.6" rx=".25" transform="rotate(${a+45} ${cx} ${cy})" class="ak-kpi t-${AKTR[g]||'k'}" data-act="akgit" data-id="${x.h.id}" data-i="${x.zi}"><title>Kapı ${x.z.id} · ${esc(x.z.k.ad)} · ${AKTRA[AKTR[g]||'k']}</title></rect>`; }).join('')
    +(simK>=0?(()=>{ const [x,y]=pt(ac(simK),38.9); return `<circle cx="${x}" cy="${y}" r="1.1" class="ak-sn"><title>Şimdi burada</title></circle>`; })():'');
  const yay=dil+cz;
  const ka=secK<0?0:secK; let ya=akYelA(V,ka), aa=akAkrA(V,ka);
  // Önceki konumdan yumuşak geçiş: eski açıyla çiz, sonra yenisine döndür.
  if(!ilk&&ui.akYA!=null&&ui.akYA!==ya){ const hy=ya, ha=aa; ya=ui.akYA; aa=ui.akAA; setTimeout(()=>{ const y=document.querySelector('.ak-yel'), r=document.querySelector('.ak-akr'); let n=hy; while(n<ya-200) n+=360; while(n>ya+200) n-=360; if(y){ y.dataset.a=n; y.style.transform=`rotate(${n}deg)`; } let m=ha; while(m<aa-200) m+=360; while(m>aa+200) m-=360; if(r){ r.dataset.a=m; r.style.transform=`rotate(${m}deg)`; } ui.akYA=n; ui.akAA=m; },40); }
  else { ui.akYA=ya; ui.akAA=aa; }
  const ibreler=`<svg class="ak-ib" viewBox="0 0 100 100" aria-hidden="true">
    <g class="ak-akr" data-a="${aa}" style="transform:rotate(${aa}deg)"><line x1="50" y1="54" x2="50" y2="30" class="ak-akrep"/></g>
    <g class="ak-yel" data-a="${ya}" style="transform:rotate(${ya}deg)"><line x1="50" y1="55" x2="50" y2="17" class="ak-yelk"/><circle cx="50" cy="19.5" r="1.3" class="ak-yu"/></g>
    <g class="ak-sny"><line x1="50" y1="57" x2="50" y2="15.5" class="ak-snl"/></g>
    <circle cx="50" cy="50" r="2.1" class="ak-mrk"/><circle cx="50" cy="50" r=".8" fill="#fff"/></svg>
    <div class="ak-bal fx">${D[ka]?akBal(D[ka]):''}</div>`;
  const saatBar=`<div class="ak-sb"><button class="btn sm pri" data-act="akoyna">${ic('play')}Oynat</button><button class="btn sm" data-act="akbas">${ic('rotate')}Baştan</button>${simK>=0?`<button class="btn sm" data-act="aksimdi">${ic('flag')}Şimdiye git</button>`:''}
    <span class="ak-lj"><span>${akIsik('kilit')}Başlamadı</span><span>${akIsik('devam')}Sürüyor</span><span>${akIsik('tamam')}Bitti</span></span></div>`;
  if(ilk&&simK>=0) setTimeout(()=>akOyna(0,simK),700);
  return `<div class="page-h"><span class="ico">${ic('route')}</span><div><h1>Saat görünümü</h1><p class="num">${bt}/${ad} adım tamam · ${kp}/${SABLON.kapilar.length} kapı geçildi</p></div>
      ${saatBar}</div>
    <div class="ak-cv"><div class="ak-sl"><div class="ak-hal"><svg class="ak-yy" viewBox="0 0 100 100">${yay}</svg>
      <div class="ak-yuv ${D[secK<0?0:secK]&&(D[secK<0?0:secK].z.id==='G6'||bitti('G6'))?'isik':''}">${(()=>{ const bl=D[secK<0?0:secK]?akBlok(D[secK<0?0:secK].z):''; return akKure(S12,d12,gor).replace(new RegExp(`(class="ak-kt[^"]*)(" data-k="${bl}")`),'$1 par$2'); })()}</div>${ibreler}${nod}</div>
      <div class="ak-gor"><button class="btn sm" data-act="akgor" data-id="${gor-1}" ${gor<=0?'disabled':''} aria-label="Önceki aşama">${ic('undo')}</button>
        <div class="ak-gt"><b>${gor+1}. aşama: ${esc(S12[gor].ad)}</b><small>${gor===simdi?'Bugünkü durum':gor>simdi?'Bu aşama bitince bölge böyle görünecek':'Bu aşamada bölge böyleydi'}</small>
        <span class="ak-gs">${S12.map((x,i)=>`<button class="s-${d12[i]} ${i<=gor?'ic':''} ${i===gor?'on':''}" data-act="akgor" data-id="${i}" title="${i+1}. ${esc(x.ad)}"></button>`).join('')}</span></div>
        <button class="btn sm" data-act="akgor" data-id="${gor+1}" ${gor>=S12.length-1?'disabled':''} aria-label="Sonraki aşama">${ic('chev')}</button>
        ${gor!==simdi&&simdi>=0?`<button class="link" data-act="akgor" data-id="${simdi}">Bugüne dön</button>`:''}</div></div>
      <div class="ak-sg">${akKart(H[si],si+1,top,`Başlık ${H[si].id} · ${si+1} / ${top}`)}</div></div>`;
}
function akTik(act,id,b){
  if(act==='akdk'){ akDur(); akSaatGit(+id); return true; }
  if(act==='akoyna'){ if(ui.akOyn) akDur(); else { const V=akSaat(), k=ui.akK!=null?ui.akK:0; akOyna(k>=V.N-1?0:k+1,V.N-1); } return true; }
  if(act==='akbas'){ const V=akSaat(); akOyna(0,V.simK>=0?V.simK:V.N-1); return true; }
  if(act==='aksimdi'){ akDur(); const V=akSaat(), L=gorSira(), x=L[gorSimdi(L)], k=x?V.D.findIndex(y=>y.z.id===x.z.id):-1;
    // Sıradaki iş bir kapıysa (kapılar dakika çizgisinde değil) kapının kartı açılır; adımsa yelkovan oraya döner.
    if(k>=0) akSaatGit(k); else if(x) gorAdimaGit(x.z.id); else if(V.simK>=0) akSaatGit(V.simK); return true; }
  akDur();
  if(act==='akgor'){ ui.akGor=Math.max(0,+id); return ciz(),true; }
  const L=akHatlar(), j=L.findIndex(x=>x.id===id); if(j<0) return true;
  ui.akis=ui.akis||{}; const as=L[j], s=akSecili(as); let hedef=as.id;
  if(act==='akgit') ui.akis[as.id]=+b.dataset.i;
  else if(act==='akileri'){ if(s<as.it.length-1) ui.akis[as.id]=s+1; else if(L[j+1]){ hedef=L[j+1].id; ui.akis[hedef]=0; } }
  else if(act==='akgeri'){ if(s>0) ui.akis[as.id]=s-1; else if(L[j-1]){ hedef=L[j-1].id; ui.akis[hedef]=L[j-1].it.length-1; } }
  ui.akSec=hedef; ui.akK=null; ui.fx.ak=hedef; ciz(); return true;
}

// Adımın özel işi (eski liste sayfasındaki satırdan): muvafakat/parseller, işletim modülleri, G6 devir, 3B konsept.
// Bunlar olmadan B7 ve G6 gibi adımlar kartın içinden tamamlanamıyordu.
function akEk(a){ const st=S.adim[a.id]; let h='';
  if(a.ozel==='vaat'){ const n=S.parsel.filter(p=>p.d!=='pazarlik'&&p.d!=='hazine').length;
    h+=`<div class="timer">${ic('map')}<span><b>${n}/12</b> ${DEVLET()?'arazi kullanıcısının yazılı muvafakati alındı.':'özel parselde cayma şartlı satış vaadi var.'}</span><span style="flex:1"></span><button class="link" data-act="sayfa" data-id="arazi">${n<12?(DEVLET()?'Muvafakatleri kaydet':'Satış vaatlerini kaydet'):'Parseller'}</button></div>`; }
  h+=islAdimSatir(a); if(a.ozel==='devir') h+=islDevir()+iqsDevirSatir(a);
  if(a.ozel==='konsept') h+=`<div class="timer">${ic('cube')}<span>Kaba yerleşim 3B olarak incelenebilir.</span><span style="flex:1"></span><button class="link" data-act="sayfa" data-id="konsept">3B konsept</button></div>`;
  return h?`<div class="ak-ek">${h}</div>`:''; }
