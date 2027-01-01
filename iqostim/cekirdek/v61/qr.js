/* ---------- QR kod (2027-01-02) ----------
   Basılı kurulum dosyasında resmî yayın bağlantısı QR kod olur; telefonla okutulunca resmî metin açılır.
   Dış kitaplık yok: bayt kipi, hata düzeltme M, sürüm 1–20 (ISO/IEC 18004 algoritması; Nayuki'nin açık anlatımı izlenmiştir).
   qrSvg(metin, boyut) → SVG metni; sığmazsa ''. */
const QR=(()=>{
  const ECC=[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26], BLK=[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16];
  const rawMod=v=>{ let r=(16*v+128)*v+64; if(v>=2){ const n=Math.floor(v/7)+2; r-=(25*n-10)*n-55; if(v>=7) r-=36; } return r; };
  const dataCw=v=>Math.floor(rawMod(v)/8)-ECC[v]*BLK[v];
  const mul=(x,y)=>{ let z=0; for(let i=7;i>=0;i--){ z=(z<<1)^((z>>>7)*0x11D); z^=((y>>>i)&1)*x; } return z&255; };
  const rsDiv=d=>{ const r=new Array(d).fill(0); r[d-1]=1; let root=1; for(let i=0;i<d;i++){ for(let j=0;j<d;j++){ r[j]=mul(r[j],root); if(j+1<d) r[j]^=r[j+1]; } root=mul(root,2); } return r; };
  const rsRem=(data,div)=>{ const r=div.map(()=>0); data.forEach(b=>{ const f=b^r.shift(); r.push(0); div.forEach((c,i)=>r[i]^=mul(c,f)); }); return r; };
  const align=v=>{ if(v===1) return []; const n=Math.floor(v/7)+2, st=(v===32)?26:Math.ceil((v*4+4)/(n*2-2))*2, o=[6]; for(let p=v*4+10;o.length<n;p-=st) o.splice(1,0,p); return o; };
  function yap(metin){
    const bytes=[...new TextEncoder().encode(metin)];
    let v=1; for(;v<=20;v++){ const cc=v<10?8:16; if(4+cc+bytes.length*8<=dataCw(v)*8) break; } if(v>20) return null;
    const bits=[], ek=(x,n)=>{ for(let i=n-1;i>=0;i--) bits.push((x>>>i)&1); };
    ek(4,4); ek(bytes.length,v<10?8:16); bytes.forEach(b=>ek(b,8));
    const cap=dataCw(v)*8; ek(0,Math.min(4,cap-bits.length)); ek(0,(8-bits.length%8)%8); for(let p=0xEC;bits.length<cap;p^=0xEC^0x11) ek(p,8);
    const dat=[]; for(let i=0;i<bits.length;i+=8) dat.push(parseInt(bits.slice(i,i+8).join(''),2));
    // bloklar + hata düzeltme, araya serpiştir
    const nb=BLK[v], el=ECC[v], raw=Math.floor(rawMod(v)/8), nShort=nb-raw%nb, shortLen=Math.floor(raw/nb), div=rsDiv(el), B=[];
    for(let i=0,k=0;i<nb;i++){ const d=dat.slice(k,k+shortLen-el+(i<nShort?0:1)); k+=d.length; const e=rsRem(d,div); if(i<nShort) d.push(0); B.push(d.concat(e)); }
    const cw=[]; for(let i=0;i<B[0].length;i++) B.forEach((b,j)=>{ if(i!==shortLen-el||j>=nShort) cw.push(b[i]); });
    const N=v*4+17, M=[...Array(N)].map(()=>new Array(N).fill(false)), F=[...Array(N)].map(()=>new Array(N).fill(false));
    const set=(x,y,d)=>{ M[y][x]=d; F[y][x]=true; };
    for(let i=0;i<N;i++){ set(6,i,i%2===0); set(i,6,i%2===0); }
    const finder=(x,y)=>{ for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){ const d=Math.max(Math.abs(dx),Math.abs(dy)), xx=x+dx, yy=y+dy; if(xx>=0&&xx<N&&yy>=0&&yy<N) set(xx,yy,d!==2&&d!==4); } };
    finder(3,3); finder(N-4,3); finder(3,N-4);
    const A=align(v); A.forEach((a,i)=>A.forEach((b,j)=>{ if((i===0&&j===0)||(i===0&&j===A.length-1)||(i===A.length-1&&j===0)) return; for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++) set(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1); }));
    const format=mask=>{ const d=(0<<3)|mask; let r=d; for(let i=0;i<10;i++) r=(r<<1)^((r>>>9)*0x537); const b=((d<<10)|r)^0x5412;
      for(let i=0;i<=5;i++) set(8,i,((b>>>i)&1)===1); set(8,7,((b>>>6)&1)===1); set(8,8,((b>>>7)&1)===1); set(7,8,((b>>>8)&1)===1);
      for(let i=9;i<15;i++) set(14-i,8,((b>>>i)&1)===1); for(let i=0;i<8;i++) set(N-1-i,8,((b>>>i)&1)===1); for(let i=8;i<15;i++) set(8,N-15+i,((b>>>i)&1)===1); set(8,N-8,true); };
    format(0);
    if(v>=7){ let r=v; for(let i=0;i<12;i++) r=(r<<1)^((r>>>11)*0x1F25); const b=(v<<12)|r; for(let i=0;i<18;i++){ const bt=((b>>>i)&1)===1, a=N-11+i%3, c=Math.floor(i/3); set(a,c,bt); set(c,a,bt); } }
    let i=0; for(let r=N-1;r>=1;r-=2){ if(r===6) r=5; for(let vv=0;vv<N;vv++) for(let j=0;j<2;j++){ const x=r-j, up=((r+1)&2)===0, y=up?N-1-vv:vv; if(!F[y][x]&&i<cw.length*8){ M[y][x]=((cw[i>>>3]>>>(7-(i&7)))&1)===1; i++; } } }
    const maskF=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
    const uygula=m=>{ for(let y=0;y<N;y++) for(let x=0;x<N;x++) if(!F[y][x]&&maskF[m](x,y)) M[y][x]=!M[y][x]; };
    const ceza=()=>{ let p=0; for(let k=0;k<2;k++) for(let a=0;a<N;a++){ let run=1; for(let b=1;b<N;b++){ const c=k?M[b][a]:M[a][b], d=k?M[b-1][a]:M[a][b-1]; if(c===d){ run++; if(run===5) p+=3; else if(run>5) p++; } else run=1; } }
      for(let y=0;y<N-1;y++) for(let x=0;x<N-1;x++){ const c=M[y][x]; if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1]) p+=3; }
      const pat=[1,0,1,1,1,0,1,0,0,0,0], pat2=[0,0,0,0,1,0,1,1,1,0,1];
      for(let k=0;k<2;k++) for(let a=0;a<N;a++) for(let b=0;b+11<=N;b++){ let e1=true,e2=true; for(let q=0;q<11;q++){ const c=(k?M[b+q][a]:M[a][b+q])?1:0; if(c!==pat[q]) e1=false; if(c!==pat2[q]) e2=false; } if(e1) p+=40; if(e2) p+=40; }
      let dk=0; M.forEach(r=>r.forEach(c=>{ if(c) dk++; })); p+=Math.floor(Math.abs(dk*20-N*N*10)/(N*N))*10; return p; };
    let best=0, bp=Infinity; for(let m=0;m<8;m++){ uygula(m); format(m); const p=ceza(); if(p<bp){ bp=p; best=m; } uygula(m); }
    uygula(best); format(best); return M; }
  return {yap};
})();
function qrSvg(metin,boyut){ const M=QR.yap(metin); if(!M) return ''; const n=M.length, q=4, w=n+q*2; let p='';
  M.forEach((r,y)=>r.forEach((c,x)=>{ if(c) p+=`M${x+q} ${y+q}h1v1h-1z`; }));
  return `<svg class="qr" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${w}" width="${boyut}" height="${boyut}" shape-rendering="crispEdges" role="img" aria-label="QR kod"><rect width="${w}" height="${w}" fill="#fff"/><path d="${p}" fill="#0c2a44"/></svg>`; }
