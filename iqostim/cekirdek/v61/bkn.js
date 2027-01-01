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
  if(!s||!s.adim){ o.top=SABLON.adimlar.length; o.bit=SABLON.adimlar.filter(a=>a.kosul&&!ORNEK.varyant[a.kosul]).length; o.yuzde=Math.round(o.bit*100/o.top); return o; }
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
  return o; }
const BKN_TUR=['Serbest ekonomik bölge','Sanayi bölgesi','Küçük sanayi bölgesi','Teknopark','İhtisas bölgesi','Diğer'];
let bknUi={filtre:'hepsi',form:false};
function bknKart(b){ const d=bknDurum(b), dj=b.tip==='dijital';
  const nokta=!d.bas?'g':d.onay?'s':'y';
  const et=dj?(b.isletme?`<span class="bk-et e3">${ic('shield')}İşletmede · kazanılmış hak</span>`:`<span class="bk-et e2">Dijitalleştiriliyor</span>`):`<span class="bk-et e1">Kuruluyor</span>`;
  const alt=[b.vilayet,b.tur,b.alan?b.alan+' ha':''].filter(Boolean).join(' · ')||'Vilayet ve tür hazırlık sorularından gelecek';
  const is=dj&&!d.bas?`${ic('file')}Kuruluş geçmişi A–H evrakıyla girilecek`:d.sira?`<span class="bk-hc" style="--hc:${d.asama.c}">${d.asama.id}</span>${esc(d.sira.ad)}`:d.asama?esc(d.asama.kisa):'Başlanmadı · A Kurucu';
  return `<button class="bk-kr ${b.id===BOLGE_AKTIF?'on':''}" data-bk="gir" data-id="${esc(b.id)}" title="${esc(d.ad)} ekranını aç">
    <div class="t"><span class="bk-d ${nokta}"></span><b>${esc(d.ad)}</b>${d.ornek?'<span class="dn-tg sm">ÖRNEK</span>':''}</div>
    <div class="m">${esc(alt)}</div>${et}
    <div class="bk-bar ${dj?'b2':''}"><i style="width:${d.yuzde}%"></i></div>
    <div class="bk-bs"><span>%${d.yuzde}</span><span>${d.bit}/${d.top} adım</span>${d.onay?`<span class="bk-on">${d.onay} onay bekliyor</span>`:''}</div>
    ${d.eksik||d.gecik?`<div class="bk-uy">${d.eksik?`<span>${ic('alert')}${d.eksik} adımda eksik</span>`:''}${d.gecik?`<span>${ic('clock')}${d.gecik} gecikme</span>`:''}</div>`:''}
    <div class="x">${is}</div>
    ${dj&&b.karar?`<div class="k">${ic('file')}Kuruluş: ${esc(b.karar)}</div>`:''}</button>`; }
function bknSayfa(){
  const L=bknListe(), D=L.map(b=>[b,bknDurum(b)]);
  const kur=L.filter(b=>b.tip!=='dijital').length, dj=L.filter(b=>b.tip==='dijital'&&!b.isletme).length, isl=L.filter(b=>b.tip==='dijital'&&b.isletme).length;
  const onay=D.reduce((t,[,d])=>t+d.onay,0);
  const F={hepsi:L, kurulum:L.filter(b=>b.tip!=='dijital'), dijital:L.filter(b=>b.tip==='dijital')}[bknUi.filtre]||L;
  const sy=(n,t)=>`<div class="bk-sy"><b>${n}</b><span>${t}</span></div>`;
  const ch=(k,t,n)=>`<button class="bk-ch ${bknUi.filtre===k?'on':''}" data-bk="filtre" data-id="${k}">${t} <em>${n}</em></button>`;
  const u=ulkeSimdi();
  return `<aside class="bk-sm"><div class="bk-lg"><span class="ip-pl">${ipLogo()}</span><small>Kurulum yönetim sistemi</small></div>
      <fieldset class="bk-fs"><legend>Bakanlık</legend><button class="bk-mi on" data-bk="ana">${ic('home')}Ana sayfa</button></fieldset>
      <div class="bk-alt">${ic('alert')}Bir bölgeye basınca o bölgenin kurulum ekranı açılır. Ekran her bölge için aynıdır.</div></aside>
    <main class="bk-mn"><header class="bk-ust"><h1>Bakanlık ana sayfası</h1>
        <button class="bk-btn b2" data-bk="mevcut">${ic('plus')}Mevcut bölgeyi ekle</button><button class="bk-btn b1" data-bk="yeni">${ic('plus')}Yeni bölge aç</button>
        <span class="bk-ul ul-gos" title="Ülke giriş ekranında seçilir">${bayrak(u.kod)}${esc(u.ad||'')}</span><button class="bk-ul bk-ki" data-act="ipcik" title="Çıkış: giriş ekranına dön">${ic('user')}<span><b>${esc(ben().ad)}</b><small>${esc(ben().gorev||ben().rol)}</small></span>${ic('logout')}</button></header>
      <div class="bk-ic">
        <div class="bk-say">${sy(L.length,'bölge')}${sy(kur,'kuruluyor')}${sy(dj,'dijitalleştiriliyor')}${sy(isl,'işletmede, kayıtlı')}${sy(onay,'onay bekliyor')}</div>
        <div class="bk-fl">${ch('hepsi','Tümü',L.length)}${ch('kurulum','Kuruluyor',kur)}${ch('dijital','Eski bölgeler',dj+isl)}</div>
        <div class="bk-kg">${F.map(bknKart).join('')||'<p class="bk-bos">Bu grupta bölge yok.</p>'}</div>
      </div></main>
    ${bknUi.form?bknForm():''}`; }
function bknForm(){ const vil=SABLON.pid==='UZD'?`<select data-bkf="vilayet"><option value="">Seçin</option>${IQS_VIL.map(([,v])=>`<option>${esc(v)}</option>`).join('')}</select>`:`<input data-bkf="vilayet" placeholder="Vilayet / il">`;
  return `<div class="bk-ort" data-bk="kapat"></div><div class="bk-frm" role="dialog" aria-label="Mevcut bölgeyi ekle">
    <header><b>Mevcut bölgeyi ekle</b><button data-bk="kapat" aria-label="Kapat">${ic('x')}</button></header>
    <p class="nt">Eskiden kurulmuş bölge dijitalleştirme kaydıyla girilir. Kaydedince bölgenin kurulum ekranı açılır; kuruluş geçmişi A–H evrakıyla oraya işlenir.</p>
    <label>Bölge adı<input data-bkf="ad" placeholder="Bölgenin resmî adı"></label>
    <div class="iki"><label>Vilayet${vil}</label><label>Tür<select data-bkf="tur"><option value="">Seçin</option>${BKN_TUR.map(t=>`<option>${esc(t)}</option>`).join('')}</select></label></div>
    <div class="iki"><label>Alan (ha)<input data-bkf="alan" type="number" min="0" placeholder="0"></label><label>Kuruluş kararı<input data-bkf="karar" placeholder="Karar sayısı ve tarihi"></label></div>
    <div class="bk-rd"><span>Bugünkü durum</span><label><input type="radio" name="bkd" value="kurulum" checked>Kurulumu sürüyor</label><label><input type="radio" name="bkd" value="isletme">İşletmede</label></div>
    <p class="nt">${ic('shield')}Yeni kanunun isteyip eski kuruluşta olmayanlar eksik sayılmaz, “kazanılmış hak” olarak görünür.</p>
    <footer><button class="bk-btn" data-bk="kapat">Vazgeç</button><button class="bk-btn b1" data-bk="kaydet">Kaydet ve bölgeyi aç</button></footer></div>`; }
function bknCiz(){ let el=document.getElementById('bkn'); if(!el){ el=document.createElement('div'); el.id='bkn'; document.body.appendChild(el); }
  el.innerHTML=bknSayfa(); }
function bknAc(){ bknUi.form=false; bknCiz(); document.documentElement.classList.add('bk-acik'); window.scrollTo(0,0);
  try{ if(location.hash!=='#bakanlik') history.replaceState(null,'','#bakanlik'); }catch(e){} }
function bknKapa(){ document.documentElement.classList.remove('bk-acik'); }
/* Bölge açılınca doğrudan sıradaki adım (fabriq 2027-01-01: Yapılacaklar kalktı); #sirada adresi uyari.js'de çözülür */
function bknGir(id,h){ if(id===BOLGE_AKTIF){ bknKapa(); try{ history.replaceState(null,'','#'+(h||'sirada')); }catch(e){} if(h&&h!=='sirada') git(h,null); else siradakiGit(); return; }
  try{ localStorage.setItem('iqb-aktif-'+SABLON.pid,id); }catch(e){} location.hash='#'+(h||'sirada'); ipIcYenile(); location.reload(); }
function bknYeni(meta){ const L=bknListe(), id='b'+Date.now().toString(36);
  L.push(Object.assign({id,olus:bugun()},meta)); bknYaz(L);
  try{ localStorage.setItem(bolgeAnahtar(id)+'|bos1','1'); }catch(e){} bknGir(id); }
/* Bölge ekranında üst çubuğun başında: ‹ Bakanlık ana sayfası / bölge adı */
function bknKirinti(){ const b=bknBu(), d=bknDurum(b);
  return `<button class="bk-kir" data-bk="ac" title="Bakanlık ana sayfasına dön">${ic('undo')}Bakanlık ana sayfası</button><span class="bk-kad">/ ${esc(d.ad)}${b.tip==='dijital'?' · Dijitalleştirme':''}</span>`; }
document.addEventListener('click',e=>{ const t=e.target.closest('[data-bk]'); if(!t) return; const a=t.dataset.bk;
  if(a==='ac'){ e.preventDefault(); bknAc(); return; }
  if(!t.closest('#bkn')) return;
  if(a==='gir') return bknGir(t.dataset.id);
  if(a==='filtre'){ bknUi.filtre=t.dataset.id; return bknCiz(); }
  if(a==='yeni'){ const n=bknListe().length+1; return bknYeni({ad:'Bölge '+n,tip:'kurulum'}); }
  if(a==='mevcut'){ bknUi.form=true; bknCiz(); const f=document.querySelector('[data-bkf="ad"]'); if(f) f.focus(); return; }
  if(a==='kapat'){ bknUi.form=false; return bknCiz(); }
  if(a==='kaydet'){ const v=k=>((document.querySelector(`[data-bkf="${k}"]`)||{}).value||'').trim(); const ad=v('ad');
    if(!ad){ const f=document.querySelector('[data-bkf="ad"]'); if(f){ f.classList.add('hata'); f.focus(); } return; }
    const isl=(document.querySelector('input[name="bkd"]:checked')||{}).value==='isletme';
    return bknYeni({ad,vilayet:v('vilayet'),tur:v('tur'),alan:v('alan'),karar:v('karar'),tip:'dijital',isletme:isl}); }
});
/* Bölgenin ilk açılışında bakanlıkta girilen ad künyeye geçer (künye boşsa) */
function bknKunye(){ const b=bknBu(); if(!b||b.tip!=='dijital'||!b.ad) return; S.kunye=S.kunye||{}; if(!S.kunye.bolge){ S.kunye.bolge={v:b.ad,kay:'Bakanlık kaydı'}; sakla(); } }
/* Temizlik turu (1, 2): bakanlık ana sayfası yalnız girişte Bakanlık rolüyle açılır; öteki roller ve girişsiz açılış bakanlık sayfasını görmez */
function bknBasla(h0){ bknKunye(); if((!h0||h0==='bakanlik')&&ipGirdi()&&ben().rol==='Bakanlık') bknAc(); }
