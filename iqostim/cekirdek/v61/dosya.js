/* ---------- Kurulum dosyası: basılabilir dosya (A4) + dijital arşiv (ZIP) + mühür ----------
   Kaynak: SABLON.adimlar / SABLON.kapilar (menüdeki sıra), EVK (Mevzuat / Önerilen tasarım), S (durum ve kayıt zinciri).
   Dosya kurulumun SONUNDA çıkar (G6 İşletime devir onaylanınca). İçinde yalnız ONAYLANMIŞ evrak yer alır: onaylı adımların
   evrakı ve geçilen kapıların kanıt belgesi, yani bölgenin açıldığını gösteren evrak. Taslak ve "bekliyor" satırı yoktur. Örnek bölge ve kurucu adı yazılmaz. */
const DS_CSS=`
.ds-kagitlar{display:flex;flex-direction:column;gap:var(--s-4);align-items:center}
.ds-s{scroll-margin-top:76px;position:relative;width:210mm;min-height:297mm;padding:15mm 14mm 14mm;background:#fff;color:#0c2a44;box-shadow:0 1px 3px rgba(12,42,68,.12),0 8px 28px rgba(12,42,68,.08);font:9.5pt/1.45 Inter,system-ui,-apple-system,'Segoe UI',sans-serif;overflow:hidden;display:flex;flex-direction:column}
.ds-s h2{font:700 15pt/1.2 'Archivo',Inter,system-ui,sans-serif;margin:0 0 2mm;letter-spacing:-.01em}
.ds-s h3{font:700 10.5pt/1.3 'Archivo',Inter,system-ui,sans-serif;margin:5mm 0 2mm}
.ds-wm{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;font:800 92pt/1 'Archivo',Inter,sans-serif;color:rgba(184,74,8,.07);transform:rotate(-32deg);letter-spacing:.06em}
.ds-ust{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #0c2a44;padding-bottom:2.5mm;margin-bottom:5mm;font-size:8pt;color:#46627a}
.ds-ust b{color:#0c2a44;font:700 9pt 'Archivo',Inter,sans-serif}.ds-ust b i{font-style:normal;color:#b84a08}
.ds-alt{margin-top:auto;padding-top:4mm;border-top:1px solid #c5dcec;display:flex;justify-content:space-between;font-size:7.5pt;color:#6f879b}
.ds-band{display:flex;align-items:center;gap:4mm;margin-bottom:4mm}
.ds-ayr{width:15mm;height:15mm;border-radius:3mm;background:#0c2a44;color:#fff;display:grid;place-items:center;font:700 20pt 'Archivo',Inter,sans-serif;flex:none}
.ds-ayr.t{background:#b84a08}
.ds-band p{margin:0;color:#46627a;font-size:8.5pt}
.ds-t{width:100%;border-collapse:collapse;font-size:8.3pt}
.ds-t th{text-align:left;font-weight:600;font-size:7.5pt;text-transform:uppercase;letter-spacing:.04em;color:#46627a;border-bottom:1.2px solid #0c2a44;padding:1.6mm 1.6mm}
.ds-t td{border-bottom:1px solid #c5dcec;padding:1.5mm 1.6mm;vertical-align:top}
.ds-t tr.ad td{background:#f1f4f6;font-weight:600;border-bottom:1px solid #c6cfd6;padding-top:2mm}
.ds-t tr.ad td small{font-weight:400;color:#46627a}
.ds-t tr.kp td{background:#fdf3ea}
.ds-t td.no{font:600 8pt 'JetBrains Mono',ui-monospace,Menlo,monospace;white-space:nowrap;width:13mm}
.ds-t td.dy{color:#46627a;font-size:7.6pt;width:52mm}
.ds-t td.du{width:27mm;font-size:7.8pt}
.ds-t td.kg{width:10mm;text-align:center}
.ds-k{display:inline-block;width:3.6mm;height:3.6mm;border:1px solid #46627a;border-radius:.6mm;vertical-align:middle}
.ds-k.ok{background:#1c8757;border-color:#1c8757}
.ds-m{display:inline-block;font-size:6.8pt;font-weight:600;padding:.2mm 1.4mm;border-radius:2mm;margin-right:1mm;background:#e3f4eb;color:#1c8757}
.ds-m.o{background:#eef5fa;color:#46627a}
.ds-d{font-weight:600}.ds-d.var{color:#1c8757}.ds-d.yok{color:#8a6410}.ds-d.ger{color:#6f879b}
.ds-bh{display:flex;align-items:center;gap:3mm;border-bottom:1.2px solid #0c2a44;padding-bottom:2mm;margin-bottom:3mm;font-size:8pt;color:#46627a}
.ds-bh b{font:700 9.5pt 'Archivo',Inter,sans-serif;color:#0c2a44}.ds-bh code{margin-left:auto;font:500 7.5pt 'JetBrains Mono',ui-monospace,monospace}
.ds-bimg{flex:1;display:flex;flex-direction:column;align-items:center;gap:4mm}
.ds-bimg img{display:block;max-width:100%;max-height:246mm;object-fit:contain;border:1px solid #c5dcec}
.ds-bimg img+img{break-before:page;page-break-before:always}
.ds-bimg .yuk{margin:auto;color:#6f879b;font-size:9pt}
.ds-dsy{font-size:7.4pt;color:#6f879b;font-family:'JetBrains Mono',ui-monospace,monospace}
.ds-kapak{justify-content:flex-start}
/* */.ds-kapak .ds-logo b{font-weight:700}.ds-kapak .ds-logo{font:700 13pt 'Archivo',Inter,sans-serif;display:flex;align-items:center;gap:2mm}.ds-kapak .ds-logo i{font-style:normal;color:#b84a08}
.ds-kapak .ds-logo span{display:inline-flex;gap:.8mm}.ds-kapak .ds-logo span u{width:1.6mm;height:1.6mm;background:#b84a08;display:block}
.ds-bas{margin:34mm 0 10mm}
.ds-bas small{display:block;font-size:9pt;letter-spacing:.2em;text-transform:uppercase;color:#b84a08;font-weight:700;margin-bottom:3mm}
.ds-bas h1{font:700 34pt/1.05 'Archivo',Inter,sans-serif;margin:0;letter-spacing:-.02em}
.ds-bas p{margin:3mm 0 0;font-size:11pt;color:#46627a}
.ds-alan{display:grid;grid-template-columns:44mm 1fr;border-top:1.2px solid #0c2a44}
.ds-alan>*{padding:2.6mm 0;border-bottom:1px solid #c5dcec;font-size:9.5pt}
.ds-alan dt{color:#46627a}.ds-alan dd{margin:0;font-weight:600}
.ds-bos{display:inline-block;min-width:95mm;border-bottom:1px dotted #6f879b;height:4mm}
.ds-iz{font:500 8pt 'JetBrains Mono',ui-monospace,Menlo,monospace;word-break:break-all}
.ds-dur{display:inline-block;padding:.6mm 2.4mm;border-radius:2mm;font-size:8.5pt;font-weight:700;background:#fbeadd;color:#8f3906}.ds-dur.kesin{background:#e3f4eb;color:#1c8757}
.ds-kn{margin-top:auto;font-size:8pt;color:#46627a;border-left:2px solid #b84a08;padding-left:3mm}
.ds-ic{width:100%;border-collapse:collapse;font-size:9.5pt}
.ds-ic td{padding:1.2mm 1mm;border-bottom:1px solid #c5dcec}
#ds-icindekiler .ds-t{font-size:7.6pt}#ds-icindekiler .ds-t td{padding:1.1mm 1.4mm}#ds-icindekiler h3{margin-top:3mm}
.ds-ic td:first-child{width:12mm}.ds-ic td.r{text-align:right;white-space:nowrap;color:#46627a}
.ds-ic .ds-ayr{width:8mm;height:8mm;font-size:11pt;border-radius:1.6mm}
.ds-cb{display:inline-block;width:22mm;height:1.6mm;background:#eef5fa;border-radius:1mm;vertical-align:middle;margin-left:2mm;overflow:hidden}.ds-cb i{display:block;height:100%;background:#1c8757}
.ds-imz{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:6mm}
.ds-imz div{border:1px solid #c6cfd6;border-radius:2mm;padding:4mm;min-height:52mm;display:flex;flex-direction:column;gap:3mm}
.ds-imz b{font-size:9.5pt}.ds-imz span{font-size:8.5pt;color:#46627a;border-bottom:1px dotted #6f879b;padding-bottom:4mm}
.ds-et{display:grid;grid-template-columns:46mm 1fr;gap:10mm;flex:1}
.ds-sirt{border:1px dashed #6f879b;border-radius:2mm;display:flex;flex-direction:column;align-items:center;padding:6mm 3mm;gap:5mm;min-height:240mm}
.ds-sirt .v{writing-mode:vertical-rl;transform:rotate(180deg);font:700 19pt 'Archivo',Inter,sans-serif;letter-spacing:.02em;flex:1;text-align:center}
.ds-sirt .v small{display:block;font-size:9pt;font-weight:500;color:#46627a;margin-left:2mm}
 .ds-kapak .ds-logo .iql{height:11mm;width:auto;display:block}.ds-sirt .lg .iql{height:7mm;width:auto;display:block}.ds-sirt .lg{font:700 10pt 'Archivo',Inter,sans-serif}.ds-sirt .lg i{font-style:normal;color:#b84a08}
.ds-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;align-content:start}
.ds-tab{border:1px dashed #6f879b;border-radius:2mm;padding:3mm;display:flex;align-items:center;gap:3mm;min-height:22mm}
.ds-tab .ds-ayr{width:12mm;height:12mm;font-size:15pt}
.ds-tab b{display:block;font-size:9pt}.ds-tab small{font-size:7.5pt;color:#46627a}
.ds-yt small.u{display:block;color:#b84a08;font-weight:800;letter-spacing:.14em;font-size:8.5pt;margin:6mm 0 2mm}
.ds-yt h2{font-size:17pt;margin-bottom:5mm}
.ds-yt .k{border:1.5px dashed #8a6410;color:#8a6410;border-radius:2mm;padding:4mm;text-align:center;font-weight:700;font-size:11pt;margin-bottom:6mm}
.ds-yt .k.r{border-color:#c0392b;color:#9b2c22;background:#fdecea}
.ds-yt .qr-k{display:flex;gap:6mm;align-items:center;margin-bottom:6mm}.ds-yt .qr-k svg{flex:none;border:1px solid #c5dcec}
.ds-yt .qr-k p{margin:0;font-size:9pt;color:#46627a}
.ds-yt .ds-alan{grid-template-columns:40mm 1fr}
.ds-yt .ds-kn{margin-top:8mm}
.ds-t td .yt{color:#8a6410;font-weight:700;font-size:7.4pt}
`;
const DS_YAZ=`@media print{@page{size:A4;margin:0}
html,body{background:#fff!important}
.top,#side,#bottom,#layer,#ipust,.toast,.ds-np{display:none!important}
.shell,#main,main,#app{display:block!important;padding:0!important;margin:0!important;max-width:none!important;gap:0!important;width:auto!important}
.ds-g{display:block!important}.ds-kagitlar{display:block!important;zoom:1!important}
.ds-s{box-shadow:none!important;break-after:page;page-break-after:always;min-height:297mm;width:210mm;margin:0}
.ds-s:last-child{break-after:auto;page-break-after:auto}
.ds-t tr{break-inside:avoid}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
document.head.insertAdjacentHTML('beforeend',`<style id="ds-css">${DS_CSS}
.ds-g{display:grid;grid-template-columns:220px minmax(0,1fr);gap:var(--s-4);align-items:start}
.ds-g .ds-kagitlar{zoom:.78;align-items:flex-start}
.ds-yan{position:sticky;top:76px;display:flex;flex-direction:column;gap:var(--s-2)}
.ds-yan section{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:var(--s-2)}
.ds-yan h4{margin:var(--s-1) var(--s-2) var(--s-2);font-size:var(--fs-1);font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:var(--faint)}
.ds-yan button.r{display:flex;align-items:center;gap:var(--s-2);width:100%;padding:var(--s-2) var(--s-2);border-radius:var(--r-s);font-size:var(--fs-2)}
.ds-yan button.r:hover{background:var(--sunk)}
.ds-yan button.r .k{font-family:var(--display);font-weight:700;width:18px}
.ds-yan button.r .c{margin-left:auto;font-size:var(--fs-1);color:var(--muted)}
.ds-yan .ar{padding:var(--s-2) var(--s-2);font-size:var(--fs-1);color:var(--muted)}
.ds-yan .ar b{display:block;color:var(--ink);font-size:var(--fs-2)}
.ds-yan .ar code{font-family:var(--mono);font-size:var(--fs-1)}
.ds-gor{display:flex;flex-direction:column;gap:var(--s-2);max-height:72vh;overflow:auto;background:#fff;padding:var(--s-2);border-radius:var(--r-s)}
.ds-gor .ds-bimg img{max-width:100%;max-height:none;border:1px solid var(--line)}.ds-gor .ds-bimg img+img{margin-top:var(--s-2)}.ds-gor small{color:var(--muted);font-size:var(--fs-1);word-break:break-all}
.ds-kilit{display:flex;gap:var(--s-4);background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:var(--s-5) var(--s-5);max-width:860px}
.ds-kilit>.ico{width:48px;height:48px;border-radius:var(--r);background:var(--sunk);color:var(--muted);display:grid;place-items:center;flex:none}
.ds-kilit h2{font-size:var(--fs-6);margin-bottom:var(--s-2)}.ds-kilit p{margin:0 0 var(--s-3);color:var(--muted);font-size:var(--fs-3);max-width:68ch}
.ds-sy{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-2);margin-bottom:var(--s-3)}
.ds-sy div{background:var(--bg);border:1px solid var(--line);border-radius:var(--r-s);padding:var(--s-2) var(--s-3)}.ds-sy small{display:block;font-size:var(--fs-1);color:var(--muted)}.ds-sy b{font-family:var(--display);font-size:var(--fs-5)}
.ds-hb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-2) var(--s-5);margin-bottom:var(--s-4)}
.ds-hb div{display:grid;grid-template-columns:18px 90px minmax(0,1fr) 44px;align-items:center;gap:var(--s-2);font-size:var(--fs-2)}
.ds-hb .k{font-family:var(--display);font-weight:700}.ds-hb .c{text-align:right;color:var(--muted);font-size:var(--fs-1)}
.ds-hb .bar{height:6px;border-radius:3px;background:var(--sunk);overflow:hidden}.ds-hb .bar i{display:block;height:100%;background:var(--ok)}
.ds-ust2{display:flex;align-items:center;gap:var(--s-3);flex-wrap:wrap}
.ds-ust2 .page-h{flex:1;min-width:280px}
.ds-btn{display:flex;gap:var(--s-2);flex-wrap:wrap}
.ds-st{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s-2)}
.ds-st div{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:var(--s-2) var(--s-3)}
.ds-st small{display:block;font-size:var(--fs-1);color:var(--muted)}
.ds-st b{font-family:var(--display);font-size:var(--fs-6)}
.ds-st b.kesin{color:var(--ok)}.ds-st b.taslak{color:var(--accent-ink)}
@media(max-width:900px){.ds-g{grid-template-columns:1fr}.ds-yan{position:static}.ds-st{grid-template-columns:repeat(2,1fr)}.ds-g .ds-kagitlar{zoom:.45}}
${DS_YAZ}</style>`);

// ---- SHA-256 (eşzamanlı) ve CRC-32 / ZIP (sıkıştırmasız) ----
const SHA256=(()=>{ const K=[],H=[]; let n=2,c=0; const fr=x=>(x-Math.floor(x))*4294967296|0;
  while(c<64){ let p=true; for(let d=2;d*d<=n;d++) if(n%d===0){p=false;break;} if(p){ if(c<8)H[c]=fr(Math.sqrt(n)); K[c]=fr(Math.cbrt(n)); c++; } n++; }
  return veri=>{ const b=typeof veri==='string'?new TextEncoder().encode(veri):veri, l=b.length, nb=((l+9+63)>>6)<<6, m=new Uint8Array(nb); m.set(b); m[l]=0x80;
    const dv=new DataView(m.buffer); dv.setUint32(nb-4,(l*8)>>>0); dv.setUint32(nb-8,Math.floor(l/536870912));
    const h=H.slice(), w=new Int32Array(64);
    for(let o=0;o<nb;o+=64){ for(let i=0;i<16;i++) w[i]=dv.getInt32(o+i*4);
      for(let i=16;i<64;i++){ const a=w[i-15],x=w[i-2]; w[i]=(w[i-16]+((a>>>7|a<<25)^(a>>>18|a<<14)^(a>>>3))+w[i-7]+((x>>>17|x<<15)^(x>>>19|x<<13)^(x>>>10)))|0; }
      let [A,B,C,D,E,F,G,Hh]=h;
      for(let i=0;i<64;i++){ const t1=(Hh+((E>>>6|E<<26)^(E>>>11|E<<21)^(E>>>25|E<<7))+((E&F)^(~E&G))+K[i]+w[i])|0, t2=(((A>>>2|A<<30)^(A>>>13|A<<19)^(A>>>22|A<<10))+((A&B)^(A&C)^(B&C)))|0;
        Hh=G; G=F; F=E; E=(D+t1)|0; D=C; C=B; B=A; A=(t1+t2)|0; }
      [A,B,C,D,E,F,G,Hh].forEach((v,i)=>h[i]=(h[i]+v)|0); }
    return h.map(x=>(x>>>0).toString(16).padStart(8,'0')).join(''); }; })();
const CRC32=(()=>{ const t=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; t[n]=c; }
  return b=>{ let c=~0; for(let i=0;i<b.length;i++) c=t[(c^b[i])&255]^(c>>>8); return (~c)>>>0; }; })();
function zipYap(files){ // files: [{ad, veri:Uint8Array}] -> Blob (STORE)
  const enc=new TextEncoder(), P=[], CD=[]; let off=0; const d=new Date();
  const dt=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1), dd=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  files.forEach(f=>{ const nm=enc.encode(f.ad), crc=CRC32(f.veri), sz=f.veri.length, L=new DataView(new ArrayBuffer(30)), C=new DataView(new ArrayBuffer(46));
    [[0,0x04034b50,4],[4,20,2],[6,0x0800,2],[10,dt,2],[12,dd,2],[14,crc,4],[18,sz,4],[22,sz,4],[26,nm.length,2]].forEach(([o,v,s])=>s===4?L.setUint32(o,v,true):L.setUint16(o,v,true));
    [[0,0x02014b50,4],[4,20,2],[6,20,2],[8,0x0800,2],[12,dt,2],[14,dd,2],[16,crc,4],[20,sz,4],[24,sz,4],[28,nm.length,2],[42,off,4]].forEach(([o,v,s])=>s===4?C.setUint32(o,v,true):C.setUint16(o,v,true));
    P.push(new Uint8Array(L.buffer),nm,f.veri); CD.push(new Uint8Array(C.buffer),nm); off+=30+nm.length+sz; });
  const cl=CD.reduce((s,x)=>s+x.length,0), E=new DataView(new ArrayBuffer(22));
  E.setUint32(0,0x06054b50,true); E.setUint16(8,files.length,true); E.setUint16(10,files.length,true); E.setUint32(12,cl,true); E.setUint32(16,off,true);
  return new Blob([...P,...CD,new Uint8Array(E.buffer)],{type:'application/zip'}); }

// ---- Depo: evrakın kendisi (imzalı, QR kodlu tarama veya PDF) tarayıcı deposunda (IndexedDB) saklanır.
// Sunucu dosya deposu kurulunca aynı arayüz oraya bağlanır. Kayıtta ad, tür, boyut ve SHA-256 tutulur.
const DEPO=(()=>{ let dbP=null;
  const ac=()=>dbP||(dbP=new Promise((r,j)=>{ try{ const q=indexedDB.open('iqf-depo',1); q.onupgradeneeded=()=>q.result.createObjectStore('d'); q.onsuccess=()=>r(q.result); q.onerror=()=>j(q.error); }catch(e){ j(e); } }));
  const tx=(m,f)=>ac().then(db=>new Promise((r,j)=>{ const t=db.transaction('d',m), q=f(t.objectStore('d')); t.oncomplete=()=>r(q&&q.result); t.onerror=()=>j(t.error); }));
  const bel=new Map(); // depo açılamazsa (ör. kısıtlı pencere) bu oturumda bellekte tutulur
  return {koy:(k,v)=>tx('readwrite',st=>st.put(v,k)).catch(()=>{ bel.set(k,v); }), al:k=>tx('readonly',st=>st.get(k)).then(r=>r||bel.get(k),()=>bel.get(k))}; })();
const dsKey=(id,i)=>ANAHTAR+'|'+id+':'+i;
const dsMeta=(id,i)=>{ const v=i==='k'?S.kapi[id]:S.adim[id]&&S.adim[id].bel[i]; return v&&v.iz?v:null; };
const dsBoy=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
async function dsSha(buf){ try{ if(window.crypto&&crypto.subtle){ const h=await crypto.subtle.digest('SHA-256',buf); return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join(''); } }catch(e){} return SHA256(new Uint8Array(buf)); }
async function dsKaydet(id,i,file,t){ // evrakı depoya koyar ve adıma bağlar
  const buf=await file.arrayBuffer(), iz=await dsSha(buf), tur=file.type||(/\.pdf$/i.test(file.name)?'application/pdf':'');
  await DEPO.koy(dsKey(id,i),{blob:file,ad:file.name,tur,boyut:file.size,iz});
  if(i==='k') M.kanit(id,t); else M.bel(id,t,i);
  const v=i==='k'?(S.kapi[id].kanit?S.kapi[id]:null):S.adim[id].bel[i]; if(v) Object.assign(v,{dosya:file.name,tur,boyut:file.size,iz}); delete DS_IMG[dsKey(id,i)]; }
function dsYukleSec(id,i){ const f=document.createElement('input'); f.type='file'; f.accept='.pdf,image/*'; f.style.display='none';
  f.onchange=async()=>{ const x=f.files&&f.files[0]; f.remove(); if(!x) return;
    try{ await dsKaydet(id,i,x,bugun()); sakla(); toast(`Belge kaydedildi: ${x.name}`); }catch(e){ toast('Belge kaydedilemedi: tarayıcı deposu kapalı.'); } };
  document.body.appendChild(f); f.click(); }
// Görüntü: resim olduğu gibi, PDF sayfa sayfa resme çevrilir (pdf.js). Önbellek: anahtar -> sayfa resimleri.
const DS_IMG={}, DS_PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let dsPdfP=null;
const dsPdfJs=()=>dsPdfP||(dsPdfP=new Promise((r,j)=>{ if(window.pdfjsLib) return r(window.pdfjsLib); const sc=document.createElement('script'); sc.src=DS_PDFJS+'pdf.min.js';
  sc.onload=()=>{ pdfjsLib.GlobalWorkerOptions.workerSrc=DS_PDFJS+'pdf.worker.min.js'; r(pdfjsLib); }; sc.onerror=()=>{ dsPdfP=null; j(new Error('pdf.js')); }; document.head.appendChild(sc); }));
async function dsSayfalar(k){ if(DS_IMG[k]) return DS_IMG[k];
  const v=await DEPO.al(k); if(!v||!v.blob) return DS_IMG[k]=[];
  if(/^image\//.test(v.tur)) return DS_IMG[k]=[URL.createObjectURL(v.blob)];
  const lib=await dsPdfJs(), pdf=await lib.getDocument({data:new Uint8Array(await v.blob.arrayBuffer())}).promise, out=[];
  for(let n=1;n<=pdf.numPages;n++){ const pg=await pdf.getPage(n), vp=pg.getViewport({scale:1.6}), c=document.createElement('canvas'); c.width=vp.width; c.height=vp.height;
    await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise; out.push(c.toDataURL('image/jpeg',.86)); }
  return DS_IMG[k]=out; }
const dsGorHtml=(k,ilk)=>DS_IMG[k]?(DS_IMG[k].length?(ilk?DS_IMG[k].slice(0,1):DS_IMG[k]).map(u=>`<img src="${u}" alt="">`).join(''):'<span class="yuk">Dosya bulunamadı</span>'):`<span class="yuk" data-dk="${k}" data-ilk="${ilk?1:''}">Belge yükleniyor…</span>`;
async function dsDoldur(kok){ const L=[...(kok||document).querySelectorAll('[data-dk]')];
  for(const e of L){ const k=e.dataset.dk; try{ await dsSayfalar(k); }catch(x){ DS_IMG[k]=null; e.textContent='Önizleme açılamadı (PDF okuyucu yüklenemedi)'; e.removeAttribute('data-dk'); continue; }
    if(e.isConnected) e.outerHTML=dsGorHtml(k,!!e.dataset.ilk); } }
function dsSonCiz(){ if(document.querySelector('[data-dk]')) dsDoldur(); }
function dsGercek(e){ if(!e||e.id==null) return ''; const i=e.i==null?(KAPI[e.id]?'k':null):e.i; if(i==null) return ''; const v=dsMeta(e.id,i); if(!v) return '';
  return `<div class="ds-gor"><div class="ds-bimg">${dsGorHtml(dsKey(e.id,i),false)}</div><small>${esc(v.dosya)} · ${dsBoy(v.boyut||0)} · SHA-256 ${v.iz.slice(0,16)}</small></div>`; }

// ---- Veri ----
const dsKurBitti=()=>!!(S.adim.G6&&S.adim.G6.d==='tamam');
/* Dijital arşiv mühürlenince dosya kurulum bitmeden de açılır (arşiv bölümü); kalan adımlar bittikçe yeni sürüm */
const dsArsMuhur=()=>!!(S.ars&&S.ars.durum==='muhur');
const dsKesin=()=>dsKurBitti()||dsArsMuhur();
/* Arşivde belgesi olmayan evrak (resmî yayın / dayanak): basılı dosyada yer tutucu sayfa */
function dsYt(id,i,v){ if(!v||!v.ars||v.iz) return null; const e=S.ars&&S.ars.ev&&S.ars.ev[id+'|'+i]; if(!e) return null;
  return {t:e.t,url:e.url||'',no:e.no||'',tarih:e.tarih||'',tur:e.tur||'',not:e.not||'',ic:e.ic||'',talep:e.talep||'',kim:e.kim||'',ts:e.ts||''}; }
const dsDay=(e,yedek)=>e?(e.k==='M'?{m:1,t:e.day}:{m:0,t:e.day&&e.day!=='Öneri'?e.day:''}):{m:/^Öneri/.test(yedek||'')?0:1,t:yedek||''};
function dsVeri(){
  const kul=new Set(), B=SABLON.hatlar.map(h=>{ let n=0; const G=[];
    const kapiEkle=k=>{ kul.add(k.id); const st=S.kapi[k.id]; if(st.d!=='gecildi') return;
      G.push({kp:1,id:k.id,ad:k.ad,muhatap:k.makam,onay:st.t,r:[{no:h.id+'-'+String(++n).padStart(2,'0'),ad:k.kanit,day:dsDay(EVK.kapi(k.id),k.dayanak),t:st.t,dosya:st.dosya||'',boyut:st.boyut,fiz:st.iz,tur:st.tur,k:dsKey(k.id,'k'),ref:k.id}]}); };
    hatAdim(h.id).forEach(a=>{ const st=S.adim[a.id];
      if(st.d==='tamam') G.push({id:a.id,ad:a.ad,muhatap:a.muhatap,onay:st.bit,r:a.belgeler.map((b,i)=>{ const v=st.bel[i];
        return {no:h.id+'-'+String(++n).padStart(2,'0'),ad:b,day:dsDay(EVK.get(a.id,i),a.dayanak),t:st.bit,dosya:v?v.dosya:'',boyut:v&&v.boyut,fiz:v&&v.iz,tur:v&&v.tur,k:dsKey(a.id,i),ref:a.id,i,dn:!!(v&&v.dn),yt:dsYt(a.id,i,v),arsn:v&&v.ars&&!v.iz?(v.link?'Resmî yayın: '+v.link:v.day?(v.kayip?'Kayıp, suret istendi: ':'Evrak yok · dayanak: ')+v.day:''):''}; })});
      SABLON.kapilar.filter(k=>k.sonra===a.id&&!kul.has(k.id)).forEach(kapiEkle); });
    SABLON.kapilar.filter(k=>k.hat===h.id&&!kul.has(k.id)).forEach(kapiEkle);
    return {h,G,top:G.reduce((t,g)=>t+g.r.length,0),adim:G.filter(g=>!g.kp).length,kapi:G.filter(g=>g.kp).length}; }).filter(b=>b.top);
  const NO={}; B.forEach(b=>b.G.forEach(g=>g.r.forEach(x=>{ if(x.i!=null) NO[x.ref+'|'+x.i]=x; })));
  B.forEach(b=>b.G.forEach(g=>g.r.forEach(x=>{ if(x.yt&&x.yt.ic&&NO[x.yt.ic]) x.yt.icNo=NO[x.yt.ic].no, x.yt.icAd=NO[x.yt.ic].ad; })));
  const dnB=B.reduce((s,b)=>s+b.G.reduce((t,g)=>t+g.r.filter(x=>x.dn).length,0),0), yt=B.reduce((s,b)=>s+b.G.reduce((t,g)=>t+g.r.filter(x=>x.yt).length,0),0);
  const top=B.reduce((s,b)=>s+b.top,0), kapiOk=SABLON.kapilar.filter(k=>bitti(k.id)).length, kesin=dsKesin();
  const adimOk=SABLON.adimlar.filter(a=>S.adim[a.id].d==='tamam').length, adimTop=SABLON.adimlar.filter(a=>S.adim[a.id].d!=='atlandi').length;
  const iz=SHA256(JSON.stringify([SABLON.pid,SABLON.surum,B.map(b=>b.G.map(g=>[g.id,g.onay,g.r.map(x=>[x.no,x.ad,x.t,x.dosya||'',x.fiz||''])])),S.olay.filter(e=>e.ref!=='DS').map(e=>e.h)]));
  const arsiv=S.arsiv||[], son=arsiv[arsiv.length-1], acilis=dsKurBitti()?S.adim.G6.bit:null, arsBolum=dsArsMuhur()&&adimOk<adimTop;
  const dosyali=B.reduce((s,b)=>s+b.G.reduce((t,g)=>t+g.r.filter(x=>x.fiz).length,0),0), hacim=B.reduce((s,b)=>s+b.G.reduce((t,g)=>t+g.r.reduce((u,x)=>u+(x.fiz?x.boyut||0:0),0),0),0);
  return {B,top,dosyali,hacim,kapiOk,kapiTop:SABLON.kapilar.length,adimOk,adimTop,kesin,acilis,arsBolum,dnB,yt,iz,arsiv,son,surum:son&&son.iz===iz?son.no:(arsiv.length+1)};
}
const dsIz=iz=>iz.slice(0,16).replace(/(.{4})(?!$)/g,'$1 ');
const dsDurAd=D=>`Sürüm ${D.surum}${D.arsBolum?' · arşiv bölümü':''}`;

// ---- Kâğıtlar ----
function dsKagitlar(D){ D_SON=D;
  const bugunT=tarih(bugun()), wm='';
  const ust=(b)=>`<div class="ds-ust"><b>IQ<i>Founder</i> · Kurulum dosyası</b><span>${b}</span></div>`;
  const alt=(sol)=>`<div class="ds-alt"><span>${sol}</span><span>${dsDurAd(D)} · ${bugunT} · iz ${dsIz(D.iz)}</span></div>`;
  const durH=x=>`<span class="ds-d var">Onaylı</span><br><span class="num">${x.t?tarih(x.t):''}</span>`;
  const dayH=d=>`<span class="ds-m ${d.m?'':'o'}">${d.m?'Mevzuat':'Önerilen tasarım'}</span>${esc(d.t)}`;
  const s0=S.olay[0];
  let h=`<section class="ds-s ds-kapak" id="ds-kapak">${wm}
    <div class="ds-logo"><svg class="iql" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 137.6 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="16" style="fill:none;stroke:#b84a08" stroke-width="5.4" stroke-dasharray="4.55 1.733" transform="rotate(-8 20 20)"/><path d="M20 12L27.5 16L20 20L12.5 16Z" style="fill:#0c2a44"/><g style="fill:none;stroke:#0c2a44" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 20.2L20 24L27.2 20.2"/><path d="M12.8 24.4L20 28.2L27.2 24.4"/></g><path style="fill:#b84a08" d="M49.37 26.4V14.05H52.05V26.4ZM62.63 28.74 60.62 26.58Q60.49 26.6 60.35 26.61Q60.2 26.62 60.08 26.62Q58.15 26.62 56.760 25.91Q55.36 25.19 54.62 23.77Q53.87 22.35 53.87 20.23Q53.87 18.05 54.62 16.64Q55.38 15.22 56.8 14.53Q58.22 13.84 60.19 13.84Q62.18 13.84 63.6 14.53Q65.01 15.22 65.77 16.64Q66.52 18.05 66.52 20.23Q66.52 22.48 65.69 23.92Q64.87 25.36 63.35 26.04L66.13 28.74ZM60.19 24.42Q61.07 24.42 61.73 24.17Q62.4 23.92 62.85 23.41Q63.3 22.91 63.53 22.18Q63.77 21.45 63.77 20.51V19.96Q63.77 19 63.53 18.26Q63.3 17.53 62.85 17.03Q62.4 16.54 61.73 16.28Q61.07 16.03 60.19 16.03Q59.32 16.03 58.66 16.28Q57.99 16.54 57.54 17.03Q57.09 17.530 56.87 18.26Q56.64 19 56.64 19.96V20.51Q56.64 21.45 56.87 22.18Q57.09 22.91 57.54 23.41Q57.99 23.92 58.66 24.17Q59.32 24.42 60.19 24.42Z"/><path style="fill:#0c2a44" d="M68.34 26.4V14.05H77.45V16.25H71.02V19.31H76.76V21.49H71.02V26.4ZM83.32 26.62Q81.77 26.62 80.69 26.09Q79.61 25.55 79.05 24.45Q78.49 23.34 78.49 21.67Q78.49 19.96 79.05 18.87Q79.61 17.78 80.69 17.25Q81.77 16.72 83.32 16.72Q84.9 16.72 85.97 17.25Q87.04 17.78 87.6 18.87Q88.16 19.96 88.16 21.67Q88.16 23.34 87.6 24.45Q87.04 25.55 85.97 26.09Q84.9 26.62 83.32 26.62ZM83.32 24.67Q84.14 24.67 84.64 24.37Q85.13 24.06 85.37 23.43Q85.6 22.8 85.6 21.88V21.45Q85.6 20.53 85.37 19.9Q85.13 19.27 84.64 18.96Q84.14 18.64 83.32 18.64Q82.51 18.64 82.01 18.96Q81.52 19.27 81.28 19.9Q81.05 20.53 81.05 21.45V21.88Q81.05 22.8 81.28 23.43Q81.52 24.06 82.01 24.37Q82.51 24.67 83.32 24.67ZM92.69 26.62Q91.25 26.62 90.41 25.82Q89.56 25.03 89.56 23.27V16.93H92.06V22.85Q92.06 23.32 92.17 23.64Q92.28 23.95 92.49 24.15Q92.69 24.35 93 24.44Q93.31 24.53 93.68 24.53Q94.24 24.53 94.69 24.26Q95.14 23.99 95.39 23.51Q95.65 23.03 95.65 22.44V16.93H98.15V26.4H96.1L95.92 25.1H95.79Q95.45 25.55 94.99 25.9Q94.53 26.24 93.95 26.43Q93.38 26.62 92.69 26.62ZM100.09 26.4V16.93H102.16L102.36 18.23H102.49Q102.81 17.76 103.27 17.42Q103.73 17.08 104.3 16.9Q104.88 16.72 105.56 16.72Q106.5 16.72 107.2 17.06Q107.9 17.4 108.29 18.14Q108.68 18.88 108.68 20.06V26.4H106.18V20.46Q106.18 20.01 106.07 19.7Q105.96 19.38 105.75 19.17Q105.55 18.97 105.24 18.88Q104.93 18.79 104.56 18.79Q104 18.79 103.55 19.06Q103.1 19.33 102.85 19.79Q102.59 20.26 102.59 20.87V26.4ZM113.92 26.62Q112.75 26.62 111.89 26.09Q111.04 25.55 110.57 24.46Q110.1 23.36 110.1 21.65Q110.1 19.94 110.58 18.85Q111.05 17.76 111.89 17.24Q112.73 16.72 113.83 16.72Q114.44 16.72 114.97 16.85Q115.5 16.99 115.91 17.27Q116.31 17.56 116.6 17.98H116.71V13.39H119.21V26.4H117.16L116.96 25.12H116.83Q116.36 25.88 115.61 26.25Q114.85 26.62 113.92 26.62ZM114.71 24.56Q115.41 24.56 115.85 24.24Q116.29 23.92 116.51 23.3Q116.72 22.69 116.72 21.85V21.52Q116.72 20.89 116.61 20.37Q116.49 19.85 116.24 19.5Q115.99 19.15 115.61 18.96Q115.23 18.77 114.71 18.77Q113.95 18.77 113.5 19.06Q113.05 19.36 112.85 19.96Q112.66 20.57 112.66 21.47V21.88Q112.66 22.78 112.85 23.38Q113.05 23.97 113.5 24.27Q113.95 24.56 114.71 24.56ZM125.45 26.62Q123.89 26.62 122.83 26.09Q121.76 25.55 121.22 24.46Q120.68 23.36 120.68 21.67Q120.68 19.96 121.22 18.87Q121.76 17.78 122.82 17.25Q123.87 16.72 125.4 16.72Q126.84 16.72 127.83 17.23Q128.82 17.74 129.32 18.81Q129.83 19.88 129.83 21.58V22.22H123.22Q123.26 23.05 123.48 23.63Q123.71 24.2 124.19 24.48Q124.66 24.76 125.45 24.76Q125.89 24.76 126.24 24.65Q126.59 24.55 126.84 24.33Q127.09 24.11 127.24 23.79Q127.38 23.47 127.38 23.05H129.83Q129.83 23.95 129.5 24.62Q129.18 25.28 128.6 25.72Q128.03 26.17 127.23 26.39Q126.43 26.62 125.45 26.62ZM123.26 20.64H127.25Q127.25 20.1 127.12 19.7Q126.98 19.31 126.75 19.06Q126.52 18.8 126.18 18.69Q125.85 18.57 125.44 18.57Q124.75 18.57 124.29 18.8Q123.83 19.02 123.59 19.48Q123.35 19.94 123.26 20.64ZM131.3 26.4V16.93H133.37L133.57 18.41H133.7Q133.88 17.94 134.17 17.55Q134.45 17.17 134.89 16.93Q135.32 16.7 135.89 16.7Q136.2 16.7 136.45 16.76Q136.7 16.82 136.83 16.88V19.15H136.06Q135.5 19.15 135.07 19.3Q134.65 19.45 134.36 19.78Q134.08 20.1 133.94 20.57Q133.81 21.04 133.81 21.67V26.4Z"/></svg>
</div>
    <div class="ds-bas"><small>Sanayi bölgesi kuruluşu</small><h1>Kurulum dosyası</h1><p>Kuruluş evrakının tamamı, adım sırasıyla ve mevzuat dayanağıyla</p></div>
    <dl class="ds-alan">
      <dt>Bölge adı</dt><dd>${S.ars&&typeof bknBu==='function'?esc(bknDurum(bknBu()).ad):'<span class="ds-bos"></span>'}</dd>
      <dt>Kurucu firma</dt><dd><span class="ds-bos"></span></dd>
      <dt>Ülke</dt><dd>${esc(SABLON.profil)}</dd>
      <dt>Bölge türü</dt><dd>${esc(SABLON.tur)}</dd>
      <dt>Süreç şablonu</dt><dd class="num">${esc(SABLON.surum)}</dd>
      <dt>${S.ars?'Kuruluş tarihi':'Kurulum başlangıcı'}</dt><dd class="num">${S.ars&&typeof arsKt==='function'&&arsKt()?tarih(arsKt()):s0?tarih(s0.t):'—'}</dd>
      <dt>Kurulum tamamlandı</dt><dd class="num">${D.acilis?tarih(D.acilis):D.arsBolum?'— kurulum sürüyor; dosya geçmiş adımların arşiv kaydıdır':'—'}</dd>
      <dt>Dosya</dt><dd><span class="ds-dur kesin">${dsDurAd(D)}</span></dd>
      <dt>Düzenlendi</dt><dd class="num">${bugunT}</dd>
      <dt>Onaylı evrak</dt><dd class="num">${D.top} evrak · ${D.adimOk} onaylı adım · ${D.kapiOk}/${D.kapiTop} kapı kararı</dd>
      <dt>Belge dosyaları</dt><dd class="num">${D.dosyali} dosya · ${dsBoy(D.hacim)}${D.yt?` · ${D.yt} yer tutucu sayfa`:''}</dd>
      <dt>Parmak izi (SHA-256)</dt><dd class="ds-iz">${D.iz}</dd>
    </dl>
    <p class="ds-kn"><span>Bu dosyadaki evrakın tamamı onaylanmıştır ve bölgenin açıldığını gösterir.</span> Bu dosya IQFounder kurulum kaydından üretilmiştir. Her evrak, klasörde dizindeki numarayla aynı ayraç arkasında durur. Dijital arşivin parmak izi bu sayfadaki izle aynı olmalıdır.</p>
  </section>`;
  h+=`<section class="ds-s" id="ds-icindekiler">${wm}${ust('İçindekiler')}<h2>İçindekiler</h2>
    <table class="ds-ic">${D.B.map(b=>`<tr><td><span class="ds-ayr">${b.h.id}</span></td><td><b>${esc(b.h.ad)}</b><br><small style="color:#46627a">${b.adim} onaylı adım · ${b.kapi} kapı kararı</small></td><td class="r num">${b.top} evrak</td></tr>`).join('')}
      <tr><td><span class="ds-ayr t">Z</span></td><td><b>Kayıt zinciri</b><br><small style="color:#46627a">silinemez olay kaydı</small></td><td class="r num">${S.olay.length} olay</td></tr>
      <tr><td><span class="ds-ayr t">T</span></td><td><b>Teslim ve imza</b><br><small style="color:#46627a">teslim sayfası, klasör ve ayraç etiketleri</small></td><td class="r"></td></tr></table>
    <h3>Kapı kararları</h3>
    <table class="ds-t"><tr><th>Kapı</th><th>Karar</th><th>Makam</th><th>Kanıt belgesi</th><th>Karar tarihi</th></tr>
      ${SABLON.kapilar.filter(k=>S.kapi[k.id].d==='gecildi').map(k=>`<tr><td class="no">${k.id}</td><td>${esc(k.ad)}</td><td>${esc(k.makam)}</td><td>${esc(k.kanit)}</td><td class="du"><span class="num">${tarih(S.kapi[k.id].t)}</span></td></tr>`).join('')}</table>
    ${alt('İçindekiler')}</section>`;
  D.B.forEach(b=>{
    h+=`<section class="ds-s" id="ds-${b.h.id}">${wm}${ust('Ayraç '+b.h.id)}
      <div class="ds-band"><span class="ds-ayr">${b.h.id}</span><div><h2>${esc(b.h.ad)}</h2><p class="num">${b.adim} onaylı adım · ${b.kapi} kapı kararı · ${b.top} evrak</p></div></div>
      <table class="ds-t"><tr><th>No</th><th>Evrak</th><th>Dayanak</th><th>Onay</th><th>Klasörde</th></tr>
      ${b.G.map(g=>`<tr class="ad ${g.kp?'kp':''}"><td class="no">${g.id}</td><td colspan="4">${esc(g.ad)}${g.kp?' · kapı kararı':''} <small>· ${esc(g.muhatap)}</small></td></tr>`
        +g.r.map(x=>`<tr><td class="no">${x.no}</td><td>${esc(x.ad)}${dnVar(x.ref)||x.dn?' <b style="font-size:7pt;letter-spacing:.08em;color:#6b7aa0;border:1px dashed #6b7aa0;border-radius:3px;padding:0 3px">ÖRNEK</b>':''}<br>${x.fiz?`<span class="ds-dsy">${esc(x.dosya)} · ${dsBoy(x.boyut||0)} · ${x.fiz.slice(0,12)}</span>`:(x.arsn?`<span class="ds-dsy">${esc(x.yt&&x.yt.icNo?'Evrak yok · bkz. '+x.yt.icNo:x.arsn)}</span>${x.yt?' <span class="yt">· yer tutucu sayfa</span>':''}`:'<span class="ds-d yok" style="font-size:7.4pt">Dosya yüklenmemiş</span>')}</td><td class="dy">${dayH(x.day)}</td><td class="du">${durH(x)}</td><td class="kg"><span class="ds-k"></span></td></tr>`).join('')).join('')}
      </table>${alt('Ayraç '+b.h.id+' · '+esc(b.h.kisa))}</section>`;
    b.G.forEach(g=>g.r.filter(x=>x.fiz||x.yt).forEach(x=>{ if(!x.fiz){ h+=dsYtSayfa(b,g,x); return; } h+=`<section class="ds-s ds-bp" id="ds-b-${x.no}"><div class="ds-bh"><span class="ds-ayr" style="width:9mm;height:9mm;font-size:10pt;border-radius:2mm">${b.h.id}</span><div><b>${x.no} · ${esc(x.ad)}</b><br>${g.id} · ${esc(g.ad)}</div><code>${esc(x.dosya)} · SHA-256 ${x.fiz.slice(0,16)}</code></div><div class="ds-bimg" data-zip="${esc(dsZipAd(b,x))}">${dsGorHtml(x.k,false)}</div></section>`; })); });
  h+=`<section class="ds-s" id="ds-Z">${wm}${ust('Ayraç Z')}
    <div class="ds-band"><span class="ds-ayr t">Z</span><div><h2>Kayıt zinciri</h2><p class="num">${S.olay.length} olay · her kayıt bir öncekine bağlı; biri değişirse sonraki mühürler tutmaz</p></div></div>
    <table class="ds-t"><tr><th>Tarih</th><th>Olay</th><th>Kim</th><th>Mühür</th></tr>
      ${S.olay.map(e=>`<tr><td class="no">${tarih(e.t)}</td><td>${esc(e.ne)}</td><td style="width:42mm">${esc(e.kim)}</td><td class="no">#${e.h}</td></tr>`).join('')}</table>
    ${alt('Ayraç Z · Kayıt zinciri')}</section>`;
  h+=`<section class="ds-s" id="ds-T">${wm}${ust('Ayraç T')}
    <div class="ds-band"><span class="ds-ayr t">T</span><div><h2>Teslim ve imza</h2><p>Kurulum dosyası, işletmeye devirde teslim edilen paketin parçasıdır.</p></div></div>
    <dl class="ds-alan"><dt>Dosya</dt><dd>${dsDurAd(D)} · ${D.top} onaylı evrak</dd><dt>Dijital arşiv</dt><dd>kurulum-dosyasi.zip</dd><dt>Parmak izi (SHA-256)</dt><dd class="ds-iz">${D.iz}</dd></dl>
    <div class="ds-imz"><div><b>Teslim eden · kurucu firma</b><span>Ad soyad</span><span>Unvan</span><span>Tarih</span><span>İmza ve kaşe</span></div><div><b>Teslim alan · işletmeci</b><span>Ad soyad</span><span>Unvan</span><span>Tarih</span><span>İmza ve kaşe</span></div></div>
    <p class="ds-kn" style="margin-top:8mm">Teslim alan, dijital arşivi açıp parmak izini bu sayfadaki izle karşılaştırır. İzler aynıysa arşiv teslim edilen dosyayla birebir aynıdır.</p>
    ${alt('Ayraç T · Teslim')}</section>`;
  const tabs=D.B.map(b=>[b.h.id,b.h.ad,'']).concat([['Z','Kayıt zinciri','t'],['T','Teslim ve imza','t']]);
  h+=`<section class="ds-s" id="ds-etiket">${ust('Klasör etiketleri')}<h2>Klasör etiketleri</h2><p style="margin:0 0 5mm;color:#46627a;font-size:8.5pt">Kesik çizgiden kesin. Sırt etiketi klasörün sırtına, ayraç etiketleri bölüm ayraçlarına yapışır.</p>
    <div class="ds-et"><div class="ds-sirt"><span class="lg"><svg class="iql" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 137.6 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="16" style="fill:none;stroke:#b84a08" stroke-width="5.4" stroke-dasharray="4.55 1.733" transform="rotate(-8 20 20)"/><path d="M20 12L27.5 16L20 20L12.5 16Z" style="fill:#0c2a44"/><g style="fill:none;stroke:#0c2a44" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 20.2L20 24L27.2 20.2"/><path d="M12.8 24.4L20 28.2L27.2 24.4"/></g><path style="fill:#b84a08" d="M49.37 26.4V14.05H52.05V26.4ZM62.63 28.74 60.62 26.58Q60.49 26.6 60.35 26.61Q60.2 26.62 60.08 26.62Q58.15 26.62 56.760 25.91Q55.36 25.19 54.62 23.77Q53.87 22.35 53.87 20.23Q53.87 18.05 54.62 16.64Q55.38 15.22 56.8 14.53Q58.22 13.84 60.19 13.84Q62.18 13.84 63.6 14.53Q65.01 15.22 65.77 16.64Q66.52 18.05 66.52 20.23Q66.52 22.48 65.69 23.92Q64.87 25.36 63.35 26.04L66.13 28.74ZM60.19 24.42Q61.07 24.42 61.73 24.17Q62.4 23.92 62.85 23.41Q63.3 22.91 63.53 22.18Q63.77 21.45 63.77 20.51V19.96Q63.77 19 63.53 18.26Q63.3 17.53 62.85 17.03Q62.4 16.54 61.73 16.28Q61.07 16.03 60.19 16.03Q59.32 16.03 58.66 16.28Q57.99 16.54 57.54 17.03Q57.09 17.530 56.87 18.26Q56.64 19 56.64 19.96V20.51Q56.64 21.45 56.87 22.18Q57.09 22.91 57.54 23.41Q57.99 23.92 58.66 24.17Q59.32 24.42 60.19 24.42Z"/><path style="fill:#0c2a44" d="M68.34 26.4V14.05H77.45V16.25H71.02V19.31H76.76V21.49H71.02V26.4ZM83.32 26.62Q81.77 26.62 80.69 26.09Q79.61 25.55 79.05 24.45Q78.49 23.34 78.49 21.67Q78.49 19.96 79.05 18.87Q79.61 17.78 80.69 17.25Q81.77 16.72 83.32 16.72Q84.9 16.72 85.97 17.25Q87.04 17.78 87.6 18.87Q88.16 19.96 88.16 21.67Q88.16 23.34 87.6 24.45Q87.04 25.55 85.97 26.09Q84.9 26.62 83.32 26.62ZM83.32 24.67Q84.14 24.67 84.64 24.37Q85.13 24.06 85.37 23.43Q85.6 22.8 85.6 21.88V21.45Q85.6 20.53 85.37 19.9Q85.13 19.27 84.64 18.96Q84.14 18.64 83.32 18.64Q82.51 18.64 82.01 18.96Q81.52 19.27 81.28 19.9Q81.05 20.53 81.05 21.45V21.88Q81.05 22.8 81.28 23.43Q81.52 24.06 82.01 24.37Q82.51 24.67 83.32 24.67ZM92.69 26.62Q91.25 26.62 90.41 25.82Q89.56 25.03 89.56 23.27V16.93H92.06V22.85Q92.06 23.32 92.17 23.64Q92.28 23.95 92.49 24.15Q92.69 24.35 93 24.44Q93.31 24.53 93.68 24.53Q94.24 24.53 94.69 24.26Q95.14 23.99 95.39 23.51Q95.65 23.03 95.65 22.44V16.93H98.15V26.4H96.1L95.92 25.1H95.79Q95.45 25.55 94.99 25.9Q94.53 26.24 93.95 26.43Q93.38 26.62 92.69 26.62ZM100.09 26.4V16.93H102.16L102.36 18.23H102.49Q102.81 17.76 103.27 17.42Q103.73 17.08 104.3 16.9Q104.88 16.72 105.56 16.72Q106.5 16.72 107.2 17.06Q107.9 17.4 108.29 18.14Q108.68 18.88 108.68 20.06V26.4H106.18V20.46Q106.18 20.01 106.07 19.7Q105.96 19.38 105.75 19.17Q105.55 18.97 105.24 18.88Q104.93 18.79 104.56 18.79Q104 18.79 103.55 19.06Q103.1 19.33 102.85 19.79Q102.59 20.26 102.59 20.87V26.4ZM113.92 26.62Q112.75 26.62 111.89 26.09Q111.04 25.55 110.57 24.46Q110.1 23.36 110.1 21.65Q110.1 19.94 110.58 18.85Q111.05 17.76 111.89 17.24Q112.73 16.72 113.83 16.72Q114.44 16.72 114.97 16.85Q115.5 16.99 115.91 17.27Q116.31 17.56 116.6 17.98H116.71V13.39H119.21V26.4H117.16L116.96 25.12H116.83Q116.36 25.88 115.61 26.25Q114.85 26.62 113.92 26.62ZM114.71 24.56Q115.41 24.56 115.85 24.24Q116.29 23.92 116.51 23.3Q116.72 22.69 116.72 21.85V21.52Q116.72 20.89 116.61 20.37Q116.49 19.85 116.24 19.5Q115.99 19.15 115.61 18.96Q115.23 18.77 114.71 18.77Q113.95 18.77 113.5 19.06Q113.05 19.36 112.85 19.96Q112.66 20.57 112.66 21.47V21.88Q112.66 22.78 112.85 23.38Q113.05 23.97 113.5 24.27Q113.95 24.56 114.71 24.56ZM125.45 26.62Q123.89 26.62 122.83 26.09Q121.76 25.55 121.22 24.46Q120.68 23.36 120.68 21.67Q120.68 19.96 121.22 18.87Q121.76 17.78 122.82 17.25Q123.87 16.72 125.4 16.72Q126.84 16.72 127.83 17.23Q128.82 17.74 129.32 18.81Q129.83 19.88 129.83 21.58V22.22H123.22Q123.26 23.05 123.48 23.63Q123.71 24.2 124.19 24.48Q124.66 24.76 125.45 24.76Q125.89 24.76 126.24 24.65Q126.59 24.55 126.84 24.33Q127.09 24.11 127.24 23.79Q127.38 23.47 127.38 23.05H129.83Q129.83 23.95 129.5 24.62Q129.18 25.28 128.6 25.72Q128.03 26.17 127.23 26.39Q126.43 26.62 125.45 26.62ZM123.26 20.64H127.25Q127.25 20.1 127.12 19.7Q126.98 19.31 126.75 19.06Q126.52 18.8 126.18 18.69Q125.85 18.57 125.44 18.57Q124.75 18.57 124.29 18.8Q123.83 19.02 123.59 19.48Q123.35 19.94 123.26 20.64ZM131.3 26.4V16.93H133.37L133.57 18.41H133.7Q133.88 17.94 134.17 17.55Q134.45 17.17 134.89 16.93Q135.32 16.7 135.89 16.7Q136.2 16.7 136.45 16.76Q136.7 16.82 136.83 16.88V19.15H136.06Q135.5 19.15 135.07 19.3Q134.65 19.45 134.36 19.78Q134.08 20.1 133.94 20.57Q133.81 21.04 133.81 21.67V26.4Z"/></svg>
</span><div class="v">Kurulum dosyası<small>Bölge adı ……………………………</small></div><span class="ds-ayr" style="width:12mm;height:12mm;font-size:13pt">1</span></div>
    <div class="ds-tabs">${tabs.map(t=>`<div class="ds-tab"><span class="ds-ayr ${t[2]}">${t[0]}</span><div><b>${esc(t[1])}</b><small>Kurulum dosyası</small></div></div>`).join('')}</div></div>
    ${alt('Etiketler')}</section>`;
  return h;
}

/* Yer tutucu sayfa: klasörde numara sırası kopmasın diye belgesi olmayan evrakın yerine konur */
function dsYtSayfa(b,g,x){ const y=x.yt, tey=S.ars&&S.ars.tey, ust=`<div class="ds-ust"><b>IQ<i>Founder</i> · Kurulum dosyası</b><span>Ayraç ${b.h.id} · ${x.no}</span></div>`;
  const sat=(k,v)=>v?`<dt>${k}</dt><dd>${v}</dd>`:'';
  const kim=sat('Kaydeden',esc([y.kim,y.ts?tarih(y.ts):''].filter(Boolean).join(' · ')))+sat('Teyit eden',tey?esc(`${tey.kim} · ${tarih(tey.t)}`):'');
  let ic;
  if(y.t==='link'){ const q=/^https:\/\//.test(y.url)?qrSvg(y.url,132):'';
    ic=`<small class="u">Yer tutucu sayfa · resmî yayın</small><h2>${x.no} · ${esc(x.ad)}</h2>
      <div class="qr-k">${q}<div><dl class="ds-alan">${sat('Yayın',esc(y.no||'—'))}${sat('Tarih',y.tarih?tarih(y.tarih):'')}${sat('Adres',`<span class="ds-iz">${esc(y.url)}</span>`)}</dl><p style="margin-top:3mm">Telefonla QR kod okutulunca resmî metin açılır.</p></div></div>
      <dl class="ds-alan">${sat('Adım',esc(g.id+' · '+g.ad))}${kim}</dl>`; }
  else { const kay=y.tur==='kayip', tur=(typeof ARS_DAY!=='undefined'&&ARS_DAY[y.tur])||'Dayanak';
    ic=`<small class="u">Yer tutucu sayfa</small><h2>${x.no} · ${esc(x.ad)}</h2>
      <div class="k ${kay?'r':''}">${kay?'Evrak olmalıydı, elde yok: kurumdan onaylı suret istendi.':'Bu numarada ayrı evrak yok.'}</div>
      <dl class="ds-alan">${sat('Dayanak',esc(tur))}${y.icNo?sat('Bulunduğu yer',`<b>${esc(y.icNo)} · ${esc(y.icAd)}</b>${y.not?' · '+esc(y.not):''}`):sat('Açıklama',esc(y.not))}${kay?sat('Talep yazısı',y.talep?tarih(y.talep):'hazırlanacak'):''}${sat('Adım',esc(g.id+' · '+g.ad))}${kim}</dl>
      ${kay?'<p class="ds-kn">Suret gelince dijital arşive yüklenir; bu sayfanın yerine suret konur.</p>':''}`; }
  return `<section class="ds-s ds-yt" id="ds-b-${x.no}">${ust}${ic}<p class="ds-kn">Klasörde numara sırası kopmasın diye evrakın yerine bu sayfa konur. Kayıt dijital arşivdedir.</p>
    <div class="ds-alt"><span>Ayraç ${b.h.id} · ${x.no}</span><span>${dsDurAd(D_SON||{surum:1})}</span></div></section>`; }
let D_SON=null;

// ---- Ekran ----
function dosyaSayfa(){
  const D=dsVeri(), u=ben();
  const bas=(alt,btn)=>`<div class="ds-ust2 ds-np"><div class="page-h"><span class="ico">${ic('file')}</span><div><h1>Kurulum dosyası</h1><p class="num">${alt}</p></div></div>${btn||''}</div>`;
  if(!D.kesin){ const g6=S.adim.G6, hb=SABLON.hatlar.map(h=>{ const l=hatAdim(h.id).filter(a=>S.adim[a.id].d!=='atlandi'); return [h,l.filter(a=>S.adim[a.id].d==='tamam').length,l.length]; });
    return bas(S.ars?'Dijital arşiv mühürlenince çıkar':'Kurulum sonunda çıkar')+`<div class="ds-kilit"><span class="ico">${ic('lock')}</span><div><h2>${S.ars?'Kurulum dosyası dijital arşiv mühürlenince çıkar':'Kurulum dosyası kurulum bitince çıkar'}</h2>
      <div class="gvf" style="margin:var(--s-3) 0">${[gvDug(`<span class="gvi ok">${ic('file')}<i class="gvc">${ic('check')}</i></span>`,'Onaylı adım',`<span class="num">${D.adimOk}/${D.adimTop}</span>`),gvDug(`<span class="gvi ok">${ic('gate')}</span>`,'Onay kararı',`<span class="num">${D.kapiOk}/${D.kapiTop}</span>`),gvDug(`<span class="gvi ${g6.d==='tamam'?'ok':'kilit'}">${ic(g6.d==='tamam'?'check':'lock')}</span>`,'Son adım',`G6 · ${esc(AD[g6.d]||g6.d)}`),gvDug(`<span class="gvi buyuk" style="--hc:var(--accent)">${ic('folder')}</span>`,'Kurulum dosyası',`${ic('print')} ${ic('in')}`,'gv-ne')].join(gvOk)}</div>
      <div class="ds-hb">${hb.map(([h,o,m])=>`<div><span class="k">${h.id}</span><span>${esc(h.kisa)}</span><span class="bar"><i style="width:${m?o/m*100:0}%"></i></span><span class="num c">${o}/${m}</span></div>`).join('')}</div>
      <button class="btn" data-act="git" data-id="G6">${ic('chev')}G6 İşletime devir</button></div></div>`; }
  const dnN=dnListe().length+D.dnB, muhurOk=onaylar(u)&&!dnN&&!(D.son&&D.son.iz===D.iz), muhurT=dnN?'Örnek bilgi varken mühürlenmez':!onaylar(u)?'Yalnız '+YONETICI.toLowerCase()+' mühürler':D.son&&D.son.iz===D.iz?'Bu sürüm mühürlü':'Dosyayı mühürle';
  return bas(`${dsDurAd(D)} · ${D.top} onaylı evrak · ${D.kapiOk}/${D.kapiTop} kapı kararı`,`<div class="ds-btn"><button class="btn pri" data-act="dsyaz">${ic('print')}Yazdır (A4)</button><button class="btn" data-act="dszip">${ic('in')}Arşivi indir (ZIP)</button><button class="btn" data-act="dsmuhur" title="${esc(muhurT)}" ${muhurOk?'':'disabled'}>${ic('lock')}Mühürle</button></div>`)+`
    <div class="ds-st ds-np"><div><small>Kurulum tamamlandı</small><b class="kesin num">${D.acilis?tarih(D.acilis):'—'}</b></div><div><small>Onaylı evrak</small><b class="num">${D.top}</b></div><div><small>Kapı kararı</small><b class="num">${D.kapiOk} / ${D.kapiTop}</b></div><div><small>Parmak izi</small><b class="num" style="font-family:var(--mono);font-size:15px">${dsIz(D.iz)}</b></div></div>
    ${dnN?`<div class="dn-bant ds-np"><span class="dn-tg">ÖRNEK</span><span>Bu dosyada ${dnN} örnek kayıt var (örnek bilgiyle ilerleyen adım, onay noktası ya da örnek belge). Örnekler temizlenmeden dosya mühürlenmez.</span></div>`:''}
    <div class="note ds-np"><b>Onaylı:</b> Dosyadaki evrakın tamamı onaylanmıştır ve bölgenin açıldığını gösterir. <b>Kâğıt:</b> Yazdır ile A4 basın ya da PDF kaydedin; evrakı dizindeki numaralı ayracın arkasına koyun. <b>Dijital:</b> ZIP arşivi dosyanın kendisini, evrak dizinini, kayıt zincirini ve parmak izlerini taşır.</div>
    <div class="ds-g"><aside class="ds-yan ds-np"><section><h4>Dosya</h4>
        <button class="r" data-act="dsgit" data-id="ds-kapak">${ic('file')}<span>Kapak</span></button><button class="r" data-act="dsgit" data-id="ds-icindekiler">${ic('list')}<span>İçindekiler</span></button>
        ${D.B.map(b=>`<button class="r" data-act="dsgit" data-id="ds-${b.h.id}"><span class="k">${b.h.id}</span><span>${esc(b.h.kisa)}</span><span class="c num">${b.top}</span></button>`).join('')}
        <button class="r" data-act="dsgit" data-id="ds-Z"><span class="k">Z</span><span>Kayıt zinciri</span></button><button class="r" data-act="dsgit" data-id="ds-T"><span class="k">T</span><span>Teslim ve imza</span></button><button class="r" data-act="dsgit" data-id="ds-etiket">${ic('flag')}<span>Klasör etiketleri</span></button></section>
      <section><h4>Arşiv</h4>${D.arsiv.length?D.arsiv.slice().reverse().map(a=>`<div class="ar"><b>Sürüm ${a.no} · ${tarih(a.t)}</b><code>${dsIz(a.iz)}</code><br>${a.iz===D.iz?'<span style="color:var(--ok)">Kayıtla aynı</span>':'Sonradan değişiklik var'}</div>`).join(''):'<div class="ar">Henüz mühürlü sürüm yok. Yönetici mühürleyince sürüm burada kalır.</div>'}</section></aside>
      <div class="ds-kagitlar">${dsKagitlar(D)}</div></div>`;
}

// ---- İndirme ----
const dsAsc=s=>s.replace(/[çÇğĞıİöÖşŞüÜ]/g,c=>({ç:'c',Ç:'C',ğ:'g',Ğ:'G',ı:'i',İ:'I',ö:'o',Ö:'O',ş:'s',Ş:'S',ü:'u',Ü:'U'})[c]).replace(/[^A-Za-z0-9-]+/g,'-').replace(/^-|-$/g,'');
const dsCsv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{ const s=String(v==null?'':v); return /[;"\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s; }).join(';')).join('\r\n');
function dsIndir(ad,blob){ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=ad; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); }
const dsUzanti=x=>{ const m=(x.dosya||'').match(/\.([A-Za-z0-9]{2,5})$/); return m?m[1].toLowerCase():/pdf/.test(x.tur||'')?'pdf':'bin'; };
const dsKlasor=b=>`${b.h.id}-${dsAsc(b.h.kisa)}`;
function dsZipAd(b,x){ return `${dsKlasor(b)}/${x.no}-${dsAsc(x.ad).slice(0,60)}.${dsUzanti(x)}`; }
async function dsZip(){
  const D=dsVeri(), enc=new TextEncoder(), el=document.querySelector('.ds-kagitlar');
  let govde=el?el.cloneNode(true):null;
  if(govde) govde.querySelectorAll('.ds-bimg[data-zip]').forEach(e=>{ const yol=e.dataset.zip; e.innerHTML=`<a href="${yol}" style="margin:auto;font-size:11pt">${yol}</a>`; });
  const html=`<!DOCTYPE html><html lang="${ui.dil}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kurulum dosyası</title><style>body{margin:0;background:#e8ecf0;padding:18px 0}${DS_CSS}${DS_YAZ}</style></head><body>${govde?govde.outerHTML:'<div class="ds-kagitlar">'+dsKagitlar(D)+'</div>'}</body></html>`;
  const dizin=[['No','Bölüm','Adım / kapı','Adım adı','Evrak','Muhatap','Tür','Dayanak','Onay tarihi','Dosya','Arşivdeki yeri','SHA-256']];
  const F=[{ad:'00-kurulum-dosyasi.html',veri:enc.encode(html)}], eksik=[];
  for(const b of D.B) for(const g of b.G) for(const x of g.r){
    let yer='';
    if(x.fiz){ const v=await DEPO.al(x.k).catch(()=>null); if(v&&v.blob){ yer=dsZipAd(b,x); F.push({ad:yer,veri:new Uint8Array(await v.blob.arrayBuffer())}); } else eksik.push(x.no); }
    dizin.push([x.no,b.h.id+' '+b.h.ad,g.id,g.ad,x.ad,g.muhatap,x.day.m?'Mevzuat':'Önerilen tasarım',x.day.t,x.t?tarih(x.t):'',x.dosya||(x.yt&&x.yt.icNo?'Evrak yok · bkz. '+x.yt.icNo:x.arsn||''),yer,x.fiz||'']); }
  const zincir=[['Tarih','Olay','Kim','Adım','Mühür']].concat(S.olay.map(e=>[tarih(e.t),e.ne,e.kim,e.ref||'','#'+e.h]));
  F.splice(1,0,{ad:'01-evrak-dizini.csv',veri:enc.encode(dsCsv(dizin))},{ad:'02-kayit-zinciri.csv',veri:enc.encode(dsCsv(zincir))});
  const iz=['Kurulum dosyası · parmak izleri (SHA-256)','Dosya: '+dsDurAd(D)+' · '+tarih(bugun()),'Kayıt parmak izi: '+D.iz,''];
  for(const f of F) iz.push((await dsSha(f.veri.buffer.slice(f.veri.byteOffset,f.veri.byteOffset+f.veri.byteLength)))+'  '+f.ad);
  if(eksik.length) iz.push('','Depoda bulunamayan dosyalar: '+eksik.join(', '));
  F.push({ad:'03-parmak-izi.txt',veri:enc.encode(iz.join('\r\n'))});
  dsIndir(`kurulum-dosyasi-surum-${D.surum}-${bugun()}.zip`,zipYap(F));
  return F.length;
}
function dsTik(act,id){
  if(act==='dsgit'){ const e=document.getElementById(id); if(e) e.scrollIntoView({behavior:'smooth',block:'start'}); return; }
  const cerceve=(()=>{ try{ return window.self!==window.top; }catch(e){ return true; } })();
  if((act==='dsyaz'||act==='dszip')&&cerceve) return toast('Bu pencerede yazdırma ve indirme kapalı. Platformu kendi sekmesinde açın.');
  if((act==='dszip'||act==='dsyaz'||act==='dsmuhur')&&!dsKesin()) return;
  if(act==='dsyaz'){ toast('Belgeler hazırlanıyor…'); dsDoldur(document.querySelector('.ds-kagitlar')).then(()=>setTimeout(()=>window.print(),300)); return; }
  if(act==='dszip'){ toast('Arşiv hazırlanıyor…'); dsZip().then(()=>toast('Arşiv hazırlandı: ZIP indiriliyor.'),()=>toast('Arşiv hazırlanamadı.')); return; }
  if(act==='dsmuhur'){ const D=dsVeri(); if(dnListe().length||D.dnB) return toast('Örnek bilgi varken dosya mühürlenmez.'); if(!onaylar(ben())||(D.son&&D.son.iz===D.iz)) return;
    S.arsiv=S.arsiv||[]; S.arsiv.push({no:S.arsiv.length+1,t:bugun(),iz:D.iz,n:D.top});
    kayit(bugun(),kimAd(ben()),`Kurulum dosyası sürüm ${S.arsiv.length} mühürlendi (iz ${D.iz.slice(0,12)})`,'DS'); sakla(); return toast(`Kurulum dosyası sürüm ${S.arsiv.length} mühürlendi.`); }
}
