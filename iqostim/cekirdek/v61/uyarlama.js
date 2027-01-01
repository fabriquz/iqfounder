/* ---------- Ülke uyarlaması (yalnız yönetici): bölüm/adım sırası, açık-kapalı, onay makamı. Kaydetmeden önce zincir doğrulanır. ---------- */
Object.assign(IC,{globe:'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z'});
const UY={t:null,ac:{},ilk:'',ul:'Özbekistan',kita:'asya',son:null};
function uyBaslat(){ const e=SABLON.etkin; UY.t={ayar:Object.assign({},e.ayar),kapali:e.kapali.slice(),bloklar:e.bloklar.slice(),adimSira:JSON.parse(JSON.stringify(e.adimSira)),makam:Object.assign({},e.makam)}; UY.ilk=JSON.stringify(UY.t); }
const uyHata=()=>MOTOR.dogrula(MOTOR.etkin(SABLON.pid,UY.t));
const uyAd=id=>(MOTOR.PROFILLER[SABLON.pid].duzelt[id]||{}).ad||MOTOR.ADIM[id].ad;
function uyTasi(l,i,y){ const j=i+y; if(j<0||j>=l.length) return; [l[i],l[j]]=[l[j],l[i]]; }
/* ---------- Ülke uyarlaması görsel (fabriq 2026-12-31): üstte kıta kutucukları, içinden ülke seçilir;
   seçili ülkenin uyarlama süreci Ana sayfadaki halka + iğne diliyle gösterilir. Durumlar gerçek veriden:
   ülke raporu (ulkeler-veri.js), profil (MOTOR), onay makamları, adımların mevzuat dayanağı ve teyit işaretleri. ---------- */
const KITA=[
 {id:'asya',ad:'Asya',ul:['Özbekistan','Kırgızistan','Kazakistan','Azerbaycan','Acara (Gürcistan)','Moğolistan','Endonezya']},
 {id:'od',ad:'Orta Doğu',ul:['Irak','Suudi Arabistan','Katar','Yemen']},
 {id:'afrika',ad:'Afrika',ul:['Mısır','Libya','Tunus','Sudan','Nijerya','Gana','Fildişi Sahili','Ruanda','Somali']},
 {id:'avrupa',ad:'Avrupa',ul:['Arnavutluk','Kırım']}];
// Haritadaki yer (enlem, boylam): yalnız kutucuktaki iğnenin konumu için
const UYK={'Özbekistan':[41.3,64.6],'Kırgızistan':[41.2,74.8],'Kazakistan':[48,67],'Azerbaycan':[40.4,47.6],'Acara (Gürcistan)':[41.6,42],'Moğolistan':[46.9,103.8],'Endonezya':[-2.5,118],
 'Irak':[33.2,43.7],'Suudi Arabistan':[23.9,45.1],'Katar':[25.3,51.2],'Yemen':[15.6,48.5],'Mısır':[26.8,30.8],'Libya':[26.3,17.2],'Tunus':[34,9.5],'Sudan':[12.9,30.2],'Nijerya':[9.1,8.7],
 'Gana':[7.9,-1],'Fildişi Sahili':[7.5,-5.5],'Ruanda':[-1.9,29.9],'Somali':[5.2,46.2],'Arnavutluk':[41.2,20.2],'Kırım':[45,34.1]};
const uyUl=ad=>ULKELER.find(u=>u.ad===ad);
const uyKitaOf=ad=>(KITA.find(k=>k.ul.includes(ad))||KITA[0]).id;
const UYR={t:'Tamam',d:'Sürüyor',a:'Başlanabilir',k:'Sırada'};
const UYC=['#e8590c','#2f9e44','#1c7ed6','#7048e8','#c2255c','#0c8599','#d9480f'];
// Uyarlama süreci: 7 aşama, her iğne gerçek bir iş kalemi
function uySurec(u){
  const hz=!!(u&&u.hazir), T=UY.t, E=MOTOR.etkin(SABLON.pid,T), hata=hz?uyHata():[], hm={}; hata.forEach(h=>hm[h.id]=1);
  const kp=hz?MOTOR.kapiOf(E).filter(k=>SABLON.kapilar.some(x=>x.id===k.id)):SABLON.kapilar;
  const H=akHatlar(), oneri=a=>/^Öneri/.test(a.dayanak||'');
  const S=[
   {ad:'Ülke raporu',kisa:'Rapor',ik:'file',kutu:'u-rapor',it:(u?u.kv:[]).map(([k,v])=>({ad:k,d:'t',not:v}))},
   {ad:'Kuruluş modeli',kisa:'Model',ik:'building',kutu:hz?'u-arazi':'u-rapor',it:hz?[{ad:'Bölge türü',d:'t',not:MOTOR.PROFILLER[SABLON.pid].tur},{ad:'Arazi şartı',d:'t',not:MOTOR.ARAZI_SECENEK[T.ayar.arazi].ad}]
     :[{ad:'Kim kurar',d:'t',not:u?u.kurucu:''},{ad:'Bölge türleri ve kuruluş şekli',d:'a',not:'Ülke raporundan sonra başlanabilir'}]},
   {ad:'Aşama ve adım sırası',kisa:'Sıra',ik:'list',kutu:hz?'u-bolum':'',it:T.bloklar.map(bid=>{ const b=MOTOR.BLOKLAR.find(x=>x.id===bid)||{ad:bid}, ids=MOTOR.blokAdimlari(E,bid).filter(x=>!T.kapali.includes(x));
     return {ad:b.ad,d:hz?(ids.some(x=>hm[x])?'d':'t'):'k',not:hz?`${ids.length} adım açık${ids.some(x=>hm[x])?' · eksik girdi':''}`:'Profil hazırlanınca'}; })},
   {ad:'Onay makamları',kisa:'Makam',ik:'gate',kutu:hz?'u-makam':'',it:kp.map(k=>({ad:k.ad,id:k.id,d:hz?(k.teyit?'d':'t'):'k',not:hz?(k.makam||'')+(k.teyit?' · teyit bekliyor':''):'Profil hazırlanınca'}))},
   {ad:'Mevzuat dayanağı',kisa:'Mevzuat',ik:'book',kutu:'',it:H.map(h=>{ const ad=h.it.filter(z=>z.a).map(z=>z.a), ty=ad.filter(a=>a.teyit||oneri(a)).length;
     return {ad:h.ad,id:h.id,d:hz?(ty?'d':'t'):'k',not:hz?`${ad.length-ty}/${ad.length} adım maddeye bağlı${ty?` · ${ty} teyit bekliyor`:''}`:'Profil hazırlanınca'}; })},
   {ad:'Dil',kisa:'Dil',ik:'flag',kutu:'',it:[['Özbekçe','uz'],['Rusça','ru'],['İngilizce','en'],['Türkçe','tr']].map(([n])=>({ad:n,d:hz?'t':'k',not:hz?'Ekran metinleri bu dilde':'Profil hazırlanınca'}))},
   {ad:'Teyit ve yayın',kisa:'Teyit',ik:'check',kutu:hz?'u-bolum':'',it:(()=>{ if(!hz) return ['Zincir denetimi','Madde teyidi','Platformda yayın'].map(n=>({ad:n,d:'k',not:'Profil hazırlanınca'}));
     const ty=SABLON.adimlar.filter(a=>a.teyit).length;
     return [{ad:'Zincir denetimi',d:hata.length?'d':'t',not:hata.length?`${hata.length} eksik girdi`:'Her adımın girdisi önce üretiliyor'},
       {ad:'Madde teyidi',d:ty?'d':'t',not:ty?`${ty} adımda madde teyit bekliyor`:'Bütün maddeler teyitli'},
       {ad:'Platformda yayın',d:GORUNEN_PROFIL.includes(SABLON.pid)?'t':'a',not:'Profil platformda açık'}]; })()}];
  S.forEach((s,i)=>{ s.id='U'+(i+1); s.c=UYC[i]; s.it.forEach((z,j)=>z.k=s.id+'-'+j);
    const g=s.it.map(z=>z.d); s.g=g.length&&g.every(x=>x==='t')?'tamam':g.includes('d')?'devam':(g.includes('a')||g.includes('t'))?'acik':'kilit'; s.b=g.filter(x=>x==='t').length; });
  return S;
}
const uyYuzde=S=>{ let b=0,m=0; S.forEach(s=>{ b+=s.b; m+=s.it.length; }); return [b,m]; };
function uyMini(k){ // kutucuktaki küçük harita: iğneler ülkelerin yerinde
  const P=k.ul.map(a=>UYK[a]), la=P.map(p=>p[0]), lo=P.map(p=>p[1]);
  let x0=Math.min(...lo)-6, x1=Math.max(...lo)+6, y0=Math.min(...la)-5, y1=Math.max(...la)+5; const W=150,Hh=58;
  const sk=Math.min(W/(x1-x0),Hh/(y1-y0)), ox=(W-(x1-x0)*sk)/2, oy=(Hh-(y1-y0)*sk)/2;
  return `<svg viewBox="0 0 ${W} ${Hh}" aria-hidden="true"><rect width="${W}" height="${Hh}" fill="url(#uydt)"/>${k.ul.map(a=>{ const [y,x]=UYK[a], u=uyUl(a), on=UY.ul===a;
    const cx=(ox+(x-x0)*sk).toFixed(1), cy=(oy+(y1-y)*sk).toFixed(1);
    return `${on?`<circle cx="${cx}" cy="${cy}" r="7" class="uy-mo"/>`:''}<circle cx="${cx}" cy="${cy}" r="3.4" class="uy-mp ${u&&u.hazir?'h':''}"/>`; }).join('')}</svg>`;
}
function uyKitalar(){ // kıta kutucukları; ülkeler kutucuğun içinden seçilir
  return `<div class="uy-kt">${KITA.map(k=>{ const hz=k.ul.filter(a=>(uyUl(a)||{}).hazir).length, on=k.ul.includes(UY.ul);
    return `<div class="uy-kb ${on?'on':''}"><button class="uy-kh" data-act="uykita" data-id="${k.id}" aria-pressed="${on}"><span class="uy-ki">${ic('globe')}</span><b>${esc(tx(k.ad))}</b><span class="uy-kn"><i class="h"></i>${hz}/${k.ul.length} ${tx('profil hazır')}</span></button>
      <div class="uy-uls">${k.ul.map(a=>{ const u=uyUl(a); if(!u) return ''; const [bb,m]=uyYuzde(uySurec(u)), p=m?Math.round(bb*100/m):0, sel=UY.ul===a;
        return `<button class="uy-ulb ${sel?'on':''} ${u.hazir?'h':''}" data-act="uyulke" data-id="${esc(a)}" aria-pressed="${sel}" title="${esc(a)} · %${p}"><span class="uy-ur" style="--p:${p}"></span>${esc(a)}</button>`; }).join('')}</div></div>`; }).join('')}</div>`;
}
function uyAg(S,u){
  const W=760,Hh=540,cx=380,cy=270,rx=270,ry=192, [B,M]=uyYuzde(S), p=M?B/M:0, yz=Math.round(p*100);
  const N=S.map((s,i)=>{ const a=-Math.PI/2+i*2*Math.PI/S.length; return {s,a,x:cx+Math.cos(a)*rx,y:cy+Math.sin(a)*ry}; });
  const dilim=(x,y,r,it)=>{ const k=it.length; if(!k) return ''; const bos=k>1?.09:0;
    return `<circle cx="${x}" cy="${y}" r="${r}" class="ip-yb"/>`+it.map((z,j)=>{ const a1=-Math.PI/2+j*2*Math.PI/k+bos/2, a2=-Math.PI/2+(j+1)*2*Math.PI/k-bos/2, P=a=>`${(x+Math.cos(a)*r).toFixed(1)} ${(y+Math.sin(a)*r).toFixed(1)}`;
      return k===1?`<circle cx="${x}" cy="${y}" r="${r}" class="ip-sd s-${z.d}"/>`:`<path d="M${P(a1)} A${r} ${r} 0 ${a2-a1>Math.PI?1:0} 1 ${P(a2)}" class="ip-sd s-${z.d}"/>`; }).join(''); };
  const sim=S.find(s=>s.g==='devam')||S.find(s=>s.g==='acik'&&s.b<s.it.length);
  let s=`<svg class="ip-agv" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(u.ad)} uyarlama aşamaları"><defs>
    <radialGradient id="uygl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff9a52" stop-opacity=".3"/><stop offset=".55" stop-color="#ff9a52" stop-opacity=".07"/><stop offset="1" stop-color="#ff9a52" stop-opacity="0"/></radialGradient>
    <radialGradient id="uygn" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx+70}" ry="${ry+52}" class="ip-or"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="ip-or"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.55}" ry="${ry*.55}" class="ip-or"/>
    <ellipse cx="${cx}" cy="${cy}" rx="250" ry="180" fill="url(#uygl)"/>`;
  s+=N.slice(1).map((n,i)=>`<line x1="${N[i].x}" y1="${N[i].y}" x2="${n.x}" y2="${n.y}" class="ip-sh ${N[i].s.g==='tamam'?'t':''}"/>`).join('');
  s+=N.map((n,i)=>`<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" class="ip-ln g-${n.s.g}" style="--hc:${n.s.c}"/>`+(n.s.g==='kilit'?'':`<circle r="3.4" class="ip-ak-n" style="--hc:${n.s.c}"><animateMotion dur="${3.2+i*.35}s" repeatCount="indefinite" path="M${cx},${cy} L${n.x.toFixed(1)},${n.y.toFixed(1)}"/></circle>`)).join('');
  s+=N.map(n=>{ const st=n.s, it=st.it, k=it.length, yay2=Math.min(2.3,.3*k), sm=sim===st;
    const dots=it.map((z,j)=>{ const aa=n.a+(k>1?(-yay2/2+yay2*j/(k-1)):0), r1=46, r2=r1+14+(j%2)*12, x1=n.x+Math.cos(aa)*r1, y1=n.y+Math.sin(aa)*r1, x2=n.x+Math.cos(aa)*r2, y2=n.y+Math.sin(aa)*r2;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="ip-dl s-${z.d}"/><g class="ip-pin uy-pin" data-act="uypin" data-id="${z.k}" data-x="${(x2/W*100).toFixed(2)}" data-y="${(y2/Hh*100).toFixed(2)}" role="button" tabindex="0" aria-label="${esc(z.ad)}"><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="11" class="ip-hit"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3.8" class="ip-dt s-${z.d}"/></g>`; }).join('');
    const sn=Math.sin(n.a), cs=Math.cos(n.a), dik=Math.abs(sn)>.55, lx=dik?n.x:n.x-cs*44, ly=dik?(sn<0?n.y+52:n.y-58):n.y-3, an=dik?'middle':(cs>0?'end':'start');
    return `<g class="ip-nd g-${st.g} ${sm?'simdi':''}" style="--hc:${st.c}">${dots}<g class="uy-nd" data-act="uynd" data-id="${st.id}" data-x="${(n.x/W*100).toFixed(2)}" data-y="${((n.y-30)/Hh*100).toFixed(2)}" role="button" tabindex="0" aria-label="${esc(st.ad)} · ${st.b}/${k}">
      ${sm?`<circle cx="${n.x}" cy="${n.y}" r="40" class="ip-pu"/>`:''}<circle cx="${n.x}" cy="${n.y}" r="36" fill="url(#uygn)"/><circle cx="${n.x}" cy="${n.y}" r="29" class="ip-nb"/>${dilim(n.x,n.y,29,it)}
      <foreignObject x="${n.x-12}" y="${n.y-12}" width="24" height="24"><div class="uy-ndi">${ic(st.ik)}</div></foreignObject></g>
      <text x="${lx}" y="${ly}" class="ip-nl" text-anchor="${an}">${esc(tx(st.ad))}</text><text x="${lx}" y="${ly+17}" class="ip-ns" text-anchor="${an}">${sm?tx('şimdi burada')+' · ':''}${st.b}/${k}</text></g>`; }).join('');
  const R=58, uc=-Math.PI/2+p*2*Math.PI;
  const cen=Array.from({length:M},(_,i)=>{ const a=-Math.PI/2+(i+.5)*2*Math.PI/M, uz=i%5===4, r1=R+10, r2=R+(uz?19:15);
    return `<line x1="${(cx+Math.cos(a)*r1).toFixed(1)}" y1="${(cy+Math.sin(a)*r1).toFixed(1)}" x2="${(cx+Math.cos(a)*r2).toFixed(1)}" y2="${(cy+Math.sin(a)*r2).toFixed(1)}" class="ip-cn ${i<B?'t':''} ${uz?'u':''}"/>`; }).join('');
  const L=2*Math.PI*R;
  s+=`<g class="ip-mz"><circle cx="${cx}" cy="${cy}" r="${R+26}" fill="url(#uygn)"/>${cen}<circle cx="${cx}" cy="${cy}" r="${R}" class="ip-nb m"/><circle cx="${cx}" cy="${cy}" r="${R}" class="ip-yb"/><circle cx="${cx}" cy="${cy}" r="${R}" class="ip-yv m" stroke-dasharray="${(L*p).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>
    ${p>0?`<circle cx="${(cx+Math.cos(uc)*R).toFixed(1)}" cy="${(cy+Math.sin(uc)*R).toFixed(1)}" r="6" class="ip-ibu"/>`:''}
    <text x="${cx}" y="${cy-20}" class="ip-mk">${tx('Uyarlama')}</text><text x="${cx}" y="${cy+11}" class="ip-my">%${yz}</text><text x="${cx}" y="${cy+30}" class="ip-ma">${esc(u.ad.length>16?u.ad.slice(0,15)+'…':u.ad)}</text></g>`;
  return s+'</svg>';
}
function uyGorsel(){
  const u=uyUl(UY.ul)||ULKELER[0], S=uySurec(u), [B,M]=uyYuzde(S); UY.son=S;
  const k=KITA.find(x=>x.id===UY.kita)||KITA[0];
  const yan=`<aside class="ip-yan">
    <div class="uy-uk"><span class="uy-ki">${ic('flag')}</span><div><small>${esc(tx(k.ad))}</small><b>${esc(u.ad)}</b><span>${esc(u.kurucu)}</span></div>${u.hazir?'<span class="tag ok">profil var</span>':'<span class="tag teyit">profil hazır değil</span>'}</div>
    <div class="ip-asl"><header><b>${tx('Uyarlama aşamaları')}</b><span>${B}/${M}</span></header>${S.map(s=>`<button data-act="uynd" data-id="${s.id}" data-yan="1" style="--hc:${s.c}"><span class="h">${s.id.slice(1)}</span><span class="n">${esc(tx(s.ad))}</span><span class="b"><i style="width:${s.it.length?s.b*100/s.it.length:0}%"></i></span><span class="c">${s.b}/${s.it.length}</span></button>`).join('')}</div>
    ${u.hazir?'':`<p class="uy-not">${ic('alert')}${tx('Bu ülkenin adım ve mevzuat profili yok. Ülke raporu hazır; sıradaki iş kuruluş modelini çıkarmak.')}</p>`}
  </aside>`;
  return `<section class="ip-pn uy-pn"><div class="ip-png"><div class="ip-ag"><div class="ip-agw">${uyAg(S,u)}</div><div class="ip-lj"><span class="s-t"><i></i>Tamam</span><span class="s-d"><i></i>Sürüyor</span><span class="s-a"><i></i>Başlanabilir</span><span class="s-k"><i></i>Sırada</span><span class="ip-ljn">${ic('eye')}Noktaya basın: bilgi açılır</span></div></div>${yan}</div></section>`;
}
function uyBal(id,nd){
  const sel=nd?`.uy-nd[data-id="${id}"]`:`.uy-pin[data-id="${id}"]`, el0=document.querySelector(sel), w=el0&&el0.closest('.ip-agw'); if(!w) return;
  const acik=el0.classList.contains('on'); ipBalKapat(); document.querySelectorAll('.uy-nd.on').forEach(x=>x.classList.remove('on')); if(acik) return;
  const S=UY.son||[], st=S.find(s=>nd?s.id===id:id.startsWith(s.id+'-')); if(!st) return;
  const z=nd?null:st.it.find(q=>q.k===id), x=+el0.dataset.x, y=+el0.dataset.y, d=nd?({tamam:'t',devam:'d',acik:'a',kilit:'k'}[st.g]):z.d;
  const ac=st.kutu&&(uyUl(UY.ul)||{}).hazir||st.kutu==='u-rapor';
  const el=document.createElement('div');
  el.className=`ip-bal ${y<30?'alt':''} ${x<22?'sol':x>78?'sag':''}`; el.style.left=x+'%'; el.style.top=y+'%'; el.setAttribute('role','dialog');
  el.innerHTML=`<header><span class="ip-ddh" style="--hc:${st.c}">${st.id.slice(1)}</span><div><small>${esc(tx(st.ad))}</small><b>${esc(nd?`${st.b}/${st.it.length} ${tx('tamam')}`:z.ad)}</b></div><button class="x" data-act="ipbalx" aria-label="Kapat">${ic('x')}</button></header>
    <p><span class="ip-du s-${d}"><i></i>${esc(tx(UYR[d]))}</span></p>${!nd&&z.not?`<p class="uy-bn">${esc(z.not.length>220?z.not.slice(0,218)+'…':z.not)}</p>`:''}
    ${ac?`<button class="btn sm pri" data-act="uyacbox" data-id="${st.kutu}">${tx('Ayrıntıyı aç')}${ic('chev')}</button>`:''}`;
  w.appendChild(el); el0.classList.add('on');
}
document.addEventListener('keydown',e=>{ const t=e.target.closest&&e.target.closest('.uy-pin,.uy-nd'); if(!t||(e.key!=='Enter'&&e.key!==' ')) return; e.preventDefault(); e.stopImmediatePropagation(); uyBal(t.dataset.id,t.classList.contains('uy-nd')); },true);
document.addEventListener('click',e=>{ if(document.querySelector('.ip-bal')&&!e.target.closest('.ip-bal,.ip-pin,.uy-nd')){ ipBalKapat(); document.querySelectorAll('.uy-nd.on').forEach(x=>x.classList.remove('on')); } },true);
function uyarlamaSayfa(){
  if(!UY.t) uyBaslat();
  const T=UY.t, E=MOTOR.etkin(SABLON.pid,T), hata=uyHata(), kirli=JSON.stringify(T)!==UY.ilk, P=MOTOR.PROFILLER;
  const hm={}; hata.forEach(h=>(hm[h.id]=hm[h.id]||[]).push(h));
  const acik=MOTOR.kur(SABLON.pid,T).adimlar.length;
  const prof=Object.keys(P).filter(k=>GORUNEN_PROFIL.includes(k)).map(k=>`<button class="chip on-${k===SABLON.pid?1:0} ${k===SABLON.pid?'on':''}" data-act="uyprofil" data-id="${k}" data-noc>${k==='TR'?'Türkiye (referans, gizli)':esc(P[k].ad)}</button>`).join('');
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
        ${kp?'':`<div class="uyio"><span>${ic('in')}${MOTOR.ADIM[id]&&MOTOR.girdiOf(a,E,MOTOR.ayarGirdi(E.ayar)).length?MOTOR.girdiOf(a,E,MOTOR.ayarGirdi(E.ayar)).map(x=>esc(MOTOR.ART[x]||x)).join(', '):'önkoşul yok'}</span><span>${ic('out')}${esc(MOTOR.ART[(E.duzelt[id]||{}).cikti||a.cikti])}</span></div>
        ${er?hm[id].map(x=>`<div class="uyh">${esc(x.mesaj)}</div>`).join(''):''}`}</div>`; }).join('')}</div>`;
    return h+'</div>'; }).join('');
  const kap=MOTOR.kapiOf(E).map(k=>{ const o=MOTOR.MAKAM_SECENEK.includes(k.makam)?MOTOR.MAKAM_SECENEK:MOTOR.MAKAM_SECENEK.concat([k.makam]);
    return `<label class="uyk"><span><b>${k.id}</b> ${esc(k.ad)}</span><select data-uyc="makam" data-id="${k.id}">${o.map(m=>`<option ${m===k.makam?'selected':''}>${esc(m)}</option>`).join('')}</select></label>`; }).join('');
  const U=uyUl(UY.ul)||ULKELER[0], rap=kutu('u-rapor','file','Ülke raporu',`${U.kv.length} başlık`,`<dl class="uld">${U.kv.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}<dt>Kaynak</dt><dd>Hedef ülke raporu${U.hazir?'':' (adım ve mevzuat profili yok)'}</dd></dl>`,false);
  const ust=`<div class="page-h"><span class="ico">${ic('flag')}</span><div><h1>Ülke uyarlaması</h1><p>Kıtayı ve ülkeyi seçin; uyarlama aşamaları halkada görünür. Yalnız yönetici görür.</p></div></div>
    ${uyKitalar()}${uyGorsel()}${rap}`;
  if(!U.hazir) return ust;
  return ust+`
    ${kutu('u-arazi','key','Arazi şartı',esc(MOTOR.ARAZI_SECENEK[T.ayar.arazi].ad),arazi,true)}
    ${durum}
    ${kutu('u-bolum','list','Bölümler ve sıra',`${T.bloklar.length} bölüm`,`<div class="uybl">${bl}</div>`,true)}
    ${kutu('u-makam','gate','Onay makamları',MOTOR.kapiOf(E).filter(k=>SABLON.kapilar.some(x=>x.id===k.id)).length,`<div class="uykl">${kap}</div>`,false)}
    <div class="acts" style="margin-top:4px"><button class="btn pri" data-act="uykaydet" ${hata.length||!kirli?'disabled':''}>${ic('check')}Kaydet ve uygula</button><button class="btn" data-act="uysifirla">${ic('reset')}Profil varsayılanına dön</button></div>
    ${hata.length?'<p class="uynot">Hata varken kaydedilmez. Sırayı düzeltin ya da adımı açın.</p>':!kirli?'<p class="uynot">Değişiklik yok.</p>':''}`;
}
function uyTik(act,id,b,val){
  const T=UY.t||(uyBaslat(),UY.t), a=act.replace(/^uyc-/,'uyc:');
  if(a==='uyprofil'){ try{ localStorage.setItem('iq60-profil',id); }catch(e){} location.hash='uyarlama'; ipIcYenile(); return location.reload(); }
  if(a==='uyac'){ UY.ac[id]=!UY.ac[id]; }
  else if(a==='uykita'){ UY.kita=id; const k=KITA.find(x=>x.id===id); if(k&&!k.ul.includes(UY.ul)) UY.ul=(k.ul.find(x=>(uyUl(x)||{}).hazir)||k.ul[0]); }
  else if(a==='uyulke'){ UY.ul=id; UY.kita=uyKitaOf(id); }
  else if(a==='uypin'){ uyBal(id,false); return; }
  else if(a==='uynd'){ if(b&&b.dataset.yan){ const n=document.querySelector(`.uy-nd[data-id="${id}"]`); if(n) n.scrollIntoView({block:'nearest'}); } uyBal(id,true); return; }
  else if(a==='uyacbox'){ ipBalKapat(); ui.kutu[id]=true; ui.fx.kutu=id; ciz(); const e=document.querySelector(`.box-h[data-id="${id}"]`); if(e) e.scrollIntoView({block:'center',behavior:'smooth'}); return; }
  else if(a==='uyarazi'){ T.ayar.arazi=id; const bl=T.bloklar; if(bl.includes('p')){ bl.splice(bl.indexOf('p'),1); bl.splice(id==='vaat'?bl.indexOf('s'):bl.indexOf('y'),0,'p'); } }
  else if(a==='uybyu') uyTasi(T.bloklar,T.bloklar.indexOf(id),-1);
  else if(a==='uybas') uyTasi(T.bloklar,T.bloklar.indexOf(id),1);
  else if(a==='uyadim'){ const i=T.kapali.indexOf(id); if(i<0) T.kapali.push(id); else T.kapali.splice(i,1); }
  else if(a==='uyayu'||a==='uyaas'){ const bid=b.dataset.b, l=MOTOR.blokAdimlari(MOTOR.etkin(SABLON.pid,T),bid); uyTasi(l,l.indexOf(id),a==='uyayu'?-1:1); T.adimSira[bid]=l; }
  else if(a==='uyc:makam'){ T.makam[id]=val; }
  else if(a==='uykaydet'){ if(uyHata().length) return toast('Eksik girdi var, kaydedilemedi.');
    try{ localStorage.setItem('iq60-uyarlama-'+SABLON.pid,JSON.stringify(T)); }catch(e){} location.hash='uyarlama'; ipIcYenile(); return location.reload(); }
  else if(a==='uysifirla'){ try{ localStorage.removeItem('iq60-uyarlama-'+SABLON.pid); }catch(e){} location.hash='uyarlama'; ipIcYenile(); return location.reload(); }
  ciz();
}
