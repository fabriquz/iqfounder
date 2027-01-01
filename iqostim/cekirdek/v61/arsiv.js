/* ---------- Dijital arşiv (2027-01-01) ----------
   fabriq: "Mevcut bölgeyi ekle" kurulum sürecini açmaz; kurulmuş bölge için ayrı ekran. Süreç yürümez, adımlar evrak rafıdır.
   Her evrak için: taranmış/PDF yükle, resmî yayın bağlantısı ver ya da evrak yoksa dayanağını yaz.
   Dayanak türleri: o dönem istenmiyordu · başka evrakın içinde · bu bölgede uygulanmadı · olmalıydı, kayıp (kuruma talep yazısı).
   Dönem önerisi: adımın dayandığı kanun bölgenin kuruluş tarihinden sonra çıktıysa platform "o dönem istenmiyordu" önerir, kullanıcı onaylar.
   Kayıt bitince: bakanlık uzmanı teyit eder → mühür: adımlar "tamam" olur (kuruluş tarihiyle), evraklar kurulum dosyasına girer.
   İşletmedeyse dosya kapanır; kurulumu sürüyorsa "henüz yapılmadı" işaretli adımlardan kuruluma geçilir.
   Kayıt S.ars'ta (bölgenin kendi kaydı); dosyalar kurulum dosyasıyla aynı depoda (dsKey). Adım kimlikleri değişmez. */
const ARS_KANUN={UZD:[ // yürürlük tarihleri: iqostim/kaynaklar/mevzuat-uz (03 envanter, 04 Şehircilik) ve sablon.js dayanak metni
  [/(O‘RQ|ZRU)-604\b/,'2020-02-17','O‘RQ-604'],[/VMQ-134\b/,'2020-03-09','VMQ-134'],[/O‘RQ-676\b/,'2021-02-22','O‘RQ-676'],
  [/VMQ-579\b/,'2021-09-17','VMQ-579'],[/VMQ-200\b/,'2022-04-20','VMQ-200'],[/PF-153\b/,'2022-06-13','PF-153'],
  [/O‘RQ-1036\b/,'2025-02-24','O‘RQ-1036'],[/PF-41\b/,'2025-03-04','PF-41'],[/PQ-243\b/,'2025-08-04','PQ-243'],[/PF-68\b/,'2026-04-24','PF-68']]};
const ARS_DAY={donem:'O dönem istenmiyordu',icinde:'Başka evrakın içinde',uygulanmadi:'Bu bölgede uygulanmadı',kayip:'Olmalıydı, kayıp'};
let arsUi={hat:null,ed:null,mod:null,dt:null,talep:null,msg:''};
const arsB=()=>bknBu();
const arsAcik=()=>document.documentElement.classList.contains('ar-acik');
function arsTarihOku(s){ s=String(s||''); let m=s.match(/(\d{4})-(\d{2})-(\d{2})/); if(m) return m[0]; m=s.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/); return m?`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`:''; }
const arsKt=(b=arsB())=>b.kt||arsTarihOku(b.karar);
function arsVaryant(b=arsB(),s=S){ const v=Object.assign({},s&&s.varyant||{});
  if(SABLON.pid==='UZD'&&b.tur){ const sez=/serbest ekonomik|erkin iqtisodiy/i.test(b.tur); v.sez=sez; v.szona=!sez; }
  return v; }
function arsAdimlar(b=arsB(),s=S){ const v=arsVaryant(b,s); return SABLON.sira.map(id=>ADIM[id]).filter(a=>a&&(!a.kosul||v[a.kosul])); }
const arsK=(a,i)=>a.id+'|'+i;
/* Dönem önerisi: dayanağındaki bütün mevzuat biliniyor ve hepsi kuruluştan sonra çıkmışsa */
function arsDonem(a,b=arsB()){ const T=ARS_KANUN[SABLON.pid], kt=arsKt(b); if(!T||!kt) return null;
  const tum=[...new Set((a.dayanak||'').match(/(O‘RQ|ZRU|PF|PQ|VMQ|UP|KK)-\d+/g)||[])]; if(!tum.length) return null;
  const bul=tum.map(k=>T.find(x=>x[0].test(k))); if(bul.some(x=>!x)) return null;
  if(!bul.every(x=>x[1]>kt)) return null;
  const e=bul.sort((x,y)=>x[1].localeCompare(y[1]))[0]; return {kod:e[2],t:e[1],kisa:`${e[2]} ${tarih(e[1])}'de çıktı · kuruluş ${tarih(kt)}`,metin:`${e[2]} ${tarih(e[1])} tarihinde çıktı; bölge ${tarih(kt)} tarihinde kuruldu.`}; }
function arsDurum(a,i,s=S,b=arsB()){ const x=s.ars||{}; if((x.yok||{})[a.id]) return 'yok'; const v=(x.ev||{})[arsK(a,i)];
  if(v) return v.t==='day'&&v.tur==='kayip'?'r':'g'; return arsDonem(a,b)?'y':'n'; }
function arsSay(s=S,b=arsB()){ const o={g:0,y:0,r:0,n:0,top:0}; if(!s||!s.adim) return o;
  arsAdimlar(b,s).forEach(a=>a.belgeler.forEach((_,i)=>{ const d=arsDurum(a,i,s,b); if(d==='yok') return; o[d]++; o.top++; })); return o; }
/* İlk açılış: arşiv kaydı kurulur; bakanlık listesinden gelen kuruluş kararı resmî yayın olarak hazır gelir */
function arsHazirla(){ if(S.ars) return; const b=arsB(); S.ars={ev:{},yok:{},durum:'kayit',acilis:bugun()};
  const kr=arsAdimlar().find(a=>['bolge_karari','kengash_karari'].includes(a.cikti));
  if(kr&&b.kaynak&&/^https:\/\//.test(b.kaynak)) S.ars.ev[arsK(kr,0)]={t:'link',url:b.kaynak,no:b.kb||'',tarih:arsKt(b),kurum:'',kim:'Bakanlık listesi',ts:bugun(),liste:1};
  kayit(bugun(),kimAd(ben()),'Dijital arşiv açıldı','ARS'); sakla(); }
const arsGoster=a=>`${a.id}`;
function arsDayMetin(v){ if(!v||v.t!=='day') return ''; return ARS_DAY[v.tur]+(v.not?': '+v.not:''); }
function arsOzet(v){ if(!v) return ''; if(v.t==='dosya') return `${v.dosya} · ${dsBoy(v.boyut||0)}`; if(v.t==='link') return 'Resmî yayın: '+(v.url||''); return 'Evrak yok · dayanak: '+arsDayMetin(v); }
/* ---- Satırlar ---- */
function arsMeta(v){ const m=[v.no?'sayı '+v.no:'',v.tarih?tarih(v.tarih):'',v.kurum||''].filter(Boolean).join(' · '); return m?`<span class="ar-k">${esc(m)}</span>`:''; }
function arsSatir(a,i,b){ const k=arsK(a,i), ad=a.belgeler[i], d=arsDurum(a,i,S,b), v=(S.ars.ev||{})[k], ed=arsUi.ed===k, kl=S.ars.durum!=='kayit'; /* teyitte ve mühürde kayıt kilitli; yalnız kayıp evrakın sureti yüklenir */
  const sol=`<span class="ar-ad">${esc(ad)}</span>`;
  const tus=(x,t,ikon,cl='')=>`<button class="ar-s ${cl}" data-ar="${x}" data-k="${esc(k)}">${ikon?ic(ikon):''}${t}</button>`;
  const uc=()=>tus('yukle','Taranmış / PDF yükle','upload')+tus('link','Resmî yayın bağlantısı','route')+tus('day','Evrak yok: dayanağı yaz','scale');
  if(d==='yok') return `<div class="ar-ev n yk">${sol}<span class="ar-ne"><span class="ar-k">Kurulumda yapılacak</span></span></div>`;
  if(ed&&arsUi.mod==='meta'&&v) return `<div class="ar-ev g ed">${sol}<span class="ar-ne ar-frm"><span class="ar-pdf">${/pdf/.test(v.tur||'')?'PDF':'IMG'}</span><b>${esc(v.dosya)}</b>
      <input data-arf="no" value="${esc(v.no||'')}" placeholder="Sayı"><input data-arf="tarih" type="date" value="${esc(v.tarih||'')}" title="Evrak tarihi"><input data-arf="kurum" value="${esc(v.kurum||'')}" placeholder="Veren kurum" list="ar-kurum">
      ${tus('kaydet','Kaydet','check','o')}${tus('vazgec','Sonra')}</span></div>`;
  if(ed&&arsUi.mod==='link') return `<div class="ar-ev n ed">${sol}<span class="ar-ne ar-frm"><input data-arf="url" class="gen" value="${esc(v&&v.url||'')}" placeholder="https://lex.uz/..."><input data-arf="no" value="${esc(v&&v.no||'')}" placeholder="Sayı"><input data-arf="tarih" type="date" value="${esc(v&&v.tarih||'')}" title="Yayın tarihi">
      ${tus('kaydet','Kaydet','check','o')}${tus('vazgec','Vazgeç')}</span></div>`;
  if(ed&&arsUi.mod==='day'){ const dn=arsDonem(a,b), dt=arsUi.dt||(v&&v.t==='day'?v.tur:dn?'donem':'');
    const ch=Object.entries(ARS_DAY).map(([x,t])=>`<button class="ar-ch ${dt===x?'on':''} ${x==='kayip'?'kr':''}" data-ar="dt" data-id="${x}" data-k="${esc(k)}">${t}</button>`).join('');
    const ust=(S.ars.ev||{}), diger=arsAdimlar().flatMap(x=>x.belgeler.map((n,j)=>({k:arsK(x,j),ad:`${x.id} · ${n}`,v:ust[arsK(x,j)]}))).filter(x=>x.k!==k&&x.v&&(x.v.t==='dosya'||x.v.t==='link'));
    const eski=v&&v.t==='day'&&v.tur===dt?v.not||'':'';
    const det=dt==='donem'?`<input data-arf="not" class="gen" value="${esc(eski||(dn?dn.metin:''))}" placeholder="Hangi mevzuat, hangi tarih">`
      :dt==='icinde'?(diger.length?`<select data-arf="ic"><option value="">Hangi evrakın içinde?</option>${diger.map(x=>`<option value="${esc(x.k)}" ${v&&v.ic===x.k?'selected':''}>${esc(x.ad)}</option>`).join('')}</select><input data-arf="not" value="${esc(eski)}" placeholder="Hangi ek, hangi sayfa">`:`<span class="ar-k">Önce içinde bulunduğu evrakı yükleyin ya da bağlantısını verin.</span>`)
      :dt==='uygulanmadi'?`<input data-arf="not" class="gen" value="${esc(eski)}" placeholder="Kısa gerekçe (ör. bu bölgede arazi devletindi, muvafakat gerekmedi)">`
      :dt==='kayip'?`<span class="ar-k">Kaydedince kuruma talep yazısı hazırlanır; suret gelince buradan yüklenir.</span>`:'';
    return `<div class="ar-ev n ed">${sol}<span class="ar-ne ar-frm"><span class="ar-chs">${ch}</span>${det}${dt&&!(dt==='icinde'&&!diger.length)?tus('kaydet','Kaydet','check','o'):''}${tus('vazgec','Vazgeç')}</span></div>`; }
  if(d==='g'&&v.t==='dosya') return `<div class="ar-ev g">${sol}<span class="ar-ne"><span class="ar-d g"></span><span class="ar-pdf">${/pdf/.test(v.tur||'')?'PDF':'IMG'}</span>${v.dn?'<span class="dn-tg" title="Deneme için üretilmiş örnek belge">ÖRNEK</span> ':''}${esc(v.dosya)} · ${dsBoy(v.boyut||0)} ${arsMeta(v)}</span>${tus('evac','Aç','eye','o')}${kl?'':tus('meta','Bilgi')+tus('sil','','x','x')}</div>`;
  if(d==='g'&&v.t==='link') return `<div class="ar-ev g">${sol}<span class="ar-ne"><span class="ar-d g"></span>Resmî yayın${v.no?': <b>'+esc(v.no)+(v.tarih?', '+tarih(v.tarih):'')+'</b>':''} · ${/^https:\/\//.test(v.url||'')?`<a href="${esc(v.url)}" target="_blank" rel="noopener">aç ↗</a>`:''} ${v.liste?'<span class="ar-k">bakanlık listesinden geldi</span>':''}</span>${kl?'':tus('link','Değiştir')+tus('sil','','x','x')}</div>`;
  if(d==='g') { const ic2=v.tur==='icinde'&&v.ic?((x)=>{ const [id,j]=x.split('|'); return ADIM[id]?` → ${id} «${ADIM[id].belgeler[+j]||''}»`:''; })(v.ic):'';
    return `<div class="ar-ev g">${sol}<span class="ar-ne"><span class="ar-d g"></span>Dayanak: <b>${ARS_DAY[v.tur]}</b>${esc(ic2)}${v.not?' · '+esc(v.not):''}</span>${kl?'':tus('day','Değiştir')+tus('sil','','x','x')}</div>`; }
  if(d==='r') return `<div class="ar-ev r">${sol}<span class="ar-ne"><span class="ar-d r"></span>Olmalıydı, elde yok → <b>kurumdan suret istenecek</b>${v.talep?` <span class="ar-k">talep yazısı ${tarih(v.talep)}</span>`:''}</span>${tus('talep','Talep yazısı','file','o')}${tus('yukle','Suret geldi: yükle','upload')}${kl?'':tus('sil','','x','x')}</div>`;
  if(d==='y'){ const dn=arsDonem(a,b); return `<div class="ar-ev y">${sol}<span class="ar-ne"><span class="ar-d y"></span>Öneri: <b>o dönem istenmiyordu</b><small class="ar-k ar-alt">${esc(dn.kisa)}</small></span>${tus('onayla','Onayla','check','o')}${tus('yukle','Yükle','upload')}${tus('day','Başka dayanak')}</div>`; }
  return `<div class="ar-ev n">${sol}<span class="ar-ne ar-uc">${uc()}</span></div>`; }
function arsAdimKart(a,b){ const yok=!!(S.ars.yok||{})[a.id], isl=!!b.isletme, mh=S.ars.durum!=='kayit';
  return `<section class="ar-adim ${yok?'yk':''}"><h3><em>${esc(arsGoster(a))}</em><span>${esc(a.ad)}</span>${!isl&&!mh?`<button class="ar-s ${yok?'on':''}" data-ar="yok" data-id="${a.id}" title="Bu adım geçmişte yapılmadı; kuruluma geçince yapılacak">${yok?ic('check'):''}Henüz yapılmadı</button>`:''}</h3>
    ${a.belgeler.map((_,i)=>arsSatir(a,i,b)).join('')}</section>`; }
/* ---- Sayfa ---- */
function arsSayfa(){ arsHazirla(); const b=arsB(), L=arsAdimlar(), H=SABLON.hatlar.filter(h=>L.some(a=>a.hat===h.id)), c=arsSay(), kt=arsKt(b);
  if(!arsUi.hat||!H.some(h=>h.id===arsUi.hat)){ const ilk=H.find(h=>L.some(a=>a.hat===h.id&&a.belgeler.some((_,i)=>['n','y','r'].includes(arsDurum(a,i,S,b))))); arsUi.hat=(ilk||H[0]||{}).id; }
  const hs=h=>{ const o={g:0,y:0,r:0,n:0,top:0}; L.filter(a=>a.hat===h.id).forEach(a=>a.belgeler.forEach((_,i)=>{ const d=arsDurum(a,i,S,b); if(d!=='yok'){ o[d]++; o.top++; } })); return o; };
  const bar=o=>`<span class="ar-bar">${['g','y','r'].map(x=>o.top&&o[x]?`<u class="${x}" style="width:${o[x]*100/o.top}%"></u>`:'').join('')}</span>`;
  const bitH=o=>o.top>0&&!o.n&&!o.y;
  const menu=H.map(h=>{ const o=hs(h); return `<button class="ar-as ${arsUi.hat===h.id?'on':''} ${bitH(o)?'ok':''}" data-ar="hat" data-id="${h.id}"><i>${bitH(o)?ic('check'):h.id}</i><span>${esc(h.kisa||h.ad)}</span>${bar(o)}<small>${o.g}/${o.top}</small></button>`; }).join('');
  const hh=HAT[arsUi.hat]||{}, HL=L.filter(a=>a.hat===arsUi.hat), ho=hs(hh);
  const dur=S.ars.durum, isl=!!b.isletme, u=ulkeSimdi();
  const etk=isl?'İşletmede · kazanılmış hak':'Kurulumu sürüyor';
  const alt=[b.tur,b.vilayet,b.kb||b.karar?'Kuruluş: '+[b.kb||'',kt?tarih(kt):''].filter(Boolean).join(', '):'',b.kaynak&&/lex\.uz/.test(b.kaynak)?'kaynak lex.uz':''].filter(Boolean).join(' · ');
  const say=(n,t,cl)=>`<div class="ar-sy ${cl}"><b>${n}</b><span>${t}</span></div>`;
  const kalan=c.n+c.y, yetki=ben().rol==='Bakanlık'||ben().rol===YONETICI;
  let bit;
  if(dur==='kayit') bit=`<div class="ar-yol"><div><b>1</b>Bakanlık uzmanı teyit eder</div><div><b>2</b><span>Mühür: <strong>kurulum dosyası</strong> açılır<small class="ar-k" style="display:block">yazdır (A4) · arşivi indir (ZIP)</small></span></div><div><b>3</b>${isl?'Dosya kapanır, işletime devredilir':'Kalan adımdan kuruluma geçilir; adımlar bittikçe dosyanın yeni sürümü çıkar'}</div></div>
      ${kalan?`<p class="ar-not">${c.n?`${c.n} evrak boş`:''}${c.n&&c.y?', ':''}${c.y?`${c.y} öneri onay bekliyor`:''}. Hepsi karara bağlanınca teyide gönderilir.</p>`:''}
      <button class="bk-btn b1 ar-big" data-ar="gonder" ${kalan?'disabled':''}>${ic('send')}Kaydı teyide gönder</button>`;
  else if(dur==='teyit') bit=`<p class="ar-not">${ic('clock')}Teyit bekliyor · gönderen ${esc(S.ars.gon.kim)}, ${tarih(S.ars.gon.t)}</p>
      ${yetki?`<button class="bk-btn b1 ar-big" data-ar="muhur">${ic('stamp')}Teyit et ve mühürle</button><button class="bk-btn ar-big" data-ar="geri">${ic('undo')}Düzeltmeye geri gönder</button>`:'<p class="ar-not">Teyidi bakanlık uzmanı yapar.</p>'}`;
  else bit=`<p class="ar-not ok">${ic('stamp')}Mühürlendi · ${esc(S.ars.tey.kim)}, ${tarih(S.ars.tey.t)}</p>
      <p class="ar-not">${isl?'Dosya kapandı. Günlük işletme IQPark’ta yürür.':'Geçmiş adımlar tamam sayıldı; kurulum kalan adımdan sürer.'}${c.r?` ${c.r} kayıp evrakın sureti gelince buradan yüklenir.`:''}</p>
      ${isl?'':`<button class="bk-btn b1 ar-big" data-ar="kurulum">${ic('play')}Kuruluma geç</button>`}<button class="bk-btn ar-big" data-ar="dosya">${ic('print')}Kurulum dosyasını aç: yazdır · ZIP</button>`;
  const ust=ben().rol==='Bakanlık'?`<button class="bk-kir" data-bk="ac" title="Bakanlık ana sayfasına dön">${ic('undo')}Bakanlık ana sayfası</button>`:'';
  return `<aside class="bk-sm"><div class="bk-lg"><span class="ip-pl">${ipLogo()}</span><small>Kurulum yönetim sistemi</small></div>
      <fieldset class="bk-fs"><legend>Dijital arşiv</legend>${menu}</fieldset>
      <div class="bk-alt">${ic('folder')}Kurulmuş bölge: süreç yürütülmez. Adımlar yalnız evrak rafıdır.</div></aside>
    <main class="bk-mn"><header class="bk-ust">${ust}<h1 class="ar-h1">/ ${esc(bknDurum(b).ad)} · Dijital arşiv</h1>
        ${arsBdTus(c,dur)}<span class="bk-ul ul-gos">${bayrak(u.kod)}${esc(u.ad||'')}</span><button class="bk-ul bk-ki" data-act="ipcik" title="Çıkış: giriş ekranına dön">${ic('user')}<span><b>${esc(ben().ad)}</b><small>${esc(ben().gorev||ben().rol)}</small></span>${ic('logout')}</button></header>
      <div class="ar-ic"><div class="ar-orta">
        <section class="ar-bas"><div><h2>${esc(bknDurum(b).ad)} <span class="ar-tag ${isl?'':'k'}">${etk}</span>${dur==='muhur'?'<span class="ar-tag m">Mühürlü</span>':''}</h2><p>${esc(alt)}</p></div>
          <div class="ar-say">${say(c.g,'kayıtlı','g')}${say(c.y,'öneri onayda','y')}${say(c.r,'suret istenecek','r')}${say(c.n,'boş','n')}</div></section>
        ${dur==='kayit'?`<p class="ar-bil">Her evrak için iki yol: <b>evrakı yükle</b> (taranmış / PDF) ya da <b>evrak yoksa dayanağını yaz</b>.${kt?` Bölge ${tarih(kt)} tarihinde kuruldu; dayanağı sonradan çıkan kanunlar için “o dönem istenmiyordu” önerisi hazır.`:' Kuruluş tarihi girilmediği için dönem önerisi yapılamıyor.'}</p>`:''}
        ${arsUi.msg?`<p class="ar-msg">${ic('check')}${esc(arsUi.msg)}</p>`:''}
        <div class="ar-ah"><h2>${esc(hh.id)} · ${esc(hh.kisa||hh.ad||'')}</h2><span class="ar-k">${ho.top} evrak</span>${bitH(ho)?`<span class="ar-tag ok">${ic('check')}Tamamlandı</span>`:''}<span class="ar-sp"></span>${ho.y&&dur!=='muhur'?`<button class="ar-s yb" data-ar="toplu">${ic('check')}Bu aşamadaki ${ho.y} öneriyi onayla</button>`:''}</div>
        ${HL.map(a=>arsAdimKart(a,b)).join('')}
        ${bitH(ho)&&dur==='kayit'?arsBittiKart(hh,HL,H,hs,b):''}
      </div>
      <div class="ar-sag">
        <section class="ar-kt"><h4>Evrak yoksa dayanak</h4>
          <div class="ar-lj"><i class="y">${ic('scale')}</i><span><b>O dönem istenmiyordu</b><small>kanun ve yürürlük tarihi otomatik</small></span></div>
          <div class="ar-lj"><i class="g">${ic('layers')}</i><span><b>Başka evrakın içinde</b><small>hangi evrak, hangi ek</small></span></div>
          <div class="ar-lj"><i class="g">${ic('ban')}</i><span><b>Bu bölgede uygulanmadı</b><small>kısa gerekçe</small></span></div>
          <div class="ar-lj"><i class="r">${ic('alert')}</i><span><b>Olmalıydı, kayıp</b><small>kuruma talep yazısı, gelince yükle</small></span></div></section>
        ${arsSaklaKart()}<section class="ar-kt"><h4>Kayıt bitince</h4>${bit}</section>${arsDenemeKart()}
      </div></div></main>
    <datalist id="ar-kurum">${[...new Set(L.map(a=>a.muhatap).join(', ').split(/,\s*/).filter(Boolean))].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
    ${arsUi.talep?arsTalepHtml():''}`; }
/* Aşama bitince: geri bildirim + sıradaki iş */
function arsBittiKart(hh,HL,H,hs,b){ let bel=0,day=0,kay=0; HL.forEach(a=>a.belgeler.forEach((_,i)=>{ const v=(S.ars.ev||{})[arsK(a,i)]; if(!v) return; if(v.t==='day') (v.tur==='kayip'?kay++:day++); else bel++; }));
  const ix=H.findIndex(h=>h.id===hh.id), sira=[...H.slice(ix+1),...H.slice(0,ix)], acik=h=>{ const o=hs(h); return o.n+o.y>0; };
  const nx=sira.find(acik), on=sira.map(h=>[h,hs(h)]).filter(([h,o])=>o.y>0).sort((x,y)=>y[1].y-x[1].y)[0];
  const ozet=[bel?`${bel} belge yüklendi`:'',day?`${day} dayanakla`:'',kay?`${kay} kayıp, suret istenecek`:''].filter(Boolean).join(' · ');
  let sr;
  if(nx){ const o=hs(nx), L=arsAdimlar(b).filter(a=>a.hat===nx.id), ilk=L.flatMap(a=>a.belgeler.map((n,i)=>({n,d:arsDurum(a,i,S,b)}))).filter(x=>x.d==='n'||x.d==='y').slice(0,2).map(x=>x.n);
    sr=`<div class="ar-bt-sr"><span class="ar-bt-e">SIRADAKİ İŞ</span><div class="ar-bt-nx"><i>${nx.id}</i><span><b>${esc(nx.kisa||nx.ad)}</b><small>${[o.n?`${o.n} evrak boş`:'',o.y?`${o.y} öneri onayda`:''].filter(Boolean).join(' · ')}${ilk.length?' · ilk: '+esc(ilk.join(', ')):''}</small></span>
      <button class="bk-btn b1" data-ar="hat" data-id="${nx.id}">${esc(nx.id)} · ${esc(nx.kisa||nx.ad)} aşamasına geç ${ic('chev')}</button></div>
      ${on&&on[0].id!==nx.id?`<p class="ar-bt-h">${ic('check')}Kısa yol: <b>${on[0].id} · ${esc(on[0].kisa||on[0].ad)}</b> aşamasında ${on[1].y} dönem önerisi tek tıkla onaylanır. <button class="ar-s" data-ar="hat" data-id="${on[0].id}">Git</button></p>`:''}</div>`; }
  else sr=`<div class="ar-bt-sr"><span class="ar-bt-e">SIRADAKİ İŞ</span><div class="ar-bt-nx"><i>${ic('send')}</i><span><b>Bütün aşamalar tamam</b><small>Kayıt bakanlık uzmanının teyidine gönderilebilir.</small></span><button class="bk-btn b1" data-ar="gonder">Kaydı teyide gönder ${ic('chev')}</button></div></div>`;
  return `<section class="ar-bitti"><div class="ar-bt-ust"><i>${ic('check')}</i><div><b>${esc(hh.id)} · ${esc(hh.kisa||hh.ad)} aşaması tamamlandı</b><small>${HL.reduce((t,a)=>t+a.belgeler.length,0)} evrakın hepsi karara bağlandı: ${ozet}. Teyitte bakanlık uzmanı hepsini görür.</small></div></div>${sr}</section>`; }
/* Kuruma suret talep yazısı */
function arsTalepMetin(k){ const [id,j]=k.split('|'), a=ADIM[id], b=arsB(), kt=arsKt(b), u=ben();
  return `Kime: ${a.muhatap||'İlgili kurum'}\nKonu: “${a.belgeler[+j]}” evrakının onaylı suretinin verilmesi hk.\n\n${bknDurum(b).ad} (${[b.tur,b.vilayet].filter(Boolean).join(', ')}) ${[b.kb,kt?tarih(kt):''].filter(Boolean).join(', ')||'kuruluş kararı'} ile kurulmuştur. Bölgenin kuruluş evrakları dijital arşive alınmaktadır. ${a.id} «${a.ad}» adımına ait “${a.belgeler[+j]}” evrakının onaylı suretinin tarafımıza verilmesini rica ederiz.\n\nTarih: ${tarih(bugun())}\n${u.ad}, ${u.gorev||u.rol}`; }
function arsTalepHtml(){ const k=arsUi.talep; return `<div class="bk-ort" data-ar="tkapat"></div><div class="bk-frm ar-tl" role="dialog" aria-label="Talep yazısı">
    <header><b>Kuruma talep yazısı</b><button data-ar="tkapat" aria-label="Kapat">${ic('x')}</button></header>
    <textarea data-arf="talep" rows="12">${esc(arsTalepMetin(k))}</textarea>
    <footer><button class="bk-btn" data-ar="tkapat">Kapat</button><button class="bk-btn" data-ar="tkopya">${ic('file')}Kopyala</button><button class="bk-btn b1" data-ar="tyaz">${ic('print')}Yazdır</button></footer></div>`; }
/* ---- Aç / kapa ---- */
function arsCiz(){ let el=document.getElementById('ars'); if(!el){ el=document.createElement('div'); el.id='ars'; document.body.appendChild(el); }
  const y=el.querySelector('.ar-orta')?el.scrollTop:0; el.innerHTML=arsSayfa(); el.scrollTop=y; }
function arsAc(){ if(arsB().tip!=='dijital'){ arsKapa(); return false; } if(typeof bknKapa==='function') bknKapa();
  arsUi.ed=null; arsUi.msg=''; arsCiz(); document.documentElement.classList.add('ar-acik'); const el=document.getElementById('ars'); if(el) el.scrollTop=0;
  try{ if(location.hash!=='#arsiv') history.replaceState(null,'','#arsiv'); }catch(e){} return true; }
function arsKapa(){ document.documentElement.classList.remove('ar-acik'); }
/* ---- İşlemler ---- */
function arsEvYaz(k,v){ S.ars.ev[k]=v; if(S.ars.durum==='muhur') arsAdimaIsle(k); sakla(); }
function arsAdimaIsle(k){ const [id,j]=k.split('|'), st=S.adim[id]; if(!st||st.d!=='tamam') return; const v=S.ars.ev[k], kt=arsKt()||bugun();
  if(!v){ delete st.bel[+j]; return; }
  st.bel[+j]=Object.assign({t:v.tarih||kt,ars:1},v.dn?{dn:1}:{},v.t==='dosya'?{dosya:v.dosya,tur:v.tur,boyut:v.boyut,iz:v.iz}:v.t==='link'?{dosya:'',link:v.url}:{dosya:'',day:arsDayMetin(v),kayip:v.tur==='kayip'?1:0}); }
function arsYukle(k){ const f=document.createElement('input'); f.type='file'; f.accept='.pdf,image/*'; f.style.display='none';
  f.onchange=async()=>{ const x=f.files&&f.files[0]; f.remove(); if(!x) return; const [id,j]=k.split('|');
    try{ const buf=await x.arrayBuffer(), iz=await dsSha(buf), tur=x.type||(/\.pdf$/i.test(x.name)?'application/pdf':'');
      await DEPO.koy(dsKey(id,+j),{blob:x,ad:x.name,tur,boyut:x.size,iz}); if(typeof DS_IMG!=='undefined') delete DS_IMG[dsKey(id,+j)];
      const o=S.ars.ev[k]||{}; arsEvYaz(k,{t:'dosya',dosya:x.name,tur,boyut:x.size,iz,no:o.no||'',tarih:o.tarih||'',kurum:o.kurum||'',kim:ben().ad,ts:bugun()});
      kayit(bugun(),kimAd(ben()),`Dijital arşiv: ${id} “${ADIM[id].belgeler[+j]}” yüklendi`,id); sakla();
      arsUi.ed=k; arsUi.mod='meta'; arsUi.msg=''; arsCiz(); }catch(e){ arsUi.msg='Belge kaydedilemedi: tarayıcı deposu kapalı.'; arsCiz(); } };
  document.body.appendChild(f); f.click(); }
const arsF=n=>((document.querySelector(`#ars [data-arf="${n}"]`)||{}).value||'').trim();
function arsKaydet(k){ const [id,j]=k.split('|'), a=ADIM[id], o=S.ars.ev[k];
  if(arsUi.mod==='meta'&&o){ Object.assign(o,{no:arsF('no'),tarih:arsF('tarih'),kurum:arsF('kurum')}); arsEvYaz(k,o); }
  else if(arsUi.mod==='link'){ const url=arsF('url'); if(!/^https:\/\/\S+$/.test(url)){ const e=document.querySelector('#ars [data-arf="url"]'); if(e){ e.classList.add('hata'); e.focus(); } return; }
    arsEvYaz(k,{t:'link',url,no:arsF('no'),tarih:arsF('tarih'),kim:ben().ad,ts:bugun()}); kayit(bugun(),kimAd(ben()),`Dijital arşiv: ${id} “${a.belgeler[+j]}” resmî yayın bağlantısıyla kaydedildi`,id); }
  else if(arsUi.mod==='day'){ const dn=arsDonem(a), dt=arsUi.dt||(o&&o.t==='day'?o.tur:dn?'donem':''); if(!dt) return;
    const not=arsF('not'), icv=arsF('ic');
    if((dt==='uygulanmadi'||dt==='donem')&&!not){ const e=document.querySelector('#ars [data-arf="not"]'); if(e){ e.classList.add('hata'); e.focus(); } return; }
    if(dt==='icinde'&&!icv){ const e=document.querySelector('#ars [data-arf="ic"]'); if(e){ e.classList.add('hata'); e.focus(); } return; }
    arsEvYaz(k,{t:'day',tur:dt,not,ic:dt==='icinde'?icv:'',kim:ben().ad,ts:bugun()}); kayit(bugun(),kimAd(ben()),`Dijital arşiv: ${id} “${a.belgeler[+j]}” evrak yok, dayanak: ${ARS_DAY[dt]}`,id);
    sakla(); if(dt==='kayip'){ arsUi.ed=null; arsUi.talep=k; return arsCiz(); } }
  arsUi.ed=null; arsUi.mod=null; arsUi.dt=null; arsCiz(); }
function arsOnayla(a,i){ const dn=arsDonem(a); if(!dn) return; S.ars.ev[arsK(a,i)]={t:'day',tur:'donem',not:dn.metin,oneri:1,kim:ben().ad,ts:bugun()}; }
function arsMuhur(){ const t=bugun(), b=arsB(), kt=arsKt(b)||t, yok=S.ars.yok||{};
  Object.assign(S.varyant,arsVaryant(b));
  SABLON.adimlar.forEach(a=>{ if(a.kosul&&!S.varyant[a.kosul]) S.adim[a.id].d='atlandi'; });
  arsAdimlar(b).forEach(a=>{ if(yok[a.id]) return; const st=S.adim[a.id]; st.d='tamam'; st.bas=st.bas||kt; st.bit=kt; st.ars=1; a.belgeler.forEach((_,i)=>arsAdimaIsle(arsK(a,i))); });
  let d=true; while(d){ d=false; SABLON.kapilar.forEach(k=>{ const st=S.kapi[k.id]; if(st.d!=='gecildi'&&k.onkosul.every(bitti)){ st.d='gecildi'; st.t=kt; st.ars=1; d=true; } }); }
  degerlendir(t);
  S.ars.durum='muhur'; S.ars.tey={kim:ben().ad,t};
  kayit(t,kimAd(ben()),`Dijital arşiv teyit edildi ve mühürlendi${b.isletme?'; dosya kapandı':''}`,'ARS'); sakla();
  const L=bknListe(), x=L.find(z=>z.id===b.id); if(x){ x.ars='muhur'; bknYaz(L); }
  if(typeof iqsEsitle==='function') try{ iqsEsitle(); }catch(e){} }
document.addEventListener('click',e=>{ const t=e.target.closest('[data-ar]'); if(!t) return; const a=t.dataset.ar;
  if(a==='ac'){ e.preventDefault(); try{ history.pushState({iq:1},'','#arsiv'); }catch(x){} return void arsAc(); }
  if(!t.closest('#ars')) return; e.preventDefault(); const k=t.dataset.k; arsUi.msg='';
  if(a==='hat'){ arsUi.hat=t.dataset.id; arsUi.ed=null; arsCiz(); const el=document.getElementById('ars'); if(el) el.scrollTop=0; return; }
  if(a==='yukle') return arsYukle(k);
  if(typeof arsEkTik==='function'&&arsEkTik(a,k,t)) return;
  if(a==='link'||a==='day'||a==='meta'){ arsUi.ed=k; arsUi.mod=a; arsUi.dt=null; return arsCiz(); }
  if(a==='dt'){ arsUi.dt=t.dataset.id; return arsCiz(); }
  if(a==='vazgec'){ arsUi.ed=null; arsUi.mod=null; arsUi.dt=null; return arsCiz(); }
  if(a==='kaydet') return arsKaydet(k);
  if(a==='sil'){ const [id,j]=k.split('|'); delete S.ars.ev[k]; if(S.ars.durum==='muhur') arsAdimaIsle(k); kayit(bugun(),kimAd(ben()),`Dijital arşiv: ${id} “${ADIM[id].belgeler[+j]}” kaydı kaldırıldı`,id); sakla(); return arsCiz(); }
  if(a==='onayla'){ const [id,j]=k.split('|'); arsOnayla(ADIM[id],+j); sakla(); return arsCiz(); }
  if(a==='toplu'){ const b=arsB(); let n=0; arsAdimlar().filter(x=>x.hat===arsUi.hat).forEach(x=>x.belgeler.forEach((_,i)=>{ if(arsDurum(x,i,S,b)==='y'){ arsOnayla(x,i); n++; } }));
    kayit(bugun(),kimAd(ben()),`Dijital arşiv: ${arsUi.hat} aşamasında ${n} dönem önerisi onaylandı`,'ARS'); sakla(); arsUi.msg=`${n} öneri onaylandı.`; return arsCiz(); }
  if(a==='yok'){ const id=t.dataset.id; S.ars.yok=S.ars.yok||{}; if(S.ars.yok[id]) delete S.ars.yok[id]; else S.ars.yok[id]=1; sakla(); return arsCiz(); }
  if(a==='talep'){ arsUi.talep=k; return arsCiz(); }
  if(a==='tkapat'){ arsUi.talep=null; return arsCiz(); }
  if(a==='tkopya'||a==='tyaz'){ const k2=arsUi.talep, tx=(document.querySelector('#ars [data-arf="talep"]')||{}).value||arsTalepMetin(k2), v=S.ars.ev[k2]; if(v){ v.talep=bugun(); sakla(); }
    if(a==='tkopya'){ try{ navigator.clipboard.writeText(tx).catch(()=>{}); }catch(x){} arsUi.talep=null; arsUi.msg='Talep yazısı kopyalandı.'; return arsCiz(); }
    const w=window.open('','_blank'); if(w){ w.document.write(`<pre style="font:14px/1.6 Inter,system-ui,sans-serif;white-space:pre-wrap;max-width:700px;margin:40px auto">${esc(tx)}</pre>`); w.document.close(); w.print(); } return; }
  if(a==='gonder'){ const c=arsSay(); if(c.n||c.y) return; S.ars.durum='teyit'; S.ars.gon={kim:ben().ad,t:bugun()}; kayit(bugun(),kimAd(ben()),'Dijital arşiv teyide gönderildi','ARS'); sakla(); arsUi.msg='Kayıt teyide gönderildi.'; return arsCiz(); }
  if(a==='geri'){ S.ars.durum='kayit'; kayit(bugun(),kimAd(ben()),'Dijital arşiv düzeltmeye geri gönderildi','ARS'); sakla(); return arsCiz(); }
  if(a==='muhur'){ arsMuhur(); arsUi.msg='Bölge dosyası mühürlendi.'; return arsCiz(); }
  if(a==='kurulum'){ const L=bknListe(), x=L.find(z=>z.id===BOLGE_AKTIF); if(x){ x.ars='kuruluma'; bknYaz(L); } arsKapa(); try{ history.pushState({iq:1},'','#sirada'); }catch(x){} return void siradakiGit(); }
  if(a==='dosya'){ arsKapa(); try{ history.pushState({iq:1},'','#dosya'); }catch(x){} return void git('dosya',null); }
});
document.addEventListener('input',e=>{ const f=e.target.closest&&e.target.closest('#ars [data-arf]'); if(f) f.classList.remove('hata'); });
