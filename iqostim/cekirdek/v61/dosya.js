/* ---------- Kurulum dosyası: basılabilir dosya (A4) + dijital arşiv (ZIP) + mühür ----------
   Kaynak: SABLON.adimlar / SABLON.kapilar (menüdeki sıra), EVK (Mevzuat / Önerilen tasarım), S (durum ve kayıt zinciri).
   Kurulum sürerken TASLAK; G6 Devir tamamlanınca KESİN olur ve mühürlenebilir. Örnek bölge ve kurucu adı yazılmaz. */
const DS_CSS=`
.ds-kagitlar{display:flex;flex-direction:column;gap:18px;align-items:center}
.ds-s{scroll-margin-top:76px;position:relative;width:210mm;min-height:297mm;padding:15mm 14mm 14mm;background:#fff;color:#14201c;box-shadow:0 1px 3px rgba(20,32,28,.12),0 8px 28px rgba(20,32,28,.08);font:9.5pt/1.45 Inter,system-ui,-apple-system,'Segoe UI',sans-serif;overflow:hidden;display:flex;flex-direction:column}
.ds-s h2{font:700 15pt/1.2 'Space Grotesk',Inter,system-ui,sans-serif;margin:0 0 2mm;letter-spacing:-.01em}
.ds-s h3{font:700 10.5pt/1.3 'Space Grotesk',Inter,system-ui,sans-serif;margin:5mm 0 2mm}
.ds-wm{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;font:800 92pt/1 'Space Grotesk',Inter,sans-serif;color:rgba(229,113,31,.07);transform:rotate(-32deg);letter-spacing:.06em}
.ds-ust{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #14201c;padding-bottom:2.5mm;margin-bottom:5mm;font-size:8pt;color:#5b6a64}
.ds-ust b{color:#14201c;font:700 9pt 'Space Grotesk',Inter,sans-serif}.ds-ust b i{font-style:normal;color:#e5711f}
.ds-alt{margin-top:auto;padding-top:4mm;border-top:1px solid #dde5e1;display:flex;justify-content:space-between;font-size:7.5pt;color:#8a9792}
.ds-band{display:flex;align-items:center;gap:4mm;margin-bottom:4mm}
.ds-ayr{width:15mm;height:15mm;border-radius:3mm;background:#14201c;color:#fff;display:grid;place-items:center;font:700 20pt 'Space Grotesk',Inter,sans-serif;flex:none}
.ds-ayr.t{background:#e5711f}
.ds-band p{margin:0;color:#5b6a64;font-size:8.5pt}
.ds-t{width:100%;border-collapse:collapse;font-size:8.3pt}
.ds-t th{text-align:left;font-weight:600;font-size:7.5pt;text-transform:uppercase;letter-spacing:.04em;color:#5b6a64;border-bottom:1.2px solid #14201c;padding:1.6mm 1.6mm}
.ds-t td{border-bottom:1px solid #dde5e1;padding:1.5mm 1.6mm;vertical-align:top}
.ds-t tr.ad td{background:#f2f5f3;font-weight:600;border-bottom:1px solid #c9d3ce;padding-top:2mm}
.ds-t tr.ad td small{font-weight:400;color:#5b6a64}
.ds-t tr.kp td{background:#fdf3ea}
.ds-t td.no{font:600 8pt 'JetBrains Mono',ui-monospace,Menlo,monospace;white-space:nowrap;width:13mm}
.ds-t td.dy{color:#5b6a64;font-size:7.6pt;width:52mm}
.ds-t td.du{width:27mm;font-size:7.8pt}
.ds-t td.kg{width:10mm;text-align:center}
.ds-k{display:inline-block;width:3.6mm;height:3.6mm;border:1px solid #5b6a64;border-radius:.6mm;vertical-align:middle}
.ds-k.ok{background:#1c8757;border-color:#1c8757}
.ds-m{display:inline-block;font-size:6.8pt;font-weight:600;padding:.2mm 1.4mm;border-radius:2mm;margin-right:1mm;background:#e3f4eb;color:#1c8757}
.ds-m.o{background:#edf2ef;color:#5b6a64}
.ds-d{font-weight:600}.ds-d.var{color:#1c8757}.ds-d.yok{color:#8a6410}.ds-d.ger{color:#8a9792}
.ds-kapak{justify-content:flex-start}
/* */.ds-kapak .ds-logo b{font-weight:700}.ds-kapak .ds-logo{font:700 13pt 'Space Grotesk',Inter,sans-serif;display:flex;align-items:center;gap:2mm}.ds-kapak .ds-logo i{font-style:normal;color:#e5711f}
.ds-kapak .ds-logo span{display:inline-flex;gap:.8mm}.ds-kapak .ds-logo span u{width:1.6mm;height:1.6mm;background:#e5711f;display:block}
.ds-bas{margin:34mm 0 10mm}
.ds-bas small{display:block;font-size:9pt;letter-spacing:.2em;text-transform:uppercase;color:#e5711f;font-weight:700;margin-bottom:3mm}
.ds-bas h1{font:700 34pt/1.05 'Space Grotesk',Inter,sans-serif;margin:0;letter-spacing:-.02em}
.ds-bas p{margin:3mm 0 0;font-size:11pt;color:#5b6a64}
.ds-alan{display:grid;grid-template-columns:44mm 1fr;border-top:1.2px solid #14201c}
.ds-alan>*{padding:2.6mm 0;border-bottom:1px solid #dde5e1;font-size:9.5pt}
.ds-alan dt{color:#5b6a64}.ds-alan dd{margin:0;font-weight:600}
.ds-bos{display:inline-block;min-width:95mm;border-bottom:1px dotted #8a9792;height:4mm}
.ds-iz{font:500 8pt 'JetBrains Mono',ui-monospace,Menlo,monospace;word-break:break-all}
.ds-dur{display:inline-block;padding:.6mm 2.4mm;border-radius:2mm;font-size:8.5pt;font-weight:700;background:#fdefe3;color:#b4530f}.ds-dur.kesin{background:#e3f4eb;color:#1c8757}
.ds-kn{margin-top:auto;font-size:8pt;color:#5b6a64;border-left:2px solid #e5711f;padding-left:3mm}
.ds-ic{width:100%;border-collapse:collapse;font-size:9.5pt}
.ds-ic td{padding:2.2mm 1mm;border-bottom:1px solid #dde5e1}
.ds-ic td:first-child{width:12mm}.ds-ic td.r{text-align:right;white-space:nowrap;color:#5b6a64}
.ds-ic .ds-ayr{width:8mm;height:8mm;font-size:11pt;border-radius:1.6mm}
.ds-cb{display:inline-block;width:22mm;height:1.6mm;background:#edf2ef;border-radius:1mm;vertical-align:middle;margin-left:2mm;overflow:hidden}.ds-cb i{display:block;height:100%;background:#1c8757}
.ds-imz{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:6mm}
.ds-imz div{border:1px solid #c9d3ce;border-radius:2mm;padding:4mm;min-height:52mm;display:flex;flex-direction:column;gap:3mm}
.ds-imz b{font-size:9.5pt}.ds-imz span{font-size:8.5pt;color:#5b6a64;border-bottom:1px dotted #8a9792;padding-bottom:4mm}
.ds-et{display:grid;grid-template-columns:46mm 1fr;gap:10mm;flex:1}
.ds-sirt{border:1px dashed #8a9792;border-radius:2mm;display:flex;flex-direction:column;align-items:center;padding:6mm 3mm;gap:5mm;min-height:240mm}
.ds-sirt .v{writing-mode:vertical-rl;transform:rotate(180deg);font:700 19pt 'Space Grotesk',Inter,sans-serif;letter-spacing:.02em;flex:1;text-align:center}
.ds-sirt .v small{display:block;font-size:9pt;font-weight:500;color:#5b6a64;margin-left:2mm}
.ds-sirt .lg{font:700 10pt 'Space Grotesk',Inter,sans-serif}.ds-sirt .lg i{font-style:normal;color:#e5711f}
.ds-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;align-content:start}
.ds-tab{border:1px dashed #8a9792;border-radius:2mm;padding:3mm;display:flex;align-items:center;gap:3mm;min-height:22mm}
.ds-tab .ds-ayr{width:12mm;height:12mm;font-size:15pt}
.ds-tab b{display:block;font-size:9pt}.ds-tab small{font-size:7.5pt;color:#5b6a64}
`;
const DS_YAZ=`@media print{@page{size:A4;margin:0}
html,body{background:#fff!important}
.top,#side,#bottom,#layer,.ds-np{display:none!important}
.shell,#main,main,#app{display:block!important;padding:0!important;margin:0!important;max-width:none!important;gap:0!important;width:auto!important}
.ds-g{display:block!important}.ds-kagitlar{display:block!important;zoom:1!important}
.ds-s{box-shadow:none!important;break-after:page;page-break-after:always;min-height:297mm;width:210mm;margin:0}
.ds-s:last-child{break-after:auto;page-break-after:auto}
.ds-t tr{break-inside:avoid}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
document.head.insertAdjacentHTML('beforeend',`<style id="ds-css">${DS_CSS}
.ds-g{display:grid;grid-template-columns:220px minmax(0,1fr);gap:16px;align-items:start}
.ds-g .ds-kagitlar{zoom:.78;align-items:flex-start}
.ds-yan{position:sticky;top:76px;display:flex;flex-direction:column;gap:10px}
.ds-yan section{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:6px}
.ds-yan h4{margin:4px 8px 6px;font-size:11px;font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:var(--faint)}
.ds-yan button.r{display:flex;align-items:center;gap:8px;width:100%;padding:6px 8px;border-radius:8px;font-size:13px}
.ds-yan button.r:hover{background:var(--sunk)}
.ds-yan button.r .k{font-family:var(--display);font-weight:700;width:18px}
.ds-yan button.r .c{margin-left:auto;font-size:12px;color:var(--muted)}
.ds-yan .ar{padding:6px 8px;font-size:12.5px;color:var(--muted)}
.ds-yan .ar b{display:block;color:var(--ink);font-size:13px}
.ds-yan .ar code{font-family:var(--mono);font-size:11px}
.ds-ust2{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.ds-ust2 .page-h{flex:1;min-width:280px}
.ds-btn{display:flex;gap:8px;flex-wrap:wrap}
.ds-st{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.ds-st div{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:10px 12px}
.ds-st small{display:block;font-size:12px;color:var(--muted)}
.ds-st b{font-family:var(--display);font-size:20px}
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

// ---- Veri ----
const dsKesin=()=>!!(S.adim.G6&&S.adim.G6.d==='tamam');
const dsDay=(e,yedek)=>e?(e.k==='M'?{m:1,t:e.day}:{m:0,t:e.day&&e.day!=='Öneri'?e.day:''}):{m:/^Öneri/.test(yedek||'')?0:1,t:yedek||''};
function dsVeri(){
  const kul=new Set(), B=SABLON.hatlar.map(h=>{ let n=0; const G=[];
    const kapiEkle=k=>{ kul.add(k.id); const st=S.kapi[k.id];
      G.push({kp:1,id:k.id,ad:k.ad,muhatap:k.makam,r:[{no:h.id+'-'+String(++n).padStart(2,'0'),ad:k.kanit,day:dsDay(EVK.kapi(k.id),k.dayanak),dur:st.kanit?'var':'yok',t:st.kanit||null,ref:k.id}]}); };
    hatAdim(h.id).forEach(a=>{ const st=S.adim[a.id];
      G.push({id:a.id,ad:a.ad,muhatap:a.muhatap,r:a.belgeler.map((b,i)=>{ const v=st.bel[i];
        return {no:h.id+'-'+String(++n).padStart(2,'0'),ad:b,day:dsDay(EVK.get(a.id,i),a.dayanak),dur:st.d==='atlandi'?'ger':v?'var':'yok',t:v?v.t:null,dosya:v?v.dosya:'',ref:a.id}; })});
      SABLON.kapilar.filter(k=>k.sonra===a.id&&!kul.has(k.id)).forEach(kapiEkle); });
    SABLON.kapilar.filter(k=>k.hat===h.id&&!kul.has(k.id)).forEach(kapiEkle);
    const r=G.flatMap(g=>g.r);
    return {h,G,top:r.length,var:r.filter(x=>x.dur==='var').length,ger:r.filter(x=>x.dur==='ger').length}; });
  const top=B.reduce((s,b)=>s+b.top,0), var_=B.reduce((s,b)=>s+b.var,0), ger=B.reduce((s,b)=>s+b.ger,0);
  const kapiOk=SABLON.kapilar.filter(k=>bitti(k.id)).length, kesin=dsKesin();
  const iz=SHA256(JSON.stringify([SABLON.pid,SABLON.surum,B.map(b=>b.G.map(g=>[g.id,g.r.map(x=>[x.no,x.ad,x.dur,x.t,x.dosya||''])])),S.olay.filter(e=>e.ref!=='DS').map(e=>e.h)]));
  const arsiv=S.arsiv||[], son=arsiv[arsiv.length-1];
  return {B,top,var:var_,ger,kapiOk,kapiTop:SABLON.kapilar.length,kesin,iz,arsiv,son,surum:kesin?(son&&son.iz===iz?son.no:(arsiv.length+1)):null};
}
const dsIz=iz=>iz.slice(0,16).replace(/(.{4})(?!$)/g,'$1 ');
const dsDurAd=D=>D.kesin?`Kesin · sürüm ${D.surum}`:'Taslak';

// ---- Kâğıtlar ----
function dsKagitlar(D){
  const bugunT=tarih(bugun()), wm=D.kesin?'':'<div class="ds-wm">TASLAK</div>';
  const ust=(b)=>`<div class="ds-ust"><b>IQ<i>Founder</i> · Kurulum dosyası</b><span>${b}</span></div>`;
  const alt=(sol)=>`<div class="ds-alt"><span>${sol}</span><span>${dsDurAd(D)} · ${bugunT} · iz ${dsIz(D.iz)}</span></div>`;
  const durH=x=>x.dur==='var'?`<span class="ds-d var">Yüklü</span><br><span class="num">${tarih(x.t)}</span>`:x.dur==='ger'?'<span class="ds-d ger">Gerekmedi</span>':'<span class="ds-d yok">Bekliyor</span>';
  const dayH=d=>`<span class="ds-m ${d.m?'':'o'}">${d.m?'Mevzuat':'Önerilen tasarım'}</span>${esc(d.t)}`;
  const s0=S.olay[0];
  let h=`<section class="ds-s ds-kapak" id="ds-kapak">${wm}
    <div class="ds-logo"><b>IQ<i>Founder</i></b><span><u></u><u style="opacity:.7"></u><u style="opacity:.45"></u><u style="opacity:.22"></u></span></div>
    <div class="ds-bas"><small>Sanayi bölgesi kuruluşu</small><h1>Kurulum dosyası</h1><p>Kuruluş evrakının tamamı, adım sırasıyla ve mevzuat dayanağıyla</p></div>
    <dl class="ds-alan">
      <dt>Bölge adı</dt><dd><span class="ds-bos"></span></dd>
      <dt>Kurucu firma</dt><dd><span class="ds-bos"></span></dd>
      <dt>Ülke</dt><dd>${esc(SABLON.profil)}</dd>
      <dt>Bölge türü</dt><dd>${esc(SABLON.tur)}</dd>
      <dt>Süreç şablonu</dt><dd class="num">${esc(SABLON.surum)}</dd>
      <dt>Kurulum başlangıcı</dt><dd class="num">${s0?tarih(s0.t):'—'}</dd>
      <dt>Dosya durumu</dt><dd><span class="ds-dur ${D.kesin?'kesin':''}">${dsDurAd(D)}</span></dd>
      <dt>Düzenlendi</dt><dd class="num">${bugunT}</dd>
      <dt>Evrak</dt><dd class="num">${D.top} evrak · ${D.var} yüklü · ${D.ger} gerekmedi · ${D.kapiOk}/${D.kapiTop} kapı kararı</dd>
      <dt>Parmak izi (SHA-256)</dt><dd class="ds-iz">${D.iz}</dd>
    </dl>
    <p class="ds-kn">Bu dosya IQFounder kurulum kaydından üretilmiştir. Her evrak, klasörde dizindeki numarayla aynı ayraç arkasında durur. Dijital arşivin parmak izi bu sayfadaki izle aynı olmalıdır.${D.kesin?'':' <span>Kurulum sürdüğü için dosya taslaktır; G6 Devir tamamlanınca kesinleşir.</span>'}</p>
  </section>`;
  h+=`<section class="ds-s" id="ds-icindekiler">${wm}${ust('İçindekiler')}<h2>İçindekiler</h2>
    <table class="ds-ic">${D.B.map(b=>`<tr><td><span class="ds-ayr">${b.h.id}</span></td><td><b>${esc(b.h.ad)}</b>${b.h.aktif?'':' <small style="color:#8a9792">· sonraki sürümde yürütülür</small>'}<br><small style="color:#5b6a64">${b.G.filter(g=>!g.kp).length} adım · ${b.G.filter(g=>g.kp).length} kapı kararı</small></td><td class="r num">${b.var}/${b.top} evrak<span class="ds-cb"><i style="width:${b.top?b.var/b.top*100:0}%"></i></span></td></tr>`).join('')}
      <tr><td><span class="ds-ayr t">Z</span></td><td><b>Kayıt zinciri</b><br><small style="color:#5b6a64">silinemez olay kaydı</small></td><td class="r num">${S.olay.length} olay</td></tr>
      <tr><td><span class="ds-ayr t">T</span></td><td><b>Teslim ve imza</b><br><small style="color:#5b6a64">teslim sayfası, klasör ve ayraç etiketleri</small></td><td class="r"></td></tr></table>
    <h3>Kapı kararları</h3>
    <table class="ds-t"><tr><th>Kapı</th><th>Karar</th><th>Makam</th><th>Kanıt belgesi</th><th>Durum</th></tr>
      ${SABLON.kapilar.map(k=>{ const st=S.kapi[k.id]; return `<tr><td class="no">${k.id}</td><td>${esc(k.ad)}</td><td>${esc(k.makam)}</td><td>${esc(k.kanit)}</td><td class="du">${st.d==='gecildi'?`<span class="ds-d var">Geçildi</span> <span class="num">${tarih(st.t)}</span>`:st.kanit?'<span class="ds-d yok">Onay bekliyor</span>':'<span class="ds-d yok">Bekliyor</span>'}</td></tr>`; }).join('')}</table>
    ${alt('İçindekiler')}</section>`;
  D.B.forEach(b=>{
    h+=`<section class="ds-s" id="ds-${b.h.id}">${wm}${ust('Ayraç '+b.h.id)}
      <div class="ds-band"><span class="ds-ayr">${b.h.id}</span><div><h2>${esc(b.h.ad)}</h2><p class="num">${b.G.filter(g=>!g.kp).length} adım · ${b.top} evrak · ${b.var} yüklü${b.h.aktif?'':' · sonraki sürümde yürütülür'}</p></div></div>
      <table class="ds-t"><tr><th>No</th><th>Evrak</th><th>Dayanak</th><th>Durum</th><th>Klasörde</th></tr>
      ${b.G.map(g=>`<tr class="ad ${g.kp?'kp':''}"><td class="no">${g.id}</td><td colspan="4">${esc(g.ad)}${g.kp?' · kapı kararı':''} <small>· ${esc(g.muhatap)}</small></td></tr>`
        +g.r.map(x=>`<tr><td class="no">${x.no}</td><td>${esc(x.ad)}${x.dosya?`<br><small style="color:#8a9792">${esc(x.dosya)}</small>`:''}</td><td class="dy">${dayH(x.day)}</td><td class="du">${durH(x)}</td><td class="kg"><span class="ds-k"></span></td></tr>`).join('')).join('')}
      </table>${alt('Ayraç '+b.h.id+' · '+esc(b.h.kisa))}</section>`; });
  h+=`<section class="ds-s" id="ds-Z">${wm}${ust('Ayraç Z')}
    <div class="ds-band"><span class="ds-ayr t">Z</span><div><h2>Kayıt zinciri</h2><p class="num">${S.olay.length} olay · her kayıt bir öncekine bağlı; biri değişirse sonraki mühürler tutmaz</p></div></div>
    <table class="ds-t"><tr><th>Tarih</th><th>Olay</th><th>Kim</th><th>Mühür</th></tr>
      ${S.olay.map(e=>`<tr><td class="no">${tarih(e.t)}</td><td>${esc(e.ne)}</td><td style="width:42mm">${esc(e.kim)}</td><td class="no">#${e.h}</td></tr>`).join('')}</table>
    ${alt('Ayraç Z · Kayıt zinciri')}</section>`;
  h+=`<section class="ds-s" id="ds-T">${wm}${ust('Ayraç T')}
    <div class="ds-band"><span class="ds-ayr t">T</span><div><h2>Teslim ve imza</h2><p>Kurulum dosyası, işletmeye devirde teslim edilen paketin parçasıdır.</p></div></div>
    <dl class="ds-alan"><dt>Dosya</dt><dd>${dsDurAd(D)} · ${D.top} evrak · ${D.var} yüklü</dd><dt>Dijital arşiv</dt><dd>kurulum-dosyasi.zip</dd><dt>Parmak izi (SHA-256)</dt><dd class="ds-iz">${D.iz}</dd></dl>
    <div class="ds-imz"><div><b>Teslim eden · kurucu firma</b><span>Ad soyad</span><span>Unvan</span><span>Tarih</span><span>İmza ve kaşe</span></div><div><b>Teslim alan · işletmeci</b><span>Ad soyad</span><span>Unvan</span><span>Tarih</span><span>İmza ve kaşe</span></div></div>
    <p class="ds-kn" style="margin-top:8mm">Teslim alan, dijital arşivi açıp parmak izini bu sayfadaki izle karşılaştırır. İzler aynıysa arşiv teslim edilen dosyayla birebir aynıdır.</p>
    ${alt('Ayraç T · Teslim')}</section>`;
  const tabs=D.B.map(b=>[b.h.id,b.h.ad,'']).concat([['Z','Kayıt zinciri','t'],['T','Teslim ve imza','t']]);
  h+=`<section class="ds-s" id="ds-etiket">${ust('Klasör etiketleri')}<h2>Klasör etiketleri</h2><p style="margin:0 0 5mm;color:#5b6a64;font-size:8.5pt">Kesik çizgiden kesin. Sırt etiketi klasörün sırtına, ayraç etiketleri bölüm ayraçlarına yapışır.</p>
    <div class="ds-et"><div class="ds-sirt"><span class="lg">IQ<i>Founder</i></span><div class="v">Kurulum dosyası<small>Bölge adı ……………………………</small></div><span class="ds-ayr" style="width:12mm;height:12mm;font-size:13pt">1</span></div>
    <div class="ds-tabs">${tabs.map(t=>`<div class="ds-tab"><span class="ds-ayr ${t[2]}">${t[0]}</span><div><b>${esc(t[1])}</b><small>Kurulum dosyası</small></div></div>`).join('')}</div></div>
    ${alt('Etiketler')}</section>`;
  return h;
}

// ---- Ekran ----
function dosyaSayfa(){
  const D=dsVeri(), u=ben(), muhurOk=D.kesin&&onaylar(u)&&!(D.son&&D.son.iz===D.iz);
  const muhurT=!D.kesin?'G6 Devir tamamlanınca açılır':!onaylar(u)?'Yalnız '+YONETICI.toLowerCase()+' mühürler':D.son&&D.son.iz===D.iz?'Bu sürüm mühürlü':'Kesin sürümü mühürle';
  return `<div class="ds-ust2 ds-np"><div class="page-h"><span class="ico">${ic('file')}</span><div><h1>Kurulum dosyası</h1><p class="num">${dsDurAd(D)} · ${D.var}/${D.top} evrak yüklü · ${D.kapiOk}/${D.kapiTop} kapı kararı</p></div></div>
      <div class="ds-btn"><button class="btn pri" data-act="dsyaz">${ic('print')}Yazdır (A4)</button><button class="btn" data-act="dszip">${ic('in')}Arşivi indir (ZIP)</button><button class="btn" data-act="dsmuhur" title="${esc(muhurT)}" ${muhurOk?'':'disabled'}>${ic('lock')}Mühürle</button></div></div>
    <div class="ds-st ds-np"><div><small>Dosya durumu</small><b class="${D.kesin?'kesin':'taslak'}">${D.kesin?'Kesin':'Taslak'}</b></div><div><small>Evrak yüklü</small><b class="num">${D.var} / ${D.top}</b></div><div><small>Kapı kararı</small><b class="num">${D.kapiOk} / ${D.kapiTop}</b></div><div><small>Parmak izi</small><b class="num" style="font-family:var(--mono);font-size:15px">${dsIz(D.iz)}</b></div></div>
    <div class="note ds-np">${D.kesin?'<b>Kesin:</b> Kurulum tamamlandı. Mühürleyin, sonra basın ve arşivi saklayın.':'<b>Taslak:</b> Kurulum sürüyor, eksik evrak “Bekliyor” görünür. G6 Devir tamamlanınca dosya kesinleşir ve mühürlenir.'} <b>Kâğıt:</b> Yazdır ile A4 basın ya da PDF kaydedin; evrakı dizindeki numaralı ayracın arkasına koyun. <b>Dijital:</b> ZIP arşivi dosyanın kendisini, evrak dizinini, kayıt zincirini ve parmak izlerini taşır.</div>
    <div class="ds-g"><aside class="ds-yan ds-np"><section><h4>Dosya</h4>
        <button class="r" data-act="dsgit" data-id="ds-kapak">${ic('file')}<span>Kapak</span></button><button class="r" data-act="dsgit" data-id="ds-icindekiler">${ic('list')}<span>İçindekiler</span></button>
        ${D.B.map(b=>`<button class="r" data-act="dsgit" data-id="ds-${b.h.id}"><span class="k">${b.h.id}</span><span>${esc(b.h.kisa)}</span><span class="c num">${b.var}/${b.top}</span></button>`).join('')}
        <button class="r" data-act="dsgit" data-id="ds-Z"><span class="k">Z</span><span>Kayıt zinciri</span></button><button class="r" data-act="dsgit" data-id="ds-T"><span class="k">T</span><span>Teslim ve imza</span></button><button class="r" data-act="dsgit" data-id="ds-etiket">${ic('flag')}<span>Klasör etiketleri</span></button></section>
      <section><h4>Arşiv</h4>${D.arsiv.length?D.arsiv.slice().reverse().map(a=>`<div class="ar"><b>Sürüm ${a.no} · ${tarih(a.t)}</b><code>${dsIz(a.iz)}</code><br>${a.iz===D.iz?'<span style="color:var(--ok)">Kayıtla aynı</span>':'Sonradan değişiklik var'}</div>`).join(''):'<div class="ar">Henüz mühürlü sürüm yok. G6 Devir tamamlanınca ilk sürüm mühürlenir ve burada kalır.</div>'}</section></aside>
      <div class="ds-kagitlar">${dsKagitlar(D)}</div></div>`;
}

// ---- İndirme ----
const dsAsc=s=>s.replace(/[çÇğĞıİöÖşŞüÜ]/g,c=>({ç:'c',Ç:'C',ğ:'g',Ğ:'G',ı:'i',İ:'I',ö:'o',Ö:'O',ş:'s',Ş:'S',ü:'u',Ü:'U'})[c]).replace(/[^A-Za-z0-9-]+/g,'-').replace(/^-|-$/g,'');
const dsCsv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{ const s=String(v==null?'':v); return /[;"\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s; }).join(';')).join('\r\n');
function dsIndir(ad,blob){ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=ad; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); }
function dsZip(){
  const D=dsVeri(), enc=new TextEncoder(), el=document.querySelector('.ds-kagitlar');
  const html=`<!DOCTYPE html><html lang="${ui.dil}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kurulum dosyası</title><style>body{margin:0;background:#e9eeeb;padding:18px 0}${DS_CSS}${DS_YAZ}</style></head><body>${el?el.outerHTML:'<div class="ds-kagitlar">'+dsKagitlar(D)+'</div>'}</body></html>`;
  const dizin=[['No','Bölüm','Adım / kapı','Adım adı','Evrak','Muhatap','Tür','Dayanak','Durum','Tarih','Dosya']];
  D.B.forEach(b=>b.G.forEach(g=>g.r.forEach(x=>dizin.push([x.no,b.h.id+' '+b.h.ad,g.id,g.ad,x.ad,g.muhatap,x.day.m?'Mevzuat':'Önerilen tasarım',x.day.t,x.dur==='var'?'Yüklü':x.dur==='ger'?'Gerekmedi':'Bekliyor',x.t?tarih(x.t):'',x.dosya||'']))));
  const zincir=[['Tarih','Olay','Kim','Adım','Mühür']].concat(S.olay.map(e=>[tarih(e.t),e.ne,e.kim,e.ref||'','#'+e.h]));
  const F=[{ad:'00-kurulum-dosyasi.html',veri:enc.encode(html)},{ad:'01-evrak-dizini.csv',veri:enc.encode(dsCsv(dizin))},{ad:'02-kayit-zinciri.csv',veri:enc.encode(dsCsv(zincir))}];
  D.B.forEach(b=>{ const L=[`Ayraç ${b.h.id} · ${b.h.ad}`,'',...b.G.flatMap(g=>[`${g.id} · ${g.ad}${g.kp?' (kapı kararı)':''} · ${g.muhatap}`,...g.r.map(x=>`  ${x.no}  ${x.ad}  [${x.dur==='var'?'Yüklü '+tarih(x.t)+(x.dosya?' · '+x.dosya:''):x.dur==='ger'?'Gerekmedi':'Bekliyor'}]`)]),'','Evrak dosyaları dosya deposundan bu klasöre aynı numarayla (ör. '+b.h.id+'-01) eklenir.'];
    F.push({ad:`${b.h.id}-${dsAsc(b.h.kisa)}/dizin.txt`,veri:enc.encode(L.join('\r\n'))}); });
  const iz=['Kurulum dosyası · parmak izleri (SHA-256)','Dosya: '+dsDurAd(D)+' · '+tarih(bugun()),'Kayıt parmak izi: '+D.iz,'',...F.map(f=>SHA256(f.veri)+'  '+f.ad)];
  F.push({ad:'03-parmak-izi.txt',veri:enc.encode(iz.join('\r\n'))});
  dsIndir(`kurulum-dosyasi-${D.kesin?'surum-'+D.surum:'taslak'}-${bugun()}.zip`,zipYap(F));
}
function dsTik(act,id){
  if(act==='dsgit'){ const e=document.getElementById(id); if(e) e.scrollIntoView({behavior:'smooth',block:'start'}); return; }
  const cerceve=(()=>{ try{ return window.self!==window.top; }catch(e){ return true; } })();
  if((act==='dsyaz'||act==='dszip')&&cerceve) return toast('Bu pencerede yazdırma ve indirme kapalı. Platformu kendi sekmesinde açın.');
  if(act==='dsyaz'){ window.print(); return; }
  if(act==='dszip'){ dsZip(); return toast('Arşiv hazırlandı: ZIP indiriliyor.'); }
  if(act==='dsmuhur'){ const D=dsVeri(); if(!D.kesin||!onaylar(ben())||(D.son&&D.son.iz===D.iz)) return;
    S.arsiv=S.arsiv||[]; S.arsiv.push({no:S.arsiv.length+1,t:bugun(),iz:D.iz,n:D.top,v:D.var});
    kayit(bugun(),kimAd(ben()),`Kurulum dosyası sürüm ${S.arsiv.length} mühürlendi (iz ${D.iz.slice(0,12)})`,'DS'); sakla(); return toast(`Kurulum dosyası sürüm ${S.arsiv.length} mühürlendi.`); }
}
