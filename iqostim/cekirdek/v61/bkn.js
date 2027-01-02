/* ---------- Bakanlık ana sayfası (2027-01-01) ----------
   Açılışta bakanlık kendi ana sayfasına girer: ülkedeki bütün bölgeler. Bir bölgeye veya "Yeni bölge aç"a
   basınca bugünkü ekran (Kurucu yönetimi + Kurulum yönetimi A–H) o bölgenin kaydıyla açılır; ekran her bölge
   için aynıdır. Her bölgenin kaydı ayrı tutulur (ANAHTAR bölge ekiyle; ilk bölge eski kayıtla aynı anahtarda).
   "Mevcut bölgeyi ekle": eskiden kurulmuş bölge dijitalleştirme kaydıyla girilir. */
const BKN_LISTE='iqb-bolgeler-'+SABLON.pid;
function bknListe(){ let L=[]; try{ L=JSON.parse(localStorage.getItem(BKN_LISTE)||'[]')||[]; }catch(e){}
  if(!L.length){ L=[{id:'b0',ad:'Bölge 1',tip:'kurulum',olus:bugun()}]; bknYaz(L); } return L; }
function bknYaz(L){ try{ localStorage.setItem(BKN_LISTE,JSON.stringify(L)); }catch(e){} }
const bknBu=()=>bknListe().find(b=>b.id===BOLGE_AKTIF)||{id:BOLGE_AKTIF,ad:'Bölge',tip:'kurulum'};
function bknDurum(b){ // kaydın kendisinden: yüzde, aşama, sıradaki iş, onay bekleyen
  let s=null; if(b.id===BOLGE_AKTIF) s=S; else try{ s=JSON.parse(localStorage.getItem(bolgeAnahtar(b.id))||'null'); }catch(e){}
  const o={bas:false,yuzde:0,bit:0,top:0,onay:0,eksik:0,gecik:0,asama:null,sira:null,ad:b.ad,ornek:false};
  if(!s||!s.adim){ if(b.tip==='dijital'){ o.asama={id:'▤',kisa:'Dijital arşiv',c:'#7cc4f0'}; return o; } o.top=SABLON.adimlar.length; o.bit=SABLON.adimlar.filter(a=>a.kosul&&!ORNEK.varyant[a.kosul]).length; o.yuzde=Math.round(o.bit*100/o.top); return o; }
  const kb=s.kunye&&s.kunye.bolge&&s.kunye.bolge.v; if(kb) o.ad=kb;
  o.ornek=!!(s.dn&&Object.keys(s.dn).length);
  /* sayım bölge ekranındakiyle aynı: gerekmeyen (atlanan) adım bitmiş sayılır */
  const T=SABLON.adimlar.filter(a=>s.adim[a.id]), A=T.filter(a=>s.adim[a.id].d!=='atlandi');
  o.top=T.length; o.bit=T.filter(a=>['tamam','atlandi'].includes(s.adim[a.id].d)).length; o.yuzde=o.top?Math.round(o.bit*100/o.top):0;
  o.onay=A.filter(a=>s.adim[a.id].d==='onayda').length+SABLON.kapilar.filter(k=>s.kapi&&s.kapi[k.id]&&s.kapi[k.id].d==='onay_bekliyor').length;
  o.bas=A.some(a=>['devam','onayda','tamam'].includes(s.adim[a.id].d));
  /* Yapılacaklar kalktı: eksik ve geciken bölge kartında (adımın başındaki uyarılarla aynı kaynak) */
  o.eksik=A.filter(a=>['devam','onayda'].includes(s.adim[a.id].d)&&a.belgeler.some((_,i)=>!(s.adim[a.id].bel||[])[i])).length
    +SABLON.kapilar.filter(k=>s.kapi&&s.kapi[k.id]&&s.kapi[k.id].d==='hazir').length;
  const bt=id=>s.adim[id]?['tamam','atlandi'].includes(s.adim[id].d):!!(s.kapi&&s.kapi[id]&&s.kapi[id].d==='gecildi');
  o.gecik=SABLON.sayaclar.filter(x=>{ if(!s.adim[x.bagli]||bt(x.bagli)) return false;
    const b=s.adim[x.tetik]?(x.olay==='basladi'?s.adim[x.tetik].bas:s.adim[x.tetik].bit):(s.kapi&&s.kapi[x.tetik]||{}).t;
    return b&&new Date(b).getTime()+x.gun*864e5<Date.now(); }).length;
  const sira=SABLON.sira.map(id=>ADIM[id]).filter(a=>a&&s.adim[a.id]);
  const n=sira.find(a=>s.adim[a.id].d==='devam')||sira.find(a=>s.adim[a.id].d==='onayda')||sira.find(a=>s.adim[a.id].d==='acik');
  if(n){ const h=SABLON.hatlar.find(x=>x.id===n.hat)||{}; o.asama={id:n.hat,kisa:h.kisa||h.ad||n.hat,c:AKH[n.hat]||'#5b6a64'}; o.sira=n; }
  else if(o.top&&o.bit===o.top&&o.bas) o.asama={id:'✓',kisa:'Tamamlandı',c:'#30a46c'};
  /* Dijital arşiv (arsiv.js): mühürlenene kadar kartta arşiv ilerlemesi; süreç yürümez */
  if(b.tip==='dijital'&&(!s.ars||s.ars.durum!=='muhur')&&typeof arsSay==='function'){ const c=arsSay(s,b);
    o.top=c.top; o.bit=c.g; o.yuzde=c.top?Math.round(c.g*100/c.top):0; o.bas=!!s.ars; o.onay=s.ars&&s.ars.durum==='teyit'?1:0; o.eksik=0; o.gecik=0; o.sira=null;
    o.asama={id:'▤',kisa:s.ars&&s.ars.durum==='teyit'?'Arşiv teyit bekliyor':'Dijital arşiv',c:'#7cc4f0'}; }
  return o; }
/* İki sahip (fabriq 2027-01-02; PF-41 m.6, m.7, m.13): SEZ türleri MIIT'e, sanayi bölgeleri vilayet hokimliklerine bağlı; MIIT hepsini koordine eder.
   Hokimlik girişi (kap:'hokimlik') ana sayfayı kendi vilayetinin sanayi bölgelerine süzer; ekran ve izinler bakanlıkla aynıdır. */
const BKN_MIIT=['sez','msz','msbtz','mez','fsz'], BKN_HTUR=['sz','ksz','ystz'];
const bknHok=()=>{ const u=ben(); return u&&u.kap==='hokimlik'?u:null; };
const bknAnaAd=()=>bknHok()?hokYY()+' ana sayfası':'Bakanlık ana sayfası';
const BKN_TUR=['Serbest ekonomik bölge','Sanayi bölgesi','Küçük sanayi bölgesi','Teknopark','İhtisas bölgesi','Diğer'];
let bknUi={sec:'ulke',bs:'',kurum:'',form:false};
/* Ana sayfa = üstte seçim, ortada ölçüm (fabriq 2027-01-01 "uygula"). Sayı kutuları seçicidir: basılan kutu şeridi ve
   platform panolarını o gruba süzer. Şeritte "Bütün ülke" veya bir bölge seçilir; bölge seçilince ortadaki panolar o bölgenin olur.
   Ülke panoları resmî listeden (MEVCUT_BOLGE). Yalnız ölçüm ve gösterim; kıyaslama, sıralama ve tavsiye IQIndustry'de. */
function bknSt(b){ if(b.id===BOLGE_AKTIF) return S; try{ return JSON.parse(localStorage.getItem(bolgeAnahtar(b.id))||'null'); }catch(e){ return null; } }
function bknEvrak(s){ const o={haz:0,kurum:0,onay:0,dosya:0,K:[],is:[]}; if(!s||!s.adim) return o;
  SABLON.adimlar.forEach(a=>{ const st=s.adim[a.id]; if(!st||['atlandi','kilitli'].includes(st.d)) return;
    if(st.d==='devam'&&st.bas) o.is.push({a,gun:ekGun(st.bas),ne:'adım sürüyor'});
    a.belgeler.forEach((ad,i)=>{ const v=(s.ev||{})[ekKey(a.id,i)]||(st.d==='tamam'?{k:5}:(st.bel||[])[i]?{k:3}:{k:0});
      if(v.k>=4) o.dosya++; else if(v.k===3) o.onay++;
      else if(v.k===2&&v.ver&&ekCins(a,i)!=='ic'){ o.kurum++; o.K.push({kurum:ekMuhatap(a)||'İlgili kurum',a,ad,gun:ekGun(v.ver)}); }
      else if(v.k>=1||st.d==='devam') o.haz++; }); });
  return o; }
const bknGunC=g=>g>=14?'k':g>=7?'s':'';
const bknPn=(t,sag,govde,alt,gen)=>`<section class="bk-pn ${gen||''}"><h3><span>${t}</span>${sag?`<em>${sag}</em>`:''}</h3>${govde}${alt?`<p class="bk-pa">${alt}</p>`:''}</section>`;
const bknCubuk=(R,mx,renk)=>R.map(r=>`<${r.bk?'button':'div'} class="bk-cb" ${r.bk||''} title="${esc(r.t||r.ad)}"><span>${esc(r.ad)}</span><i><u style="width:${mx?Math.max(r.n?3:0,Math.round(r.n*100/mx)):0}%;${renk?'background:'+renk:''}"></u></i><b>${r.yz?'%':''}${r.n}${r.ek||''}</b></${r.bk?'button':'div'}>`).join('');
function bknUlkePano(v){ if(!v||!v.bolgeler.length){ const y=`<p class="bk-pb">${esc(ulkeSimdi().ad||'')} için resmî liste henüz hazır değil.</p>`; return [bknPn('Ülkedeki bölgeler · türe göre','',y),bknPn('Ülkedeki bölgeler · '+bknGore(),'',y)]; }
  const F=v.bolgeler.filter(b=>b.du!=='kapatildi'&&b.du!=='birlesti');
  const T=v.turler.map(t=>({ad:t.ad,n:F.filter(b=>b.tur===t.kod).length,bk:`data-bk="ltur" data-id="${esc(t.kod)}"`,t:t.ad+': listeyi aç'})).filter(r=>r.n).sort((a,b)=>b.n-a.n);
  const sm=v.turler.map(t=>{ const x=(v.sayim||[]).filter(y=>y.tur===t.kod&&typeof y.sayi==='number').sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||''))[0];
    return x?`${esc(t.ad)} ${F.filter(b=>b.tur===t.kod).length}/${x.sayi}`:''; }).filter(Boolean).slice(0,4).join(' · ');
  const I={}; F.forEach(b=>{ const k=idariEs(b.il)||b.il||'İl belirtilmemiş'; I[k]=(I[k]||0)+1; }); /* il yazısı resmî birime eşlenir (idari-birim.js) */
  const IL=Object.entries(I).sort((a,b)=>b[1]-a[1]), mx=IL.length?IL[0][1]:1, ust=IL.slice(0,14);
  const isi=ust.map(([il,n])=>`<button class="bk-il ${n/mx>.45?'ko':''}" data-bk="lil" data-id="${esc(il)}" style="--o:${Math.round(25+75*n/mx)}%" title="${esc(il)}: listeyi aç"><b>${n}</b><span>${esc(il)}</span></button>`).join('')
    +(IL.length>14?`<button class="bk-il bk-il2" data-bk="mevcut">${IL.length-14} ${esc(((idari()||{}).yer||'il').toLocaleLowerCase('tr'))} daha · listeyi aç</button>`:'');
  const hk=bknHok();
  if(hk) return [bknPn(`${esc(hokYer(hk.vil))} · ${SABLON.pid==='UZD'?'sanayi bölgeleri':'bölgeler'} · türe göre`,`${F.length} faal, kaynaklı`,`<div class="bk-cbl">${bknCubuk(T.slice(0,8),T.length?T[0].n:0)}</div>`,SABLON.pid==='UZD'?'Küçük ve gençlik sanayi bölgeleri PF-41 ile sanayi bölgesi çatısında; yönetim vilayet hokimliğinde, koordinasyon MIIT’te.':'Resmî listede bu birimdeki bütün bölgeler; bir türe basınca liste o türe süzülür.')];
  const sah=SABLON.pid==='UZD'?[bknPn('Bölgeler · kime bağlı','PF-41',`<div class="bk-cbl">${bknCubuk([{ad:'MIIT (SEZ türleri)',n:F.filter(b=>BKN_MIIT.includes(b.tur)).length,t:'PF-41 m.6: SEZ yönetiminde yetkili organ MIIT (turizm ve özel yönetimdeki bölgeler hariç)'},{ad:'Hokimlikler (sanayi bölgeleri)',n:F.filter(b=>BKN_HTUR.includes(b.tur)).length,t:'PF-41 m.7, m.13: sanayi bölgelerini vilayet hokimlikleri yönetir, MIIT koordine eder'},{ad:'Diğer (turizm, teknopark)',n:F.filter(b=>!BKN_MIIT.includes(b.tur)&&!BKN_HTUR.includes(b.tur)).length}],F.length,'#5fa8e0')}</div>`,'MIIT bütün bölgeleri koordine eder; hokimlik girişi yalnız kendi vilayetinin sanayi bölgelerini görür.')]:[];
  return [...sah,bknPn('Ülkedeki bölgeler · türe göre',`${F.length} faal, kaynaklı`,`<div class="bk-cbl">${bknCubuk(T.slice(0,8),T.length?T[0].n:0)}</div>`,sm?'Resmî sayıyla: '+sm:'Bir türe basınca liste o türe süzülür.'),
    bknPn('Ülkedeki bölgeler · '+bknGore(),'koyu = çok',`<div class="bk-isi">${isi}</div>`)]; }
function bknSayfa(){
  const hk=bknHok(), L=bknListe().filter(b=>!hk||((!b.vilayet||b.vilayet===hk.vil)&&(SABLON.pid!=='UZD'||!/ekonomik|SEZ/i.test(b.tur||'')))), v=bknVeri(), A=L.map(b=>{ const s=bknSt(b); return {b,s,d:bknDurum(b),e:bknEvrak(s)}; });
  const G={ulke:()=>true,kurulum:x=>x.b.tip!=='dijital',dijital:x=>x.b.tip==='dijital',onay:x=>x.d.onay>0,kurum:x=>x.e.kurum>0,gecik:x=>x.d.gecik>0};
  const sec=G[bknUi.sec]?bknUi.sec:'ulke', X=A.filter(G[sec]);
  const faal=v?v.bolgeler.filter(b=>b.du!=='kapatildi'&&b.du!=='birlesti').length:0;
  const top=(f)=>A.reduce((t,x)=>t+f(x),0);
  const sy=(k,n,t)=>`<button class="bk-sy ${sec===k?'on':''}" data-bk="sec" data-id="${k}" title="Panoları bu gruba süz"><b>${n}</b><span>${t}</span></button>`;
  const bs=A.find(x=>x.b.id===bknUi.bs);
  const kc=x=>{ const {b,d}=x, n=!d.bas?'g':d.gecik?'k':d.onay?'s':'y';
    const sah=b.tip==='dijital'&&b.ars!=='kuruluma'?SH.dj('bolge'):SH.asama(d.asama&&/^[A-H]$/.test(d.asama.id)?d.asama.id:'A');
    const alt=[b.vilayet, b.tip==='dijital'?(b.isletme?'İşletmede · dijital arşiv':'Dijital arşiv'):'', d.asama?`${d.asama.id} ${d.asama.kisa}`:'Başlanmadı'].filter(Boolean).join(' · ');
    return `<button class="bk-sc ${bs&&bs.b.id===b.id?'on':''}" data-bk="bsec" data-id="${esc(b.id)}" title="${esc(d.ad)}: panolarda göster"><span class="bk-sh">${sah}</span><span class="bk-hk" style="--p:${d.yuzde}%"><i>${d.yuzde}</i></span><span class="bk-sct"><b><span class="bk-d ${n}"></span>${esc(d.ad)}</b><small>${esc(alt)}</small></span></button>`; };
  const serit=`<div class="bk-sr"><button class="bk-sc tum ${bs?'':'on'}" data-bk="bsec" data-id=""><span class="bk-hk" style="--p:100%"><i>${ic('home')}</i></span><span class="bk-sct"><b>${hk?esc(hokYer(hk.vil)):'Bütün ülke'}</b><small>${X.length} kurulum</small></span></button>${X.map(kc).join('')||'<p class="bk-pb">Bu grupta bölge yok.</p>'}</div>`;
  const H=SABLON.hatlar;
  let P;
  if(!bs){
    const as=H.map(h=>({h,n:X.filter(x=>x.d.asama&&x.d.asama.id===h.id).length})), amx=Math.max(1,...as.map(x=>x.n));
    const asama=`<div class="bk-dk">${as.map(({h,n})=>`<div title="${esc(h.ad||h.kisa||h.id)}: ${n} kurulum"><b>${n||''}</b><i style="height:${Math.round(n*100/amx)}%"></i><span>${h.id}</span></div>`).join('')}</div>`;
    const K={}; X.forEach(x=>x.e.K.forEach(k=>{ K[k.kurum]=(K[k.kurum]||0)+1; }));
    const KR=Object.entries(K).sort((a,b)=>b[1]-a[1]).map(([ad,n])=>({ad,n,bk:`data-bk="lkurum" data-id="${esc(ad)}"`,t:ad+': evrakları göster'}));
    let kurum=KR.length?`<div class="bk-cbl">${bknCubuk(KR.slice(0,6),KR[0].n,'#5fa8e0')}</div>`:'<p class="bk-pb">Kurumda bekleyen evrak yok.</p>';
    if(bknUi.kurum&&K[bknUi.kurum]){ const Z=[]; X.forEach(x=>x.e.K.filter(k=>k.kurum===bknUi.kurum).forEach(k=>Z.push({x,k})));
      kurum+=`<div class="bk-ls"><h4>${esc(bknUi.kurum)}</h4>${Z.sort((a,b)=>b.k.gun-a.k.gun).map(({x,k})=>`<button class="bk-li" data-bk="gir" data-id="${esc(x.b.id)}" data-h="adim/${k.a.id}"><span>${esc(x.d.ad)} · ${k.a.id} «${esc(k.ad)}»</span><b class="${bknGunC(k.gun)}">${k.gun} gün</b></button>`).join('')}</div>`; }
    const U=[]; X.forEach(x=>{ x.e.K.forEach(k=>U.push({x,a:k.a,ne:`${k.a.id} «${k.ad}» · ${k.kurum}`,gun:k.gun})); x.e.is.forEach(k=>U.push({x,a:k.a,ne:`${k.a.id} ${k.a.ad}`,gun:k.gun})); });
    const uzun=U.sort((a,b)=>b.gun-a.gun).slice(0,6);
    const bek=uzun.length?`<div class="bk-ls">${uzun.map(u=>`<button class="bk-li" data-bk="gir" data-id="${esc(u.x.b.id)}" data-h="adim/${u.a.id}"><span>${esc(u.x.d.ad)} · ${esc(u.ne)}</span><b class="${bknGunC(u.gun)}">${u.gun} gün</b></button>`).join('')}</div>`:'<p class="bk-pb">Bekleyen iş yok.</p>';
    const D=[[0,20],[20,40],[40,60],[60,80],[80,101]].map(([a,b])=>({ad:`%${a}–${Math.min(b,100)}`,n:X.filter(x=>x.d.yuzde>=a&&x.d.yuzde<b).length})), dmx=Math.max(1,...D.map(x=>x.n));
    const dag=`<div class="bk-dk g5">${D.map(r=>`<div><b>${r.n||''}</b><i style="height:${Math.round(r.n*100/dmx)}%"></i><span>${r.ad}</span></div>`).join('')}</div>`;
    P=[...bknUlkePano(v),bknPn('Platformdaki kurulumlar · aşamaya göre','',asama,'Her çubuk: o aşamada çalışan kurulum sayısı.'),
      bknPn('Kurumda bekleyen evrak · kuruma göre','',kurum,KR.length?'Bir kuruma basınca o kurumdaki evraklar listelenir.':''),bknPn('En uzun bekleyen işler','',bek,uzun.length?'Basınca bölgenin o adımı açılır.':''),bknPn('İlerleme dağılımı · kurulum sayısı','',dag)];
  } else {
    const {b,s,d,e}=bs;
    const ah=H.map(h=>{ const T=SABLON.adimlar.filter(a=>a.hat===h.id&&(!s||!s.adim||s.adim[a.id]));
      const bit=s&&s.adim?T.filter(a=>['tamam','atlandi'].includes(s.adim[a.id].d)).length:T.filter(a=>a.kosul&&!ORNEK.varyant[a.kosul]).length;
      return {ad:`${h.id} · ${h.kisa||h.ad||''}`,n:T.length?Math.round(bit*100/T.length):0,yz:1}; });
    const onl=s&&s.adim?SABLON.adimlar.filter(a=>s.adim[a.id]&&s.adim[a.id].d==='onayda'):[];
    const sira=`<div class="bk-ls">${d.sira?`<button class="bk-li" data-bk="gir" data-id="${esc(b.id)}" data-h="adim/${d.sira.id}"><span><em>Sıradaki iş</em>${d.sira.id} ${esc(d.sira.ad)}</span>${ic('chev')}</button>`:`<p class="bk-pb">${d.asama?esc(d.asama.kisa):'Başlanmadı'}</p>`}
      ${onl.map(a=>`<button class="bk-li" data-bk="gir" data-id="${esc(b.id)}" data-h="adim/${a.id}"><span><em>Onay bekliyor</em>${a.id} ${esc(a.ad)}</span><b class="s">onayda</b></button>`).join('')}</div>`;
    const ev=`<div class="bk-en">${[['Hazırlanıyor',e.haz],['Kurumda',e.kurum],['Onay bekliyor',e.onay],['Dosyada',e.dosya]].map(([t,n])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>`;
    const kr=e.K.length?`<div class="bk-ls">${e.K.sort((a,b)=>b.gun-a.gun).map(k=>`<button class="bk-li" data-bk="gir" data-id="${esc(b.id)}" data-h="adim/${k.a.id}"><span>${esc(k.kurum)} · ${k.a.id} «${esc(k.ad)}»</span><b class="${bknGunC(k.gun)}">${k.gun} gün</b></button>`).join('')}</div>`:'<p class="bk-pb">Kurumda bekleyen evrak yok.</p>';
    const ol=(s&&s.olay||[]).filter(o=>o.kim!=='Motor').slice(-6).reverse();
    const son=ol.length?`<div class="bk-ls">${ol.map(o=>`<div class="bk-li"><span>${esc(o.ne)}</span><small>${esc(String(o.t||'').slice(0,10))}</small></div>`).join('')}</div>`:'<p class="bk-pb">Henüz hareket yok.</p>';
    const alt=[b.vilayet,b.tur,b.tip==='dijital'?(b.isletme?'İşletmede · kazanılmış hak · dijital arşiv':'Dijital arşiv'):'Kuruluyor',b.karar||b.kb?'Kuruluş: '+(b.kb?[b.kb,b.kt?tarih(b.kt):''].filter(Boolean).join(', '):b.karar):''].filter(Boolean).join(' · ');
    P=[`<section class="bk-pn gen bk-bb"><div><h2>${esc(d.ad)}</h2><p>${esc(alt)}</p></div><div class="bk-bbs"><b>%${d.yuzde}</b><span>${d.bit}/${d.top} adım</span></div><button class="bk-btn b2" data-bk="bsec" data-id="">${hk?esc(hokYer(hk.vil)):'Bütün ülke'}</button><button class="bk-btn b1" data-bk="gir" data-id="${esc(b.id)}">${b.tip==='dijital'&&b.ars!=='kuruluma'?'Arşivi aç':'Bölgeye gir'} ${ic('chev')}</button></section>`,
      bknPn('Aşamalar · tamamlanan adım','',`<div class="bk-cbl">${bknCubuk(ah,100)}</div>`),bknPn('Sıradaki iş ve onay bekleyenler','',sira),bknPn('Evrak durumu','',ev),
      bknPn('Kurumda bekleyenler','',kr),bknPn('Son hareketler','',son)];
  }
  const u=ulkeSimdi();
  return `<aside class="bk-sm"><div class="bk-lg"><span class="ip-pl">${ipLogo()}</span><small>Kurulum yönetim sistemi</small></div>
      <fieldset class="bk-fs"><legend>${hk?esc(hokYY()):'Bakanlık'}</legend><button class="bk-mi on" data-bk="ana">${ic('home')}Ana sayfa</button></fieldset>
      <div class="bk-alt">${ic('alert')}Bir bölgeyi seçince panolar o bölgenin olur; "Bölgeye gir" kurulum ekranını açar. Ekran her bölge için aynıdır.</div></aside>
    <main class="bk-mn"><header class="bk-ust"><h1>${bknAnaAd()}${hk?`<small class="bk-h1s">${esc(hokAd(hk.vil))}${SABLON.pid==='UZD'?' · sanayi bölgeleri':''}</small>`:''}</h1>
        <button class="bk-btn b2" data-bk="mevcut">${ic('plus')}Mevcut bölgeyi ekle</button><button class="bk-btn b1" data-bk="yeni">${ic('plus')}Yeni bölge aç</button>
        <span class="bk-ul ul-gos" title="Ülke giriş ekranında seçilir">${bayrak(u.kod)}${esc(u.ad||'')}</span><button class="bk-ul bk-ki" data-act="ipcik" title="Çıkış: giriş ekranına dön">${ic('user')}<span><b>${esc(ben().ad)}</b><small>${esc(ben().gorev||ben().rol)}</small></span>${ic('logout')}</button></header>
      <div class="bk-ic">
        <div class="bk-say">${sy('ulke',v?faal:'—',hk?(SABLON.pid==='UZD'?'vilayetteki sanayi bölgeleri (resmî liste)':esc(hk.vil)+' içindeki bölgeler (resmî liste)'):'ülkedeki bölgeler (resmî liste)')}${sy('kurulum',A.filter(G.kurulum).length,'platformda kuruluyor')}${sy('dijital',A.filter(G.dijital).length,'dijital arşivde')}${sy('onay',top(x=>x.d.onay),'onay bekliyor')}${sy('kurum',top(x=>x.e.kurum),'evrak kurumda bekliyor')}${sy('gecik',top(x=>x.d.gecik),'gecikmiş adım')}</div>
        ${serit}
        <div class="bk-gr">${P.join('')}</div>
        <p class="bk-dip">Kıyaslama, sıralama ve tavsiye IQIndustry'de; bu sayfa yalnız ölçer ve gösterir.</p>
      </div></main>
    ${bknUi.form?bknForm():''}`; }
/* Mevcut bölgeyi ekle: 1) ülke listesinden seç (resmî kaynaklı hazır liste) 2) bakanlık envanteri (Excel/CSV) 3) elle */
const bknVeri=()=>{ const v=(typeof MEVCUT_BOLGE!=='undefined'&&MEVCUT_BOLGE[SABLON.pid])||null, h=bknHok();
  return v&&h?Object.assign({},v,{bolgeler:v.bolgeler.filter(b=>idariEs(b.il)===h.vil&&(SABLON.pid!=='UZD'||BKN_HTUR.includes(b.tur))),sayim:[]}):v; };
const bknGore=()=>(idari()||{}).gore||'vilayete göre';
const bknTurAd=(v,k)=>((v&&v.turler||[]).find(t=>t.kod===k)||{}).ad||k||'';
const bknEklendi=()=>new Set(bknListe().map(b=>b.lid).filter(Boolean));
function bknListeSekme(){ const v=bknVeri(), f=bknUi.lf||{q:'',il:'',tur:''};
  if(!v||!v.bolgeler.length) return `<div class="bk-bos2">${ic('alert')}<div><b>${esc(ulkeSimdi().ad||'')} için liste henüz hazır değil.</b><p>Resmî kaynaklardan toplanıyor. Bu arada bakanlık envanterini yükleyebilir ya da bölgeyi elle ekleyebilirsiniz.</p></div></div>`;
  const E=bknEklendi(), q=f.q.toLocaleLowerCase('tr');
  const R=v.bolgeler.filter(b=>(!f.il||(idariEs(b.il)||b.il)===f.il)&&(!f.tur||b.tur===f.tur)&&(!q||[b.ad,b.ady,b.il,b.kb].join(' ').toLocaleLowerCase('tr').includes(q)));
  const iller=[...new Set(v.bolgeler.map(b=>idariEs(b.il)||b.il).filter(Boolean))].sort((x,y)=>x.localeCompare(y,'tr')); /* resmî birim adıyla */
  const turS=v.turler.filter(t=>v.bolgeler.some(b=>b.tur===t.kod));
  const say=v.turler.map(t=>{ const n=v.bolgeler.filter(b=>b.tur===t.kod&&b.du!=='kapatildi'&&b.du!=='birlesti').length, sm=(v.sayim||[]).filter(x=>x.tur===t.kod&&typeof x.sayi==='number').sort((x,y)=>(y.tarih||'').localeCompare(x.tarih||''))[0];
    return n||sm?`<span title="${sm?esc('Resmî sayı: '+sm.sayi+' ('+(sm.tarih||'')+')'):''}">${esc(t.ad)} <b>${n}${sm?'/'+sm.sayi:''}</b></span>`:''; }).filter(Boolean).join(' · ');
  const sat=b=>{ const ek=E.has(b.id), ku=b.ku||b.kn;
    return `<tr class="${ek?'ek':''}"><td><b>${esc(b.ad||b.ady||'')}</b>${b.ady&&b.ady!==b.ad?`<small>${esc(b.ady)}</small>`:''}</td><td>${esc(bknTurAd(v,b.tur))}</td><td>${esc(b.il||'—')}</td>
      <td>${esc([b.kb,b.kt].filter(Boolean).join(' · ')||'—')}</td><td>${ku&&/^https:\/\//.test(ku)?`<a href="${esc(ku)}" target="_blank" rel="noopener">Kaynak ↗</a>`:'—'}</td>
      <td>${b.du&&b.du!=='faal'?`<span class="bk-t tk">${esc({kapatildi:'Kapatıldı',birlesti:'Birleşti',kuruluyor:'Kuruluyor',askida:'Askıda',bilinmiyor:'Durumu bilinmiyor'}[b.du]||b.du)}</span>`:''}${ek?'<span class="bk-t te">Eklendi</span>':b.te?'<span class="bk-t tb">Teyit bekliyor</span>':'<span class="bk-t ty">Kararı okundu</span>'}</td>
      <td>${ek?'':`<button class="bk-sec" data-bk="lsec" data-id="${esc(b.id)}">Seç</button>`}</td></tr>`; };
  return `<div class="bk-ara"><input data-bkl="q" value="${esc(f.q)}" placeholder="Bölge adı, il veya karar ile arayın"><select data-bkl="il"><option value="">İl: tümü</option>${iller.map(i=>`<option ${f.il===i?'selected':''}>${esc(i)}</option>`).join('')}</select><select data-bkl="tur"><option value="">Tür: tümü</option>${turS.map(t=>`<option value="${esc(t.kod)}" ${f.tur===t.kod?'selected':''}>${esc(t.ad)}</option>`).join('')}</select></div>
    <div class="bk-tw"><table class="bk-tb"><thead><tr><th>Bölge</th><th>Tür</th><th>İl</th><th>Kuruluş belgesi</th><th>Kaynak</th><th>Durum</th><th></th></tr></thead><tbody>${R.slice(0,300).map(sat).join('')||'<tr><td colspan="7" class="bk-bos">Aramaya uyan bölge yok.</td></tr>'}</tbody></table></div>
    ${R.length>300?`<p class="nt">${R.length} bölgeden ilk 300'ü görünüyor; il, tür veya adla daraltın.</p>`:''}<p class="nt bk-ozet">Listede: ${say||'—'}. Güncelleme ${esc(v.guncel||'')}. Resmî sayının altındaki kısım henüz listede yok; bakanlık envanteriyle veya elle tamamlanır.</p>`; }
function bknExcelSekme(){ const r=bknUi.csv;
  return `<p class="nt">Bakanlığın bölge envanterini Excel'de “CSV UTF-8” olarak kaydedip yükleyin. Sütunlar: ad; tür; il; alan_ha; kuruluş_belgesi; kuruluş_tarihi; durum (kurulum / işletme).</p>
    <div class="bk-xl"><button class="bk-btn" data-bk="sablon">${ic('file')}Şablonu indir</button><label class="bk-btn b2">${ic('plus')}CSV dosyası seç<input type="file" accept=".csv,text/csv" data-bkcsv hidden></label></div>
    ${r?`<p class="nt">${r}</p>`:''}`; }
function bknElleSekme(){ const p=bknUi.on||{}, hk=bknHok(), IL=idariListe(), pil=p.il?(idariEs(p.il)||p.il):'', vil=hk?`<select data-bkf="vilayet"><option selected>${esc(hk.vil)}</option></select>`:IL.length?`<select data-bkf="vilayet"><option value="">Seçin</option>${IL.map(v=>`<option ${pil===v?'selected':''}>${esc(v)}</option>`).join('')}${pil&&!IL.includes(pil)?`<option selected>${esc(pil)}</option>`:''}</select>`:`<input data-bkf="vilayet" value="${esc(p.il||'')}" placeholder="İl / bölge">`;
  const turler=[...new Set([...(bknVeri()?bknVeri().turler.map(t=>t.ad):[]),...BKN_TUR])], ta=p.tur?bknTurAd(bknVeri(),p.tur):'';
  return `${p.id?`<div class="bk-kay">${ic('file')}<span>Listeden: <b>${esc(p.ad||p.ady||'')}</b> · kaynak ${p.ku||p.kn?`<a href="${esc(p.ku||p.kn)}" target="_blank" rel="noopener">aç ↗</a>`:'yok'}${p.te?' · teyit bekliyor':''}</span><button data-bk="lbos">Temizle</button></div>`:''}
    <label>Bölge adı<input data-bkf="ad" value="${esc(p.ad||p.ady||'')}" placeholder="Bölgenin resmî adı"></label>
    <div class="iki"><label>İl / vilayet${vil}</label><label>Tür<select data-bkf="tur"><option value="">Seçin</option>${turler.map(t=>`<option ${t===ta?'selected':''}>${esc(t)}</option>`).join('')}</select></label></div>
    <div class="iki uc"><label>Alan (ha)<input data-bkf="alan" type="number" min="0" value="${esc(p.ha!=null?p.ha:'')}" placeholder="0"></label><label>Kuruluş kararı<input data-bkf="karar" value="${esc(p.kb||'')}" placeholder="Karar sayısı"></label><label>Kuruluş tarihi<input data-bkf="kt" type="date" value="${esc(p.kt||'')}"></label></div>
    <div class="bk-rd"><span>Bugünkü durum</span><label><input type="radio" name="bkd" value="kurulum" checked>Kurulumu sürüyor</label><label><input type="radio" name="bkd" value="isletme" ${p.du==='faal'?'checked':''}>İşletmede</label></div>
    <p class="nt">${ic('shield')}Yeni kanunun isteyip eski kuruluşta olmayanlar eksik sayılmaz, “kazanılmış hak” olarak görünür.</p>
    <footer><button class="bk-btn" data-bk="kapat">Vazgeç</button><button class="bk-btn b1" data-bk="kaydet">Kaydet ve arşive başla</button></footer>`; }
function bknForm(){ const sk=bknUi.sek||(bknVeri()?'liste':'elle'), t=(k,a)=>`<button class="bk-ch ${sk===k?'on':''}" data-bk="sek" data-id="${k}">${a}</button>`;
  return `<div class="bk-ort" data-bk="kapat"></div><div class="bk-frm ${sk==='liste'?'gen':''}" role="dialog" aria-label="Mevcut bölgeyi ekle">
    <header><b>Mevcut bölgeyi ekle</b><button data-bk="kapat" aria-label="Kapat">${ic('x')}</button></header>
    <div class="bk-fl">${t('liste','Ülke listesinden seç')}${t('excel','Bakanlık envanterini yükle')}${t('elle',bknUi.on?'Seçilen bölge':'Listede yok: elle ekle')}</div>
    ${sk==='liste'?bknListeSekme():sk==='excel'?bknExcelSekme():bknElleSekme()}</div>`; }
function bknCsvOku(txt){ const sat=txt.replace(/^\uFEFF/,'').split(/\r?\n/).filter(x=>x.trim()); if(!sat.length) return 0;
  const ay=(sat[0].match(/;/g)||[]).length>=(sat[0].match(/,/g)||[]).length?';':',';
  const bol=l=>{ const o=[]; let c='',t=false; for(const ch of l){ if(ch==='"'){ t=!t; continue; } if(ch===ay&&!t){ o.push(c.trim()); c=''; } else c+=ch; } o.push(c.trim()); return o; };
  const bas=/^\s*"?ad"?\s*[;,]/i.test(sat[0])?1:0, L=bknListe(); let n=0;
  sat.slice(bas).forEach((l,i)=>{ const [ad,tur,il,alan,kb,kt,du]=bol(l); if(!ad) return;
    L.push({id:'b'+Date.now().toString(36)+i,olus:bugun(),ad,tur:tur||'',vilayet:il||'',alan:alan||'',karar:[kb,kt].filter(Boolean).join(', '),kb:kb||'',kt:arsTarihOku(kt),tip:'dijital',isletme:/işlet|islet/i.test(du||''),kaynak:'Bakanlık envanteri'}); n++; });
  bknYaz(L); return n; }
function bknCiz(){ let el=document.getElementById('bkn'); if(!el){ el=document.createElement('div'); el.id='bkn'; document.body.appendChild(el); }
  el.innerHTML=bknSayfa(); }
function bknAc(){ if(typeof arsKapa==='function') arsKapa(); bknUi.form=false; bknCiz(); document.documentElement.classList.add('bk-acik'); window.scrollTo(0,0);
  try{ if(location.hash!=='#bakanlik') history.replaceState(null,'','#bakanlik'); }catch(e){} gYol.length=0; gSon=null; }
function bknKapa(){ document.documentElement.classList.remove('bk-acik'); }
/* Bölge açılınca doğrudan sıradaki adım (fabriq 2027-01-01: Yapılacaklar kalktı); #sirada adresi uyari.js'de çözülür */
function bknGir(id,h){ const hb=bknListe().find(x=>x.id===id); if(!h&&hb&&hb.tip==='dijital'&&hb.ars!=='kuruluma') h='arsiv';
  if(id===BOLGE_AKTIF&&h==='arsiv'){ try{ history.pushState({iq:1},'','#arsiv'); }catch(e){} gYol.length=0; gSon=null; return void arsAc(); }
  if(id===BOLGE_AKTIF){ bknKapa(); try{ history.pushState({iq:1},'','#'+(h||'sirada')); }catch(e){} gYol.length=0; gSon=null; if(h&&h!=='sirada') git(h,null); else siradakiGit(); return; }
  try{ localStorage.setItem('iqb-aktif-'+SABLON.pid,id); }catch(e){} location.hash='#'+(h||'sirada'); ipIcYenile(); location.reload(); }
function bknYeni(meta){ const L=bknListe(), id='b'+Date.now().toString(36);
  L.push(Object.assign({id,olus:bugun()},meta)); bknYaz(L);
  try{ localStorage.setItem(bolgeAnahtar(id)+'|bos1','1'); }catch(e){} bknGir(id); }
/* Bölge ekranında üst çubuğun başında: ‹ Bakanlık ana sayfası / bölge adı */
function bknKirinti(){ const b=bknBu(), d=bknDurum(b);
  return `<button class="bk-kir" data-bk="ac" title="${bknAnaAd()}na dön">${ic('undo')}${bknAnaAd()}</button><span class="bk-kad">/ ${esc(d.ad)}</span>${b.tip==='dijital'?`<button class="bk-kir" data-ar="ac" title="Bölgenin dijital arşivi">${ic('folder')}Dijital arşiv</button>`:''}`; }
document.addEventListener('click',e=>{ const t=e.target.closest('[data-bk]'); if(!t) return; const a=t.dataset.bk;
  if(a==='ac'){ e.preventDefault(); bknAc(); return; }
  if(!t.closest('#bkn')) return;
  if(a==='gir') return bknGir(t.dataset.id,t.dataset.h);
  if(a==='sec'&&t.dataset.id==='onay'){ const hk=bknHok(), B=bknListe().filter(b=>b.tip==='dijital'&&b.ars!=='kuruluma'&&(!hk||!b.vilayet||b.vilayet===hk.vil)&&bknDurum(b).onay), N=bknListe().filter(b=>(!hk||!b.vilayet||b.vilayet===hk.vil)&&bknDurum(b).onay); if(B.length===1&&N.length===1) return bknGir(B[0].id); } /* mühür bekleyen tek arşiv: kutudan doğrudan açılır */
  if(a==='sec'){ bknUi.sec=bknUi.sec===t.dataset.id?'ulke':t.dataset.id; bknUi.bs=''; bknUi.kurum=''; return bknCiz(); }
  if(a==='bsec'){ bknUi.bs=t.dataset.id; return bknCiz(); }
  if(a==='lkurum'){ bknUi.kurum=bknUi.kurum===t.dataset.id?'':t.dataset.id; return bknCiz(); }
  if(a==='ltur'||a==='lil'){ bknUi.lf={q:'',il:a==='lil'?t.dataset.id:'',tur:a==='ltur'?t.dataset.id:''}; bknUi.form=true; bknUi.sek=null; bknUi.on=null; bknUi.csv=''; return bknCiz(); }
  if(a==='yeni'){ const n=bknListe().length+1, hk=bknHok(); return bknYeni(Object.assign({ad:'Bölge '+n,tip:'kurulum'},hk?Object.assign({vilayet:hk.vil},SABLON.pid==='UZD'?{tur:'Sanayi bölgesi'}:{}):{})); }
  if(a==='mevcut'){ if(!t.classList.contains('bk-il2')) bknUi.lf=null; bknUi.form=true; bknUi.sek=null; bknUi.on=null; bknUi.csv=''; return bknCiz(); }
  if(a==='sek'){ bknUi.sek=t.dataset.id; return bknCiz(); }
  if(a==='lsec'){ const v=bknVeri(); bknUi.on=v&&v.bolgeler.find(b=>b.id===t.dataset.id)||null; bknUi.sek='elle'; return bknCiz(); }
  if(a==='lbos'){ bknUi.on=null; return bknCiz(); }
  if(a==='sablon'){ const csv='\uFEFFad;tür;il;alan_ha;kuruluş_belgesi;kuruluş_tarihi;durum\nÖrnek bölge;Küçük sanayi bölgesi;Semerkant;25;Karar no.;2019-05-01;işletme\n', u=URL.createObjectURL(new Blob([csv],{type:'text/csv'})), x=document.createElement('a'); x.href=u; x.download='bolge-envanteri-sablon.csv'; document.body.appendChild(x); x.click(); x.remove(); setTimeout(()=>URL.revokeObjectURL(u),1000); return; }
  if(a==='kapat'){ bknUi.form=false; bknUi.on=null; return bknCiz(); }
  if(a==='kaydet'){ const v=k=>((document.querySelector(`[data-bkf="${k}"]`)||{}).value||'').trim(); const ad=v('ad');
    if(!ad){ const f=document.querySelector('[data-bkf="ad"]'); if(f){ f.classList.add('hata'); f.focus(); } return; }
    const isl=(document.querySelector('input[name="bkd"]:checked')||{}).value==='isletme';
    const o=bknUi.on, kb=v('karar'), kt=v('kt'); return bknYeni(Object.assign({ad,vilayet:v('vilayet'),tur:v('tur'),alan:v('alan'),karar:[kb,kt].filter(Boolean).join(', '),kb,kt,tip:'dijital',isletme:isl},o?{lid:o.id,kaynak:o.ku||o.kn||'',teyit:o.te?0:1}:{})); }
});
document.addEventListener('input',e=>{ const k=e.target.dataset&&e.target.dataset.bkl; if(!k||!e.target.closest('#bkn')) return; bknUi.lf=Object.assign({q:'',il:'',tur:''},bknUi.lf,{[k]:e.target.value});
  const pos=e.target.selectionStart; bknCiz(); const n=document.querySelector(`[data-bkl="${k}"]`); if(n){ n.focus(); if(k==='q'&&n.setSelectionRange) n.setSelectionRange(pos,pos); } });
document.addEventListener('change',e=>{ const f=e.target.closest&&e.target.closest('[data-bkcsv]'); if(!f||!f.files||!f.files[0]) return; const r=new FileReader();
  r.onload=()=>{ const n=bknCsvOku(String(r.result||'')); bknUi.csv=n?`${n} bölge eklendi. Ana sayfada “dijital arşivde” kutusunda görünür.`:'Dosyada bölge satırı bulunamadı.'; bknCiz(); }; r.readAsText(f.files[0],'utf-8'); });
/* Bölgenin ilk açılışında bakanlıkta girilen ad künyeye geçer (künye boşsa) */
function bknKunye(){ const b=bknBu(); if(!b||b.tip!=='dijital'||!b.ad) return; S.kunye=S.kunye||{}; if(!S.kunye.bolge){ S.kunye.bolge={v:b.ad,kay:'Bakanlık kaydı'}; sakla(); } }
/* Temizlik turu (1, 2): bakanlık ana sayfası yalnız girişte Bakanlık rolüyle açılır; öteki roller ve girişsiz açılış bakanlık sayfasını görmez */
function bknBasla(h0){ bknKunye(); if((!h0||h0==='bakanlik')&&ipGirdi()&&ben().rol==='Bakanlık') return bknAc();
  if(h0==='arsiv'||(!h0&&ipGirdi()&&bknBu().tip==='dijital'&&bknBu().ars!=='kuruluma')) arsAc(); }
