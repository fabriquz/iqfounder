/* ---------- Ana sayfa: bölge maketi ve A–G başlıkları ---------- */
// Dijital görünümün ana ekranı ve açılış. Ortada izometrik bölge, sağda Saat görünümündeki başlıkların aynısı (A–G, akHatlar):
// aynı adlar, renkler, sayılar ve adım sırası. Sayılar yalnız adımı sayar; kapılar ayrı gösterilir.
// Maket resmi akıştaki 12 aşamadan (AKS blokları) çizilir, küredeki "n/12 aşama kuruldu" ile aynıdır. MK = maketin beş katmanı.
const MK=[
 {id:'1',b:['k','t','o','v']}, // zemin
 {id:'2',b:['f','y','s','h']}, // parseller
 {id:'3',b:['i','kr']},        // yollar ve şebeke
 {id:'4',b:['yp']},            // binalar
 {id:'5',b:['sd']}             // işletme ışıkları
];
const ANA_FILM=5600; // kuruluş filmi (ms); bitince bugünkü duruma geçer
function anaVeri(){
  const S12=akAsamalar(), L=gorSira(), x=L[gorSimdi(L)], son=SABLON.adimlar.every(a=>bitti(a.id))&&SABLON.kapilar.every(k=>bitti(k.id));
  const M=MK.map(m=>{ const as=m.b.map(id=>S12.find(a=>a.id===id)).filter(Boolean), it=as.flatMap(a=>a.it), ad=as.flatMap(a=>a.adim), bt=ad.filter(a=>bitti(a.id)).length;
    return Object.assign({it,oran:ad.length?bt/ad.length:0,tam:it.length>0&&it.every(z=>bitti(z.id))},m); });
  const D=akHatlar().map((h,hi)=>{ const bt=h.adim.filter(a=>bitti(a.id)).length, kb=h.it.filter(z=>z.k&&bitti(z.id)).length, kn=h.it.length-h.adim.length;
    return Object.assign({hi,n:h.adim.length,bt,kn,kb,oran:h.adim.length?bt/h.adim.length:0,tam:h.it.every(z=>bitti(z.id)),simdi:!son&&x.h.id===h.id},h); });
  const A=D.flatMap(d=>d.it.map(z=>({d,z}))), ai=ui.anaAd?A.findIndex(y=>y.z.id===ui.anaAd):-1;
  const sec=ai>=0?A[ai].d:D.find(d=>d.id===ui.anaSec)||D.find(d=>d.simdi)||D[D.length-1];
  // Seçili başlığın makette vurgulanan katmanı: açık adımın, yoksa başlıktaki sıradaki işin katmanı.
  const sz=ai>=0?A[ai].z:(sec.it.find(z=>!bitti(z.id))||sec.it[sec.it.length-1]), mk=ai<0&&ui.anaMk?ui.anaMk:(MK.find(m=>m.b.includes(akBlok(sz)))||MK[0]).id; // makette basılan katman vurgulu kalır
  return {D,M,x,son,A,ai,sec,mk,kur:S12.filter(s=>akDurum(s)==='tamam').length,n12:S12.length};
}
// Maketin bir katmanına basınca o katmandaki sıradaki işin başlığı seçilir.
function anaMkBaslik(V,mid){ const m=V.M.find(y=>y.id===mid); if(!m) return null; const z=m.it.find(y=>!bitti(y.id))||m.it[m.it.length-1]; const d=z&&V.D.find(h=>h.it.some(y=>y.id===z.id)); return d?d.id:null; }
// Arazi düzlemi: u ve v 0-1 arası; ekrana 30 derecelik izometrik izdüşüm.
const anaP=(u,v)=>[797+(u-v)*617,258+(u+v)*356], anaN=p=>p.map(q=>q.map(n=>n.toFixed(1)).join(',')).join(' ');
const ANA_K=[.125,.35,.65,.875];
// Parseller [sütun, satır, renk, yükseklik]; y = yeşil alan.
const ANA_PRS=[[0,0,'t',42],[1,0,'y'],[0,1,'m',89],[2,0,'m',60],[1,1,'t',41],[0,2,'s',124],[3,0,'t',70],[2,1,'y'],[1,2,'m',89],[0,3,'t',70],[3,1,'m',60],[2,2,'t',41],[1,3,'s',124],[3,2,'y'],[2,3,'m',89],[3,3,'t',42]];
function anaBina(cx,cy,r,h,i,cls,d){
  const w=82, e=47.4, sr=Math.max(1,Math.floor((h-12)/25)), isik=(yz,s,k)=>(i*7+yz*5+s*3+k*11)%5>0;
  const pen=yz=>Array.from({length:sr*3},(_,q)=>{ const s=Math.floor(q/3), k=q%3; return isik(yz,s,k)?`<rect x="${12+k*23}" y="${-h+9+s*25}" width="14" height="10" class="${(i+s+k+yz)%3?'':'b'}"/>`:''; }).join('');
  const yuz=(yz,tr)=>`<g transform="${tr}"><g class="an5-yz"><rect x="0" y="${-h}" width="${w}" height="${h}" class="an5-f${yz}"/></g><g class="an5-pn">${pen(yz)}</g></g>`;
  return `<g class="an5-bn r-${r} ${cls}" data-act="ysec" data-id="m4" style="--d:${d}ms;--h:${h}px">
    <polygon points="${anaN([[cx,cy-e],[cx+w,cy],[cx,cy+e],[cx-w,cy]])}" class="an5-tb"/>
    ${yuz(1,`translate(${cx-w} ${cy}) skewY(30)`)}${yuz(2,`translate(${cx} ${cy+e}) skewY(-30)`)}
    <polygon points="${anaN([[cx,cy-h-e],[cx+w,cy-h],[cx,cy-h+e],[cx-w,cy-h]])}" class="an5-ct"/></g>`;
}
function anaMaket(V){
  const o=V.M.map(d=>d.tam?1:d.oran), say=(n,f)=>f>=1?n:Math.floor(n*f+1e-6), bina=ANA_PRS.filter(p=>p[2]!=='y').length;
  const nP=say(16,o[1]), nB=say(bina,o[3]), nA=say(16,o[4]);
  const cz=Array.from({length:9},(_,i)=>(i+1)/10).filter(t=>t!==.5).map(t=>{ const a=anaP(t,0),b=anaP(t,1),c=anaP(0,t),d=anaP(1,t); return `<path d="M${a}L${b}M${c}L${d}"/>`; }).join('');
  let ib=0; const prs=[], ust=[];
  ANA_PRS.forEach(([a,b,r,h],i)=>{ const u=ANA_K[a], v=ANA_K[b], [cx,cy]=anaP(u,v), k=.083;
    prs.push(`<polygon points="${anaN([anaP(u-k,v-k),anaP(u+k,v-k),anaP(u+k,v+k),anaP(u-k,v+k)])}" class="an5-pr ${i<nP?'v':''}" data-act="ysec" data-id="m2" style="--d:${500+i*70}ms"/>`);
    if(r==='y'){ ust.push(`<g class="an5-ys ${i<nA?'v':''}" data-act="ysec" data-id="m5" style="--d:${3300+i*60}ms">${[[0,-44],[-26,-30],[26,-30],[-52,-15],[0,-15],[52,-15],[26,0]].map(([x,y])=>`<circle cx="${cx+x}" cy="${cy+y}" r="15" class="h"/><circle cx="${cx+x}" cy="${cy+y}" r="4.6"/>`).join('')}</g>`); return; }
    ust.push(anaBina(cx,cy,r,h,i,(ib<nB?'v ':'')+(ib<nB&&i<nA?'acik':''),1900+ib*130)); ib++; });
  const yol=[[anaP(.5,0),anaP(.5,1)],[anaP(0,.5),anaP(1,.5)]], sin=[anaP(0,1),anaP(0,0),anaP(1,0),anaP(1,1)];
  const nok=yol.map(([a,b],y)=>[0,1].map(j=>`<circle r="5" class="an5-nk"><animateMotion dur="${7+y}s" begin="${-j*3.5-y}s" repeatCount="indefinite" path="M${j?a:b}L${j?b:a}"/></circle>`).join('')).join('');
  return `<svg class="an5-sv" viewBox="160 236 1274 752" aria-hidden="true" style="--o1:${o[0]};--o3:${o[2]}"><defs>
      ${[['t','#f0935a','#c98658'],['m','#3fa3e0','#2f86c2'],['s','#efb85a','#c79a4c']].map(([k,a,b])=>`<linearGradient id="an5c${k}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="an5y${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".72"/><stop offset="1" stop-color="#0c1d30" stop-opacity=".9"/></linearGradient><linearGradient id="an5z${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}" stop-opacity=".62"/><stop offset="1" stop-color="${b}" stop-opacity=".3"/></linearGradient>`).join('')}
      <radialGradient id="an5g"><stop offset="0" stop-color="#3fe0c4" stop-opacity=".75"/><stop offset="1" stop-color="#3fe0c4" stop-opacity="0"/></radialGradient></defs>
    <g class="k1" data-act="ysec" data-id="m1"><polygon points="${anaN(sin)}" class="an5-zm"/><g class="an5-iz">${cz}</g><polygon points="${anaN(sin)}" class="an5-sp"/><polygon points="${anaN(sin)}" pathLength="100" class="an5-sn"/></g>
    <g class="k2">${prs.join('')}</g>
    <g class="k3" data-act="ysec" data-id="m3">${yol.map(([a,b])=>{ const d=`M${a}L${b}`; return `<path d="${d}" class="an5-yp"/><path d="${d}" pathLength="100" class="an5-yh"/><path d="${d}" pathLength="100" class="an5-yl"/>`; }).join('')}<g class="an5-ns ${o[2]>=1?'v':''}">${nok}</g></g>
    <g class="k4 k5">${ust.join('')}</g></svg>`;
}
function anaDuraklar(V){
  return V.D.map(d=>{ const on=d.id===V.sec.id, dr=d.tam?'tam':d.simdi?'simdi':d.bt?'kis':'bos';
    // Seçili başlıkta sıradaki işler (adım ve kapı) listelenir; Saatteki "Bu başlıktaki adımlar" ile aynı sıra.
    const alt=(()=>{ const k=d.it.filter(z=>!bitti(z.id)); return (k.length?k:d.it).slice(0,4).map(z=>[z.id,(z.a||z.k).ad,z.id,DGRUP[akD(z)]||'kilit',!!z.k]); })();
    return `<li class="an5-d ${dr} ${on?'on':''}" style="--hc:${d.c}"><button class="an5-db" data-act="ysec" data-id="${d.id}" aria-expanded="${on}"><span class="an5-h" style="--p:${Math.round(d.oran*100)}">${d.tam?ic('check'):`<i>${d.id}</i>`}</span>
        <span class="an5-dn"><b>${d.id} · ${esc(d.kisa)}</b>${d.simdi?'<small>Şimdi burada</small>':''}</span><em class="num">${d.bt}/${d.n}</em></button>
      ${on?`<div class="an5-al">${alt.map(([id,ad,n,s,kp])=>`<button data-act="yadim" data-id="${id}" class="s-${s} ${kp?'kp':''}">${kp?ic('gate'):'<i></i>'}<span>${esc(ad)}</span><em class="num">${n}</em></button>`).join('')}</div>`:''}</li>`; }).join('');
}
// Açık adım maketin yanında, Saat görünümündeki kartın aynısıyla (akKart) işlenir: başlık, sayılar, adım listesi, Geri/İleri.
function anaAdimKart(V){
  const {d,z}=V.A[V.ai]; ui.akis=ui.akis||{}; ui.akis[d.id]=d.it.indexOf(z);
  return `<div class="an5-ah"><button class="an5-gr" data-act="ysec" data-id="${d.id}">${ic('undo')}<span>Başlıklar</span></button></div>
    <div class="an5-kk">${akKart(d,d.hi+1,V.D.length,`Başlık ${d.id} · ${d.hi+1} / ${V.D.length}`)}</div>`;
}
function anaYan(V){
  if(V.ai>=0) return anaAdimKart(V);
  const say=(L,f)=>L.filter(f).length, ad=SABLON.adimlar, kp=SABLON.kapilar;
  return `<ol>${anaDuraklar(V)}</ol><footer class="num"><span><b>${say(ad,a=>bitti(a.id))}/${ad.length}</b> <span>adım tamam</span></span><span><b>${say(kp,k=>bitti(k.id))}/${kp.length}</b> <span>kapı geçildi</span></span></footer>`;
}
function anaMod(){ return ui.anaT0!=null&&Date.now()-ui.anaT0<ANA_FILM?'film':ui.anaM==='plan'?'plan':'bugun'; }
const anaSade=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
function anaFilm(){ clearTimeout(window.__anaT); ui.anaM='bugun'; if(anaSade()){ ui.anaT0=null; return; } ui.anaT0=Date.now(); window.__anaT=setTimeout(()=>{ ui.anaT0=null; anaSinif(); },ANA_FILM); }
// Sayfa yeniden çizilmeden görünüm sınıfını ve seçili düğmeyi değiştirir (geçiş yumuşak olur).
function anaSinif(){ const e=document.querySelector('.an5'); if(!e) return; const m=anaMod(); e.classList.remove('film','plan','bugun'); e.classList.add(m);
  e.querySelectorAll('[data-act="ymod"]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.id==='bugun')===(m==='bugun'))); }
function anaSayfa(){
  if(!ui.anaIlk&&!ui.anaAd){ ui.anaIlk=true; anaFilm(); }
  const V=anaVeri(), m=anaMod(), n=isler(ben()).n, z=V.x.z;
  const sg=(id,t)=>`<button data-act="ymod" data-id="${id}" aria-pressed="${(id==='bugun')===(m==='bugun')}">${t}</button>`;
  return `<section class="an5 ${m} sec-${V.mk} ${V.ai>=0?'adimda':''}" style="--t0:${ui.anaT0!=null?ui.anaT0-Date.now():0}ms">
    <div class="an5-yz0" aria-hidden="true">${Array.from({length:26},(_,i)=>`<i class="${i%5?'':'t'}" style="left:${(i*37+11)%100}%;top:${(i*53+7)%100}%;animation-delay:${-(i*7%60)/10}s"></i>`).join('')}</div>
    <span class="an5-ks a"></span><span class="an5-ks b"></span><span class="an5-ks c"></span><span class="an5-ks d"></span>
    <header class="an5-b"><h1 class="logo" data-noc aria-label="IQFounder"><span><b>IQ</b>Founder</span><span class="dots"><i></i><i></i><i></i><i></i></span></h1><p>Sanayi bölgesi adım adım kurulur</p></header>
    <div class="an5-mk">${anaMaket(V)}<span class="an5-kt num">Sanayi bölgesi · <b>${V.kur}/${V.n12}</b> aşama kuruldu</span></div>
    <aside class="an5-p">${anaYan(V)}</aside>
    <div class="an5-alt">
      ${V.son?`<button class="an5-dv" data-act="sayfa" data-id="isletim">${ic('check')}<span><small>Kurulum tamamlandı</small><b>İşletime hazırlık</b></span>${ic('chev')}</button>`:`<button class="an5-dv" data-act="git" data-id="${z.id}">${ic('play')}<span><small>Kaldığınız adım</small><b><span>${z.id}</span> · <span>${esc((z.a||z.k).ad)}</span></b></span>${ic('chev')}</button>`}
      <button class="an5-bt" data-act="sayfa" data-id="genel">${ic('brief')}<span>Yapılacaklar</span>${n?`<em class="num">${n}</em>`:''}</button>
      <span class="an5-bs"></span>
      <div class="an5-sg" role="group" aria-label="Maket">${sg('bugun','Bugün')}${sg('plan','Kurulmuş hâli')}</div>
      <button class="an5-bt k" data-act="yfilm" title="Kuruluşu izle" aria-label="Kuruluşu izle">${ic('play')}</button>
    </div></section>`;
}
function anaTik(act,id){
  const e=document.querySelector('.an5'); if(!e) return;
  if(act==='ymod'){ clearTimeout(window.__anaT); ui.anaT0=null; ui.anaM=id; return anaSinif(); }
  if(act==='yfilm'){ anaFilm(); e.style.setProperty('--t0','0ms'); e.classList.remove('film','plan','bugun'); void e.offsetWidth; return anaSinif(); }
  if(act==='ysec'){ const mk=/^m\d$/.test(id), V0=anaVeri(); ui.anaSec=mk?(anaMkBaslik(V0,id.slice(1))||ui.anaSec):id; ui.anaMk=mk?id.slice(1):null; ui.anaAd=null; } else if(act==='yadim'){ ui.anaAd=id; } else return;
  // Yalnız yan panel yenilenir; maket yerinde kalır.
  const V=anaVeri(), p=e.querySelector('.an5-p'), odak=p.contains(document.activeElement); ui.anaSec=V.sec.id;
  e.className=e.className.replace(/sec-\d/,'sec-'+V.mk); e.classList.toggle('adimda',V.ai>=0); p.innerHTML=anaYan(V); cevir(p); adresYaz();
  if(odak){ const o=p.querySelector(act==='ysec'?`[data-act="ysec"][data-id="${ui.anaSec}"]`:'.ak-k footer .btn.pri')||p.querySelector('button'); if(o) o.focus(); }
}
