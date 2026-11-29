const PARSEL=(()=>{let t=20250311;const rnd=()=>{t|=0;t=t+0x6D2B79F5|0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296};
  const X0=60,X1=940,Y0=50,Y1=590,cols=13,l=[];let xs=[X0];for(let i=1;i<cols;i++)xs.push(X0+(X1-X0)*i/cols+(rnd()-.5)*22);xs.push(X1);
  const say=[9,11,12,11,12,13,12,11,12,11,12,10,10];
  for(let c=0;c<cols;c++){let ys=[Y0];for(let i=1;i<say[c];i++)ys.push(Y0+(Y1-Y0)*i/say[c]+(rnd()-.5)*14);ys.push(Y1);
   for(let r=0;r<say[c];r++){const j=()=>(rnd()-.5)*6;
    l.push({c,r,ada:101+c,no:r+1,pts:[[xs[c]+j(),ys[r]+j()],[xs[c+1]+j(),ys[r]+j()],[xs[c+1]+j(),ys[r+1]+j()],[xs[c]+j(),ys[r+1]+j()]]})}}
  const ham=l.reduce((t,p)=>t+(p.pts[1][0]-p.pts[0][0])*(p.pts[3][1]-p.pts[0][1]),0),k=3120000/ham;
  l.forEach((p,i)=>{p.id=`${p.ada}/${p.no}`;p.alan=Math.round((p.pts[1][0]-p.pts[0][0])*(p.pts[3][1]-p.pts[0][1])*k/10)*10;
   p.tip=(p.c<=1&&p.r<9)?"hazine":((p.c===12&&p.r<5)||(p.c===11&&p.r<4))?"mera":"ozel";p.nit=p.tip==="mera"?"Mera":p.tip==="hazine"?"Ham toprak":["Tarla","Tarla","Tarla","Bağ","Bahçe"][Math.floor(rnd()*5)];
   p.malik=p.tip==="ozel"?1+Math.floor(rnd()*3):0});
  const oz=l.filter(p=>p.tip==="ozel");const sec=n=>{const a=[];while(a.length<n){const p=oz[Math.floor(rnd()*oz.length)];if(!p.serh&&!a.includes(p)){a.push(p)}}return a};
  sec(7).forEach(p=>p.serh="İpotek");sec(2).forEach(p=>p.serh="Haciz");
  const h=l.filter(p=>p.tip==="hazine");h.splice(18).forEach(p=>{p.tip="ozel";p.nit="Tarla";p.malik=1});
  return l})();
