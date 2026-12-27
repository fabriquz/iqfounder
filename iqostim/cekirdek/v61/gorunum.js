/* ---------- Görünüm seçimi: Saat görünümü ve Adım adım görünüm ---------- */
// Menüdeki "Görünüm seç" iki görünümü yan yana gösterir; ana sayfadan da doğrudan seçilir (ana.js).
// Seçim hatırlanır (iq50-gor); menüdeki A–G ve başka sayfalardan adıma gitme seçili görünüme yönlenir.
IC.grid='M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z';
IC.steps='M4 5h16v14H4zM4 9h16M8 13h8M8 16h5';
const gorTercih=()=>ui.gor==='adim'?'adim':'saat';
function gorSakla(v){ ui.gor=v; try{ localStorage.setItem('iq50-gor',v); }catch(e){} }
// Adım adım sırası: A–G başlıkları, her başlıkta adımlar ve aralarındaki kapılar.
function gorSira(){ const L=[]; akHatlar().forEach((h,hi)=>h.it.forEach((z,zi)=>L.push({h,hi,zi,z}))); return L; }
function gorSimdi(L){ let i=L.findIndex(x=>['devam','onayda'].includes(akD(x.z))); if(i<0) i=L.findIndex(x=>['acik','hazir','onay_bekliyor'].includes(akD(x.z))); if(i<0) i=L.findIndex(x=>!bitti(x.z.id)); return i<0?L.length-1:i; }
function gorHatIlk(L,hid){ const s=L.map((x,i)=>[x,i]).filter(([x])=>x.h.id===hid); const a=s.find(([x])=>!bitti(x.z.id)); return a?a[1]:(s[0]?s[0][1]:0); }
// Bir adıma git: seçili görünümde açılır (saatte kart o adıma gelir, adım adımda o adımın sayfası açılır).
function gorAdimaGit(id){
  akDur();
  const L=gorSira(), x=L.find(y=>y.z.id===id); if(!x) return git('gorunum',null);
  if(gorTercih()==='adim'){ ui.adimId=id; return git('adim',null); }
  ui.akis=ui.akis||{}; ui.akis[x.h.id]=x.zi; ui.akSec=x.h.id; ui.akK=null; ui.akIlk=true; ui.fx.ak=x.h.id; git('akis',null);
}
function gorHataGit(hid){ akDur(); const L=gorSira(); if(gorTercih()==='adim'){ ui.adimId=L[gorHatIlk(L,hid)].z.id; return git('adim',null); } ui.akSec=hid; ui.akK=null; ui.akIlk=true; ui.fx.ak=hid; git('akis',null); }
// Sayfa başlığında görünüm anahtarı: Saat | Adım adım
const gorAnahtar=on=>`<div class="gr-sw" role="group" aria-label="Görünüm"><button class="${on==='saat'?'on':''}" data-act="gorsec" data-id="saat">${ic('clock')}Saat</button><button class="${on==='adim'?'on':''}" data-act="gorsec" data-id="adim">${ic('steps')}Adım adım</button></div>`;

// Küçük resimler: gerçek veriden çizilir (saat çizgileri ve adım şeridi bugünkü durumu gösterir).
function gorMiniSaat(){
  const V=akSaat(), {D,N,OF,simK}=V, pt=(a,r)=>[50+r*Math.cos(a*Math.PI/180),50+r*Math.sin(a*Math.PI/180)], k=simK<0?N-1:simK;
  const cz=D.map((x,i)=>{ const a=OF+(i+.5)*360/N, g=DGRUP[akD(x.z)]||'kilit', [x0,y0]=pt(a,(i+1)%5===0?35:37.5), [x1,y1]=pt(a,42); return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="t-${AKTR[g]||'k'}"/>`; }).join('');
  const dl=V.H.map((h,i)=>{ const a=OF+(V.bas[i]+V.L[i]/2)*360/N, [x,y]=pt(a,47.5); return `<circle cx="${x}" cy="${y}" r="3.6" fill="#fff" stroke="${h.c}" stroke-width="1"/><text x="${x}" y="${y+1.5}" text-anchor="middle" fill="${h.c}">${h.id}</text>`; }).join('');
  const ya=OF+(k+.5)*360/N, [yx,yy]=pt(ya,30), hi=D[k]?D[k].hi:0, aa=OF+(V.bas[hi]+V.L[hi]/2)*360/N, [ax,ay]=pt(aa,20);
  return `<svg class="gr-ms" viewBox="-2 -2 104 104" aria-hidden="true"><circle cx="50" cy="50" r="33" class="gr-kr"/>${cz}${dl}
    <line x1="50" y1="50" x2="${ax}" y2="${ay}" class="gr-akr"/><line x1="50" y1="50" x2="${yx}" y2="${yy}" class="gr-yel"/><circle cx="50" cy="50" r="2" class="gr-mrk"/></svg>`;
}
function gorMiniAdim(x,L){
  const g=DGRUP[akD(x.z)]||'kilit', n=x.z.a||x.z.k;
  const ser=akHatlar().map(h=>`<span class="gr-mh" style="flex:${h.it.length}">${h.it.map(z=>`<i class="t-${AKTR[DGRUP[akD(z)]||'kilit']||'k'} ${z.id===x.z.id?'on':''}"></i>`).join('')}</span>`).join('');
  return `<div class="gr-ma" aria-hidden="true"><div class="gr-mser">${ser}</div>
    <div class="gr-mk" style="--c:${x.h.c}"><div class="gr-mk1"><span class="gr-mi">${ic(x.z.k?'gate':konuIk(x.z.a.ad,HAT[x.z.a.hat].ikon))}</span><div><small>${x.z.id} · ${esc(x.h.kisa)}</small><b>${esc(n.ad)}</b></div>${akIsik(g,1)}</div>
      <span class="gr-ml"></span><span class="gr-ml k"></span><span class="gr-ml"></span>
      <div class="gr-mnav"><span>${ic('undo')}Geri</span><span class="p">İleri${ic('chev')}</span></div></div></div>`;
}
function gorunumSayfa(){
  const L=gorSira(), s=gorSimdi(L), x=L[s], son=ui.gorSon||null, ad=SABLON.adimlar.length, bt=SABLON.adimlar.filter(a=>bitti(a.id)).length;
  const kart=(id,bas,alt,mad,res)=>`<article class="gr-k ${son===id?'son':''}">
      ${son===id?`<span class="gr-son">${ic('check')}Son seçiminiz</span>`:''}
      <div class="gr-res">${res}</div>
      <div class="gr-tx"><h2>${ic(id==='saat'?'clock':'steps')}${bas}</h2><p>${alt}</p><ul>${mad.map(m=>`<li>${ic('check')}${m}</li>`).join('')}</ul></div>
      <button class="btn pri gr-bt" data-act="gorsec" data-id="${id}">${id==='saat'?'Saat görünümüyle başla':'Adım adım başla'}${ic('chev')}</button></article>`;
  return `<div class="gr-pg"><div class="gr-h"><h1>Kurulumu nasıl izlemek istersiniz?</h1>
      <p>İki görünüm aynı kurulumu gösterir. Birini seçin, istediğiniz an üstteki düğmeyle diğerine geçin.</p>
      <div class="gr-now">${akIsik(DGRUP[akD(x.z)]||'kilit')}<span>Şimdi:</span><b>${x.z.id} · ${esc((x.z.a||x.z.k).ad)}</b><em class="num">${bt}/${ad} adım tamam</em></div></div>
    <div class="gr-ks">
      ${kart('saat','Saat görünümü','Bütün kurulum tek ekranda. Her adım bir dakika; yelkovan şimdiki adımı gösterir, adım kartı yanında açılır.',['60 adımı bir bakışta görürsünüz','Hangi başlıkta olduğunuz hemen anlaşılır','Bölgenin aşama aşama kuruluşu ortada görünür'],`<div class="gr-rs">${gorMiniSaat()}<div class="gr-rk"><span></span><span></span><span class="k"></span><span></span></div></div>`)}
      ${kart('adim','Adım adım görünüm','Her adım kendi sayfasında. Yalnız o adımın işi önünüzde durur; Geri ve İleri ile sırayla ilerlersiniz.',['Sıradaki işe odaklanırsınız','Sorumlu, muhatap, dayanak ve belgeler tam sayfada','Her adımın kendi adresi olur, paylaşılabilir'],gorMiniAdim(x,L))}
    </div></div>`;
}

function adimSayfa(){
  const L=gorSira(); let i=L.findIndex(y=>y.z.id===ui.adimId); if(i<0){ i=gorSimdi(L); ui.adimId=L[i].z.id; }
  const x=L[i], H=akHatlar(), ad=SABLON.adimlar.length, bt=SABLON.adimlar.filter(a=>bitti(a.id)).length, kp=SABLON.kapilar.filter(k=>bitti(k.id)).length, sm=gorSimdi(L);
  const no=x.z.a?L.slice(0,i+1).filter(y=>y.z.a).length:0;
  const ser=H.map(h=>{ const bit=h.it.filter(z=>bitti(z.id)).length, on=h.id===x.h.id;
    return `<div class="gr-sh ${on?'on':''}" style="--c:${h.c};flex:${h.it.length+3}"><button class="gr-shb" data-act="gorhat" data-id="${h.id}"><b>${h.id}</b><span>${esc(h.kisa)}</span><em class="num">${bit}/${h.it.length}</em></button>
      <div class="gr-shd">${h.it.map(z=>{ const g=DGRUP[akD(z)]||'kilit'; return `<button class="gr-d t-${AKTR[g]||'k'} ${z.k?'kp':''} ${z.id===x.z.id?'on':''}" data-act="gorgit" data-id="${z.id}" title="${z.id} · ${esc((z.a||z.k).ad)} · ${AKTRA[AKTR[g]||'k']}"></button>`; }).join('')}</div></div>`; }).join('');
  const nv=(j,yon)=>{ const y=L[j]; if(!y) return `<span class="gr-nb bos"></span>`;
    return `<button class="gr-nb ${yon}" data-act="gorgit" data-id="${y.z.id}">${yon==='geri'?ic('undo'):''}<span><small>${yon==='geri'?'Önceki':'Sonraki'}${y.h.id!==x.h.id?' başlık':''}</small><b>${y.z.id} · ${esc((y.z.a||y.z.k).ad)}</b></span>${yon==='ileri'?ic('chev'):''}</button>`; };
  const lst=x.h.it.map(z=>{ const d=akD(z), g=DGRUP[d]||'kilit'; return `<button class="ak-li s-${g} ${z.id===x.z.id?'on':''}" data-act="gorgit" data-id="${z.id}"><span class="ak-lk t-${AKTR[g]||'k'}">${ic(z.k?'gate':konuIk(z.a.ad,HAT[z.a.hat].ikon))}</span><em class="num">${z.id}</em><span class="ak-ln">${esc((z.a||z.k).ad)}</span><span class="ak-ld">${AD[d]||''}</span></button>`; }).join('');
  return `<div class="page-h"><span class="ico">${ic('steps')}</span><div><h1>Adım adım</h1><p class="num">${bt}/${ad} adım tamam · ${kp}/${SABLON.kapilar.length} kapı geçildi</p></div>
      <span class="gr-sp"></span>${i!==sm?`<button class="btn sm" data-act="gorgit" data-id="${L[sm].z.id}">${ic('flag')}Şimdiki adıma git</button>`:''}</div>
    <div class="gr-ser">${ser}</div>
    <div class="gr-ag">
      <article class="gr-ak ${ui.fx.adim?'fx':''}" style="--c:${x.h.c}">
        <div class="gr-akh"><span class="gr-hb">${ic(x.h.ik)}${x.h.id} · ${esc(x.h.ad)}</span><span>${esc(x.h.kisa)} başlığında ${x.h.it.findIndex(z=>z.id===x.z.id)+1}. sıra</span>${i===sm?`<span class="gr-bu">${ic('flag')}Şimdi burada</span>`:''}</div>
        <div class="gr-akb ak-ad">${akAdim(x.z)}</div>
        <footer class="gr-nav">${nv(i-1,'geri')}<span class="gr-say num">${x.z.a?`Adım <b>${no}</b> / ${ad}`:`Kapı <b>${x.z.id}</b>`}</span>${nv(i+1,'ileri')}</footer>
      </article>
      <aside class="gr-yan" style="--c:${x.h.c}"><div class="ak-lh">${x.h.id} · ${esc(x.h.kisa)} başlığındaki adımlar</div><div class="ak-ls">${lst}</div></aside>
    </div>`;
}
// Üst çubukta tek düğme: saatteyken Adım adıma, adım adımdayken Saate geçer; bulunduğun adım korunur.
function gorTusu(){ const t=document.getElementById('btn-gor'); if(!t) return; const sy=ui.sayfa;
  if(sy==='gorunum'||sy==='ana'){ t.hidden=true; return; } t.hidden=false;
  const hedef=sy==='adim'?'saat':sy==='akis'?'adim':gorTercih();
  t.innerHTML=ic(hedef==='saat'?'clock':'steps')+`<span class="tx">${hedef==='saat'?'Saat görünümüne geç':'Adım adıma geç'}</span>`;
  t.title=hedef==='saat'?'Saat görünümüne geç':'Adım adım görünüme geç'; t.dataset.id=hedef; }
function gorSaatAdim(){ const H=akHatlar(); let h=H.find(x=>x.id===ui.akSec); if(!h){ const L=gorSira(); return L[gorSimdi(L)].z.id; } return h.it[akSecili(h)].id; }
function gorTik(act,id){
  if(act==='gorcevir'){ const hedef=id||'saat';
    if(hedef==='adim'){ if(ui.sayfa==='akis') ui.adimId=gorSaatAdim(); gorSakla('adim'); ui.gorSon='adim'; akDur(); if(!ui.adimId){ const L=gorSira(); ui.adimId=L[gorSimdi(L)].z.id; } ui.fx.adim=1; return git('adim',null); }
    gorSakla('saat'); ui.gorSon='saat'; if(ui.sayfa==='adim'&&ui.adimId) return gorAdimaGit(ui.adimId); return git('akis',null); }
  if(act==='gorsec'){ gorSakla(id); ui.gorSon=id; if(id==='adim'){ if(!ui.adimId){ const L=gorSira(); ui.adimId=L[gorSimdi(L)].z.id; } ui.fx.adim=1; return git('adim',null); } return git('akis',null); }
  if(act==='gorgit'){ ui.adimId=id; ui.fx.adim=1; return git('adim',null); }
  if(act==='gorhat') return gorHataGit(id);
  if(act==='hatgit') return gorHataGit(id);
}
document.addEventListener('keydown',e=>{
  if(ui.sayfa!=='adim'||ui.sheet||ui.evrak||ui.asistan||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')) return;
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft') return;
  const L=gorSira(), i=L.findIndex(y=>y.z.id===ui.adimId), j=i+(e.key==='ArrowRight'?1:-1);
  if(L[j]){ e.preventDefault(); ui.adimId=L[j].z.id; ui.fx.adim=1; git('adim',null); }
});
