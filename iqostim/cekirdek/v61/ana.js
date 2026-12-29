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
    <header class="an5-b"><div class="an5-lm"><h1 class="logo" data-noc aria-label="IQFounder"><svg class="iql" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 137.6 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="16" style="fill:none;stroke:#b84a08" stroke-width="5.4" stroke-dasharray="4.55 1.733" transform="rotate(-8 20 20)"/><path d="M20 12L27.5 16L20 20L12.5 16Z" style="fill:#0c2a44"/><g style="fill:none;stroke:#0c2a44" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 20.2L20 24L27.2 20.2"/><path d="M12.8 24.4L20 28.2L27.2 24.4"/></g><path style="fill:#b84a08" d="M49.37 26.4V14.05H52.05V26.4ZM62.63 28.74 60.62 26.58Q60.49 26.6 60.35 26.61Q60.2 26.62 60.08 26.62Q58.15 26.62 56.760 25.91Q55.36 25.19 54.62 23.77Q53.87 22.35 53.87 20.23Q53.87 18.05 54.62 16.64Q55.38 15.22 56.8 14.53Q58.22 13.84 60.19 13.84Q62.18 13.84 63.6 14.53Q65.01 15.22 65.77 16.64Q66.52 18.05 66.52 20.23Q66.52 22.48 65.69 23.92Q64.87 25.36 63.35 26.04L66.13 28.74ZM60.19 24.42Q61.07 24.42 61.73 24.17Q62.4 23.92 62.85 23.41Q63.3 22.91 63.53 22.18Q63.77 21.45 63.77 20.51V19.96Q63.77 19 63.53 18.26Q63.3 17.53 62.85 17.03Q62.4 16.54 61.73 16.28Q61.07 16.03 60.19 16.03Q59.32 16.03 58.66 16.28Q57.99 16.54 57.54 17.03Q57.09 17.530 56.87 18.26Q56.64 19 56.64 19.96V20.51Q56.64 21.45 56.87 22.18Q57.09 22.91 57.54 23.41Q57.99 23.92 58.66 24.17Q59.32 24.42 60.19 24.42Z"/><path style="fill:#0c2a44" d="M68.34 26.4V14.05H77.45V16.25H71.02V19.31H76.76V21.49H71.02V26.4ZM83.32 26.62Q81.77 26.62 80.69 26.09Q79.61 25.55 79.05 24.45Q78.49 23.34 78.49 21.67Q78.49 19.96 79.05 18.87Q79.61 17.78 80.69 17.25Q81.77 16.72 83.32 16.72Q84.9 16.72 85.97 17.25Q87.04 17.78 87.6 18.87Q88.16 19.96 88.16 21.67Q88.16 23.34 87.6 24.45Q87.04 25.55 85.97 26.09Q84.9 26.62 83.32 26.62ZM83.32 24.67Q84.14 24.67 84.64 24.37Q85.13 24.06 85.37 23.43Q85.6 22.8 85.6 21.88V21.45Q85.6 20.53 85.37 19.9Q85.13 19.27 84.64 18.96Q84.14 18.64 83.32 18.64Q82.51 18.64 82.01 18.96Q81.52 19.27 81.28 19.9Q81.05 20.53 81.05 21.45V21.88Q81.05 22.8 81.28 23.43Q81.52 24.06 82.01 24.37Q82.51 24.67 83.32 24.67ZM92.69 26.62Q91.25 26.62 90.41 25.82Q89.56 25.03 89.56 23.27V16.93H92.06V22.85Q92.06 23.32 92.17 23.64Q92.28 23.95 92.49 24.15Q92.69 24.35 93 24.44Q93.31 24.53 93.68 24.53Q94.24 24.53 94.69 24.26Q95.14 23.99 95.39 23.51Q95.65 23.03 95.65 22.44V16.93H98.15V26.4H96.1L95.92 25.1H95.79Q95.45 25.55 94.99 25.9Q94.53 26.24 93.95 26.43Q93.38 26.62 92.69 26.62ZM100.09 26.4V16.93H102.16L102.36 18.23H102.49Q102.81 17.76 103.27 17.42Q103.73 17.08 104.3 16.9Q104.88 16.72 105.56 16.72Q106.5 16.72 107.2 17.06Q107.9 17.4 108.29 18.14Q108.68 18.88 108.68 20.06V26.4H106.18V20.46Q106.18 20.01 106.07 19.7Q105.96 19.38 105.75 19.17Q105.55 18.97 105.24 18.88Q104.93 18.79 104.56 18.79Q104 18.79 103.55 19.06Q103.1 19.33 102.85 19.79Q102.59 20.26 102.59 20.87V26.4ZM113.92 26.62Q112.75 26.62 111.89 26.09Q111.04 25.55 110.57 24.46Q110.1 23.36 110.1 21.65Q110.1 19.94 110.58 18.85Q111.05 17.76 111.89 17.24Q112.73 16.72 113.83 16.72Q114.44 16.72 114.97 16.85Q115.5 16.99 115.91 17.27Q116.31 17.56 116.6 17.98H116.71V13.39H119.21V26.4H117.16L116.96 25.12H116.83Q116.36 25.88 115.61 26.25Q114.85 26.62 113.92 26.62ZM114.71 24.56Q115.41 24.56 115.85 24.24Q116.29 23.92 116.51 23.3Q116.72 22.69 116.72 21.85V21.52Q116.72 20.89 116.61 20.37Q116.49 19.85 116.24 19.5Q115.99 19.15 115.61 18.96Q115.23 18.77 114.71 18.77Q113.95 18.77 113.5 19.06Q113.05 19.36 112.85 19.96Q112.66 20.57 112.66 21.47V21.88Q112.66 22.78 112.85 23.38Q113.05 23.97 113.5 24.27Q113.95 24.56 114.71 24.56ZM125.45 26.62Q123.89 26.62 122.83 26.09Q121.76 25.55 121.22 24.46Q120.68 23.36 120.68 21.67Q120.68 19.96 121.22 18.87Q121.76 17.78 122.82 17.25Q123.87 16.72 125.4 16.72Q126.84 16.72 127.83 17.23Q128.82 17.74 129.32 18.81Q129.83 19.88 129.83 21.58V22.22H123.22Q123.26 23.05 123.48 23.63Q123.71 24.2 124.19 24.48Q124.66 24.76 125.45 24.76Q125.89 24.76 126.24 24.65Q126.59 24.55 126.84 24.33Q127.09 24.11 127.24 23.79Q127.38 23.47 127.38 23.05H129.83Q129.83 23.95 129.5 24.62Q129.18 25.28 128.6 25.72Q128.03 26.17 127.23 26.39Q126.43 26.62 125.45 26.62ZM123.26 20.64H127.25Q127.25 20.1 127.12 19.7Q126.98 19.31 126.75 19.06Q126.52 18.8 126.18 18.69Q125.85 18.57 125.44 18.57Q124.75 18.57 124.29 18.8Q123.83 19.02 123.59 19.48Q123.35 19.94 123.26 20.64ZM131.3 26.4V16.93H133.37L133.57 18.41H133.7Q133.88 17.94 134.17 17.55Q134.45 17.17 134.89 16.93Q135.32 16.7 135.89 16.7Q136.2 16.7 136.45 16.76Q136.7 16.82 136.83 16.88V19.15H136.06Q135.5 19.15 135.07 19.3Q134.65 19.45 134.36 19.78Q134.08 20.1 133.94 20.57Q133.81 21.04 133.81 21.67V26.4Z"/></svg>
</h1><button class="btn an5-mn" data-act="menu" aria-label="Menü">${ic('menu')}<span class="tx">Menü</span></button></div><p>Sanayi bölgesi adım adım kurulur</p></header>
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
