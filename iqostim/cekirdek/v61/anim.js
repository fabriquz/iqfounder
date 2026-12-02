/* IQFounder — Canlı akış: kurulumu baştan sona film gibi oynatır. Olaylar SABLON.adimlar/kapilar'dan üretilir (adım değişirse film değişir). */
const AN={ev:null,e:0,play:false,hiz:2,timer:null,st:null};
function anKur(){
  const ev=[], bas={}, ay=1; let gun=0; const bit=new Set();
  const S0=typeof SK0==='number'?SK0:1, gunOf=id=>{ const v=(typeof SIMV!=='undefined'&&SIMV[id])?SIMV[id][0]*S0*30:20; return Math.max(2,Math.round(v)); };
  const MS0=SABLON.hatlar.flatMap(h=>SABLON.adimlar.filter(x=>x.hat===h.id).map(x=>x.id));
  AN.sira=MS0;
  // ---- Perde 1 (kurucu heyet) ve Perde 2 (kurucu firma): A1-A5 dekorlu sahneler ----
  const GA=id=>SABLON.adimlar.find(x=>x.id===id), PD=['A1','A2','A3','A4','A5'];
  const perdeVar=PD.every(GA);
  if(perdeVar){
    const bl=(id,i)=>(GA(id).belgeler[i]||GA(id).ad), kisi=ORNEK.kisiler, ad=k=>k.ad.replace(/^(\S+)\s+(\S)\S*$/,'$1 $2.');
    const kf=(p,s,ms,cap,o)=>{ ev.push({t:'dk',perde:p,s,a:null,b:null,ms,cap,kf:o}); };
    const O=(id,x,y,e)=>Object.assign({id,x,y,c:'#e5711f'},e||{});
    // Perde 1
    const orts=[['o1','Ortak 1',36,36],['o2','Ortak 2',50,33],['o3','Ortak 3',64,36]];
    const hkK=kisi.find(k=>k.birimler.includes('Hukuk')), mud=kisi.find(k=>k.rol==='Kurucu yöneticisi');
    const SG='Davlat xizmatlari markazi · Yagona portal (e-başvuru)';
    const kapi=()=>orts.map((o,j)=>O(o[0],8,40+j*10,{ad:o[1]}));
    const otur=(say)=>orts.map((o,j)=>O(o[0],o[2],o[3],{ad:o[1],say:say&&say[j]}));
    const T='Perde 1 · Kurucu heyet (muassislar)';
    bas.A1=ev.length;
    kf(1,'A1',1800,`Perde 1 · Kurucu heyet · A1 · ${GA('A1').ad} — kurucular (muassislar) toplantıya geliyor`,{dk:'salon',tit:T,a:kapi(),e:[]});
    kf(1,'A1',1900,`A1 · Ta'sis yig'ilishi: firma adı, adres, ustav fondu ve rol dağılımı konuşuluyor (${bl('A1',1)})`,{dk:'salon',tit:T,a:otur(['Firma adı?','Ustav fondu?','Roller?']),e:[{id:'e1',x:50,y:50,ad:bl('A1',1)}]});
    kf(1,'A1',1900,`A1 · Oylama: ustav onaylanıyor, direktör seçiliyor — ${bl('A1',0)}`,{dk:'salon',tit:T,a:otur(['✓ Ustav','✓ Direktör','✓ Kabul']),e:[{id:'e1',x:50,y:50,ad:bl('A1',0)}]});
    ev.push({s:'A1',t:'bitti',perde:1,a:null,b:null,ms:600,cap:`A1 tamam: ${MOTOR.ART[GA('A1').cikti]||GA('A1').cikti}`,gun:gunOf('A1')}); bit.add('A1');
    bas.A2=ev.length;
    kf(1,'A2',2000,`A2 · ${GA('A2').ad} — kurucular ustav ve ta'sis shartnomasini imzalıyor`,{dk:'salon',tit:T,a:otur(['✍ İmza','✍ İmza','✍ İmza']),e:[{id:'e1',x:46,y:50,ad:bl('A2',0)},{id:'e2',x:56,y:50,ad:"Ta'sis shartnomasi"}]});
    kf(1,'A2',2100,`A2 · Bir kurucu e-başvuruyu yapıyor: ustav ve ta'sis hujjatları, ERI imzası, harç (Davlat xizmatlari markazi / Yagona portal)`,{dk:'salon',tit:T,sign:SG,a:[O('o1',80,58,{ad:'Ortak 1'}),O('o2',50,33,{ad:'Ortak 2'}),O('o3',64,36,{ad:'Ortak 3'})],e:[{id:'e1',x:80,y:40,ad:'Tescil başvurusu (ERI imzalı)'}]});
    kf(1,'A2',2100,`A2 · Tescil en çok 30 dakikada tamam: Davlat roʻyxatidan oʻtkazilganligi toʻgʻrisidagi guvohnoma — şirket kuruldu`,{dk:'salon',tit:T,sign:SG,ban:'Şirket kuruldu',a:otur(['🎉','🎉','🎉']),e:[{id:'e1',x:50,y:52,ad:'Davlat roʻyxatidan oʻtkazilganligi toʻgʻrisidagi guvohnoma'}]});
    ev.push({s:'A2',t:'bitti',perde:1,a:null,b:null,ms:600,cap:`A2 tamam: ${MOTOR.ART[GA('A2').cikti]||GA('A2').cikti}`,gun:gunOf('A2')}); bit.add('A2');
    // Perde 2
    const pers=kisi.filter(k=>k.birimler.length&&k.rol!=='Danışman'&&k.rol!=='Kurucu yöneticisi');
    const dk=[['Şirket YK',82,40],['Hukuk',18,40],['Mali',34,40],['Muhasebe',50,40],['İK',66,40],['Arazi',18,70],['Planlama',34,70],['Harita',50,70],['Fen işleri',66,70],['Satış',82,70]];
    const masa=b=>dk.find(d=>d[0]===b)||dk[0];
    const mk=(k,i,dur)=>{ const m=masa(k.birimler[0]); return dur==='kapi'?O('p'+k.id,6,34+i*6,{ad:ad(k),c:'#1c8757'}):O('p'+k.id,m[1],m[2]+9,{ad:ad(k),c:'#1c8757'}); };
    const mudP=(x,y,say)=>O('mud',x,y,{ad:'Kurulum yöneticisi',c:'#14201c',say});
    const base=(extra)=>Object.assign({dk:'ofis',tit:'Perde 2 · Kurucu firma',desks:dk.map(d=>d[0]==='Satış'?['Satış · Devir',d[1],d[2]]:d)},extra);
    bas.A3=ev.length;
    kf(2,'A3',1900,`Perde 2 · Kurucu firma — şirket kuruldu, kurulum yöneticisi göreve başlıyor`,base({a:[mudP(50,24)],e:[]}));
    kf(2,'A3',2100,`Yönetici personeli işe alıyor: ${pers.length} kişi kapıdan giriyor`,base({a:[mudP(50,24,'Hoş geldiniz'),...pers.map((k,i)=>mk(k,i,'kapi'))],e:[]}));
    kf(2,'A3',2600,`Yönetici personeli birimlere yerleştiriyor: ${[...new Set(pers.map(k=>k.birimler[0]))].join(', ')}`,base({a:[mudP(50,24),...pers.map(k=>mk(k,0,'masa'))],e:[]}));
    const ml=masa('Mali'), hu=masa('Hukuk'), yk=masa('Şirket YK');
    const bel=(id,m)=>GA(id).belgeler.map((b,i)=>({id:'e'+id+i,x:m[1]-8+i*8,y:m[2]-9-(i%2)*7,ad:b}));
    const tum=(say)=>[mudP(50,24,say),...pers.map(k=>mk(k,0,'masa'))];
    kf(2,'A3',2100,`A3 · ${GA('A3').ad} — Mali birimi hazırlıyor`,base({a:tum(),e:bel('A3',ml)}));
    ev.push({s:'A3',t:'bitti',perde:2,a:null,b:null,ms:500,cap:`A3 tamam: ${MOTOR.ART[GA('A3').cikti]||GA('A3').cikti}`,gun:gunOf('A3')}); bit.add('A3');
    bas.A4=ev.length;
    kf(2,'A4',2100,`A4 · ${GA('A4').ad} — Hukuk birimi hazırlıyor (muhatap: ${GA('A4').muhatap})`,base({a:tum(),e:bel('A4',hu)}));
    ev.push({s:'A4',t:'bitti',perde:2,a:null,b:null,ms:500,cap:`A4 tamam: ${MOTOR.ART[GA('A4').cikti]||GA('A4').cikti}`,gun:gunOf('A4')}); bit.add('A4');
    bas.A5=ev.length;
    kf(2,'A5',2100,`A5 · ${GA('A5').ad} — Şirket YK karar veriyor`,base({a:tum('✓ Onay'),e:bel('A5',yk)}));
    kf(2,'A5',2000,`Birimler tamam: kurulum işlemleri başlıyor`,base({ban:'Birimler tamam',a:tum('Kuruluma başlıyoruz'),e:[]}));
    ev.push({s:'A5',t:'bitti',perde:2,a:null,b:null,ms:500,cap:`A5 tamam: ${MOTOR.ART[GA('A5').cikti]||GA('A5').cikti}`,gun:gunOf('A5')}); bit.add('A5');
  }
  const MS=MS0.filter(id=>!bit.has(id));
  MS.forEach(id=>{
    const a=SABLON.adimlar.find(x=>x.id===id); if(!a)return;
    const eks=(a.onkosul||[]).filter(x=>!bit.has(x)), not=eks.length?` · önkoşul: ${eks.join(', ')} (sonraki sahnede tamamlanır)`:'';
    const ks=(ANE[id]||[]).slice(0,4), g=gunOf(id), pay=Math.max(1,Math.round(g/Math.max(1,ks.length)));
    bas[id]=ev.length;
    const b=a.belgeler[0]||a.ad, cikti=MOTOR.ART[a.cikti]||a.cikti, hat=SABLON.hatlar.find(h=>h.id===a.hat);
    const kisi=ORNEK.kisiler.find(k=>k.birimler.includes(a.birim)), wad=kisi?kisi.ad.replace(/^(\S+)\s+(\S)\S*$/,'$1 $2.'):a.birim;
    const PS={1:[[74,46]],2:[[62,30],[84,58]],3:[[60,26],[83,26],[72,66]],4:[[60,26],[83,26],[60,68],[83,68]]}[ks.length]||[];
    const bin=ks.map((k,i)=>({id:k,x:PS[i][0],y:PS[i][1],ad:ANK[k].k,p:ANK[k].g==='p',tam:ANK[k].ad}));
    const tit=`Perde 3 · Kurulum · ${a.hat} ${hat?hat.kisa:''}`;
    const O2=(id2,x,y,e)=>Object.assign({id:id2,x,y,c:'#e5711f'},e||{});
    const mud=(say)=>O2('mud',16,30,{ad:'Kurulum yöneticisi',c:'#14201c',say});
    const wk=(x,y,say)=>O2('w',x,y,{ad:wad+' · '+a.birim,c:'#1c8757',say});
    const gor=(say)=>bin.map(n=>O2('g'+n.id,n.x,n.y+9,{ad:ANK[n.id].k,c:n.p?'#7a8':'#14201c',say:say===n.id?'inceliyor':''}));
    const F=(o)=>Object.assign({dk:'kurulum',tit,desks:[[a.birim,12,68]],bin},o);
    const kf3=(t,ms,cap,o,x)=>ev.push(Object.assign({s:id,t,perde:3,a:null,b:null,ms,cap,kf:F(o)},x||{}));
    kf3('gorev',1900,`Sahne ${MS0.indexOf(id)+1}/${MS0.length} · ${id} · ${a.ad} — yönetici ${a.birim} birimine görevi verdi${not}`,{a:[mud('Görev: '+id),wk(16,74),...gor()],e:[{id:'e',x:16,y:52,ad:'Görev emri '+id}]});
    kf3('hazir',1800,`${a.birim} hazırlıyor: ${b}`,{a:[mud(),wk(16,74,'Hazırlıyorum'),...gor()],e:[{id:'e',x:12,y:60,ad:b}]});
    ks.forEach((k,i)=>{ const n=bin[i], son=i===ks.length-1;
      kf3('git',2300,`${b} → ${ANK[k].ad}`,{a:[mud(),wk(n.x-12,n.y+9),...gor()],e:[{id:'e',x:n.x-12,y:n.y-3,ad:b}]});
      kf3('bekle',1600,`${ANK[k].k} inceliyor (${pay} gün)`,{a:[mud(),wk(n.x-12,n.y+9,'Bekliyorum'),...gor(k)],e:[{id:'e',x:n.x,y:n.y+2,ad:b}]},{k,gun:pay});
      kf3('don',2300,`${ANK[k].k} → ${a.birim}: ${son?cikti:'görüş ve imza'}`,{a:[mud(),wk(16,74),...gor()],e:[{id:'e',x:16,y:63,ad:son?cikti:'Görüş ve imza'}]},{k});
    });
    kf3('onay',2000,`${a.birim} → Yönetici: onaya gönderildi · ${cikti}`,{a:[mud('✓ Onay'),wk(24,40),...gor()],e:[{id:'e',x:24,y:31,ad:cikti}]});
    ev.push({s:id,t:'bitti',perde:3,a:null,b:null,ms:600,cap:`${id} tamam: ${cikti}`,gun:ks.length?0:g});
    bit.add(id);
    SABLON.kapilar.forEach(k=>{ if(!bit.has(k.id)&&k.onkosul.length&&k.onkosul.every(x=>bit.has(x))&&k.onkosul.includes(id)){ bit.add(k.id); kf3('kapi',1700,`Kapı ${k.id} açıldı: ${k.ad} · kanıt: ${k.kanit}`,{ban:'Kapı '+k.id+' açıldı',a:[mud('✓'),wk(24,40),...gor()],e:[]},{kapi:k.id}); } });
  });
  AN.ev=ev; AN.bas=bas; AN.e=0; anSifir();
}
function anSifir(){ AN.st={bitti:new Set(),kapi:new Set(),say:{},top:{},gun:0,perde:0,kf:null,cap:'Oynat\'a basın: kurulum ilk adımdan işletmeye kadar canlı izlenir.'}; }
function anUygula(ev){ const s=AN.st; if(ev.perde){ s.perde=ev.perde; if(ev.kf) s.kf=ev.kf; } else s.perde=0;
  if(ev.t==='bekle'){ s.say[ev.k]=(s.say[ev.k]||0)+1; s.top[ev.k]=(s.top[ev.k]||0)+ev.gun; s.gun+=ev.gun; }
  if(ev.t==='don') s.say[ev.k]=Math.max(0,(s.say[ev.k]||1)-1);
  if(ev.t==='bitti'){ s.bitti.add(ev.s); s.gun+=ev.gun; }
  if(ev.t==='kapi') s.kapi.add(ev.kapi);
  s.cap=ev.cap; }
function anAdim(){ const ev=AN.ev[Math.min(AN.e,AN.ev.length-1)]; return ev?ev.s:AN.sira[0]; }
function anSayfa(){
  if(!AN.ev) anKur();
  const kd=Object.keys(ANK).filter(k=>ANK[k].g==='d'), kp=Object.keys(ANK).filter(k=>ANK[k].g==='p');
  const br=[...new Set(SABLON.adimlar.map(a=>a.birim))];
  const kut=k=>`<div class="an-k ${ANK[k].g==='p'?'p':''}" data-an="k:${k}" title="${esc(ANK[k].ad)}"><b>${esc(ANK[k].k)}</b><i></i><span class="an-c num"></span></div>`;
  const hatlar=SABLON.hatlar.filter(h=>SABLON.adimlar.some(a=>a.hat===h.id));
  return `<div class="an">
  <div class="page-h"><div class="ico">${ic('play')}</div><div><h1>Canlı akış</h1><p class="sub">Kurulum, mevcut adımlardan film gibi oynatılır: birim evrakı hazırlar, ilgili kuruma götürür, yanıtla döner, yönetici onaylar.</p></div></div>
  <div class="an-dekor" id="an-dekor" hidden><div class="an-tit" id="an-tit"></div><div class="an-ban" id="an-ban" hidden></div><div class="an-sgn" id="an-sgn" hidden></div><div class="an-fur" id="an-fur"></div><div class="an-act" id="an-act"></div></div>
  <div class="an-sahne" id="an-sahne">
   <div class="an-sol"><h4>Kendi birimlerimiz</h4><div class="an-y" data-an="yon"><b>Kurulum yöneticisi</b><i>görev verir, onaylar</i></div>${br.map(b=>`<div class="an-b" data-an="b:${esc(b)}"><b>${esc(b)}</b><span class="an-c num"></span></div>`).join('')}</div>
   <div class="an-sag"><h4>Devlet kurumları (${kd.length})</h4><div class="an-g">${kd.map(kut).join('')}</div><h4>Partnerler · öneri (${kp.length})</h4><div class="an-g">${kp.map(kut).join('')}</div></div>
   <div class="an-zarf" id="an-zarf" aria-hidden="true"><div class="an-et"><small></small><b></b></div><svg class="an-m" viewBox="0 0 36 48"><circle cx="18" cy="9" r="7" fill="#f2c9a0" stroke="#14201c" stroke-width="1.6"/><path d="M10 8c0-6 16-6 16 0" fill="#14201c"/><rect x="9" y="17" width="18" height="17" rx="5" fill="#e5711f" stroke="#14201c" stroke-width="1.6"/><g class="an-bacak"><path class="b1" d="M14 34v10" stroke="#14201c" stroke-width="3.2" stroke-linecap="round"/><path class="b2" d="M22 34v10" stroke="#14201c" stroke-width="3.2" stroke-linecap="round"/></g><path d="M27 21l6 6" stroke="#e5711f" stroke-width="4" stroke-linecap="round"/><rect x="29" y="23" width="7" height="9" rx="1" fill="#fff" stroke="#14201c" stroke-width="1.3"/></svg></div>
  </div>
  <div class="an-alt"><div class="an-cap" id="an-cap" role="status"></div>
   <div class="an-hat" id="an-hat">${hatlar.map(h=>{ const ids=SABLON.adimlar.filter(a=>a.hat===h.id).map(a=>a.id); return `<button class="an-h" data-act="anatla" data-id="${ids[0]}" data-h="${h.id}"><b>${h.id}</b> ${esc(h.kisa)} <small class="num"></small><i></i></button>`; }).join('')}</div>
   <div class="an-ad" id="an-ad">${hatlar.map(h=>`<div class="an-hr"><b>${h.id} ${esc(h.kisa)}</b><span>${SABLON.adimlar.filter(a=>a.hat===h.id).map(a=>`<button class="an-s" data-act="anatla" data-id="${a.id}" data-an="s:${a.id}" title="${esc(a.ad)}">${a.id}</button>`).join('')}</span></div>`).join('')}</div>
   <div class="an-ctl"><button class="btn sm" data-act="anbasa" aria-label="Başa sar">${ic('chev')}Başa</button><button class="btn pri sm" data-act="anoynat" id="an-oyn">Oynat</button><button class="btn sm" data-act="ansonra">Sonraki adım</button>
    <span class="an-hz">${[1,2,4,8].map(h=>`<button class="chip ${AN.hiz===h?'on':''}" data-act="anhiz" data-id="${h}">×${h}</button>`).join('')}</span>
    <span class="an-gun num" id="an-gun"></span></div></div>
  <p class="uynot">Kurumlar ve evraklar 08-kurumlar ve 05-evrak-madde-tablosu kaynaklarından. Partnerler platformun önerisidir, mevzuattan gelmez. Süreler örnek simülasyon takvimidir.</p></div>`;
}
const anEl=k=>document.querySelector(`[data-an="${CSS.escape?k.replace(/"/g,'\\"'):k}"]`);
function anMerkez(k){ const e=anEl(k), sh=document.getElementById('an-sahne'); if(!e||!sh)return null; const r=e.getBoundingClientRect(), s=sh.getBoundingClientRect(); return {x:r.left-s.left+r.width/2-18,y:r.top-s.top+r.height/2-24}; }
function anCiz(ev,anim){
  const sh=document.getElementById('an-sahne'); if(!sh)return; const s=AN.st;
  const dkEl=document.getElementById('an-dekor'), pr=!!s.perde;
  dkEl.hidden=!pr; sh.hidden=pr; if(pr&&s.kf) anDekor(s.kf,ev&&ev.ms?ev.ms:600,anim);
  document.querySelectorAll('.an [data-an]').forEach(el=>el.classList.remove('hot'));
  Object.keys(ANK).forEach(k=>{ const el=anEl('k:'+k); if(!el)return; const n=s.say[k]||0, t=s.top[k]||0; el.querySelector('.an-c').textContent=n?n:''; el.querySelector('i').style.width=Math.min(100,t*1.1)+'%'; el.classList.toggle('dar',t>=60); });
  if(ev&&ev.a){ [ev.a,ev.b].forEach(k=>{ const el=anEl(k); if(el) el.classList.add('hot'); }); const z=document.getElementById('an-zarf'), A=anMerkez(ev.a), B=anMerkez(ev.b);
    if(z&&A&&B){ z.style.transition='none'; z.style.transform=`translate(${A.x}px,${A.y}px)`; if(anim&&ev.a!==ev.b){ void z.offsetWidth; z.style.transition=`transform ${ev.ms/AN.hiz*.9}ms ease-in-out`; z.style.transform=`translate(${B.x}px,${B.y}px)`; } z.style.opacity=ev.t==='bitti'||ev.t==='kapi'?'0':'1'; z.classList.toggle('yuru',!!anim&&ev.a!==ev.b); z.classList.toggle('sol',B.x<A.x); const kk=ORNEK.kisiler.find(x=>x.birimler.includes(ev.kim)), et=z.querySelector('.an-et'); et.querySelector('b').textContent=ev.evr||''; et.querySelector('small').textContent=ev.kim==='yon'?'Kerem A.':(kk?kk.ad.replace(/^(\S+)\s+(\S)\S*$/,'$1 $2.'):ev.kim); } }
  const cap=document.getElementById('an-cap'); if(cap){ cap.textContent=s.cap; cap.classList.toggle('kapi',!!(ev&&ev.t==='kapi')); }
  const a=anAdim(), A0=SABLON.adimlar.find(x=>x.id===a);
  document.querySelectorAll('#an-hat .an-h').forEach(b=>{ const ids=SABLON.adimlar.filter(x=>x.hat===b.dataset.h).map(x=>x.id), d=ids.filter(x=>s.bitti.has(x)).length; b.querySelector('i').style.width=(100*d/ids.length)+'%'; b.querySelector('small').textContent=d+'/'+ids.length; b.classList.toggle('on',A0&&A0.hat===b.dataset.h); });
  document.querySelectorAll('.an-s').forEach(b=>{ b.classList.toggle('ok',s.bitti.has(b.dataset.id)); b.classList.toggle('on',b.dataset.id===a); });
  anMenuCiz();
  const g=document.getElementById('an-gun'); if(g) g.textContent=`Gün ${s.gun} · ${s.bitti.size}/${SABLON.adimlar.length} adım · ${s.kapi.size}/${SABLON.kapilar.length} kapı`;
  const o=document.getElementById('an-oyn'); if(o) o.textContent=AN.play?'Durdur':(AN.e>=AN.ev.length?'Yeniden':'Oynat');
}
function anAdimla(){ clearTimeout(AN.timer); if(!AN.play||ui.sayfa!=='anim')return;
  if(AN.e>=AN.ev.length){ AN.play=false; AN.st.cap='Kurulum tamam: bölge işletmeye hazır. Kırmızı çerçeveli kurumlar en çok bekletenlerdir.'; anCiz(null); return; }
  const ev=AN.ev[AN.e]; anUygula(ev); AN.e++; anCiz(ev,true); AN.timer=setTimeout(anAdimla,ev.ms/AN.hiz); }
function anAtla(id){ clearTimeout(AN.timer); anSifir(); AN.e=0; const hedef=AN.bas[id]||0; while(AN.e<hedef){ anUygula(AN.ev[AN.e]); AN.e++; } AN.st.cap=`${id} adımından devam: oynat`; anCiz(null); }
function anOlay(act,id){
  if(act==='anoynat'){ if(AN.e>=AN.ev.length){ anSifir(); AN.e=0; } AN.play=!AN.play; anCiz(null); if(AN.play) anAdimla(); return true; }
  if(act==='anbasa'){ AN.play=false; anSifir(); AN.e=0; anCiz(null); return true; }
  if(act==='anhiz'){ AN.hiz=+id; document.querySelectorAll('.an-hz .chip').forEach(c=>c.classList.toggle('on',c.dataset.id===id)); return true; }
  if(act==='anatla'){ anAtla(id); return true; }
  if(act==='ansonra'){ const s=anAdim(), ids=AN.sira, i=ids.indexOf(s); const n=ids[Math.min(ids.length-1,(AN.e>0&&AN.ev[AN.e-1].t==='bitti'||AN.e===0)?i+(AN.e===0?0:1):i+1)]; AN.play=false; anAtla(ids[Math.min(ids.length-1,i+1)]); return true; }
  return false; }
function anSonCiz(){ if(ui.sayfa==='anim') requestAnimationFrame(()=>anCiz(AN.e>0?AN.ev[AN.e-1]:null,false)); }

function anKisiSvg(c){ return `<svg class="an-m" viewBox="0 0 36 48"><circle cx="18" cy="9" r="7" fill="#f2c9a0" stroke="#14201c" stroke-width="1.6"/><path d="M10 8c0-6 16-6 16 0" fill="#14201c"/><rect x="9" y="17" width="18" height="17" rx="5" fill="${c}" stroke="#14201c" stroke-width="1.6"/><path class="b1" d="M14 34v10" stroke="#14201c" stroke-width="3.2" stroke-linecap="round"/><path class="b2" d="M22 34v10" stroke="#14201c" stroke-width="3.2" stroke-linecap="round"/></svg>`; }
function anDekor(kf,ms,anim){
  const D=document.getElementById('an-dekor'), F=document.getElementById('an-fur'), A=document.getElementById('an-act'); if(!D)return;
  const tr=anim?`left ${ms/AN.hiz*.85}ms ease-in-out,top ${ms/AN.hiz*.85}ms ease-in-out`:'none';
  const sig=kf.dk+'|'+(kf.sign||'')+'|'+(kf.desks?kf.desks.map(d=>d[0]).join():'')+'|'+(kf.bin?kf.bin.map(d=>d.id).join():'');
  if(F.dataset.sig!==sig){ F.dataset.sig=sig; D.className='an-dekor '+kf.dk;
    F.innerHTML=kf.dk==='salon'?`<div class="an-door">Giriş</div><div class="an-oval"></div>${kf.sign?`<div class="an-sign">${esc(kf.sign)}</div>`:''}`:(kf.desks||[]).map(d=>`<div class="an-desk" style="left:${d[1]}%;top:${d[2]}%"><span>${esc(d[0])}</span></div>`).join('')+(kf.dk==='kurulum'?'<div class="an-desk mud" style="left:12%;top:30%"><span>Genel müdür</span></div><div class="an-yol"></div>':'<div class="an-desk mud" style="left:50%;top:14%"><span>Genel müdür</span></div>')+(kf.bin||[]).map(n=>`<div class="an-bina ${n.p?'p':''}" style="left:${n.x}%;top:${n.y}%" title="${esc(n.tam)}"><b>${esc(n.ad)}</b></div>`).join(''); }
  document.getElementById('an-tit').textContent=kf.tit||'';
  const ban=document.getElementById('an-ban'); ban.hidden=!kf.ban; ban.textContent=kf.ban||'';
  const mk=(cls,id,html)=>{ let el=A.querySelector(`[data-ak="${id}"]`); if(!el){ el=document.createElement('div'); el.className=cls; el.dataset.ak=id; el.innerHTML=html; el.style.transition='none'; A.appendChild(el); } return el; };
  const ids=new Set();
  (kf.a||[]).forEach(o=>{ ids.add(o.id); const yeni=!A.querySelector(`[data-ak="${o.id}"]`); const el=mk('an-ak',o.id,`${anKisiSvg(o.c)}<small></small><span class="an-say"></span>`);
    const x0=parseFloat(el.style.left)||0; el.style.transition=yeni||!anim?'none':tr; el.style.left=o.x+'%'; el.style.top=o.y+'%';
    el.querySelector('small').textContent=o.ad||''; const sy=el.querySelector('.an-say'); sy.textContent=o.say||''; sy.hidden=!o.say;
    const m=el.querySelector('.an-m'); m.style.transform=(o.x<x0)?'scaleX(-1)':''; el.classList.toggle('yuru',!!anim&&!yeni&&Math.abs(o.x-x0)+0>0.5);
    if(anim) setTimeout(()=>el.classList.remove('yuru'),ms/AN.hiz); });
  (kf.e||[]).forEach(o=>{ ids.add(o.id); const yeni=!A.querySelector(`[data-ak="${o.id}"]`); const el=mk('an-ev',o.id,`${ic('file')}<b></b>`); el.style.transition=yeni||!anim?'none':tr; el.style.left=o.x+'%'; el.style.top=o.y+'%'; el.querySelector('b').textContent=o.ad; });
  A.querySelectorAll('[data-ak]').forEach(el=>{ if(!ids.has(el.dataset.ak)) el.remove(); });
}

function anMenuHat(h,nav){
  const st=AN.st, ids=SABLON.adimlar.filter(a=>a.hat===h.id), cur=anAdim(), A0=SABLON.adimlar.find(x=>x.id===cur), aktif=A0&&A0.hat===h.id, d=ids.filter(a=>st.bitti.has(a.id)).length;
  const hd=`<button class="nav ${aktif?'on':''}" data-act="anatla" data-id="${ids[0]?ids[0].id:''}">${ic(h.ikon)}<span class="t"><span class="k">${h.id}</span> ${esc(h.kisa)}</span><span class="c num">${d}/${ids.length}</span></button>`;
  return hd+(aktif?`<div class="an-ms">${ids.map(a=>`<button class="an-st ${st.bitti.has(a.id)?'ok':''} ${a.id===cur&&!st.bitti.has(a.id)?'on':''}" data-act="anatla" data-id="${a.id}" title="${esc(a.ad)}"><span class="k">${a.id}</span><span>${esc(a.ad)}</span></button>`).join('')}</div>`:'');
}
function anMenuCiz(){ const sd=document.getElementById('side'); if(!sd||ui.sayfa!=='anim')return; sd.innerHTML=menuHtml(); const o=sd.querySelector('.an-st.on'); if(o&&o.scrollIntoView) o.scrollIntoView({block:'nearest'}); }
