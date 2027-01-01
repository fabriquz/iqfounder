/* ---------- Deneme: örnek bilgiyle adım sınama ve kurulumu sıfırlama (deneme, 2027-01-01) ----------
   fabriq: "demo verileri sıfırla, her adıma örnek veriyle doldur bölümü koy, her adımı test etmek istiyorum".
   Örnek, evrak akışının kendi duraklarını ve adım motorunu kullanır (S.ev, M.bas/bel/gonder/onay, M.kanit/gec); ayrı yol yok.
   İşaret: S.dn[id]=1 örnekle ilerleyen adım/onay noktası; S.ev['id:i'].dn örnekle dolan alanlar, .dnB örnek belge;
   S.kunye[x].dn örnek künye; parsel.dn örnek parsel; S.dnDevir örnek devir sayısı.
   Örnek varken: kurulum dosyası mühürlenmez, IQIndustry'ye örnek onay noktası ve devir gitmez (dosya.js, iqstate.js). */
Object.assign(IC,{flask:'M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10'});
const dnVar=id=>!!(S.dn&&S.dn[id]);
const dnListe=()=>Object.keys(S.dn||{}).filter(id=>dugum(id));
function dnIsaret(id){ if(!S.dn) S.dn={}; S.dn[id]=1; }
const dnKim=u=>'Örnek · '+kimAd(u);
const dnEtiket=id=>dnVar(id)?`<span class="dn-tg sm" title="Örnek bilgiyle ilerledi">ÖRNEK</span>`:'';
const dnEv=(id,i)=>{ const x=S.ev&&S.ev[ekKey(id,i)]; return !!(x&&((x.dn&&x.dn.length)||x.dnB)); };
const dnAlanVar=(id,i,l)=>{ const x=S.ev&&S.ev[ekKey(id,i)]; return !!(x&&x.dn&&x.dn.includes(l)); };
const dnKunyeVar=k=>!!(S.kunye&&S.kunye[k]&&S.kunye[k].dn);

/* Örnek değer: açıkça örnek; kurum adı adımın gerçek muhatabı; uydurma madde ya da sayı yok */
function dnDeger(a,l){ const s=l.toLocaleLowerCase('tr'), mu=ekMuhatap(a);
  if(/tarih/.test(s)) return 'Örnek: '+tarih(bugun());
  if(/bölge adı|bölgenin adı/.test(s)) return 'Örnek Sanayi Bölgesi';
  if(/kurum|makam|muhatap|önerici|başvurulan/.test(s)&&mu) return 'Örnek: '+mu;
  return 'Örnek: '+l.replace(/\s*\([^)]*\)\s*/g,' ').trim(); }
const DN_KUNYE={kurucu:'Örnek Kurucu Heyeti',bolge:'Örnek Sanayi Bölgesi'};
function dnKunye(){ ekDepo(); Object.keys(DN_KUNYE).forEach(k=>{ const varsay=k==='kurucu'?ORNEK.kurucu:ORNEK.kurulum.ad; if(ekBos(varsay)&&!S.kunye[k]) S.kunye[k]={v:DN_KUNYE[k],kay:'Örnek veri',dn:1}; }); }
function dnAlanDoldur(a,i){ const x=ekYaz(a,i); x.dn=x.dn||[]; let n=0;
  ekIcerik(a,i).forEach(l=>{ const cur=x.alan[l]!=null?x.alan[l]:(S.kunye[ekNorm(l)]||{}).v; if(ekBos(cur)){ x.alan[l]=dnDeger(a,l); if(!x.dn.includes(l)) x.dn.push(l); n++; } });
  return n; }
/* Arazi adımlarında parsel listesi boşsa örnek parseller gelir (örnek işaretli) */
function dnParsel(a){ if(a.hat!=='B'&&!['vaat','tapu','hazine'].includes(a.ozel)) return; if(S.parsel.length) return;
  S.parsel=JSON.parse(JSON.stringify(ORNEK.dnParsel||[])).map(p=>Object.assign(p,{dn:1})); S.dnParselAdim=a.id; }
function dnOzel(a){ if(a.ozel==='vaat') S.parsel.forEach(p=>{ if(p.d==='pazarlik'){ p.d='vaat'; p.dn=1; } });
  if(a.ozel==='devir'&&!Number.isInteger(S.devirParsel)){ S.devirParsel=S.parsel.length; S.dnDevir=1; } }

/* Örnekle doldur: düzenle bilgileri ve künye dolar; durak ilerlemez (duraklar elle denenir) */
function dnDoldur(a,t){ ekDepo(); const st=S.adim[a.id]; if(st.d==='acik') M.bas(a.id,t);
  dnKunye(); dnParsel(a); let n=0;
  a.belgeler.forEach((_,i)=>{ const x=ekYaz(a,i); if(x.k>1||x.imza==='bek') return; n+=dnAlanDoldur(a,i); if(x.k<1){ x.k=1; x.ornek=t; } });
  dnIsaret(a.id); kayit(t,'Örnek',`${a.id}: örnek bilgiyle dolduruldu (${n} alan)`,a.id); return n; }

/* Örnek belge: A4 görüntü, "ÖRNEK" filigranlı, geçersiz ibaresiyle */
function dnResim(bas,alt,satir){ const W=827,H=1170,c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d');
  g.fillStyle='#fff'; g.fillRect(0,0,W,H); g.strokeStyle='#9aa9c9'; g.lineWidth=3; g.setLineDash([14,8]); g.strokeRect(30,30,W-60,H-60); g.setLineDash([]);
  g.fillStyle='#0c2a44'; g.font='700 30px Inter,Arial,sans-serif'; g.fillText('ÖRNEK BELGE',70,110);
  g.font='600 24px Inter,Arial,sans-serif'; const sar=(tx,y,lh,mx)=>{ const w=String(tx).split(' '); let l=''; w.forEach(s=>{ if(g.measureText(l+s).width>mx){ g.fillText(l,70,y); y+=lh; l=''; } l+=s+' '; }); g.fillText(l,70,y); return y+lh; };
  let y=sar(bas,170,34,W-140); g.font='20px Inter,Arial,sans-serif'; g.fillStyle='#46627a'; y=sar(alt,y+6,28,W-140);
  g.strokeStyle='#c5dcec'; g.lineWidth=2; g.beginPath(); g.moveTo(70,y+6); g.lineTo(W-70,y+6); g.stroke();
  g.fillStyle='#0c2a44'; g.font='19px Inter,Arial,sans-serif'; y+=50; (satir||[]).forEach(s=>{ y=sar(s,y,30,W-140); });
  for(let k=0;k<8;k++){ g.fillStyle='#e3e8f3'; g.fillRect(70,y+20+k*34,W-140-(k%3)*90,10); }
  g.save(); g.translate(W/2,H/2+60); g.rotate(-Math.PI/5); g.fillStyle='rgba(107,122,160,.22)'; g.font='900 150px Inter,Arial,sans-serif'; g.textAlign='center'; g.fillText('ÖRNEK',0,0); g.restore();
  g.fillStyle='#6b7aa0'; g.font='italic 17px Inter,Arial,sans-serif'; g.fillText('Bu belge platformun deneme özelliğiyle üretildi; hukuken geçersizdir.',70,H-70);
  const d=c.toDataURL('image/png'), b=atob(d.split(',')[1]), u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; }
function dnBelgeKoy(key,v,u,ad){ const blob=new Blob([u],{type:'image/png'}); Object.assign(v,{dosya:ad,tur:'image/png',boyut:u.length,iz:SHA256(u),dn:1}); delete DS_IMG[key];
  try{ DEPO.koy(key,{blob,ad,tur:'image/png',boyut:u.length,iz:v.iz}); }catch(e){} }
function dnBelge(a,i,t){ const st=S.adim[a.id]; if(st.bel[i]) delete st.bel[i]; M.bel(a.id,t,i); const v=st.bel[i]; if(!v) return false;
  const c=ekCins(a,i), u=dnResim(a.belgeler[i],`${no(a.id)} · ${a.ad}`,[`Kurum: ${ekMuhatap(a)||'—'}`,`Tarih: ${tarih(t)}`,c==='ic'?'İmzalı kopya (örnek)':'Kurumdan gelen evrak (örnek)']);
  dnBelgeKoy(dsKey(a.id,i),v,u,`${a.id}-${i+1}-ornek.png`); ekYaz(a,i).dnB=1; return true; }

/* Bir evrakı bir durak ilerletir (evrak akışıyla aynı sıra ve kayıtlar; kayıtta "Örnek") */
function dnDurak(a,i,t){ const x=ekYaz(a,i), c=ekCins(a,i), yur=birimKisi(a.birim), ad=`“${a.belgeler[i]}”`;
  if(x.k===0){ x.k=1; x.ornek=t; return true; }
  if(x.k===1){ if(x.imza!=='bek'){ dnKunye(); dnAlanDoldur(a,i); x.imza='bek'; kayit(t,dnKim(yur),`${a.id}: ${ad} düzenlendi, imzaya gönderildi`,a.id); return true; }
    x.imza=t; x.k=2; kayit(t,dnKim(YON),`${a.id}: ${ad} imzalandı`,a.id); return true; }
  if(x.k===2){ if(c!=='ic'&&!x.ver){ x.ver=t; kayit(t,dnKim(yur),`${a.id}: ${ad} ${ekMuhatap(a)} kurumuna verildi`,a.id); return true; }
    if(!dnBelge(a,i,t)) return false; x.k=3; x.gel=t; kayit(t,dnKim(yur),`${a.id}: ${ad} ${c==='ic'?'imzalı kopyası':'gelen evrak'} yüklendi, onaya geldi`,a.id); return true; }
  if(x.k===3){ x.k=4; x.onay=t; kayit(t,dnKim(YON),`${a.id}: ${ad} onaylandı`,a.id); return true; }
  if(x.k===4){ x.k=5; x.dosya={t,no:`${a.id}-${i+1}`}; kayit(t,dnKim(yur),`${a.id}: ${ad} kurulum dosyasına kondu`,a.id); return true; }
  return false; }
/* Adımı bir tık ilerletir; false: ilerleyemedi ya da bitti */
function dnAdimTik(a,t){ const st=S.adim[a.id]; if(bitti(a.id)) return false; dnIsaret(a.id);
  if(st.d==='acik'){ M.bas(a.id,t); dnParsel(a); return st.d==='devam'; }
  if(!a.belgeler.length){ if(st.d==='devam'){ dnOzel(a); if(eksik(a.id).length){ ui.dnMsg=' Eksik: '+eksik(a.id).join(', ')+'.'; return false; } M.gonder(a.id,t); return true; }
    if(st.d==='onayda'){ ui.dnMsg=acilanMetin(M.onay(a.id,t)); return true; } return false; }
  let ok=false; a.belgeler.forEach((_,i)=>{ if(dnDurak(a,i,t)) ok=true; });
  if(!ok&&a.belgeler.every((_,i)=>ekDurum(a,i).k>=5)){ dnOzel(a); ui.dnMsg=ekBitir(a,t); return bitti(a.id); }
  return ok; }
function dnKapiTik(k,t){ const st=S.kapi[k.id]; dnIsaret(k.id);
  if(st.d==='hazir'){ M.kanit(k.id,t); const u=dnResim(k.kanit,`${no(k.id)} · ${k.ad}`,[`Makam: ${k.makam||'—'}`,`Tarih: ${tarih(t)}`,'Kanıt belgesi (örnek)']); dnBelgeKoy(dsKey(k.id,'k'),st,u,`${k.id}-kanit-ornek.png`); return true; }
  if(st.d==='onay_bekliyor'){ ui.dnMsg=acilanMetin(M.gec(k.id,t)); return true; }
  return false; }
function dnBitir(id,t){ let n=0; if(KAPI[id]){ while(!bitti(id)&&n++<4&&dnKapiTik(KAPI[id],t)); return; } while(!bitti(id)&&n++<40&&dnAdimTik(ADIM[id],t)); }

/* Kilitli adım: bitmemiş bütün önkoşulları (zincir) örnekle tamamlar */
function dnAtalar(id){ const out=new Set(); (function g(n){ dugum(n).onkosul.forEach(p=>{ if(!bitti(p)&&!out.has(p)){ out.add(p); g(p); } }); })(id); return out; }
function dnZincir(id,t){ const A=dnAtalar(id), ac=['acik','devam','onayda','hazir','onay_bekliyor']; let n=0, ilerle=true;
  while(ilerle&&n++<200){ ilerle=false; for(const x of A){ if(bitti(x)) continue; const d=ADIM[x]?S.adim[x].d:S.kapi[x].d; if(ac.includes(d)){ dnBitir(x,t); if(bitti(x)) ilerle=true; } } }
  return [...A].filter(x=>!bitti(x)); }

/* Geri alma: adım (ve ondan sonra örnekle ilerleyenler) başa döner; gerçek kayda dokunulmaz */
function dnSifirDugum(id){ if(ADIM[id]){ S.adim[id]={d:'kilitli',bel:{}}; Object.keys(S.ev||{}).forEach(k=>{ if(k.split(':')[0]===id) delete S.ev[k]; }); } else if(KAPI[id]) S.kapi[id]={d:'kapali'}; if(S.dn) delete S.dn[id]; }
function dnKilitle(){ let d=true; while(d){ d=false;
  SABLON.adimlar.forEach(a=>{ const st=S.adim[a.id]; if(st.d==='acik'&&!a.onkosul.every(bitti)){ st.d='kilitli'; d=true; } });
  SABLON.kapilar.forEach(k=>{ const st=S.kapi[k.id]; if(st.d==='hazir'&&!k.onkosul.every(bitti)){ st.d='kapali'; d=true; } }); } }
function dnArtik(){ // örnek kalmadıysa örnek künye, parsel ve devir sayısı da kalkar
  if(S.dnParselAdim&&!dnVar(S.dnParselAdim)){ S.parsel=S.parsel.filter(p=>!p.dn); delete S.dnParselAdim; }
  if(S.dnDevir&&!dnVar('G6')){ delete S.devirParsel; delete S.dnDevir; }
  if(!dnListe().length&&S.kunye) Object.keys(S.kunye).forEach(k=>{ if(S.kunye[k].dn) delete S.kunye[k]; }); }
function dnKaldir(id,t){ const L=new Set([id]); let d=true;
  while(d){ d=false; [...L].forEach(x=>(ACAR[x]||[]).forEach(y=>{ if(!L.has(y)&&dnVar(y)){ L.add(y); d=true; } })); }
  const engel=[...new Set([...L].flatMap(x=>ACAR[x]||[]))].filter(y=>!L.has(y)&&(ADIM[y]?['devam','onayda','tamam'].includes(S.adim[y].d):['onay_bekliyor','gecildi'].includes(S.kapi[y].d)));
  if(engel.length) return `Geri alınamadı: sonraki ${engel.join(', ')} gerçek bilgiyle ilerlemiş.`;
  L.forEach(dnSifirDugum); dnKilitle(); dnArtik(); kayit(t,'Örnek',`${id}: örnekler kaldırıldı${L.size>1?' (sonra gelen '+(L.size-1)+' örnek adımla birlikte)':''}`,id); degerlendir(t);
  return L.size>1?`Örnekler kaldırıldı. Sonra gelen ${L.size-1} örnek adım da başa döndü.`:'Örnekler kaldırıldı, adım başa döndü.'; }
function dnTemizle(t){ const L=dnListe(); L.forEach(dnSifirDugum); S.dn={}; dnKilitle(); dnArtik(); S.parsel=S.parsel.filter(p=>!p.dn);
  Object.values(S.ev||{}).forEach(x=>{ delete x.dn; delete x.dnB; }); kayit(t,'Örnek',`Bütün örnekler temizlendi (${L.length} adım ve onay noktası)`,''); degerlendir(t); return L.length; }

/* Kurulumu sıfırla: boş başlangıç. Şablon, dil, ülke, uyarlama, menü ve kişiler kalır. */
function dnDepoSil(){ try{ const q=indexedDB.open('iqf-depo',1); q.onupgradeneeded=()=>{ try{ q.result.createObjectStore('d'); }catch(e){} };
  q.onsuccess=()=>{ try{ const c=q.result.transaction('d','readwrite').objectStore('d').openCursor(); c.onsuccess=()=>{ const r=c.result; if(!r) return; if(String(r.key).startsWith(ANAHTAR+'|')) r.delete(); r.continue(); }; }catch(e){} }; }catch(e){} }
function dnSifirla(){ S=yeniDurum(); const t=bugun(); kayit(t,kimAd(YON),`Kurulum sıfırlandı, boş başlangıç. Şablon ${SABLON.surum}`,''); degerlendir(t);
  dnDepoSil(); Object.keys(DS_IMG).forEach(k=>delete DS_IMG[k]); try{ sessionStorage.removeItem('iq-smx'); }catch(e){}
  ui.acik=null; ui.ed=null; ui.evrak=null; ui.dnOnay=false; }
/* Bir kerelik: bu sürüm ilk açılışta eski örnek senaryo kaydını temizler (her ülke kaydı için ayrı) */
function dnIlkTemizlik(){ try{ const m=ANAHTAR+'|bos1'; if(localStorage.getItem(m)) return; localStorage.removeItem(ANAHTAR); localStorage.setItem(m,'1'); dnDepoSil(); }catch(e){} }

/* ---------- Görünüm ---------- */
function dnSerit(id){ const n=dugum(id); if(!n) return ''; const kapi=!!KAPI[id], d=kapi?S.kapi[id].d:S.adim[id].d, bit=bitti(id), oy=ui.dnOyna;
  if(d==='atlandi'||(bit&&!dnVar(id))) return '';
  const B=(act,ik,tx,pri,dis)=>`<button class="btn sm ${pri?'dn-p':''}" data-act="${act}" data-id="${id}" ${dis||oy?'disabled':''}>${ic(ik)}${tx}</button>`;
  const kil=kapi?d==='kapali':d==='kilitli', ev=!kapi&&n.belgeler.length>0, ne=kapi?'onay noktası':'adım';
  let yaz, bt='';
  if(oy===id) yaz='<b>Örnekle yürütülüyor</b>Duraklar sırayla ilerliyor.';
  else if(kil){ const bek=[...new Set(n.onkosul.filter(x=>!bitti(x)))]; yaz=`<b>Bu ${ne} kilitli</b>Önce ${bek.map(x=>esc(no(x))).join(', ')} bitmeli.`; bt=B('dnzincir','play','Önceki adımları örnekle tamamla',1); }
  else if(bit) yaz=`<b>Örnek bilgiyle tamamlandı</b>Kaldırırsanız ${ne} başa döner.`;
  else { yaz=`<b>Bu ${ne==='adım'?'adımı':'onay noktasını'} örnek bilgilerle deneyin</b>Örnek bilgiler “ÖRNEK” damgası taşır, gerçek kayda ve kurulum dosyasının mührüne karışmaz.`;
    bt=(ev?B('dndoldur','pen','Örnekle doldur',1):'')+B('dngotur','play','Sonuna kadar götür',!ev); }
  bt+=B('dnkaldir','undo','Örnekleri kaldır',0,!dnVar(id));
  return `<div class="dn ${kil?'kil':''} ${oy===id?'oy':''}" data-nono><span class="dn-tg">${ic('flask')}DENEME</span><div class="dn-tx">${yaz}</div><div class="dn-b">${bt}</div></div>`; }
function dnBant(){ const L=dnListe(); if(!L.length) return '';
  return `<div class="dn-bant" data-nono><span class="dn-tg">ÖRNEK</span><span>Bu kurulumda örnek bilgi var · <b class="num">${L.length}</b> adım ve onay noktası</span><span style="flex:1"></span><button class="btn sm" data-act="dntemizle">${ic('undo')}Hepsini temizle</button>${onaylar(ben())?`<button class="link" data-act="sayfa" data-id="deneme">Deneme ve sıfırlama</button>`:''}</div>`; }
function denemeSayfa(){ const u=ben(), L=dnListe(), yet=onaylar(u);
  const say=(ik,t,v)=>`<div class="dn-say">${ic(ik)}<b class="num">${v}</b><small>${t}</small></div>`;
  const tam=SABLON.adimlar.filter(a=>S.adim[a.id].d==='tamam').length, ev=Object.keys(S.ev||{}).length, bel=SABLON.adimlar.reduce((s,a)=>s+Object.keys(S.adim[a.id].bel).length,0);
  return `<div class="page-h"><span class="ico">${ic('flask')}</span><div><h1>Deneme ve sıfırlama</h1><p>Adımları örnek bilgiyle deneyin; kurulumu boş başlangıca döndürün</p></div></div>
    <div class="dn-say-s">${say('check','tamamlanan adım',tam)}${say('file','yüklenen evrak',bel)}${say('pen','evrak akışı kaydı',ev)}${say('flask','örnekli adım ve onay noktası',L.length)}</div>
    <div class="dn-kart"><h3>${ic('flask')}Örnekler</h3><p>Her adımın içinde, 5 durağın üstünde <b>Deneme</b> şeridi var: Örnekle doldur, Sonuna kadar götür, Örnekleri kaldır. Kilitli adımda önceki adımlar örnekle tamamlanır.</p>
      ${L.length?`<div class="refs" style="margin:var(--s-2) 0">${L.map(x=>ref(x)).join('')}</div>`:'<p class="why">Şu an örnek bilgi yok.</p>'}
      <div class="acts"><button class="btn" data-act="dntemizle" ${L.length?'':'disabled'}>${ic('undo')}Bütün örnekleri temizle</button><button class="btn" data-act="git" data-id="A1">${ic('chev')}İlk adıma git</button></div></div>
    <div class="dn-kart sf"><h3>${ic('reset')}Kurulumu sıfırla</h3>
      <div class="dn-iki"><div><div class="lab">Silinir</div><ul><li>Adım ve onay noktası ilerlemesi</li><li>Evrak akışı kayıtları ve Bölge künyesi</li><li>Yüklenen evraklar (tarayıcı deposu)</li><li>Kayıt defteri, para hareketleri, parsel listesi</li><li>Kurulum dosyası sürümleri, simülasyonda kalınan yer</li></ul></div>
        <div><div class="lab">Kalır</div><ul><li>Adım ve evrak şablonu, mevzuat, kurumlar</li><li>Dil, ülke ve renk, ülke uyarlaması, menü</li><li>Kişiler ve roller</li></ul></div></div>
      ${yet?`<label class="dn-onay"><input type="checkbox" data-act="dnonay" ${ui.dnOnay?'checked':''}> Bu kurulumun bütün kayıtlarının silineceğini anladım. Geri alınamaz.</label>
      <div class="acts"><button class="btn dn-sil" data-act="dnsifirla" ${ui.dnOnay?'':'disabled'}>${ic('reset')}Kurulumu sıfırla</button></div>`:rolKilit(YON,'Kurulumu yalnız kurucu yöneticisi sıfırlar.')}</div>`; }

/* ---------- İşlemler ---------- */
function dnOynat(id){ const t=bugun(); ui.dnOyna=id; ui.dnMsg=''; if(ADIM[id]) ui.acik=id; let n=0;
  const adim=()=>{ let ok=false; try{ ok=KAPI[id]?dnKapiTik(KAPI[id],t):dnAdimTik(ADIM[id],t); }catch(e){ ok=false; }
    sakla(); if(ok&&!bitti(id)&&n++<40){ ciz(); return setTimeout(adim,650); }
    ui.dnOyna=null; const m=ui.dnMsg||''; ui.dnMsg=''; 
    toast(bitti(id)?`${id} örnekle tamamlandı.`+m:`${id} durdu.`+m); }; // metindeki iç kimlik ekranda sıra numarasına çevrilir (cevir)
  ciz(); setTimeout(adim,450); }
function dnTik(act,id,b){ const t=bugun();
  if(act==='dnonay'){ ui.dnOnay=!!b.checked; return ciz(); }
  if(act==='dnsifirla'){ if(!onaylar(ben())||!ui.dnOnay) return; dnSifirla(); sakla(); return toast('Kurulum sıfırlandı. Yalnız ilk adım açık.'); }
  if(ui.dnOyna) return;
  if(act==='dntemizle'){ const n=dnTemizle(t); sakla(); return toast(n?`Bütün örnekler temizlendi (${n}).`:'Örnek bilgi yoktu.'); }
  const n=dugum(id); if(!n) return;
  if(act==='dndoldur'){ const k=dnDoldur(ADIM[id],t); sakla(); ui.acik=id; return toast(`Örnek bilgiler dolduruldu (${k} alan). Durakları sırayla deneyin.`); }
  if(act==='dngotur') return dnOynat(id);
  if(act==='dnzincir'){ const kalan=dnZincir(id,t); sakla(); if(ADIM[id]) ui.acik=id; const acik=ADIM[id]?S.adim[id].d!=='kilitli':S.kapi[id].d!=='kapali';
    return toast(acik?`Önceki adımlar örnekle tamamlandı. ${id} açıldı.`:`Tamamlanamadı: ${kalan.join(', ')}.`); }
  if(act==='dnkaldir'){ const m=dnKaldir(id,t); sakla(); return toast(m); }
}
/* Düzenle penceresinde elle değiştirilen alan artık örnek değildir */
document.addEventListener('input',e=>{ const f=e.target.dataset&&e.target.dataset.ekf; if(!f||!ui.ed) return; const a=ADIM[ui.ed.id]; if(!a) return;
  if(f.startsWith('a:')){ const x=S.ev&&S.ev[ekKey(a.id,ui.ed.i)]; if(x&&x.dn){ x.dn=x.dn.filter(l=>l!==f.slice(2)); const r=e.target.closest('.ek-f'); if(r){ r.classList.remove('dn-f'); const c=r.querySelector('.dn-tg'); if(c) c.remove(); } } }
  else if(f.startsWith('k:')&&S.kunye&&S.kunye[f.slice(2)]) delete S.kunye[f.slice(2)].dn; });

(function(){ const s=document.createElement('style'); s.textContent=`
.dn{display:flex;align-items:center;gap:var(--s-3);margin:0 0 var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r-m,12px);border:1.5px dashed #9aa9c9;background:repeating-linear-gradient(135deg,rgba(154,169,201,.10) 0 10px,rgba(154,169,201,.03) 10px 20px)}
.dn.kil{border-style:solid}.dn.oy{border-color:#c9d3ea;box-shadow:0 0 0 3px rgba(154,169,201,.18)}
.dn-tg{display:inline-flex;align-items:center;gap:5px;flex:none;font-weight:700;font-size:var(--fs-1);letter-spacing:.08em;color:#0a1e33;background:#c9d3ea;border-radius:5px;padding:2px 7px;line-height:1.5}
.dn-tg svg.i{width:14px;height:14px;color:#0a1e33}.dn-tg.sm{font-size:10px;padding:0 5px;margin-left:6px;vertical-align:middle}
.dn-tx{flex:1;min-width:0;font-size:var(--fs-2);color:var(--ink-2,#c9d3ea);line-height:1.35}.dn-tx b{display:block;color:var(--ink,#fff);font-size:var(--fs-3)}
.dn-b{display:flex;gap:var(--s-2);flex-wrap:wrap;justify-content:flex-end}
.dn-b .btn{border-color:#9aa9c9;background:transparent}.dn-b .btn.dn-p{background:#c9d3ea;border-color:#c9d3ea;color:#0a1e33}.dn-b .btn.dn-p svg.i{color:#0a1e33}
.dn-b .btn[disabled]{opacity:.45;cursor:default}
.dn-bant{display:flex;align-items:center;gap:var(--s-3);margin:0 0 var(--s-3);padding:6px var(--s-3);border-radius:var(--r-s);border:1.5px dashed #9aa9c9;background:repeating-linear-gradient(135deg,rgba(154,169,201,.10) 0 10px,rgba(154,169,201,.03) 10px 20px);font-size:var(--fs-2)}
.dn-bant .btn{border-color:#9aa9c9;background:transparent}
.ek-f.dn-f{border:1.5px dashed #9aa9c9 !important;background:repeating-linear-gradient(135deg,rgba(154,169,201,.10) 0 10px,rgba(154,169,201,.03) 10px 20px) !important}
.ek-f b .dn-tg{display:inline-flex !important;width:auto !important;margin-left:6px;font-size:10px;padding:0 5px;vertical-align:middle}
.a4 .dnv mark{background:rgba(154,169,201,.35) !important;border-bottom:1.5px dashed #6b7aa0}
.ek-n .dn-tg{font-size:10px;padding:0 5px}
.dn-say-s{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--s-3);margin-bottom:var(--s-3)}
.dn-say{display:flex;flex-direction:column;gap:2px;padding:var(--s-3);border:1px solid var(--line);border-radius:var(--r-m,12px);background:var(--surface)}.dn-say svg.i{width:var(--ic-3);height:var(--ic-3);color:#9aa9c9}.dn-say b{font-size:22px}.dn-say small{color:var(--ink-3,#8fb0c8)}
.dn-kart{padding:var(--s-3) var(--s-4,20px);border:1px solid var(--line);border-radius:var(--r-m,12px);background:var(--surface);margin-bottom:var(--s-3)}
.dn-kart h3{display:flex;align-items:center;gap:var(--s-2);margin:0 0 var(--s-2);font-size:var(--fs-4,16px)}.dn-kart h3 svg.i{color:#9aa9c9}.dn-kart p{margin:0 0 var(--s-2);font-size:var(--fs-2)}
.dn-kart.sf{border-color:rgba(229,72,77,.45)}.dn-kart.sf h3 svg.i{color:#e5484d}
.dn-iki{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-3);font-size:var(--fs-2)}.dn-iki ul{margin:4px 0 var(--s-2);padding-left:18px}.dn-iki li{margin:2px 0}
.dn-onay{display:flex;gap:var(--s-2);align-items:center;font-size:var(--fs-2);margin:var(--s-2) 0}
.btn.dn-sil{background:#e5484d;border-color:#e5484d;color:#fff}.btn.dn-sil svg.i{color:#fff}.btn.dn-sil[disabled]{opacity:.45}
`; document.head.appendChild(s); })();
