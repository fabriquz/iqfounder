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
/* Mevcut bölgeyi ekle: 1) ülke listesinden seç (resmî kaynaklı hazır liste) 2) bakanlık envanteri (Excel/CSV) 3) elle */
const bknVeri=()=>(typeof MEVCUT_BOLGE!=='undefined'&&MEVCUT_BOLGE[SABLON.pid])||null;
const bknTurAd=(v,k)=>((v&&v.turler||[]).find(t=>t.kod===k)||{}).ad||k||'';
const bknEklendi=()=>new Set(bknListe().map(b=>b.lid).filter(Boolean));
function bknListeSekme(){ const v=bknVeri(), f=bknUi.lf||{q:'',il:'',tur:''};
  if(!v||!v.bolgeler.length) return `<div class="bk-bos2">${ic('alert')}<div><b>${esc(ulkeSimdi().ad||'')} için liste henüz hazır değil.</b><p>Resmî kaynaklardan toplanıyor. Bu arada bakanlık envanterini yükleyebilir ya da bölgeyi elle ekleyebilirsiniz.</p></div></div>`;
  const E=bknEklendi(), q=f.q.toLocaleLowerCase('tr');
  const R=v.bolgeler.filter(b=>(!f.il||b.il===f.il)&&(!f.tur||b.tur===f.tur)&&(!q||[b.ad,b.ady,b.il,b.kb].join(' ').toLocaleLowerCase('tr').includes(q)));
  const iller=[...new Set(v.bolgeler.map(b=>b.il).filter(Boolean))].sort((x,y)=>x.localeCompare(y,'tr'));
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
function bknElleSekme(){ const p=bknUi.on||{}, vil=SABLON.pid==='UZD'?`<select data-bkf="vilayet"><option value="">Seçin</option>${IQS_VIL.map(([,v])=>`<option ${p.il===v?'selected':''}>${esc(v)}</option>`).join('')}${p.il&&!IQS_VIL.some(([,v])=>v===p.il)?`<option selected>${esc(p.il)}</option>`:''}</select>`:`<input data-bkf="vilayet" value="${esc(p.il||'')}" placeholder="İl / bölge">`;
  const turler=[...new Set([...(bknVeri()?bknVeri().turler.map(t=>t.ad):[]),...BKN_TUR])], ta=p.tur?bknTurAd(bknVeri(),p.tur):'';
  return `${p.id?`<div class="bk-kay">${ic('file')}<span>Listeden: <b>${esc(p.ad||p.ady||'')}</b> · kaynak ${p.ku||p.kn?`<a href="${esc(p.ku||p.kn)}" target="_blank" rel="noopener">aç ↗</a>`:'yok'}${p.te?' · teyit bekliyor':''}</span><button data-bk="lbos">Temizle</button></div>`:''}
    <label>Bölge adı<input data-bkf="ad" value="${esc(p.ad||p.ady||'')}" placeholder="Bölgenin resmî adı"></label>
    <div class="iki"><label>İl / vilayet${vil}</label><label>Tür<select data-bkf="tur"><option value="">Seçin</option>${turler.map(t=>`<option ${t===ta?'selected':''}>${esc(t)}</option>`).join('')}</select></label></div>
    <div class="iki"><label>Alan (ha)<input data-bkf="alan" type="number" min="0" value="${esc(p.ha!=null?p.ha:'')}" placeholder="0"></label><label>Kuruluş kararı<input data-bkf="karar" value="${esc([p.kb,p.kt].filter(Boolean).join(', '))}" placeholder="Karar sayısı ve tarihi"></label></div>
    <div class="bk-rd"><span>Bugünkü durum</span><label><input type="radio" name="bkd" value="kurulum" checked>Kurulumu sürüyor</label><label><input type="radio" name="bkd" value="isletme" ${p.du==='faal'?'checked':''}>İşletmede</label></div>
    <p class="nt">${ic('shield')}Yeni kanunun isteyip eski kuruluşta olmayanlar eksik sayılmaz, “kazanılmış hak” olarak görünür.</p>
    <footer><button class="bk-btn" data-bk="kapat">Vazgeç</button><button class="bk-btn b1" data-bk="kaydet">Kaydet ve bölgeyi aç</button></footer>`; }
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
    L.push({id:'b'+Date.now().toString(36)+i,olus:bugun(),ad,tur:tur||'',vilayet:il||'',alan:alan||'',karar:[kb,kt].filter(Boolean).join(', '),tip:'dijital',isletme:/işlet|islet/i.test(du||''),kaynak:'Bakanlık envanteri'}); n++; });
  bknYaz(L); return n; }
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
  if(a==='mevcut'){ bknUi.form=true; bknUi.sek=null; bknUi.on=null; bknUi.csv=''; return bknCiz(); }
  if(a==='sek'){ bknUi.sek=t.dataset.id; return bknCiz(); }
  if(a==='lsec'){ const v=bknVeri(); bknUi.on=v&&v.bolgeler.find(b=>b.id===t.dataset.id)||null; bknUi.sek='elle'; return bknCiz(); }
  if(a==='lbos'){ bknUi.on=null; return bknCiz(); }
  if(a==='sablon'){ const csv='\uFEFFad;tür;il;alan_ha;kuruluş_belgesi;kuruluş_tarihi;durum\nÖrnek bölge;Küçük sanayi bölgesi;Semerkant;25;Karar no.;2019-05-01;işletme\n', u=URL.createObjectURL(new Blob([csv],{type:'text/csv'})), x=document.createElement('a'); x.href=u; x.download='bolge-envanteri-sablon.csv'; document.body.appendChild(x); x.click(); x.remove(); setTimeout(()=>URL.revokeObjectURL(u),1000); return; }
  if(a==='kapat'){ bknUi.form=false; bknUi.on=null; return bknCiz(); }
  if(a==='kaydet'){ const v=k=>((document.querySelector(`[data-bkf="${k}"]`)||{}).value||'').trim(); const ad=v('ad');
    if(!ad){ const f=document.querySelector('[data-bkf="ad"]'); if(f){ f.classList.add('hata'); f.focus(); } return; }
    const isl=(document.querySelector('input[name="bkd"]:checked')||{}).value==='isletme';
    const o=bknUi.on; return bknYeni(Object.assign({ad,vilayet:v('vilayet'),tur:v('tur'),alan:v('alan'),karar:v('karar'),tip:'dijital',isletme:isl},o?{lid:o.id,kaynak:o.ku||o.kn||'',teyit:o.te?0:1}:{})); }
});
document.addEventListener('input',e=>{ const k=e.target.dataset&&e.target.dataset.bkl; if(!k||!e.target.closest('#bkn')) return; bknUi.lf=Object.assign({q:'',il:'',tur:''},bknUi.lf,{[k]:e.target.value});
  const pos=e.target.selectionStart; bknCiz(); const n=document.querySelector(`[data-bkl="${k}"]`); if(n){ n.focus(); if(k==='q'&&n.setSelectionRange) n.setSelectionRange(pos,pos); } });
document.addEventListener('change',e=>{ const f=e.target.closest&&e.target.closest('[data-bkcsv]'); if(!f||!f.files||!f.files[0]) return; const r=new FileReader();
  r.onload=()=>{ const n=bknCsvOku(String(r.result||'')); bknUi.csv=n?`${n} bölge eklendi. Ana sayfada “Eski bölgeler” altında görünür.`:'Dosyada bölge satırı bulunamadı.'; bknCiz(); }; r.readAsText(f.files[0],'utf-8'); });
/* Bölgenin ilk açılışında bakanlıkta girilen ad künyeye geçer (künye boşsa) */
function bknKunye(){ const b=bknBu(); if(!b||b.tip!=='dijital'||!b.ad) return; S.kunye=S.kunye||{}; if(!S.kunye.bolge){ S.kunye.bolge={v:b.ad,kay:'Bakanlık kaydı'}; sakla(); } }
/* Temizlik turu (1, 2): bakanlık ana sayfası yalnız girişte Bakanlık rolüyle açılır; öteki roller ve girişsiz açılış bakanlık sayfasını görmez */
function bknBasla(h0){ bknKunye(); if((!h0||h0==='bakanlik')&&ipGirdi()&&ben().rol==='Bakanlık') bknAc(); }
