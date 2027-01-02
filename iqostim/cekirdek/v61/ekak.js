/* ---------- Evrak akışı (deneme, 2027-01-01) ----------
   fabriq: her evrak için düzenleme; platform onaylara ve verilere göre bilgileri girip evrakı kendisi düzenler.
   Adım açılınca ana akış: Örnek → Düzenle → Takip → Onay → Kurulum dosyası. Renkler sabit: kırmızı yapılacak, sarı dikkat (sürüyor/bekliyor), yeşil bitti.
   Evrakın cinsi durağın işini değiştirir: iç evrak (karar, tutanak, tablo) · kuruma giden (başvuru, yazı, sözleşme) · kurumdan gelen (tapu, görüş, karar, plan, rapor).
   Korunan: iç kimlikler, #adim/<id> adresi, S.adim[id].bel (yüklenen evrak yine oraya yazılır; kurulum dosyası ve Evrak sayfası aynen okur), adım motoru (M.bas/bel/gonder/onay).
   Yeni kayıt: S.ev['<adım>:<sıra>'] = {k:durak 0-5, ornek, imza, ver, alan:{}, dosya}; S.kunye = bir kez girilen bilgiler (Bölge künyesi çekirdeği).
   Eski kayıtlarda S.ev yoksa durum adımdan türetilir: biten adımın evrakı dosyada, yüklenmiş evrak onayda, diğerleri yapılacak. */
Object.assign(IC,{db:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z'});
const EKD=[['eye','Örnek'],['pen','Düzenle'],['route','Takip'],['stamp','Onay'],['folder','Kurulum dosyası']];
const ekKey=(id,i)=>id+':'+i;
const ekYil=()=>bugun().slice(0,4);
function ekDepo(){ if(!S.ev) S.ev={}; if(!S.kunye) S.kunye={}; }
/* Evrakın cinsi: iç / giden / gelen */
function ekCins(a,i){ const ad=a.belgeler[i], s=ad.toLocaleLowerCase('tr'), tur=evrakTur(ad);
  if(/cumhurbaşkanı|hükümet|bakanlar kurulu|hokim|kengash|kengaş|tapu|senet|kadastro|görüş|teknik şart|tescil|sicil|ruhsat|izin belgesi|sertifika|uzmanlık|ekspertiz|onaylı|tasdik/.test(s)||tur==='belge') return 'gelen';
  if(tur==='karar'||tur==='tutanak'||tur==='tablo') return 'ic';
  if(tur==='cizim'||tur==='rapor') return 'gelen';
  return 'giden'; }
const EKCINS={ic:['home','İç evrak'],giden:['out','Kuruma giden'],gelen:['in','Kurumdan gelen']};
/* Durum: kayıt varsa o, yoksa adımdan türet (eski kayıt bozulmaz) */
function ekDurum(a,i){ ekDepo(); const v=S.ev[ekKey(a.id,i)]; if(v) return v; const st=S.adim[a.id];
  if(st.d==='tamam'||st.d==='atlandi') return {k:5,tur:1}; if(st.bel[i]) return {k:3,tur:1}; return {k:0,tur:1}; }
function ekYaz(a,i){ ekDepo(); const k=ekKey(a.id,i); if(!S.ev[k]||S.ev[k].tur){ const d=ekDurum(a,i); S.ev[k]={k:d.k,alan:{}}; } return S.ev[k]; }
const ekMuhatap=a=>{ const m=a.muhatap||''; return (/[:·→;]/.test(m)?m.split(/[·;]/)[0].replace(/^[^:]*:\s*/,''):m.split(',')[0]).trim(); };
/* Durak rengi: y yeşil (bitti), s sarı (şu an / bekliyor), k kırmızı (yapılacak) */
const ekRenk=(k,j)=>j<k?'y':j===k?'s':'k';
/* Satırdaki alt durum ve sıradaki iş cümlesi */
function ekIs(a,i,v){ const ad=`«${a.belgeler[i]}»`, c=ekCins(a,i), mu=ekMuhatap(a)||'ilgili kurum';
  if(v.k===0) return {ne:`${ad} örneğini aç, içinde ne olması gerektiğini gör.`,kim:'yur'};
  if(v.k===1) return v.imza==='bek'?{ne:`${ad} ${YON.ad} imzalasın.`,kim:'onay'}:{ne:c==='gelen'?`${ad} için ${mu} başvuru yazısını düzenle.`:`${ad} evrakını düzenle.`,kim:'yur'};
  if(v.k===2){ if(c==='ic') return {ne:`${ad} imzalı kopyasını yükle.`,kim:'yur'};
    return v.ver?{ne:c==='gelen'?`${mu} ${ad} evrakını verince yükle.`:`${mu} cevabını yükle.`,kim:'yur'}:{ne:`${ad} ${c==='gelen'?'başvurusunu':'evrakını'} ${mu} kurumuna götür, verildiğini kaydet.`,kim:'yur'}; }
  if(v.k===3) return {ne:`${ad} ${YON.ad} onaylasın.`,kim:'onay'};
  if(v.k===4) return {ne:`${ad} kurulum dosyasına koy.`,kim:'yur'};
  return {ne:'',kim:''}; }
const ekGun=t=>t?Math.max(0,Math.round((new Date(bugun())-new Date(t))/864e5)):0;
/* Durak noktaları (satır) */
function ekNokta(k){ return `<span class="ek-p">${EKD.map((d,j)=>`${j?`<u class="${j<=k?'y':''}"></u>`:''}<i class="${ekRenk(k,j)}" title="${d[1]}">${ic(j<k?'check':d[0])}</i>`).join('')}</span>`; }
/* Adım açılınca (fabriq 2027-01-01 "her adımda düzenlenecek bir evrak var, nasıl yapılacağını gösterip ilerleyeceğiz"):
   solda evrakın kendisi, sağda "Nasıl yapılır" 5 sıra; sıradaki iş sarı, tek düğme onun üstünde. Birden çok evrak varsa üstte sekme. */
const EKN=['Örneğe bak','Düzenle','İmzalat ve takip et','Onay','Kurulum dosyasına koy'];
// Görünen sıra: imzaya gönderilen evrakta Düzenle bitmiş, sıra İmzalat'tadır
const ekSira=v=>v.k===1&&v.imza==='bek'?2:v.k;
function ekSec(a,L,u,yr){ const m=ui.ekSec||(ui.ekSec={}); if(m[a.id]!=null&&a.belgeler[m[a.id]]!=null) return m[a.id];
  const sen=L.findIndex((v,i)=>v.k<5&&(ekIs(a,i,v).kim==='onay'?onaylar(u):yr)); if(sen>=0) return sen; const ilk=L.findIndex(v=>v.k<5); return ilk>=0?ilk:0; }
function ekSatirlar(a,i,v,aktif,yr,u){ const c=ekCins(a,i), mu=ekMuhatap(a)||'ilgili kurum', sk=ekSira(v), acik=aktif&&S.adim[a.id].d!=='kilitli';
  const dol=ekOto(a,i).filter(x=>!x.bek&&!ekBos(x.v)).length, eks=ekEksik(a,i).length;
  const ne=[`Evrak neye benzer, içinde ne olmalı.`,
    `${c==='gelen'?`Evrakı ${mu} verir; platform başvuru yazısını hazırlar. `:''}Platform ${dol} bilgiyi doldurdu. ${eks?`Siz ${eks} bilgiyi girin, imzaya gönderin.`:'Bilgiler tamam, imzaya gönderin.'}`,
    c==='ic'?`${YON.ad} imzalar, imzalı kopyayı yükleyin.`:c==='gelen'?`Başvuru imzalanır, ${mu} kurumuna verilir, gelen evrak yüklenir.`:`${YON.ad} imzalar, ${mu} kurumuna verin, cevabı yükleyin.`,
    `${YON.ad} evrakı kontrol edip onaylar.`,
    `Evrak, ${a.id}-${i+1} numarasıyla kurulum dosyasında saklanır.`];
  const bitne=['Örneğe bakıldı.','Bilgiler girildi, imzaya gönderildi.',c==='ic'?'İmzalandı, imzalı kopya yüklendi.':c==='gelen'?`Başvuru yapıldı, ${mu} evrakı verdi, yüklendi.`:`İmzalandı, ${mu} kurumuna verildi, cevap yüklendi.`,`${YON.ad} onayladı.`,`Kurulum dosyasında, ${a.id}-${i+1} numarasıyla.`];
  const durum=[ '', v.k===1&&eks?`${eks} bilgi eksik`:'', v.imza==='bek'?`İmzada · ${YON.ad}`:v.k===2?(c==='ic'?'İmzalı kopya bekleniyor':v.ver?`${mu} kurumunda · ${ekGun(v.ver)} gün`:`${mu} kurumuna götürülecek`):'', v.k===3?`Onay bekliyor · ${YON.ad}`:'', ''];
  const bit=[v.ornek,v.duz,v.gel||v.imza,v.onay,v.dosya&&v.dosya.t];
  const D=(act,ik,t,pri)=>`<button class="btn ${pri?'pri':''}" data-act="${act}" data-id="${a.id}" data-i="${i}">${ic(ik)}${t}</button>`;
  const dug=()=>{ if(!acik) return ''; const is=ekIs(a,i,v), kimse=is.kim==='onay'?YON:birimKisi(a.birim), izin=is.kim==='onay'?onaylar(u):v.k===4?yr||onaylar(u):yr;
    if(!izin) return `<span class="ek-kim">${avatar(kimse,22)}<span>${esc(kimse.ad)} yapar</span></span>`;
    if(v.k===0) return D('ekornek','eye','Örneği aç',1);
    if(v.k===1) return v.imza==='bek'?D('ekimza','pen','İmzala',1):eks?D('ekduz','pen',c==='gelen'?'Başvuruyu düzenle':'Düzenle',1):D('ekduz','eye','Gör')+D('ekimzagonder','send','İmzaya gönder',1);
    if(v.k===2) return c==='ic'?D('ekyukle','upload','İmzalı kopyayı yükle',1):v.ver?D('ekyukle','upload',c==='gelen'?'Gelen evrakı yükle':'Cevabı yükle',1):D('ekver','send','Kuruma verildi',1);
    if(v.k===3) return D('ekgeri','undo','Geri gönder')+D('ekonay','check','Onayla',1);
    if(v.k===4) return D('ekdosya','folder','Dosyaya koy',1);
    return ''; };
  return EKD.map((d,j)=>{ const r=j<sk?'y':j===sk&&acik?'s':'k';
    const sag=r==='y'?`<span class="ek-bit">${ic('check')}${j===4&&v.dosya?esc(v.dosya.no):bit[j]?tarih(bit[j]):'Bitti'}</span>`:r==='s'?dug():'';
    return `<div class="ek-sr ${r}"><i>${ic(r==='y'?'check':d[0])}</i><div class="ek-st2"><b>${j+1}. ${EKN[j]}${r==='s'&&durum[j]?`<em>${esc(durum[j])}</em>`:''}</b><span>${esc(r==='y'?bitne[j]:ne[j])}</span></div>${sag?`<span class="ek-a">${sag}</span>`:''}</div>`; }).join(''); }
function ekAkis(a,st,aktif,yr,u){
  yr=yr||onaylar(u);
  const L=a.belgeler.map((_,i)=>ekDurum(a,i)), n=L.length, i=ekSec(a,L,u,yr), v=L[i], c=ekCins(a,i);
  const e=st.d==='devam'||st.d==='onayda'?eksik(a.id).filter(x=>!/belge eksik/.test(x)):[];
  const gec=L.map((x,j)=>x.k===2&&x.ver&&ekGun(x.ver)>=10?`${ic('clock')}«${esc(a.belgeler[j])}» ${ekGun(x.ver)} gündür kurumda`:'').filter(Boolean);
  const uyar=[...e.map(x=>`<span class="ek-u w">${ic('alert')}${esc(x)}</span>`),...gec.map(x=>`<span class="ek-u h">${x}</span>`)].join('');
  const renk=x=>x.k>=5?'y':x.k>0?'s':'k';
  const sek=n>1?`<div class="ek-tb" role="tablist">${a.belgeler.map((b,j)=>`<button class="ek-t ${j===i?'on':''}" role="tab" aria-selected="${j===i}" data-act="eksec" data-id="${a.id}" data-i="${j}"><i class="${renk(L[j])}"></i><span><span class="num">${j+1}</span> · ${esc(b)}</span></button>`).join('')}</div>`:'';
  return `<div class="ek">`
    +(L.every(x=>x.k>=5)?`<div class="ek-s ok">${ic('check')}<div><b>Adımın bütün evrakı kurulum dosyasında</b></div></div>`:'')
    +(uyar?`<div class="ek-us">${uyar}</div>`:'')+sek
    +`<div class="ek-m" id="ek-${a.id}-${i}"><div class="ek-ev"><button class="ek-a4" data-act="ekgor" data-id="${a.id}" data-i="${i}" aria-label="Evrakı aç: ${esc(a.belgeler[i])}">${ekA4(a,i,1)}</button>
      <small><span class="ek-c">${ic(EKCINS[c][0])}${EKCINS[c][1]}</span>${dnEv(a.id,i)?'<span class="dn-tg">ÖRNEK</span>':''}<span>Basınca açılır</span></small></div>
      <div class="ek-ny"><h4>${n>1?`${esc(a.belgeler[i])} · `:''}Nasıl yapılır</h4>${ekSatirlar(a,i,v,aktif,yr,u)}</div></div>`
    +`</div>`; }

/* ---------- Düzenle penceresi ---------- */
const ekBos=v=>v==null||String(v).trim()===''||/^\[.*\]$/.test(String(v).trim());
const ekNorm=s=>String(s).toLocaleLowerCase('tr').replace(/\s+/g,' ').trim();
/* Platformun doldurduğu alanlar: değer + kaynak. Bilinmeyen (yer tutucu) değer künyeden sorulur, bir kez girilir. */
function ekOto(a,i){ const c=ekCins(a,i), ev=EVK.get(a.id,i), sor=birimKisi(a.birim), K=S.kunye||{};
  const kun=(anah,lab,varsay,kay)=>{ const x=K[anah]; return ekBos(varsay)?{lab,anah,v:x?x.v:'',kay:x?`Künye · ${x.kay}`:'Bir kez girilir, her evraka geçer',kun:1}:{lab,v:varsay,kay}; };
  const f=[kun('kurucu','Kurucu',ORNEK.kurucu,'Direksiya · Firma bilgisi'),kun('bolge','Bölge',ORNEK.kurulum.ad,'Kurulum bilgisi')];
  if(c!=='ic') f.push({lab:'Muhatap',v:ekMuhatap(a),kay:'Adımın kurumu'});
  const day=ev&&ev.k==='M'?ev.day:(a.dayanak||'').split(';')[0];
  if(day&&!/^Öneri/.test(day)) f.push({lab:'Dayanak',v:day,kay:ev&&ev.k==='M'?'Mevzuat':'Adımın dayanağı'});
  f.push({lab:'Sayı · tarih',v:`${a.id}-${String(i+1).padStart(2,'0')}/${ekYil()} · ${tarih(bugun())}`,kay:'Otomatik'});
  f.push({lab:'Hazırlayan',v:`${sor.ad} · ${a.birim}`,kay:'Birim'});
  f.push({lab:'İmzalayan',v:YON.ad,kay:'Onay yetkisi'});
  a.onkosul.filter(x=>ADIM[x]).forEach(x=>{ const n=ADIM[x]; f.push(bitti(x)?{lab:'İlgi',v:`${x} ${n.ad}`,kay:`${x} · onaylı`}:{lab:'İlgi',v:'',kay:`${x} onaylanınca gelir`,bek:1}); });
  return f; }
/* Birimin dolduracağı içerik başlıkları: evrak kaynağındaki "içermesi gerekenler" listesi */
function ekIcerik(a,i){ const ev=EVK.get(a.id,i); return ev&&ev.ic?ev.ic.split(/;\s*/).map(x=>x.trim()).filter(Boolean).slice(0,8):[]; }
function ekEksik(a,i){ const v=S.ev&&S.ev[ekKey(a.id,i)], al=(v&&v.alan)||{}, K=S.kunye||{};
  const o=ekOto(a,i).filter(x=>(x.kun&&ekBos(x.v))||x.bek).map(x=>x.lab);
  const c=ekIcerik(a,i).filter(l=>ekBos(al[l]!=null?al[l]:(K[ekNorm(l)]||{}).v)).map(l=>l);
  return o.concat(c); }
/* Evrakın A4 taslağı: platformun doldurduğu yeşil, girilecek sarı. mini: adım ekranındaki küçük görünüm (canlı güncelleme bağı yok) */
function ekA4(a,i,mini){ const v=ekDurum(a,i), c=ekCins(a,i), al=(S.ev[ekKey(a.id,i)]||{}).alan||{}, K=S.kunye||{}, oto=ekOto(a,i), ice=ekIcerik(a,i);
  const V=x=>ekBos(x)?`<span class="bos">girilecek</span>`:`<mark>${esc(x)}</mark>`, O=l=>{ const x=oto.find(y=>y.lab===l); return x?x.v:''; };
  const konu=c==='gelen'?`${a.belgeler[i]} için başvuru`:a.belgeler[i];
  const VK=(k,l)=>`<span data-ekv="k:${k}" class="${dnKunyeVar(k)?'dnv':''}">${V(O(l))}</span>`;
  const a4=`<div class="a4"><div class="hd">${VK('kurucu','Kurucu')}<span>${esc(a.birim)}</span></div><div class="f"><span>Sayı: ${V(`${a.id}-${String(i+1).padStart(2,'0')}/${ekYil()}`)}</span><span>${V(tarih(bugun()))}</span></div>`
    +(c!=='ic'?`<div class="to">${V(O('Muhatap'))}</div>`:'')+`<div><b>Konu:</b> ${esc(konu)}</div>`
    +`<div>${VK('bolge','Bölge')} kuruluş işlemleri kapsamında${O('Dayanak')?`, ${V(O('Dayanak'))} gereği`:''} ${c==='gelen'?'aşağıdaki bilgilerle evrakın düzenlenmesini arz ederiz.':'düzenlenmiştir.'}</div>`
    +(ice.length?`<ol>${ice.map(l=>{ const k=K[ekNorm(l)], val=al[l]!=null?al[l]:(k?k.v:''); return `<li><b>${esc(l)}:</b> <span data-ekv="${esc('a:'+l)}" class="${dnAlanVar(a.id,i,l)?'dnv':''}">${V(val)}</span></li>`; }).join('')}</ol>`:'')
    +(oto.filter(x=>x.lab==='İlgi').length?`<div><b>İlgi:</b> ${oto.filter(x=>x.lab==='İlgi').map(x=>x.bek?`<span class="bos">${esc(x.kay)}</span>`:V(x.v)).join(', ')}</div>`:'')
    +`<div class="sg"><div>${V(YON.ad)}<br><small>${v.imza&&v.imza!=='bek'?'İmzalandı · '+tarih(v.imza):'İmza bekleniyor'}</small></div><div class="qr">${ic('qr')}<small>QR</small></div></div><span class="wm">${dnVar(a.id)||dnEv(a.id,i)?'ÖRNEK':'TASLAK'}</span></div>`;
  return mini?a4.replace(/ data-ekv="[^"]*"/g,''):a4; }
function ekPencere(){ const E=ui.ed; if(!E||!ADIM[E.id]) return ''; const a=ADIM[E.id], i=E.i, v=ekDurum(a,i), c=ekCins(a,i), u=ben(), st=S.adim[a.id], ya=v.k<=1&&v.imza!=='bek', yr=ya&&ekYapar(u,a)&&st.d!=='kilitli';
  /* ya: bilgi girilebilir. fabriq 2027-01-02 "her tarafı aktif et": imzaya gitmemiş her evrakta, her rolde, kilitli adımda da alanlar yazılır (taslak).
     yr: imzaya gönderme yetkisi aynı kaldı (adım açık + birim ya da kurucu yöneticisi). ne: yazılamıyorsa ya da imzaya gönderilemiyorsa nedeni. */
  const bek=a.onkosul.filter(x=>dugum(x)&&!bitti(x)), ne=!ya?(v.imza==='bek'?`İmzada: ${YON.ad} imzalayınca bilgiler kesinleşir.`:st.d==='atlandi'?'Bu adım bu bölge türünde atlandı.':'İmzalandı: bilgiler kesinleşti, değiştirilmez.')
    :yr?'':st.d==='kilitli'?`Taslak olarak yazılır. İmzaya gönderme: önce ${bek.length?bek.join(', '):'önceki adımlar'} bitmeli.`:`Taslak olarak yazılır. İmzaya ${esc(a.birim)} ya da kurucu yöneticisi gönderir.`;
  const al=(S.ev[ekKey(a.id,i)]||{}).alan||{}, K=S.kunye||{}, oto=ekOto(a,i), ice=ekIcerik(a,i), eks=ekEksik(a,i);
  const dnA=key=>key.startsWith('a:')?dnAlanVar(a.id,i,key.slice(2)):key.startsWith('k:')&&dnKunyeVar(key.slice(2)), dnT='<span class="dn-tg">ÖRNEK</span>'; /* deneme.js: örnek bilgi işareti */
  const alan=(l,val,kay,key,dis)=>`<div class="ek-f ${ekBos(val)?'w':''} ${!ekBos(val)&&dnA(key)?'dn-f':''}"><i>${ic(ekBos(val)?'pen':'check')}</i><div><b>${esc(l)}${!ekBos(val)&&dnA(key)?dnT:''}</b>${dis?`<span>${esc(val)}</span>`:`<input data-ekf="${esc(key)}" value="${esc(val||'')}" placeholder="Girin" ${ya?'':'disabled'}>`}</div>${kay?`<em>${esc(kay)}</em>`:''}</div>`;
  const sol=`<h4>${ic('db')}Platform doldurdu</h4>`+oto.filter(x=>!x.kun||!ekBos(x.v)).filter(x=>!x.bek).map(x=>`<div class="ek-f ${x.anah&&dnKunyeVar(x.anah)?'dn-f':''}"><i>${ic('check')}</i><div><b>${esc(x.lab)}${x.anah&&dnKunyeVar(x.anah)?dnT:''}</b><span>${esc(x.v)}</span></div><em>${esc(x.kay)}</em></div>`).join('')
    +(oto.some(x=>x.bek)?`<h4>${ic('clock')}Onay bekleniyor</h4>`+oto.filter(x=>x.bek).map(x=>`<div class="ek-f w"><i>${ic('clock')}</i><div><b>${esc(x.lab)}</b><span>Onay gelince kendiliğinden yazılır</span></div><em>${esc(x.kay)}</em></div>`).join(''):'')
    +(oto.some(x=>x.kun&&ekBos(x.v))?`<h4>${ic('db')}Bir kez girin</h4>`+oto.filter(x=>x.kun&&ekBos(x.v)).map(x=>alan(x.lab,'',x.kay,'k:'+x.anah)).join(''):'')
    +(ice.length?`<h4>${ic('list')}Evrakın içeriği</h4>`+ice.map(l=>{ const k=K[ekNorm(l)], val=al[l]!=null?al[l]:(k?k.v:''); return alan(l,val,k&&al[l]==null?'Künye · '+k.kay:'','a:'+l); }).join(''):'');
  const a4=ekA4(a,i);
  const btn=(ne?`<span class="ek-ne">${ic(ya?'bulb':'lock')}${ne}</span>`:'')+(yr?`<button class="btn" data-act="ekkaydet" data-id="${a.id}" data-i="${i}">Kaydet</button><button class="btn pri" data-act="ekimzagonder" data-id="${a.id}" data-i="${i}" ${eks.length?'disabled':''}>${ic('send')}İmzaya gönder</button>`:ya?`<button class="btn" data-act="ekkaydet" data-id="${a.id}" data-i="${i}">Kaydet</button>`:v.imza==='bek'&&onaylar(u)?`<button class="btn pri" data-act="ekimza" data-id="${a.id}" data-i="${i}">${ic('pen')}İmzala</button>`:'');
  return `<div class="scrim" data-act="ekkapat"></div><div class="ek-w0"><div class="ek-win" role="dialog" aria-label="Evrakı düzenle">
    <div class="ek-wh"><span class="ek-wi">${ic('pen')}</span><div><b>${c==='gelen'?'Başvuruyu düzenle':'Düzenle'} · ${esc(a.belgeler[i])}</b><small>${a.id} · ${i+1}. evrak · ${EKCINS[c][1]}${c==='gelen'?' · evrakı '+esc(ekMuhatap(a))+' verir, başvuruyu platform düzenler':''}</small></div><span style="flex:1"></span>${ekNokta(v.k)}<button class="btn sm" data-act="ekkapat" aria-label="Kapat">${ic('x')}</button></div>
    <div class="ek-wm"><div class="ek-wl">${sol}</div><div class="ek-wr">${a4}<div class="ek-lej"><span><i class="g"></i>Platform / künye doldurdu</span><span><i class="o"></i>Girilecek</span></div></div></div>
    <div class="ek-wa">${eks.length?`<span class="ek-why">${ic('alert')}${eks.length} bilgi eksik</span>`:`<span class="ek-ok">${ic('check')}Bilgiler tamam</span>`}<span style="flex:1"></span><button class="btn" data-act="ekornek" data-id="${a.id}" data-i="${i}">${ic('eye')}Örneği aç</button>${btn}</div>
  </div></div>`; }

/* ---------- İşlemler ---------- */
/* Evrakta birimin işini birim de, kurucu yöneticisi de yapabilir (fabriq 2027-01-01: tek kişiyle deneyen ekranda tıkanmasın; kişi değiştirme yalnız girişte) */
function ekYapar(u,a){ return yurutur(u,a)||onaylar(u); }
function ekBaslat(a,t){ const st=S.adim[a.id]; if(st.d==='acik'&&ekYapar(ben(),a)) M.bas(a.id,t); }
function ekBitir(a,t){ // adımın bütün evrakı dosyadaysa adım kendiliğinden tamamlanır (motor aynı: gonder + onay)
  if(!a.belgeler.every((_,i)=>ekDurum(a,i).k>=5)) return '';
  const st=S.adim[a.id]; if(st.d==='devam'&&!eksik(a.id).length) M.gonder(a.id,t);
  if(st.d==='onayda'){ kayit(t,'Motor',`${a.id}: bütün evrak onaylandı ve kurulum dosyasına kondu`,a.id); return ` ${a.id} tamamlandı.`+acilanMetin(M.onay(a.id,t)); }
  return st.d==='devam'?` Adımı bitirmek için: ${eksik(a.id).join(', ')}.`:''; }
function ekAlanYaz(a,i,key,val){ const v=ekYaz(a,i); if(key.startsWith('k:')){ const k=key.slice(2), x=String(val).trim(); if(x) S.kunye[k]={v:x,kay:`${a.id} · ${i+1}. evrak`}; else delete S.kunye[k]; return; }
  const l=key.slice(2); v.alan[l]=val; const x=String(val).trim(), n=ekNorm(l); if(x&&!S.kunye[n]) S.kunye[n]={v:x,kay:`${a.id} · ${i+1}. evrak`}; }
function ekYukleSec(a,i){ const f=document.createElement('input'); f.type='file'; f.accept='.pdf,image/*'; f.style.display='none';
  f.onchange=async()=>{ const x=f.files&&f.files[0]; f.remove(); if(!x) return; const t=bugun();
    try{ ekBaslat(a,t); if(S.adim[a.id].bel[i]) delete S.adim[a.id].bel[i]; await dsKaydet(a.id,i,x,t); const v=ekYaz(a,i); v.k=3; v.gel=t;
      kayit(t,kimAd(ben()),`${a.id}: “${a.belgeler[i]}” ${ekCins(a,i)==='ic'?'imzalı kopyası':'gelen evrak'} yüklendi, onaya geldi`,a.id); sakla(); toast(`Yüklendi: ${x.name}. Onay bekliyor.`); }
    catch(e){ toast('Belge kaydedilemedi: tarayıcı deposu kapalı.'); } };
  document.body.appendChild(f); f.click(); }
function ekTik(act,id,b){ const a=ADIM[id], t=bugun(); if(act==='ekkapat'){ ui.ed=null; adresYaz(); return ciz(); } if(!a) return; const i=+b.dataset.i, v=()=>ekYaz(a,i); ekDepo(); if(a.belgeler[i]!=null) (ui.ekSec||(ui.ekSec={}))[id]=i; // üzerinde çalışılan evrak seçili kalır
  if(act==='eksec'){ (ui.ekSec||(ui.ekSec={}))[id]=i; return ciz(); }
  if(act==='ekgor'){ ui.evrak=null; ui.ed={id,i}; adresYaz(); return ciz(); }
  if(act==='ekornek'){ const x=v(); if(x.k===0){ x.k=1; x.ornek=t; ekBaslat(a,t); sakla(); } ui.ed=null; ui.evrak={id,i}; ui.fx.viewer=1; return ciz(); }
  if(act==='ekduz'){ const x=v(); if(x.k===0){ x.k=1; x.ornek=t; } ekBaslat(a,t); sakla(); ui.evrak=null; ui.ed={id,i}; adresYaz(); return ciz(); }
  if(act==='ekkaydet'){ sakla(); ui.ed=null; adresYaz(); return toast('Kaydedildi.'); }
  if(act==='ekimzagonder'){ if(ekEksik(a,i).length) return toast('Önce eksik bilgileri girin.'); const x=v(); x.k=1; x.imza='bek'; x.duz=t; kayit(t,kimAd(ben()),`${id}: “${a.belgeler[i]}” düzenlendi, imzaya gönderildi`,id); sakla(); ui.ed=null; adresYaz(); return toast(`İmzaya gönderildi: ${YON.ad}.`); }
  if(act==='ekimza'){ if(!onaylar(ben())) return; const x=v(); x.imza=t; x.k=2; kayit(t,kimAd(ben()),`${id}: “${a.belgeler[i]}” imzalandı`,id); sakla(); ui.ed=null; adresYaz(); return toast('İmzalandı. Sırada takip var.'); }
  if(act==='ekver'){ const x=v(); x.ver=t; kayit(t,kimAd(ben()),`${id}: “${a.belgeler[i]}” ${ekMuhatap(a)} kurumuna verildi`,id); sakla(); return toast('Kuruma verildiği kaydedildi. Gün sayılıyor.'); }
  if(act==='ekyukle') return ekYukleSec(a,i);
  if(act==='ekonay'){ if(!onaylar(ben())) return; const x=v(); x.k=4; x.onay=t; kayit(t,kimAd(ben()),`${id}: “${a.belgeler[i]}” onaylandı`,id); sakla(); return toast('Onaylandı. Kurulum dosyasına konabilir.'); }
  if(act==='ekgeri'){ if(!onaylar(ben())) return; const x=v(); x.k=1; x.geri=1; delete x.imza; delete x.ver; kayit(t,kimAd(ben()),`${id}: “${a.belgeler[i]}” düzeltme için geri gönderildi`,id); sakla(); return toast('Düzeltme için geri gönderildi.'); }
  if(act==='ekdosya'){ const x=v(); x.k=5; x.dosya={t,no:`${a.id}-${i+1}`}; kayit(t,kimAd(ben()),`${id}: “${a.belgeler[i]}” kurulum dosyasına kondu`,id); const m=ekBitir(a,t); const sn=a.belgeler.findIndex((_,j)=>ekDurum(a,j).k<5); if(sn>=0) ui.ekSec[id]=sn; // sıradaki evraka geç
    sakla(); return toast('Kurulum dosyasına kondu.'+(sn>=0?` Sırada: ${a.belgeler[sn]}.`:'')+m); }
}
/* Düzenle penceresinde yazarken: kayıt + önizleme anında (yeniden çizmeden, imleç kaybolmaz) */
document.addEventListener('input',e=>{ const f=e.target.dataset&&e.target.dataset.ekf; if(!f||!ui.ed) return; const a=ADIM[ui.ed.id]; if(!a) return;
  ekAlanYaz(a,ui.ed.i,f,e.target.value); const s=document.querySelector(`[data-ekv="${CSS.escape(f)}"]`); if(s) s.innerHTML=ekBos(e.target.value)?'<span class="bos">girilecek</span>':`<mark>${esc(e.target.value)}</mark>`;
  const n=ekEksik(a,ui.ed.i).length, w=document.querySelector('.ek-wa'); if(w){ const bt=w.querySelector('[data-act="ekimzagonder"]'); if(bt) bt.disabled=!!n; const y=w.querySelector('.ek-why,.ek-ok'); if(y){ y.className=n?'ek-why':'ek-ok'; y.innerHTML=n?`${ic('alert')}${n} bilgi eksik`:`${ic('check')}Bilgiler tamam`; } }
  e.target.closest('.ek-f').classList.toggle('w',ekBos(e.target.value)); });
document.addEventListener('change',e=>{ if(e.target.dataset&&e.target.dataset.ekf) sakla(); });
/* Adres: #adim/<id>/evrak/<n> doğrudan düzenle penceresini açar */
function ekAdres(h){ const m=String(h||'').match(/^adim\/([^/]+)\/evrak\/(\d+)$/); if(!m||!ADIM[m[1]]) return false; const i=+m[2]-1; if(!ADIM[m[1]].belgeler[i]) return false;
  gorAdimaGit(m[1]); ui.ed={id:m[1],i}; ciz(); adresYaz(); return true; }

(function(){ const s=document.createElement('style'); s.textContent=`
.ek{display:flex;flex-direction:column;gap:var(--s-2);margin:var(--s-1) 0 var(--s-3);padding:var(--s-3) var(--s-4);border:1px solid var(--line);border-radius:var(--r);background:var(--sunk)}
.ek-s{display:flex;align-items:center;gap:var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r-s);background:rgba(245,180,0,.12);border:1.5px solid #f5b400}
.ek-s>svg.i{width:var(--ic-3);height:var(--ic-3);color:#f5b400;flex:none}.ek-s b{display:block;font-size:var(--fs-1);text-transform:uppercase;letter-spacing:.06em;color:#f5b400}.ek-s span{font-size:var(--fs-3);font-weight:600}
.ek-s.ok{background:rgba(48,164,108,.12);border-color:#30a46c}.ek-s.ok>svg.i,.ek-s.ok b{color:#30a46c}
.ek-us{display:flex;flex-wrap:wrap;gap:var(--s-2)}.ek-u{display:inline-flex;align-items:center;gap:var(--s-1);font-size:var(--fs-2);padding:2px var(--s-2);border-radius:var(--r-s)}.ek-u svg.i{width:var(--ic-1);height:var(--ic-1)}
.ek-u.w{background:rgba(245,180,0,.14);color:#f5b400}.ek-u.h{background:rgba(245,180,0,.14);color:#f5b400}
.ek-p{display:inline-flex;align-items:center}.ek-p i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;border:2px solid}.ek-p i svg.i{width:13px;height:13px}
.ek-p i.y{background:#30a46c;border-color:#30a46c;color:#fff}.ek-p i.s{background:#f5b400;border-color:#f5b400;color:#1d1400}.ek-p i.k{border-color:#e5484d;color:#e5484d;background:rgba(229,72,77,.1)}
.ek-p u{width:10px;height:2px;background:var(--line)}.ek-p u.y{background:#30a46c}
.ek-w0{position:fixed;inset:0;z-index:60;display:grid;place-items:center;pointer-events:none}
.ek-win{pointer-events:auto;width:min(1180px,calc(100vw - 48px));height:min(820px,calc(100vh - 48px));background:var(--surface);border:1px solid var(--line);border-radius:var(--r);box-shadow:0 20px 60px rgba(0,0,0,.45);display:flex;flex-direction:column;overflow:hidden}
.ek-wh{display:flex;align-items:center;gap:var(--s-3);padding:var(--s-3) var(--s-4);border-bottom:1px solid var(--line)}.ek-wh b{font-size:var(--fs-4)}.ek-wh small{display:block;font-size:var(--fs-1);color:var(--muted)}
.ek-wi{width:36px;height:36px;border-radius:var(--r-s);background:var(--accent);color:#fff;display:grid;place-items:center;flex:none}
.ek-wm{flex:1;display:grid;grid-template-columns:440px 1fr;min-height:0}
.ek-wl{padding:var(--s-3) var(--s-4);border-right:1px solid var(--line);display:flex;flex-direction:column;gap:var(--s-1);overflow:auto}
.ek-wl h4{margin:var(--s-2) 0 2px;font-size:var(--fs-1);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);display:flex;align-items:center;gap:var(--s-1)}.ek-wl h4 svg.i{width:var(--ic-1);height:var(--ic-1)}
.ek-f{display:grid;grid-template-columns:20px 1fr auto;gap:var(--s-2);align-items:center;padding:var(--s-1) var(--s-2);border-radius:var(--r-s);background:rgba(48,164,108,.08);border:1px solid rgba(48,164,108,.35)}
.ek-f>i{color:#30a46c}.ek-f>i svg.i{width:var(--ic-2);height:var(--ic-2)}.ek-f b{display:block;font-size:var(--fs-1);color:var(--muted);font-weight:500}.ek-f span{display:block;font-size:var(--fs-3);font-weight:600}
.ek-f em{font-style:normal;font-size:var(--fs-1);color:#30a46c;max-width:170px;text-align:right}
.ek-f.w{background:rgba(245,180,0,.08);border-color:rgba(245,180,0,.55)}.ek-f.w>i,.ek-f.w em{color:#f5b400}
.ek-f input{width:100%;height:32px;margin-top:2px;border-radius:var(--r-s);border:1.5px dashed #f5b400;background:var(--bg);color:var(--ink);padding:0 var(--s-2);font:inherit;font-size:var(--fs-3)}
.ek-f:not(.w) input{border-style:solid;border-color:rgba(48,164,108,.6)}
.ek-wr{background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:var(--s-4) 0;gap:var(--s-2);overflow:auto}
.ek-win .a4{font-family:var(--body);position:relative;width:480px;min-height:600px;background:#fff;color:#0c2a44;border-radius:3px;box-shadow:0 8px 28px rgba(0,0,0,.35);padding:30px 34px;font-size:var(--fs-2);line-height:1.6;display:flex;flex-direction:column;gap:var(--s-2)}
.a4 .hd{font-weight:700;font-size:var(--fs-3);border-bottom:1.5px solid #0c2a44;padding-bottom:6px;display:flex;justify-content:space-between}.a4 .hd span{font-weight:500;color:#46627a}
.a4 .f{display:flex;justify-content:space-between;color:#46627a}.a4 .to{text-align:right;font-weight:700}.a4 ol{margin:0;padding-left:18px}
.a4 mark{background:#dff3e8;color:#0c2a44;border-bottom:1.5px solid #30a46c;padding:0 2px;border-radius:2px}
.a4 .bos{display:inline-block;min-width:80px;border-bottom:1.5px dashed #d99a00;background:#fff6dc;color:#8a6410;padding:0 4px;font-size:var(--fs-1)}
.a4 .sg{font-family:var(--body);margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end}.a4 .sg small{color:#6f879b}
.a4 .qr{width:60px;height:60px;border:1.5px dashed #96a1aa;border-radius:4px;display:grid;place-items:center;color:#96a1aa;text-align:center}.a4 .qr svg.i{width:22px;height:22px}
.a4 .wm{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;font-size:72px;font-weight:800;color:rgba(12,42,68,.05);transform:rotate(-30deg)}
.ek-lej{display:flex;gap:var(--s-4);font-size:var(--fs-1);color:var(--muted)}.ek-lej i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-2px;margin-right:var(--s-1)}.ek-lej i.g{background:#dff3e8;border:1.5px solid #30a46c}.ek-lej i.o{background:#fff6dc;border:1.5px dashed #d99a00}
.ek-wa{display:flex;align-items:center;gap:var(--s-2);padding:var(--s-3) var(--s-4);border-top:1px solid var(--line)}
.ek-ne{display:inline-flex;align-items:center;gap:var(--s-1);font-size:var(--fs-2);color:var(--muted);margin-left:var(--s-3)}.ek-ne svg.i{width:var(--ic-1);height:var(--ic-1)}
.ek-why,.ek-ok{display:inline-flex;align-items:center;gap:var(--s-1);font-size:var(--fs-2);font-weight:600}.ek-why{color:#f5b400}.ek-ok{color:#30a46c}

.ek-tb{display:flex;flex-wrap:wrap;gap:var(--s-2)}
.ek-t{display:inline-flex;align-items:center;gap:var(--s-2);height:38px;padding:0 var(--s-4);border-radius:20px;border:1.5px solid var(--line);background:transparent;color:var(--ink);font:inherit;font-size:var(--fs-3);font-weight:600;cursor:pointer}
.ek-t.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}.ek-t>i{width:10px;height:10px;border-radius:50%}.ek-t>i.y{background:#30a46c}.ek-t>i.s{background:#f5b400}.ek-t>i.k{background:#e5484d}
.ek-m{display:grid;grid-template-columns:272px 1fr;gap:var(--s-5);align-items:start}
.ek-ev{display:flex;flex-direction:column;align-items:center;gap:var(--s-2)}
.ek-a4{display:block;width:272px;height:345px;overflow:hidden;padding:0;border:0;background:#fff;border-radius:3px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35);text-align:left}
.ek-a4 .a4{font-family:var(--body);position:relative;width:480px;min-height:610px;transform:scale(.5667);transform-origin:0 0;background:#fff;color:#0c2a44;padding:30px 34px;font-size:var(--fs-2);line-height:1.6;display:flex;flex-direction:column;gap:var(--s-2)}
.ek-a4:hover{outline:2px solid var(--accent);outline-offset:3px}
.ek-ev small{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:var(--s-1) var(--s-3);font-size:var(--fs-1);color:var(--muted)}.ek-ev small svg.i{width:var(--ic-1);height:var(--ic-1)}.ek-ev .ek-c{display:inline-flex;align-items:center;gap:var(--s-1)}
.ek-ny h4{margin:0 0 var(--s-2);font-size:var(--fs-1);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ek-sr{display:flex;align-items:center;gap:var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r-s);margin-bottom:var(--s-2);border:1.5px solid transparent;background:var(--surface)}
.ek-sr>i{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;border:3px solid;flex:none}.ek-sr>i svg.i{width:var(--ic-2);height:var(--ic-2)}
.ek-sr.y>i{background:#30a46c;border-color:#30a46c;color:#fff}.ek-sr.k>i{background:rgba(229,72,77,.1);border-color:#e5484d;color:#e5484d}
.ek-sr.s{border-color:#f5b400;background:rgba(245,180,0,.1)}.ek-sr.s>i{background:#f5b400;border-color:#f5b400;color:#1d1400;box-shadow:0 0 0 5px rgba(245,180,0,.2)}
.ek-st2{flex:1;min-width:0}.ek-st2 b{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2);font-size:var(--fs-4)}.ek-st2 span{display:block;font-size:var(--fs-2);color:var(--muted)}
.ek-st2 em{font-style:normal;font-size:var(--fs-1);font-weight:700;padding:1px var(--s-2);border-radius:var(--r-s);background:#f5b400;color:#1d1400}
.ek-sr .ek-a{min-width:0;display:inline-flex;gap:var(--s-2);align-items:center}.ek-sr .ek-kim{display:inline-flex;align-items:center;gap:var(--s-2);font-size:var(--fs-2);color:var(--muted)}.ek-bit{display:inline-flex;align-items:center;gap:var(--s-1);color:#30a46c;font-weight:600;font-size:var(--fs-2)}.ek-bit svg.i{width:var(--ic-1);height:var(--ic-1)}
.ek-sr .btn.pri{height:42px;padding:0 var(--s-5);font-size:var(--fs-3)}
.ek-ayr .bt small{font-weight:400;color:var(--muted);margin-left:var(--s-2);font-size:var(--fs-1)}
`; document.head.appendChild(s); })();
