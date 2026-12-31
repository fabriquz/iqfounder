/* ---------- Simülasyon alanı (Canlı akış ile birleşik, deneme 2026-12-31) ----------
   fabriq: "görsel bir yer olmalı; evrakların gerçeğe yakın kopyası; önce bunu buradan al, sonra buraya getir imzalat;
   ilkokul çocuğuna anlatır gibi" ve "canlı akış ile simülasyonu birleştir".
   Her adım sahnelere bölünür: evrakı hazırla → her muhatap kuruma götür, imzalat → dosyaya koy (kurum yoksa yöneticiye onaylat).
   Veriden üretilir: ADIM (birim, belgeler, dayanak, çıktı), ANE/ANK (muhatap kurumlar, Canlı akış verisi), EVK (evrakın içermesi gerekenler).
   Evrak kopyasında uydurma değer yok: başlıklar kayıtlı listeden gelir, satırlar boş kalır. Gerçek kayıtlara dokunmaz. */
const SMX={sira:null,i:0,s:0,d:0,play:false,t:null,from:null};
try{ const o=JSON.parse(sessionStorage.getItem('iq-smx')||'null'); if(o){ SMX.i=o.i|0; SMX.s=o.s|0; } }catch(e){}
const smxSakla=()=>{ try{ sessionStorage.setItem('iq-smx',JSON.stringify({i:SMX.i,s:SMX.s})); }catch(e){} };
const smxSira=()=>SMX.sira||(SMX.sira=SABLON.hatlar.flatMap(h=>SABLON.adimlar.filter(a=>a.hat===h.id).map(a=>a.id)));
const smxKurum=id=>((typeof ANE!=='undefined'&&ANE[id])||[]).filter(k=>ANK[k]).slice(0,3).map(k=>({k,ad:ANK[k].ad,kisa:ANK[k].k,p:ANK[k].g==='p'}));
function smxSahneler(id){ const K=smxKurum(id), S=[{t:'hazir'}];
  if(K.length) K.forEach((_,j)=>S.push({t:'git',j})); else S.push({t:'onay'});
  S.push({t:'dosya'}); return S; }
const smxBuyuk=s=>String(s).toLocaleUpperCase('tr');
const smxIlk=s=>{ s=String(s).trim(); return s.charAt(0).toLocaleUpperCase('tr')+s.slice(1); };
const smxCikti=a=>MOTOR.ART[a.cikti]||a.cikti||'';
function smxKapilar(id){ const L=smxSira(), p=L.indexOf(id);
  return SABLON.kapilar.filter(k=>k.onkosul.includes(id)&&k.onkosul.every(x=>L.indexOf(x)<=p)); }
// Haritada yerler (yüzde): bizim ofis solda, kurumlar sağ sütunda.
const SMX_Y={1:[50],2:[27,73],3:[16,50,84]};
function smxYer(id,sc){ const K=smxKurum(id), n=Math.max(1,K.length), y=SMX_Y[n];
  if(sc.t==='git') return {x:66,y:Math.min(97,y[sc.j]+(n===3?13:16))};
  if(sc.t==='onay') return {x:66,y:66};
  return {x:33,y:66}; }
function smxIleri(){ const L=smxSira(), S=smxSahneler(L[SMX.i]);
  if(SMX.s<S.length-1) SMX.s++; else if(SMX.i<L.length-1){ SMX.i++; SMX.s=0; } else return false;
  SMX.d=0; return true; }
function smxGeri(){ if(SMX.s>0) SMX.s--; else if(SMX.i>0){ SMX.i--; SMX.s=smxSahneler(smxSira()[SMX.i]).length-1; } SMX.d=0; }
// Adres: #sim/<adım iç kimliği>[/<sahne no>] doğrudan o adımın sahnesini açar (adım kartındaki "Simülasyonda göster" bağlantısı için).
// Ekrandaki numara (ör. A3) de kabul edilir. Adım değişince adres yerinde güncellenir (geçmişe yeni kayıt açmaz).
function simAdres(h){ const m=String(h||'').match(/^sim\/([^/]+)(?:\/(\d+))?$/); if(!m) return false;
  const L=smxSira(); let j=L.indexOf(m[1]); if(j<0&&typeof NO_IC!=='undefined'&&NO_IC[m[1]]) j=L.indexOf(NO_IC[m[1]]);
  if(j>=0){ smxDur(); SMX.i=j; SMX.s=Math.min(m[2]?Math.max(0,+m[2]-1):0,smxSahneler(L[j]).length-1); SMX.d=0; SMX.from=null; smxSakla(); }
  git('sim',null); return true; }
function smxAdres(){ if(ui.sayfa!=='sim') return; const h='sim/'+smxSira()[SMX.i];
  try{ if(decodeURIComponent(location.hash.slice(1))!==h){ hYaz=h; history.replaceState({iq:1},'','#'+h); } }catch(e){}
  if(typeof gSon!=='undefined'&&gSon&&/^sim/.test(gSon.h)) gSon=yerSimdi(); }
function smxDur(){ SMX.play=false; clearTimeout(SMX.t); }
function smxTik(){ clearTimeout(SMX.t); if(!SMX.play) return;
  SMX.t=setTimeout(()=>{ if(!SMX.play||ui.sayfa!=='sim'&&ui.sayfa!=='anim'){ smxDur(); return; }
    if(!smxIleri()) smxDur(); smxSakla(); ciz(); smxAdres(); smxTik(); },3000); }
function simTik(act,id,b){
  if(act==='simileri'){ smxDur(); smxIleri(); }
  else if(act==='simgeri'){ smxDur(); smxGeri(); }
  else if(act==='simoyn'){ if(SMX.play) smxDur(); else { SMX.play=true; smxTik(); } }
  else if(act==='simbasa'){ smxDur(); SMX.i=0; SMX.s=0; SMX.d=0; }
  else if(act==='simhat'){ smxDur(); const j=smxSira().findIndex(x=>ADIM[x].hat===id); if(j>=0){ SMX.i=j; SMX.s=0; SMX.d=0; } }
  else if(act==='simsah'){ smxDur(); SMX.s=+id; }
  else if(act==='simbel'){ SMX.d=+id; }
  else if(act==='simac'){ SMX.ac=SMX.ac||{}; SMX.ac[id]=!SMX.ac[id]; }
  else return;
  smxSakla(); ciz(); smxAdres(); }
// ---- Evrakın gerçeğe yakın kopyası ----
function smxKagit(id,sc,si){ const a=ADIM[id], K=smxKurum(id), d=Math.min(SMX.d,a.belgeler.length-1), ad=a.belgeler[d]||a.ad, ev=EVK.get(id,d);
  const alan=ev&&ev.k!=='M'?ev.ic.split(/;\s*/).filter(Boolean).slice(0,6).map(smxIlk):['Konu','İçerik'];
  const sat=alan.map((x,j)=>`<div class="smx-st"><i>${j+1}.</i><div><b>${esc(x)}</b><u></u>${j<2?'<u></u>':''}</div></div>`).join('');
  const IM=`<svg class="smx-iz" width="110" height="34" viewBox="0 0 110 34"><path d="M4 26c9-20 16-20 14-5s11-16 18-9 5 12 14 2 13-9 20-2 11 4 34-4" fill="none" stroke="#2556be" stroke-width="2" stroke-linecap="round"/></svg>`;
  const blok=(kim,imz,muhur,taze)=>`<div class="smx-ib ${taze?'taze':''}">${imz?IM:''}${imz&&muhur?`<span class="smx-mh">${esc(smxBuyuk(muhur).slice(0,22))}</span>`:''}<span>${esc(kim)}</span><em class="${imz?'ok':'bk'}">${imz?'imzalandı':'sırada: imza bekliyor'}</em></div>`;
  const gitI=j=>1+j, son=smxSahneler(id).length-1;
  let ib=blok(a.birim+' (hazırlayan)',true,'',si===0);
  if(K.length) ib+=K.map((x,j)=>blok(x.kisa+' temsilcisi',si>=gitI(j),x.kisa,si===gitI(j))).join('');
  else ib+=blok('Kurulum yöneticisi',si>=1,'',si===1);
  const not=ev?(ev.k==='M'?`Mevzuat: ${esc(ev.day)}. ${esc(ev.ic)}`:`Önerilen tasarım: bu evrakın şeklini mevzuat belirlemiyor.${ev.day&&ev.day!=='Öneri'?' Bağlı olduğu madde: '+esc(ev.day)+'.':''}`):`Dayanak: ${esc(a.dayanak||'')}`;
  return `<div class="smx-kgb"><b>Evrakın görünümü</b>${a.belgeler.length>1?`<span class="smx-bs">${a.belgeler.map((_,j)=>`<button class="${j===d?'on':''}" data-act="simbel" data-id="${j}" aria-label="${j+1}. evrak">${j+1}</button>`).join('')}<small>/ ${a.belgeler.length} evrak</small></span>`:''}</div>
   <div class="smx-kg ${si===son?'bitti':''}">
    <div class="smx-ust"><span>Hazırlayan: ${esc(a.birim)}</span><span>No: ______ · Tarih: __.__.20__</span></div>
    <h2>${esc(smxBuyuk(ad))}</h2><div class="smx-alt">${esc(a.ad)}</div>
    ${sat}
    <div class="smx-imz">${ib}</div>
    ${si===son?`<div class="smx-dosya">${ic('check')}Dosyaya kondu</div>`:''}
    <div class="smx-not">${not} Örnek görünüm; satırlar boş bırakıldı.</div>
   </div>`; }
// ---- Sahne ----
const SMX_MK=`<svg viewBox="0 0 36 48" aria-hidden="true"><circle cx="18" cy="9" r="7" fill="#f2c9a0" stroke="#14201c" stroke-width="1.6"/><path d="M10 8c0-6 16-6 16 0" fill="#14201c"/><rect x="9" y="17" width="18" height="17" rx="5" fill="#b84a08" stroke="#14201c" stroke-width="1.6"/><path class="b1" d="M14 34v10" stroke="#14201c" stroke-width="3.2" stroke-linecap="round"/><path class="b2" d="M22 34v10" stroke="#14201c" stroke-width="3.2" stroke-linecap="round"/><path d="M27 21l6 6" stroke="#b84a08" stroke-width="4" stroke-linecap="round"/><rect x="29" y="23" width="7" height="9" rx="1" fill="#fff" stroke="#14201c" stroke-width="1.3"/></svg>`;
function smxAnlat(id,sc){ const a=ADIM[id], K=smxKurum(id), b=a.belgeler, L=smxSira(), nx=L[L.indexOf(id)+1];
  const bl=b.map(x=>`<b>${esc(x)}</b>`).join(', ');
  if(sc.t==='hazir') return `${esc(a.birim)} birimi masaya oturur ve ${b.length>1?b.length+' evrak':'evrakı'} hazırlar: ${bl}. Kâğıda ne yazılacağı sağda görünüyor.`;
  if(sc.t==='git'){ const x=K[sc.j], s=K[sc.j+1];
    return `Evrakı al, şu kuruma götür: <b>${esc(x.ad)}</b>. Orada okusunlar, <b>imzalasınlar ve mühürlesinler</b>. İmzalı evrakı geri getir.${s?` Sonra ${esc(s.kisa)} sırada.`:''}`; }
  if(sc.t==='onay') return `Bu adımda dışarıya gidilmez. Evrakı <b>kurulum yöneticisine</b> götür; okusun ve <b>onaylasın</b>.`;
  const kp=smxKapilar(id);
  return `Hepsi imzalandı. Evrakı <b>kurulum dosyasına koy</b>. Bu adımın sonucu: <b>${esc(smxCikti(a))}</b>.${kp.length?` Bununla ${kp.map(k=>`<b>${k.id}</b>`).join(', ')} geçilir.`:''}${nx?` Sıradaki adım: <b>${nx} · ${esc(ADIM[nx].ad)}</b>.`:' Kurulum tamamlandı.'}`; }
const smxKutu=(k,ik,ad,alt,ic2)=>{ const on=SMX.ac&&SMX.ac[k]; return `<div class="smx-kb ${on?'on':''}"><button data-act="simac" data-id="${k}" aria-expanded="${on?'true':'false'}">${ic(ik)}<b>${ad}</b><small>${alt}</small><span class="smx-sp"></span>${ic('chev')}</button>${on?`<div class="smx-kbi">${ic2}</div>`:''}</div>`; };
document.addEventListener('change',e=>{ const t=e.target; if(t&&t.matches&&t.matches('[data-smx-sec]')){ simAdres('sim/'+t.value); smxAdres(); } });
function simSayfa(){ const L=smxSira(); SMX.i=Math.min(SMX.i,L.length-1);
  const id=L[SMX.i], a=ADIM[id], h=HAT[a.hat], S=smxSahneler(id); SMX.s=Math.min(SMX.s,S.length-1);
  const sc=S[SMX.s], K=smxKurum(id), n=Math.max(1,K.length), Y=SMX_Y[n], hedef=smxYer(id,sc), bas=SMX.from||hedef;
  const bina=(x,j)=>{ const on=sc.t==='git'&&sc.j===j, ok=SMX.s>1+j||sc.t==='dosya';
    return `<div class="smx-bn ${x.p?'p':''} ${on?'on':''}" style="top:${Y[j]}%"><div class="smx-ev">${x.p?'🏦':'🏛️'}${ok?`<span class="smx-ok">${ic('check')}</span>`:''}</div><div class="smx-ba"><b>${esc(x.kisa)}</b><small>${esc(x.ad!==x.kisa?x.ad:(x.p?'partner':'devlet kurumu'))}</small></div></div>`; };
  const sag=K.length?K.map(bina).join(''):`<div class="smx-bn biz ${sc.t==='onay'?'on':''}" style="top:50%"><div class="smx-ev">🧑‍💼${SMX.s>1?`<span class="smx-ok">${ic('check')}</span>`:''}</div><div class="smx-ba"><b>Kurulum yöneticisi</b><small>okur, onaylar</small></div></div>`;
  const yol=`<svg class="smx-yol" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M20 50H70${Y.length>1?`M70 ${Y[0]}V${Y[Y.length-1]}`:''}${Y.map(y=>`M70 ${y}H76`).join('')}" /></svg>`;
  const kart=S.map((x,j)=>{ const t=x.t==='hazir'?['Hazırla',a.birim]:x.t==='git'?['Götür, imzalat',K[x.j].kisa]:x.t==='onay'?['Yöneticiye onaylat','Kurulum yöneticisi']:['Dosyaya koy','Sıradaki adım açılır'];
    return `<button class="smx-kt ${j<SMX.s?'bit':j===SMX.s?'su':''}" data-act="simsah" data-id="${j}"><span class="n">${j<SMX.s?ic('check'):j+1}</span><span><b>${esc(t[0])}</b><small>${esc(t[1])}</small></span></button>`; }).join('');
  const elde=sc.t==='dosya'?smxCikti(a):(a.belgeler[Math.min(SMX.d,a.belgeler.length-1)]||a.ad);
  return `<div class="smx">
   <div class="smx-bar"><span class="smx-id">${id}</span><div class="smx-ad"><b>${esc(a.ad)}</b><small>${esc(h?h.ad:'')}</small></div><span class="smx-sp"></span>
    <label class="smx-bul" title="Adım bul">${ic('search')}<select data-smx-sec aria-label="Adım bul">${SABLON.hatlar.filter(x=>L.some(y=>ADIM[y].hat===x.id)).map(x=>`<optgroup label="${esc(x.id+' · '+x.ad)}">${L.filter(y=>ADIM[y].hat===x.id).map(y=>`<option value="${y}" ${y===id?'selected':''}>${y} · ${esc(ADIM[y].ad)}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <span class="smx-say">Adım ${SMX.i+1} / ${L.length} · Sahne ${SMX.s+1} / ${S.length}</span>
    <button class="btn sm" data-act="simbasa" title="Baştan">↺</button>
    <button class="btn sm" data-act="simgeri" ${SMX.i===0&&SMX.s===0?'disabled':''}>${ic('chev')}Geri</button>
    <button class="btn pri sm smx-oyn" data-act="simoyn">${SMX.play?'❚❚ Durdur':'▶ Oynat'}</button>
    <button class="btn sm smx-il" data-act="simileri">İleri${ic('chev')}</button></div>
   <div class="smx-g">
    <div class="smx-sahne">
     <div class="smx-harita">${yol}
      <div class="smx-bn biz ${sc.t==='hazir'||sc.t==='dosya'?'on':''}" style="top:50%;left:2%;right:auto"><div class="smx-ev">🏢${SMX.s>0?`<span class="smx-ok">${ic('check')}</span>`:''}</div><div class="smx-ba"><b>${esc(a.birim)}</b><small>bizim ofis</small></div></div>
      ${sag}
      <div class="smx-mk" id="smx-mk" style="left:${bas.x}%;top:${bas.y}%" data-x="${hedef.x}" data-y="${hedef.y}"><div class="smx-et"><small>elinde</small>${esc(elde)}</div>${SMX_MK}</div>
     </div>
     <div class="smx-kts" style="grid-template-columns:repeat(${S.length},1fr)">${kart}</div>
    </div>
    <div class="smx-kgw">${smxKagit(id,sc,SMX.s)}</div>
    <div class="smx-anl"><span class="n">${SMX.s+1}</span><div>${smxAnlat(id,sc)}</div></div>
    <div class="smx-ak">${smxKutu('day','book','Dayanak','neden yapılır',`<p>${esc(a.dayanak||'Dayanak yazılmamış')}</p>${a.teyit?'<p class="smx-ty">Teyit bekliyor: madde metni henüz doğrulanmadı.</p>':''}`)}
     ${smxKutu('kur','building','İlgili kurum','nereden alınır, kime gider',`<p><b>Sorumlu birim:</b> ${esc(a.birim)}</p>${K.length?K.map(x=>`<p><b>${esc(x.kisa)}</b> · ${esc(x.ad)}${x.p?' (partner, öneri)':''}</p>`).join(''):`<p><b>Muhatap:</b> ${esc(a.muhatap||'Kurum içi: kurulum yöneticisi onaylar')}</p>`}`)}</div>
   </div></div>`; }
function simSonCiz(){ const m=document.getElementById('smx-mk'); if(!m) return;
  const x=+m.dataset.x, y=+m.dataset.y, f=SMX.from; SMX.from={x,y};
  if(!f||(f.x===x&&f.y===y)) return;
  if(x<f.x) m.classList.add('sol');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ m.classList.add('yuru'); m.style.left=x+'%'; m.style.top=y+'%'; }));
  m.addEventListener('transitionend',()=>m.classList.remove('yuru','sol'),{once:true}); }
document.head.insertAdjacentHTML('beforeend',`<style id="smx-css">
.smx{--k:#12253d;--c:#23405f;--y:#9fb6cc;color:#e8f1f8}
.smx-bar{margin-bottom:12px;display:flex;align-items:center;gap:12px;background:var(--k);border:1px solid var(--c);border-radius:12px;padding:10px 14px}
.smx-id{background:#b84a08;color:#fff;font-weight:700;border-radius:8px;padding:4px 10px}
.smx-ad b{display:block;font-size:16px}.smx-ad small{color:var(--y);font-size:12px}
.smx-sp{flex:1}.smx-say{color:var(--y);font-size:13px;white-space:nowrap}
.smx-bar .btn[data-act=simgeri] svg{transform:rotate(180deg)}.smx-oyn{min-width:96px}
.smx-hat{display:flex;gap:6px;margin:10px 0 12px;flex-wrap:wrap}
.smx-hc{border:1px solid var(--c);background:var(--k);color:var(--y);border-radius:8px;padding:5px 10px;font:500 12.5px Inter,sans-serif;cursor:pointer}
.smx-hc b{color:#e8f1f8;margin-right:6px}.smx-hc.on{border-color:#ff9a52;color:#e8f1f8;background:#2a2116}
.smx-g{display:grid;grid-template-columns:minmax(0,1fr) 430px;gap:14px}
.smx-sahne{background:linear-gradient(#11263f,#0e2036);border:1px solid var(--c);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:14px}
.smx-harita{position:relative;height:430px}
.smx-yol{position:absolute;inset:0;width:100%;height:100%}
.smx-yol path{fill:none;stroke:#1d3756;stroke-width:22;stroke-linecap:round;vector-effect:non-scaling-stroke}
.smx-bn{position:absolute;right:2%;width:24%;transform:translateY(-50%);text-align:center}
.smx-ev{position:relative;height:84px;border-radius:10px 10px 4px 4px;background:#1a3554;border:1px solid #2f557c;display:grid;place-items:center;font-size:34px;margin-top:18px;transition:box-shadow .3s}
.smx-ev:before{content:"";position:absolute;left:-7px;right:-7px;top:-19px;height:20px;background:#24476d;clip-path:polygon(50% 0,100% 100%,0 100%)}
.smx-bn.biz .smx-ev{background:#3a2412;border-color:#b84a08}.smx-bn.biz .smx-ev:before{background:#7a3410}
.smx-bn.p .smx-ev{background:#173a33;border-color:#2f7c6a}.smx-bn.p .smx-ev:before{background:#24604f}
.smx-bn.on .smx-ev{box-shadow:0 0 0 3px #ff9a52,0 0 28px rgba(255,154,82,.35)}
.smx-ok{position:absolute;top:-10px;right:-10px;background:#1f9d55;border-radius:50%;width:26px;height:26px;display:grid;place-items:center;border:2px solid #0e2036}
.smx-ok svg{width:14px;height:14px;color:#fff;stroke:#fff}
.smx-ba b{display:block;margin-top:6px;font-size:13px}.smx-ba small{display:block;color:var(--y);font-size:11px;line-height:1.3;max-height:2.6em;overflow:hidden}
.smx-mk{position:absolute;transform:translate(-50%,-92%);text-align:center;transition:left 1.4s ease-in-out,top 1.4s ease-in-out;z-index:2;pointer-events:none}
.smx-mk svg{width:52px;height:70px}.smx-mk.sol svg{transform:scaleX(-1)}
.smx-mk.yuru svg{animation:smxz .35s ease-in-out infinite}.smx-mk.sol.yuru svg{animation-name:smxzs}
.smx-mk.yuru .b1{animation:smxb .35s ease-in-out infinite}.smx-mk.yuru .b2{animation:smxb .35s ease-in-out infinite reverse}
@keyframes smxz{50%{transform:translateY(-3px)}}@keyframes smxzs{0%,100%{transform:scaleX(-1)}50%{transform:scaleX(-1) translateY(-3px)}}
@keyframes smxb{50%{transform:rotate(14deg)}}.smx-mk .b1,.smx-mk .b2{transform-origin:50% 70%;transform-box:fill-box}
.smx-et{background:#fff;color:#0c2a44;border-radius:8px;padding:4px 9px;font:600 12px/1.3 Inter,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);margin-bottom:4px;max-width:230px;white-space:normal}
.smx-et small{display:block;color:#b84a08;font-size:10px}
.smx-kts{display:grid;gap:10px}
.smx-kt{display:flex;gap:10px;align-items:flex-start;text-align:left;background:#152b46;border:1px solid var(--c);border-radius:10px;padding:10px 12px;color:#e8f1f8;cursor:pointer;font:inherit}
.smx-kt .n{flex:none;width:26px;height:26px;border-radius:50%;background:var(--c);display:grid;place-items:center;font-weight:700;font-size:13px}
.smx-kt .n svg{width:14px;height:14px}.smx-kt b{display:block;font-size:13px}.smx-kt small{display:block;color:var(--y);font-size:11.5px}
.smx-kt.bit .n{background:#1f9d55}.smx-kt.su{border-color:#ff9a52;background:#2a2116}.smx-kt.su .n{background:#b84a08}
.smx-kgb{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;color:var(--y);font-size:12.5px}.smx-kgb b{color:#e8f1f8}
.smx-bs{display:flex;gap:4px;align-items:center}.smx-bs button{flex:none;display:grid;place-items:center;text-align:center;min-width:26px;width:26px;height:24px;padding:0;border-radius:6px;border:1px solid var(--c);background:var(--k);color:#e8f1f8;cursor:pointer;font:600 12px Inter}
.smx-bs button.on{background:#b84a08;border-color:#b84a08}.smx-bs small{margin-left:4px}
.smx-kg{position:relative;background:#fff;color:#0c2a44;border-radius:4px;padding:26px 26px 18px;box-shadow:0 10px 30px rgba(0,0,0,.45);font:12px/1.5 Inter,sans-serif;min-height:560px;display:flex;flex-direction:column}
.smx-ust{display:flex;justify-content:space-between;gap:8px;font-size:10px;color:#46627a;border-bottom:1.5px solid #0c2a44;padding-bottom:6px;margin-bottom:14px}
.smx-kg h2{text-align:center;font:700 14.5px/1.3 Archivo,Inter,sans-serif;letter-spacing:.04em;margin:0 0 4px;color:#0c2a44}
.smx-alt{text-align:center;color:#46627a;font-size:11px;margin-bottom:14px}
.smx-st{display:flex;gap:8px;margin:0 0 8px}.smx-st i{font-style:normal;color:#46627a;flex:none;width:16px}.smx-st div{flex:1}
.smx-st u{display:block;border-bottom:1px dotted #9fb6cc;height:15px;text-decoration:none}
.smx-imz{margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;padding-top:44px}
.smx-ib{position:relative;border-top:1px solid #0c2a44;padding-top:4px;font-size:10px;color:#46627a;min-height:58px}
.smx-ib span:not(.smx-mh){display:block}.smx-ib em{font-style:normal;font-weight:600}.smx-ib em.ok{color:#1f9d55}.smx-ib em.bk{color:#b84a08}
.smx-iz{position:absolute;left:4px;top:-36px}
.smx-mh{position:absolute;right:2px;top:-46px;width:62px;height:62px;border:2.5px solid rgba(37,86,190,.75);border-radius:50%;display:grid;place-items:center;color:rgba(37,86,190,.85);font:700 7.5px/1.15 Inter,sans-serif;text-align:center;padding:6px;transform:rotate(-14deg);background:rgba(255,255,255,.4)}
.smx-ib.taze .smx-iz path{stroke-dasharray:240;stroke-dashoffset:240;animation:smxiz 1.1s .5s ease forwards}
.smx-ib.taze .smx-mh{animation:smxmh .5s 1.4s ease both}
@keyframes smxiz{to{stroke-dashoffset:0}}@keyframes smxmh{0%{opacity:0;transform:rotate(-14deg) scale(1.8)}100%{opacity:1;transform:rotate(-14deg) scale(1)}}
.smx-dosya{position:absolute;top:-11px;right:16px;background:#1f9d55;color:#fff;font:700 11px Inter;padding:4px 10px 4px 8px;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.3);display:flex;gap:4px;align-items:center}
.smx-dosya svg{width:13px;height:13px;stroke:#fff}
.smx-not{font-size:9.5px;color:#46627a;border-top:1px solid #e4f0f8;margin-top:10px;padding-top:6px}
.smx-anl{grid-column:1/-1;background:#fbeadd;color:#3a1a05;border-radius:12px;padding:14px 72px 14px 18px;font-size:16.5px;line-height:1.5;display:flex;gap:14px;align-items:center}
.smx-anl .n{flex:none;width:38px;height:38px;border-radius:50%;background:#b84a08;color:#fff;display:grid;place-items:center;font:700 17px Archivo,Inter,sans-serif}
.smx-anl b{color:#3a1a05}
.smx-ak{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:start}
.smx-kb{background:var(--k);border:1px solid var(--c);border-radius:12px;overflow:hidden}
.smx-kb>button{width:100%;display:flex;align-items:center;gap:8px;background:none;border:0;color:#e8f1f8;padding:11px 14px;cursor:pointer;font:inherit;text-align:left}
.smx-kb>button svg{width:16px;height:16px}.smx-kb>button small{color:var(--y);font-size:12px}
.smx-kb>button svg:last-child{transform:rotate(90deg);transition:transform .2s}.smx-kb.on>button svg:last-child{transform:rotate(-90deg)}
.smx-kbi{padding:0 14px 12px 38px;color:#cfe0ee;font-size:13px;line-height:1.5}.smx-kbi p{margin:0 0 4px}.smx-kbi b{color:#e8f1f8}
.smx-ty{color:#ff9a52}
.smx-bul{display:flex;align-items:center;gap:6px;background:#0e2036;border:1px solid var(--c);border-radius:8px;padding:0 8px;height:32px;color:var(--y)}
.smx-bul svg{width:15px;height:15px}.smx-bul select{background:transparent;border:0;color:#e8f1f8;font:500 12.5px Inter,sans-serif;max-width:170px;outline:none;cursor:pointer}
.smx-bul option,.smx-bul optgroup{background:#12253d;color:#e8f1f8}
@media (prefers-reduced-motion:reduce){.smx-mk{transition:none}}
</style>`);
