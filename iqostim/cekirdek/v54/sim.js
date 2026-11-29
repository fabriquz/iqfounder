/* ---------- Simülasyon (eğitim): örnek kurulumu adım adım yaşatır; gerçek verilere dokunmaz ---------- */
const SIRA='A1 A2 A3 A4 A5 B1 B2 B3 B4 C1 C2 C3 C4 C5 C6 C7 C8 C9 A6 A7 A8 A9 B5 B6 D1 D2 D3 D4 D5 D6 D7 D8 D9 D10 D11 D12 D13 D14 E1 E2 E3 E4 E5 E6 F1 F2 F3 F4 F5 F6 F7 G1 G2 G3 G4 G5 G6'.split(' ');
const SK0=SIMV.hedefAy/SIRA.reduce((t,i)=>t+SIMV[i][0],0);
const HB={}; ORNEK.butce.forEach(b=>HB[b[0]]=b[2]);
const HW={}; SIRA.forEach(i=>{HW[i[0]]=(HW[i[0]]||0)+SIMV[i][1];});
const HEDEF_M0=SABLON.hatlar.reduce((t,h)=>t+(HB[h.id]||0),0);
const ayarYeni=()=>({ad:ORNEK.kurulum.ad,alan:ORNEK.kurulum.alan,hedefAy:SIMV.hedefAy,butce:Math.round(HEDEF_M0)});
const HEDEF_M=()=>SM.ayar.butce, HEDEF_A=()=>SM.ayar.hedefAy;
const simBaz=id=>{ const o=SM.ov&&SM.ov[id]||{}, A=SM.ayar; return {s:SIMV[id][0]*SK0*A.hedefAy/SIMV.hedefAy, m:(HB[id[0]]||0)*SIMV[id][1]/HW[id[0]]*A.butce/HEDEF_M0, os:o.s, om:o.m}; };
const SMK='iq50-sim';
let SM; try{ SM=JSON.parse(localStorage.getItem(SMK)); }catch(e){}
if(!SM||!SM.d) SM={i:0,d:{},sec:{},bel:{},log:[],ozet:false};
if(!SM.ayar) SM.ayar=ayarYeni(); if(!SM.ov) SM.ov={};
const smSakla=()=>{ try{ localStorage.setItem(SMK,JSON.stringify(SM)); }catch(e){} };
const fx1=x=>x.toLocaleString('tr-TR',{maximumFractionDigits:1,minimumFractionDigits:1});
function smTop(){ let s=0,m=0,r=0,n=0,at=0; const gun=[];
  SIRA.forEach(id=>{ const d=SM.d[id]; if(!d)return; n++;
    if(d.s==='atla'){ at++; r+=10; return; }
    const b=simBaz(id), o=SIMV[id][2][d.o]; s+=b.os!=null?b.os:b.s*o[3]; m+=b.om!=null?b.om:b.m*o[4]; r+=o[5]+3*d.e; });
  SABLON.kapilar.forEach(k=>{ if(!k.onkosul.every(x=>SM.d[x]))return; const e=k.onkosul.filter(x=>SM.d[x].s==='atla'); if(e.length){ s+=2*e.length; r+=8*e.length; gun.push([k,e]); } });
  const ort=r/Math.max(1,n);
  return {s,m,r,n,at,gun,ort,seviye:ort<3.2?['Düşük','tamam']:ort<5?['Orta','onayda']:['Yüksek','late']};
}
const smDolu=id=>SM.d[id];
function smTamam(id,o,bel){ const a=ADIM[id]; SM.d[id]={s:'tamam',o,b:bel,e:bel.filter(x=>!x).length}; }
function smKapiLog(){ // yeni kapanan kapıları günlüğe yaz
  SABLON.kapilar.forEach(k=>{ if(SM.k&&SM.k[k.id])return; if(!k.onkosul.every(x=>SM.d[x]))return; (SM.k=SM.k||{})[k.id]=1;
    const e=k.onkosul.filter(x=>SM.d[x].s==='atla');
    SM.log.unshift(e.length?`Kapı ${k.id} · ${k.ad}: şartlı geçti. ${e.join(', ')} atlandı, ${k.makam} geri çevirdi: +${2*e.length} ay, +${8*e.length} risk.`:`Kapı ${k.id} · ${k.ad}: geçildi (${k.makam}).`); }); }
function smSonra(){ const sira=SIRA.map((x,j)=>j), n=sira.length;
  for(let j=1;j<=n;j++){ const k=(SM.i+j)%n; if(!SM.d[SIRA[k]]){ SM.i=k; return; } }
  SM.ozet=true; }
function smOto(liste){ liste.forEach(id=>{ if(!SM.d[id]) smTamam(id,0,ADIM[id].belgeler.map(()=>true)); }); smKapiLog(); }
function simTik(act,id,b){
  const cur=SIRA[SM.i]; let m='';
  if(act==='simsec'){ SM.sec[id]=+b.dataset.i; }
  else if(act==='simbel'){ const a=ADIM[id]; const l=SM.bel[id]||(SM.bel[id]=a.belgeler.map(()=>false)); l[+b.dataset.i]=!l[+b.dataset.i]; }
  else if(act==='simdolu'){ const a=ADIM[id]; SM.bel[id]=a.belgeler.map(()=>true); if(SM.sec[id]==null) SM.sec[id]=0; m='Örnek verilerle dolduruldu.'; }
  else if(act==='simonay'){ const a=ADIM[id]; if(SM.sec[id]==null) return;
    const bel=SM.bel[id]||a.belgeler.map(()=>false); smTamam(id,SM.sec[id],bel); const o=SIMV[id][2][SM.sec[id]];
    SM.log.unshift(`${id} · ${a.ad}: ${o[0]}`); smKapiLog(); smSonra(); m=`${id} tamamlandı.`; }
  else if(act==='simatla'){ SM.d[id]={s:'atla'}; SM.log.unshift(`${id} · ${ADIM[id].ad}: atlandı (+10 risk).`); smKapiLog(); smSonra(); m=`${id} atlandı.`; }
  else if(act==='simgeri'){ delete SM.d[id]; SM.ozet=false; m=`${id} yeniden açıldı.`; SM.k=null; smKapiLog(); }
  else if(act==='simgit'){ SM.i=+id; SM.ozet=false; ui.sheet=null; }
  else if(act==='simhat'){ const l=SIRA.filter(x=>x[0]===id), j=l.find(x=>!SM.d[x])||l[0]; SM.i=SIRA.indexOf(j); SM.ozet=false; }
  else if(act==='simhatbitir'){ smOto(SIRA.filter(x=>x[0]===cur[0])); smSonra(); m=`${cur[0]} hattı örnek verilerle tamamlandı.`; }
  else if(act==='simhepsi'){ smOto(SIRA); SM.ozet=true; m='Kalan adımlar örnek verilerle tamamlandı.'; }
  else if(act==='simliste'){ ui.sheet='simlist'; ui.fx.sheet=1; return ciz(); }
  else if(act==='simozet'){ SM.ozet=true; }
  else if(act==='simdon'){ SM.ozet=false; }
  else if(act==='simayar'){ SM.ayOpen=!SM.ayOpen; }
  else if(act==='simoto'){ const a=ADIM[id]; SM.bel[id]=a.belgeler.map(()=>true); }
  else if(act==='simreset'){ SM={i:0,d:{},sec:{},bel:{},log:[],ozet:false,k:null,ayar:ayarYeni(),ov:{}}; m='Simülasyon baştan başladı.'; }
  smSakla(); if(m) toast(m); else { ciz(); }
  window.scrollTo(0,0);
}
const simChip=(t,c)=>`<span class="sch ${c||''}">${t}</span>`;
function simOpt(id,i,sec){ const o=SIMV[id][2][i], b=simBaz(id), on=sec===i;
  const s=b.os!=null?b.os:b.s*o[3], mm=b.om!=null?b.om:b.m*o[4], rc=o[5]>=7?'late':o[5]>=4?'wait':'ok';
  return `<button class="sopt ${on?'on':''}" data-act="simsec" data-id="${id}" data-i="${i}" data-noc><span class="sr">${on?ic('check'):''}</span><span class="sb"><b>${esc(o[0])}${i===0?'<em>önerilen</em>':''}</b>
    <span class="sp">${ic('check')}${esc(o[1])}</span><span class="se">${ic('alert')}${esc(o[2])}</span>
    <span class="sc">${simChip(ic('clock')+fx1(s)+' ay')}${simChip(ic('wallet')+(mm<10?fx1(mm):Math.round(mm))+' mn ₺')}${simChip(ic('shield')+'risk +'+o[5],rc)}</span></span></button>`; }
function simOnk(id){ // adımın önkoşullarından yapılmamış olanlar (engel değil, uyarı)
  const a=ADIM[id], r=[]; a.onkosul.forEach(x=>{ if(ADIM[x]){ if(!SM.d[x]) r.push(x); } else if(KAPI[x]){ KAPI[x].onkosul.forEach(y=>{ if(!SM.d[y]&&!r.includes(y)) r.push(y); }); } }); return r; }
function simKutular(id,sec,eks){ const a=ADIM[id], v=SIMV[id], o=sec!=null?v[2][sec]:null, onk=simOnk(id), kap=SABLON.kapilar.filter(k=>k.sonra===id);
  const uyar=[], yap=[];
  onk.forEach(x=>{ uyar.push(`${x} · ${esc(ADIM[x].ad)} henüz yapılmadı. Gerçekte bu adım ondan sonra başlar.`); yap.push(`<button class="btn sm" data-act="simgit" data-id="${SIRA.indexOf(x)}">${ic('chev')}Önce ${x}'e git</button>`); });
  if(eks){ uyar.push(`${eks} belge eksik: resmî başvuruda geri çevrilme sebebi olur (risk +${eks*3}).`); yap.push(`<button class="btn sm" data-act="simoto" data-id="${id}">${ic('upload')}Eksik belgeleri örnekle ekle</button>`); }
  if(o&&o[5]>=5){ uyar.push(`“${esc(o[0])}” seçimi: ${esc(o[2])}.`); yap.push(`<button class="btn sm" data-act="simsec" data-id="${id}" data-i="0">${ic('check')}Önerilen: ${esc(v[2][0][0])}</button>`); }
  if(sec==null) yap.push('Aşağıdan bir seçenek seç ve onayla; beğenmezsen adımı geri al, başka seçenekle dene.');
  if(!uyar.length) uyar.push('Şu an bir sorun görünmüyor.');
  if(!yap.length) yap.push('Onayla ve sonraki adıma geç. Farklı bir seçenekle de deneyebilirsin.');
  const ne=`${esc(a.birim)} birimi, ${esc(a.muhatap)} ile çalışır. Gerekli belgeler: ${a.belgeler.map(esc).join(', ')}. Dayanak: ${esc(a.dayanak)}.${kap.length?' Biterse '+kap.map(k=>k.id+' '+esc(k.ad)).join(', ')+' kapısı açılır.':''}`;
  return `<div class="sbox"><div class="info"><h4>${ic('list')}Ne yapılır</h4><p>${ne}</p></div>
   <div class="info ${uyar[0].startsWith('Şu an')?'ok':'bad'}"><h4>${ic('alert')}Dikkat</h4>${uyar.map(x=>`<p>${x}</p>`).join('')}</div>
   <div class="info"><h4>${ic('flag')}Ne yapmalı</h4>${yap.map(x=>x.startsWith('<button')?x:`<p>${x}</p>`).join('')}</div></div>`; }
function simAdim(){ const id=SIRA[SM.i], a=ADIM[id], v=SIMV[id], d=SM.d[id], sec=SM.sec[id]!=null?SM.sec[id]:(d&&d.s==='tamam'?d.o:null);
  const bel=SM.bel[id]||(d&&d.b)||a.belgeler.map(()=>false), eks=bel.filter(x=>!x).length, h=HAT[a.hat], b=simBaz(id), ov=SM.ov[id]||{};
  const kap=SABLON.kapilar.filter(k=>k.sonra===id);
  const hs=SIRA.filter(x=>x[0]===h.id).map(x=>`<button class="sst ${x===id?'on':''} ${SM.d[x]?(SM.d[x].s==='atla'?'at':'ok'):''}" data-act="simgit" data-id="${SIRA.indexOf(x)}" data-noc>${x}</button>`).join('');
  return `<div class="shs">${hs}</div><div class="scard"><div class="sh"><span class="pill ${d?(d.s==='atla'?'atlandi':'tamam'):'devam'}">${ic(d?(d.s==='atla'?'skip':'check'):'play')}${d?(d.s==='atla'?'Atlandı':'Tamamlandı'):'Sürüyor'}</span><span class="tag">Hat ${h.id} · ${esc(h.kisa)}</span>${a.teyit?'<span class="tag teyit">teyit bekliyor</span>':''}</div>
    <h2>${id} · ${esc(a.ad)}</h2>
    ${simKutular(id,sec,eks)}
    <h3>Belgeler <button class="btn sm" data-act="simdolu" data-id="${id}" data-noc>${ic('upload')}Örnek verilerle doldur</button></h3>
    <div class="sbel">${a.belgeler.map((x,i)=>`<button class="sbd ${bel[i]?'on':''}" data-act="simbel" data-id="${id}" data-i="${i}" data-noc>${ic(bel[i]?'check':'file')}<span>${esc(x)}</span></button>`).join('')}</div>
    <h3>Nasıl yapacaksın?</h3><div class="sopts">${v[2].map((_,i)=>simOpt(id,i,sec)).join('')}</div>
    <h3>Kendi değerlerin <small>boş bırakırsan seçeneğin değeri geçerli</small></h3>
    <div class="sinp"><label>${ic('clock')}Süre (ay)<input type="number" step="0.1" min="0" inputmode="decimal" data-sf="s" data-id="${id}" value="${ov.s!=null?ov.s:''}" placeholder="${fx1(sec!=null?b.s*v[2][sec][3]:b.s)}"></label><label>${ic('wallet')}Maliyet (mn ₺)<input type="number" step="0.1" min="0" inputmode="decimal" data-sf="m" data-id="${id}" value="${ov.m!=null?ov.m:''}" placeholder="${fx1(sec!=null?b.m*v[2][sec][4]:b.m)}"></label></div>
    <div class="sact"><button class="btn pri" data-act="simonay" data-id="${id}" ${sec==null?'disabled':''}>${ic('check')}${d?'Seçimi güncelle':'Onayla ve devam'}</button>
      <button class="btn" data-act="simatla" data-id="${id}">${ic('skip')}Adımı atla</button>
      ${d?`<button class="btn" data-act="simgeri" data-id="${id}">${ic('undo')}Geri al</button>`:''}</div>
    <div class="sact2"><button class="btn sm" data-act="simhatbitir">${ic('skip')}Bu hattı örnekle bitir</button><button class="btn sm" data-act="simhepsi">${ic('play')}Kalanı örnekle bitir</button></div></div>`; }
function simAyar(){ const A=SM.ayar;
  return `<div class="sset"><button class="btn sm" data-act="simayar" data-noc>${ic('layout')}Demo bölgesi: ${esc(A.ad)} · ${A.alan} ha</button>
  ${SM.ayOpen?`<div class="sinp"><label>Bölge adı<input data-sa="ad" value="${esc(A.ad)}"></label><label>Alan (ha)<input type="number" min="1" inputmode="decimal" data-sa="alan" value="${A.alan}"></label><label>Hedef süre (ay)<input type="number" min="1" inputmode="decimal" data-sa="hedefAy" value="${A.hedefAy}"></label><label>Hedef bütçe (mn ₺)<input type="number" min="1" inputmode="decimal" data-sa="butce" value="${A.butce}"></label></div>`:''}</div>`; }
function simOzet(){ const T=smTop(), ok=SIRA.length-T.n===0;
  const ay=T.s, aydelta=ay-HEDEF_A(), pdelta=T.m-HEDEF_M();
  const kota=(dg,hedef)=>dg>hedef*.1?'late':dg>0?'wait':'ok';
  const yuk=SIRA.filter(x=>SM.d[x]&&SM.d[x].s==='tamam').map(x=>[x,SIMV[x][2][SM.d[x].o][5]+3*SM.d[x].e]).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const atl=SIRA.filter(x=>SM.d[x]&&SM.d[x].s==='atla');
  return `<div class="scard"><div class="sh"><span class="pill ${ok?'tamam':'devam'}">${ic(ok?'check':'play')}${ok?'Kurulum tamamlandı':'Kısmi sonuç'}</span></div>
    <h2>${ok?'Bölge kuruldu':'Şimdiye kadarki sonuç'}</h2>
    <div class="sres"><div class="${kota(aydelta,HEDEF_A())}"><b>${fx1(ay)} ay</b><span>${ic('clock')}hedef ${HEDEF_A()}: ${aydelta>0?'+':''}${fx1(aydelta)}</span></div>
    <div class="${kota(pdelta,HEDEF_M())}"><b>${Math.round(T.m).toLocaleString('tr-TR')} mn ₺</b><span>${ic('wallet')}bütçe ${Math.round(HEDEF_M()).toLocaleString('tr-TR')}</span></div>
    <div class="${T.seviye[1]==='late'?'late':T.seviye[1]==='onayda'?'wait':'ok'}"><b>${T.seviye[0]}</b><span>${ic('shield')}risk · ${T.r} puan</span></div></div>
    ${yuk.length?`<h3>En riskli seçimlerin</h3>${yuk.map(([x,r])=>`<button class="srow" data-act="simgit" data-id="${SIRA.indexOf(x)}">${ic('alert')}<span><b>${x} ${esc(ADIM[x].ad)}</b><small>${esc(SIMV[x][2][SM.d[x].o][0])} · risk +${r}</small></span>${ic('chev')}</button>`).join('')}`:''}
    ${atl.length?`<h3>Atladığın adımlar</h3>${atl.map(x=>`<button class="srow" data-act="simgit" data-id="${SIRA.indexOf(x)}">${ic('skip')}<span><b>${x} ${esc(ADIM[x].ad)}</b><small>+10 risk</small></span>${ic('chev')}</button>`).join('')}`:''}
    ${T.gun.length?`<h3>Kapı cezaları</h3>${T.gun.map(([k,e])=>`<p class="swarn">${ic('gate')}${k.id} ${esc(k.ad)}: ${e.join(', ')} eksik, +${2*e.length} ay, +${8*e.length} risk</p>`).join('')}`:''}
    <div class="sact"><button class="btn pri" data-act="simreset">${ic('reset')}Baştan başla</button><button class="btn" data-act="simdon">${ic('list')}Adımlara dön</button></div></div>`; }
function simSayfa(){ const T=smTop(), cur=SIRA[SM.i];
  const hatlar=SABLON.hatlar.map(h=>{ const l=SIRA.filter(x=>x[0]===h.id), b=l.filter(x=>SM.d[x]).length;
    return `<button class="shat ${cur[0]===h.id&&!SM.ozet?'on':''}" data-act="simhat" data-id="${h.id}" data-noc>${ic(h.ikon)}<span>${h.id}</span><small>${b}/${l.length}</small></button>`; }).join('');
  return `<div class="page-h"><span class="ico">${ic('play')}</span><div><h1>Simülasyon</h1><p>Serbest demo · ${esc(SM.ayar.ad)} · gerçek verilere dokunmaz</p></div></div>
    <div class="smet"><div><b>${fx1(T.s)}</b><span>${ic('clock')}ay / ${HEDEF_A()}</span></div><div><b>${Math.round(T.m).toLocaleString('tr-TR')}</b><span>${ic('wallet')}mn ₺</span></div><div class="${T.seviye[1]==='late'?'late':T.seviye[1]==='onayda'?'wait':'ok'}"><b>${T.seviye[0]}</b><span>${ic('shield')}risk</span></div>
      <button class="smprg" data-act="simliste" data-noc><b>${T.n}/${SIRA.length}</b><span>${ic('list')}adımlar</span></button></div>
    <div class="shats">${hatlar}</div>
    ${simAyar()}
    ${SM.ozet?simOzet():simAdim()}
    ${!SM.ozet&&T.n?`<button class="btn sm" data-act="simozet" style="margin-top:10px">${ic('flag')}Sonucu gör</button>`:''}
    ${SM.log.length?`<h3 class="slogh">Olay günlüğü</h3><div class="slog">${SM.log.slice(0,6).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}`; }
function simListe(){ return `<div class="scrim" data-act="kapat"></div><div class="sheet simlist ${ui.fx.sheet?'fx':''}" role="dialog" aria-label="Adımlar"><h3>57 adım</h3>${SIRA.map((x,j)=>{ const d=SM.d[x]; return `<button class="urow" data-act="simgit" data-id="${j}"><span class="ava dilb">${x}</span><span class="nm">${esc(ADIM[x].ad)}<small>${d?(d.s==='atla'?'Atlandı':'Tamam · '+esc(SIMV[x][2][d.o][0])):'Bekliyor'}</small></span>${d?ic(d.s==='atla'?'skip':'check'):''}</button>`; }).join('')}</div>`; }

document.addEventListener('change',e=>{ const t=e.target, sf=t.dataset&&t.dataset.sf, sa=t.dataset&&t.dataset.sa;
  if(sf){ const o=SM.ov[t.dataset.id]||(SM.ov[t.dataset.id]={}); const v=parseFloat(String(t.value).replace(',','.')); if(t.value===''||!(v>=0)) delete o[sf]; else o[sf]=v; if(SM.d[t.dataset.id]&&SM.d[t.dataset.id].s==='tamam'){} smSakla(); ciz(); }
  else if(sa){ const A=SM.ayar; if(sa==='ad') A.ad=(t.value||'').trim()||A.ad; else { const v=parseFloat(String(t.value).replace(',','.')); if(v>0) A[sa]=v; } smSakla(); ciz(); } });
