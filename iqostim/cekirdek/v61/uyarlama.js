/* ---------- Ülke uyarlaması (yalnız yönetici): bölüm/adım sırası, açık-kapalı, onay makamı. Kaydetmeden önce zincir doğrulanır. ---------- */
const UY={t:null,ac:{},ilk:'',ul:''};
function uyBaslat(){ const e=SABLON.etkin; UY.t={ayar:Object.assign({},e.ayar),kapali:e.kapali.slice(),bloklar:e.bloklar.slice(),adimSira:JSON.parse(JSON.stringify(e.adimSira)),makam:Object.assign({},e.makam)}; UY.ilk=JSON.stringify(UY.t); }
const uyHata=()=>MOTOR.dogrula(MOTOR.etkin(SABLON.pid,UY.t));
const uyAd=id=>(MOTOR.PROFILLER[SABLON.pid].duzelt[id]||{}).ad||MOTOR.ADIM[id].ad;
function uyTasi(l,i,y){ const j=i+y; if(j<0||j>=l.length) return; [l[i],l[j]]=[l[j],l[i]]; }
function ulkeKutu(){
  const hz=ULKELER.filter(u=>u.hazir).length;
  const h=ULKELER.map(u=>{ const op=UY.ul===u.ad;
    return `<div class="ulr ${op?'op':''}"><button class="ulb" data-act="uyul" data-id="${esc(u.ad)}" aria-expanded="${op}" data-noc><b>${esc(u.ad)}</b><span class="ulo">${esc(u.kurucu)}</span>${u.hazir?'<span class="tag ok">profil var</span>':'<span class="tag teyit">profil hazır değil</span>'}${ic('chev')}</button>
      ${op?`<dl class="uld">${u.kv.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}<dt>Kaynak</dt><dd>Hedef ülke raporu${u.hazir?'':' (adım ve mevzuat profili yok)'}</dd></dl>`:''}</div>`; }).join('');
  return kutu('u-ulke','map','Hedef ülkeler',`${hz}/${ULKELER.length} profil hazır`,`<div class="ulbl">${h}</div>`,true);
}
function uyarlamaSayfa(){
  if(!UY.t) uyBaslat();
  const T=UY.t, E=MOTOR.etkin(SABLON.pid,T), hata=uyHata(), kirli=JSON.stringify(T)!==UY.ilk, P=MOTOR.PROFILLER;
  const hm={}; hata.forEach(h=>(hm[h.id]=hm[h.id]||[]).push(h));
  const acik=MOTOR.kur(SABLON.pid,T).adimlar.length;
  const prof=Object.keys(P).map(k=>`<button class="chip on-${k===SABLON.pid?1:0} ${k===SABLON.pid?'on':''}" data-act="uyprofil" data-id="${k}" data-noc>${k==='TR'?'Türkiye (referans, gizli)':esc(P[k].ad)}</button>`).join('');
  const araziSec=SABLON.pid==='TR'?['mulkiyet','vaat']:['devlet'];
  const arazi=`<div class="uyseg">${araziSec.map(k=>`<button class="${T.ayar.arazi===k?'on':''}" data-act="uyarazi" data-id="${k}">${esc(MOTOR.ARAZI_SECENEK[k].ad)}</button>`).join('')}</div>
    <p class="uynot">${esc(MOTOR.ARAZI_SECENEK[T.ayar.arazi].not)} ${SABLON.pid==='TR'?'<span class="tag teyit">teyit bekliyor</span>':''}</p>`;
  const durum=hata.length?`<div class="lockbox" style="background:var(--late-soft);color:var(--late)">${ic('alert')}<div><b>${hata.length} eksik girdi var, kaydedilemez.</b>${hata.slice(0,6).map(h=>`<div class="uyh">${esc(h.mesaj)}</div>`).join('')}${hata.length>6?`<div class="uyh">… ve ${hata.length-6} tane daha</div>`:''}</div></div>`
    :`<div class="lockbox" style="background:var(--ok-soft);color:var(--ok)">${ic('check')}<div><b>Zincir tutarlı.</b> ${acik} adım, ${SABLON.kapilar.length} kapı; her adımın istediği girdi daha önce üretiliyor.</div></div>`;
  const bl=T.bloklar.map((bid,i)=>{
    const b=MOTOR.BLOKLAR.find(x=>x.id===bid), ids=MOTOR.blokAdimlari(E,bid), n=ids.filter(x=>!T.kapali.includes(x)).length, op=!!UY.ac[bid], bh=ids.some(x=>hm[x]&&!T.kapali.includes(x));
    let h=`<div class="uyb ${bh?'bad':''}"><div class="uyh0"><span class="uyn">${i+1}</span><button class="uyt" data-act="uyac" data-id="${bid}" aria-expanded="${op}" data-noc>${ic(b.ik)}<span><b>${esc(b.ad)}</b><small>${n}/${ids.length} adım açık${bh?' · eksik girdi':''}</small></span></button>
      <button class="btn sm uyup" data-act="uybyu" data-id="${bid}" ${i===0?'disabled':''} aria-label="Yukarı">${ic('chev')}</button><button class="btn sm uydn" data-act="uybas" data-id="${bid}" ${i===T.bloklar.length-1?'disabled':''} aria-label="Aşağı">${ic('chev')}</button></div>`;
    if(op) h+=`<div class="uyl">${ids.map((id,j)=>{ const a=MOTOR.ADIM[id], kp=T.kapali.includes(id), er=hm[id]&&!kp;
      return `<div class="uys ${kp?'kapali':''} ${er?'bad':''}"><div class="uys0"><button class="uysw ${kp?'':'on'}" data-act="uyadim" data-id="${id}" role="switch" aria-checked="${!kp}" aria-label="${id} aç/kapat"><i></i></button>
        <span class="uyc">${id}</span><span class="uyd">${esc(uyAd(id))}</span>
        <button class="btn sm uyup" data-act="uyayu" data-id="${id}" data-b="${bid}" ${j===0?'disabled':''} aria-label="Yukarı">${ic('chev')}</button><button class="btn sm uydn" data-act="uyaas" data-id="${id}" data-b="${bid}" ${j===ids.length-1?'disabled':''} aria-label="Aşağı">${ic('chev')}</button></div>
        ${kp?'':`<div class="uyio"><span>${ic('in')}${MOTOR.ADIM[id]&&MOTOR.girdiOf(a,E,MOTOR.ayarGirdi(E.ayar)).length?MOTOR.girdiOf(a,E,MOTOR.ayarGirdi(E.ayar)).map(x=>esc(MOTOR.ART[x]||x)).join(', '):'önkoşul yok'}</span><span>${ic('out')}${esc(MOTOR.ART[a.cikti])}</span></div>
        ${er?hm[id].map(x=>`<div class="uyh">${esc(x.mesaj)}</div>`).join(''):''}`}</div>`; }).join('')}</div>`;
    return h+'</div>'; }).join('');
  const kap=MOTOR.kapiOf(E).map(k=>{ const o=MOTOR.MAKAM_SECENEK.includes(k.makam)?MOTOR.MAKAM_SECENEK:MOTOR.MAKAM_SECENEK.concat([k.makam]);
    return `<label class="uyk"><span><b>${k.id}</b> ${esc(k.ad)}</span><select data-uyc="makam" data-id="${k.id}">${o.map(m=>`<option ${m===k.makam?'selected':''}>${esc(m)}</option>`).join('')}</select></label>`; }).join('');
  return `<div class="page-h"><span class="ico">${ic('flag')}</span><div><h1>Ülke uyarlaması</h1><p>Yalnız yönetici görür. Kurucu sırayı değiştiremez, profilin sırasını izler.</p></div></div>
    <div class="chips" style="display:flex">${prof}</div>
    ${ulkeKutu()}
    ${kutu('u-arazi','key','Arazi şartı',esc(MOTOR.ARAZI_SECENEK[T.ayar.arazi].ad),arazi,true)}
    ${durum}
    ${kutu('u-bolum','list','Bölümler ve sıra',`${T.bloklar.length} bölüm`,`<div class="uybl">${bl}</div>`,true)}
    ${kutu('u-makam','gate','Onay makamları',12,`<div class="uykl">${kap}</div>`,false)}
    <div class="acts" style="margin-top:4px"><button class="btn pri" data-act="uykaydet" ${hata.length||!kirli?'disabled':''}>${ic('check')}Kaydet ve uygula</button><button class="btn" data-act="uysifirla">${ic('reset')}Profil varsayılanına dön</button></div>
    ${hata.length?'<p class="uynot">Hata varken kaydedilmez. Sırayı düzeltin ya da adımı açın.</p>':!kirli?'<p class="uynot">Değişiklik yok.</p>':''}`;
}
function uyTik(act,id,b,val){
  const T=UY.t||(uyBaslat(),UY.t), a=act.replace(/^uyc-/,'uyc:');
  if(a==='uyprofil'){ try{ localStorage.setItem('iq60-profil',id); }catch(e){} location.hash='uyarlama'; return location.reload(); }
  if(a==='uyac'){ UY.ac[id]=!UY.ac[id]; }
  else if(a==='uyul'){ UY.ul=UY.ul===id?'':id; }
  else if(a==='uyarazi'){ T.ayar.arazi=id; const bl=T.bloklar; if(bl.includes('p')){ bl.splice(bl.indexOf('p'),1); bl.splice(id==='vaat'?bl.indexOf('s'):bl.indexOf('y'),0,'p'); } }
  else if(a==='uybyu') uyTasi(T.bloklar,T.bloklar.indexOf(id),-1);
  else if(a==='uybas') uyTasi(T.bloklar,T.bloklar.indexOf(id),1);
  else if(a==='uyadim'){ const i=T.kapali.indexOf(id); if(i<0) T.kapali.push(id); else T.kapali.splice(i,1); }
  else if(a==='uyayu'||a==='uyaas'){ const bid=b.dataset.b, l=MOTOR.blokAdimlari(MOTOR.etkin(SABLON.pid,T),bid); uyTasi(l,l.indexOf(id),a==='uyayu'?-1:1); T.adimSira[bid]=l; }
  else if(a==='uyc:makam'){ T.makam[id]=val; }
  else if(a==='uykaydet'){ if(uyHata().length) return toast('Eksik girdi var, kaydedilemedi.');
    try{ localStorage.setItem('iq60-uyarlama-'+SABLON.pid,JSON.stringify(T)); }catch(e){} location.hash='uyarlama'; return location.reload(); }
  else if(a==='uysifirla'){ try{ localStorage.removeItem('iq60-uyarlama-'+SABLON.pid); }catch(e){} location.hash='uyarlama'; return location.reload(); }
  ciz();
}

const turSecildi=()=>{ try{ return !!localStorage.getItem('iq101-tur'); }catch(e){ return true; } };
function turSayfa(){
  const P=MOTOR.PROFILLER, ids=Object.keys(P).filter(k=>P[k].bt), ilk=!turSecildi();
  const kart=k=>{ const b=P[k].bt, on=k===SABLON.pid&&!ilk;
    return `<button class="turc ${on?'on':''}" data-act="turs" data-id="${k}" data-noc aria-pressed="${on}"><h3>${esc(b.kisa)}</h3><p>${esc(b.bir)}</p><span class="ak ${b.akis[0]==='Ö'?'o':''}">${esc(b.akis)}</span></button>`; };
  return `<div class="page-h"><span class="ico">${ic('flag')}</span><div><h1>Bölge türü</h1><p>Hangi türde bölge kuruyorsunuz?</p></div></div>
    <div class="turg">${ids.map(kart).join('')}</div>`;
}

function turEkran(){
  if(turSecildi()) return '';
  const P=MOTOR.PROFILLER, ids=Object.keys(P).filter(k=>P[k].bt);
  return `<div class="turfs"><div class="lg">IQ<span style="color:#e5711f">Founder</span></div><h1>Hangi türde bölge kuruyorsunuz?</h1><div class="turg">${ids.map(k=>{ const b=P[k].bt; return `<button class="turc" data-act="turs" data-id="${k}" data-noc><h3>${esc(b.kisa)}</h3><p>${esc(b.bir)}</p><span class="ak ${b.akis[0]==='Ö'?'o':''}">${esc(b.akis)}</span></button>`; }).join('')}</div></div>`;
}
