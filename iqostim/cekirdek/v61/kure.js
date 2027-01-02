/* ---------- Giriş küresi (fabriq 2027-01-02: "böyle bir giriş yakışmaz mı", IQMaster ana ekranı örnek) ----------
   Girişin solunda noktalı dünya küresi: kara noktaları mavi, kuruluma hazır ülkeler turuncu, seçili ülke parlak, halkalı ve adlı.
   Küre ülke seçicidir: ülkeye basınca o ülke seçilir (ulkeGec, Ülke kutusuyla aynı yol); küre seçili ülkeye,
   Kıta kutusunda başka kıta seçilince o kıtaya döner; sürükleyerek çevrilir. Sahte sayı, yay, ilerleme halkası yok.
   Veri: kure-veri.js (KURE_V). Dış kitaplık yok. */
const KR_KITA={asya:[78,36],avrupa:[20,46],od:[45,26],afrika:[18,6]};
const KR={lam:64,phi:30,tl:null,tp:null,drag:null,raf:0,hv:null,cells:null,ust:false,dur:0};
// Kendi kendine yavaş döner (fabriq "dünya dönüyor değil mi"): fare küredeyken, sürüklerken ve seçilen yere döndükten sonra 4 sn durur.
const KR_HAREKETSIZ=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function krCells(){
  if(KR.cells) return KR.cells;
  const harf={}; Object.entries(KURE_V.ul).forEach(([k,v])=>{ if(ULKE_HAZIR.some(u=>u.kod===k)) harf[v[2]]=k; });
  KR.cells=KURE_V.r.map(([la,n,r])=>{ const dl=360/n, c=new Array(n); let j=0; r.replace(/(\d*)(.)/g,(_,m,ch)=>{ const t=m?+m:1; for(let i=0;i<t;i++) c[j++]=ch==='#'||ch==='.'?ch:(harf[ch]||'#'); return ''; });
    return {la,dl,c}; });
  return KR.cells;
}
// Seçili kıtada seçili ülke varsa ona, yoksa kıtanın ortasına dön.
function krHedef(){
  const u=ulkeSimdi(), k=ulkeKita(), v=KURE_V.ul[u.kod];
  const t=k.ul.includes(u.kod)&&v?[v[0],Math.max(-20,Math.min(40,v[1]*0.75))]:(KR_KITA[k.id]||[60,25]);
  return t;
}
function krProj(lam,phi,R,cx,cy,l0,p0){
  const r=Math.PI/180, L=(lam-l0)*r, P=phi*r, P0=p0*r, cc=Math.sin(P0)*Math.sin(P)+Math.cos(P0)*Math.cos(P)*Math.cos(L);
  return [cx+R*Math.cos(P)*Math.sin(L), cy-R*(Math.cos(P0)*Math.sin(P)-Math.sin(P0)*Math.cos(P)*Math.cos(L)), cc];
}
function krTers(x,y,R,l0,p0){
  const rho=Math.hypot(x,y); if(rho>R) return null; if(rho<1e-6) return [l0,p0];
  const r=Math.PI/180, c=Math.asin(rho/R), P0=p0*r;
  const phi=Math.asin(Math.cos(c)*Math.sin(P0)+y*Math.sin(c)*Math.cos(P0)/rho)/r;
  let lam=l0+Math.atan2(x*Math.sin(c),rho*Math.cos(c)*Math.cos(P0)-y*Math.sin(c)*Math.sin(P0))/r;
  lam=((lam+540)%360)-180; return [lam,phi];
}
function krUlkeAt(lam,phi){
  const C=krCells(), st=KURE_V.st; let best=null;
  for(const row of C){ if(Math.abs(row.la-phi)>st*0.75) continue; const j=Math.floor((lam+180)/row.dl); const ch=row.c[Math.max(0,Math.min(row.c.length-1,j))]; if(ch!=='#'&&ch!=='.') best=ch; }
  return best;
}
function krOlcu(cv){
  const w=cv.clientWidth, h=cv.clientHeight, R=Math.round(Math.min(w*0.32,h*0.256)), cx=Math.round(w/2), cy=Math.round(h*0.5);
  return {w,h,R,cx,cy};
}
function krCiz(){
  const cv=document.getElementById('ip-kure'); if(!cv){ KR.raf=0; return; }
  const o=krOlcu(cv), dpr=Math.min(2,window.devicePixelRatio||1);
  if(cv.width!==o.w*dpr||cv.height!==o.h*dpr){ cv.width=o.w*dpr; cv.height=o.h*dpr; }
  const c=cv.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,o.w,o.h);
  const {R,cx,cy}=o, l0=KR.lam, p0=KR.phi, sec=ulkeSimdi().kod, t=performance.now();
  // hale ve gövde
  let g=c.createRadialGradient(cx,cy,R*0.7,cx,cy,R*1.4); g.addColorStop(0,'rgba(60,140,220,.28)'); g.addColorStop(1,'rgba(6,23,44,0)');
  c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R*1.4,0,7); c.fill();
  g=c.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R); g.addColorStop(0,'#15406a'); g.addColorStop(.6,'#0b2a4b'); g.addColorStop(1,'#071c34');
  c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.strokeStyle='rgba(110,180,240,.55)'; c.lineWidth=1.2; c.stroke();
  // noktalar
  const C=krCells(), secN=[];
  for(const row of C){ for(let j=0;j<row.c.length;j++){ const ch=row.c[j]; if(ch==='.') continue;
    const p=krProj(-180+j*row.dl+row.dl/2,row.la,R,cx,cy,l0,p0); if(p[2]<0.03) continue;
    const e=1-p[2], s=2.8*(1-e*0.4)*R/230;
    if(ch===sec){ secN.push(p,s); continue; }
    c.fillStyle=ch==='#'?`rgba(125,175,225,${(0.85-e*0.35).toFixed(2)})`:ch===KR.hv?'#ffc196':'rgba(255,154,82,.8)';
    c.fillRect(p[0]-s/2,p[1]-s/2,s,s); } }
  c.save(); c.shadowColor='rgba(255,150,70,.9)'; c.shadowBlur=8; c.fillStyle='#ffb074';
  for(let i=0;i<secN.length;i+=2){ const p=secN[i], s=secN[i+1]*1.1; c.fillRect(p[0]-s/2,p[1]-s/2,s,s); } c.restore();
  // iğneler ve seçili ülke halkası
  let lb=null;
  Object.entries(KURE_V.ul).forEach(([k,v])=>{ if(!ULKE_HAZIR.some(u=>u.kod===k)) return; const p=krProj(v[0],v[1],R,cx,cy,l0,p0); if(p[2]<0.2) return;
    if(k===sec){ lb=p; return; }
    c.beginPath(); c.arc(p[0],p[1],3,0,7); c.fillStyle='#ff9a52'; c.fill(); c.beginPath(); c.arc(p[0],p[1],6,0,7); c.strokeStyle='rgba(255,154,82,.55)'; c.lineWidth=1; c.stroke(); });
  const el=document.querySelector('.kr-lb');
  if(lb){ const ph=(t%2400)/2400;
    [14,24].forEach((r,i)=>{ c.beginPath(); c.arc(lb[0],lb[1],r,0,7); c.strokeStyle=`rgba(255,160,90,${.7-i*.25})`; c.lineWidth=1.3; c.stroke(); });
    c.beginPath(); c.arc(lb[0],lb[1],14+ph*26,0,7); c.strokeStyle=`rgba(255,160,90,${(.6*(1-ph)).toFixed(2)})`; c.stroke();
    c.beginPath(); c.arc(lb[0],lb[1],4.5,0,7); c.fillStyle='#fff'; c.fill();
    if(el){ el.style.left=lb[0]+'px'; el.style.top=(lb[1]-34)+'px'; el.hidden=false; } }
  else if(el) el.hidden=true;
  // hedefe yumuşak dönüş
  if(!KR.drag&&KR.tl!==null){ let dl=((KR.tl-KR.lam+540)%360)-180, dp=KR.tp-KR.phi;
    if(Math.abs(dl)<0.05&&Math.abs(dp)<0.05){ KR.lam=KR.tl; KR.phi=KR.tp; KR.tl=KR.tp=null; KR.dur=t+4000; } else { KR.lam+=dl*0.08; KR.phi+=dp*0.08; } }
  else if(!KR.drag&&!KR.ust&&!KR_HAREKETSIZ&&t>KR.dur){ KR.lam=((KR.lam+0.05+540)%360)-180; }
  KR.raf=requestAnimationFrame(krCiz);
}
// Her çizimden sonra: giriş ekranı açıksa küreyi başlat, hedef değiştiyse oraya dön.
function kureSonCiz(){
  const cv=document.getElementById('ip-kure'); if(!cv) return;
  const h=krHedef(), key=h.join(',');
  if(KR.key===undefined){ KR.lam=h[0]; KR.phi=h[1]; KR.dur=performance.now()+3000; } else if(KR.key!==key){ KR.tl=h[0]; KR.tp=h[1]; }
  KR.key=key;
  if(!KR.raf) KR.raf=requestAnimationFrame(krCiz);
}
function krNokta(e){ const cv=document.getElementById('ip-kure'), b=cv.getBoundingClientRect(), o=krOlcu(cv);
  const mx=e.clientX-b.left, my=e.clientY-b.top, ll=krTers(mx-o.cx,o.cy-my,o.R,KR.lam,KR.phi); if(!ll) return null;
  const k=krUlkeAt(ll[0],ll[1]); if(k) return k;
  // küçük ülkeler (Katar, Ruanda…) ızgarada nokta tutmaz: iğnesine 12px yakınsa o ülke
  let en=null, ed=12; Object.entries(KURE_V.ul).forEach(([u,v])=>{ if(!ULKE_HAZIR.some(x=>x.kod===u)) return; const p=krProj(v[0],v[1],o.R,o.cx,o.cy,KR.lam,KR.phi); if(p[2]<0.2) return; const d=Math.hypot(p[0]-mx,p[1]-my); if(d<ed){ ed=d; en=u; } });
  return en; }
document.addEventListener('pointerdown',e=>{ if(e.target.id!=='ip-kure') return; KR.drag={x:e.clientX,y:e.clientY,l:KR.lam,p:KR.phi,m:0}; KR.tl=KR.tp=null; e.target.setPointerCapture(e.pointerId); });
document.addEventListener('pointermove',e=>{
  if(e.target.id!=='ip-kure') return; const cv=e.target; KR.ust=true;
  if(KR.drag){ const dx=e.clientX-KR.drag.x, dy=e.clientY-KR.drag.y; KR.drag.m=Math.max(KR.drag.m,Math.abs(dx)+Math.abs(dy));
    const R=krOlcu(cv).R; KR.lam=KR.drag.l-dx/R*57.3*0.9; KR.phi=Math.max(-60,Math.min(70,KR.drag.p+dy/R*57.3*0.9)); return; }
  const k=krNokta(e); KR.hv=k; cv.style.cursor=k?'pointer':'grab';
  const hv=document.querySelector('.kr-hv'), u=k&&k!==ulkeSimdi().kod?ULKE_HAZIR.find(x=>x.kod===k):null;
  if(hv){ if(u){ const b=cv.getBoundingClientRect(); hv.textContent=tx(u.ad); hv.style.left=(e.clientX-b.left)+'px'; hv.style.top=(e.clientY-b.top-18)+'px'; hv.hidden=false; } else hv.hidden=true; }
});
document.addEventListener('pointerup',e=>{ if(e.target.id!=='ip-kure'||!KR.drag) return; const m=KR.drag.m; KR.drag=null; KR.dur=performance.now()+4000;
  if(m<5){ const k=krNokta(e); if(k&&k!==ulkeSimdi().kod) ulkeGec(k); } });
document.addEventListener('pointerleave',e=>{ if(e.target.id==='ip-kure'){ KR.hv=null; KR.ust=false; KR.dur=performance.now()+1500; const hv=document.querySelector('.kr-hv'); if(hv) hv.hidden=true; } },true);
