/* ---------- Kurucu yönetimi (deneme, 2026-12-31) ----------
   fabriq'in kurucu akışı: kurucu heyet → kurucu firmayı (direksiya) açar → içine birimler koyar →
   firmanın finans, muhasebe ve İK'sı kurucu altında → birimler kurulum evrakları için çalışır.
   Ekranlar: Heyet üyeleri, Heyet kararları, Firma bilgisi, Birimler, Muhasebe. Veri örnektir (kurgusal);
   kişiler, adımlar ve para hareketleri mevcut örnek veriden türetilir. */
Object.assign(IC,{
  stamp:'M9 3h6v5l-1 4h-4L9 8zM5 14h14v3H5zM4 21h16',
  sitemap:'M10 3h4v4h-4zM4 17h4v4H4zM10 17h4v4h-4zM16 17h4v4h-4zM12 7v5M6 17v-3h12v3M12 12v5',
  book:'M4 4h11a3 3 0 013 3v13H7a3 3 0 01-3-3zM4 17a3 3 0 013-3h11'
});
Object.assign(SAYAD,{heyet:'Heyet üyeleri',kararlar:'Heyet kararları',firma:'Firma bilgisi',birimler:'Birimler',muhasebe:'Muhasebe'});
Object.assign(DIL,{
 'Kurucu heyet':['Ta’sischilar kengashi','Учредительный совет','Founding board'],
 'Heyet üyeleri':['Kengash a’zolari','Члены совета','Board members'],'Heyet kararları':['Kengash qarorlari','Решения совета','Board decisions'],
 'Direksiya':['Direksiya','Дирекция','Directorate'],'Direksiya (kurucu firma)':['Direksiya (ta’sischi tashkilot)','Дирекция (организация-учредитель)','Directorate (founder entity)'],
 'Firma bilgisi':['Tashkilot ma’lumotlari','Сведения об организации','Entity details'],'Birimler':['Bo‘limlar','Отделы','Units'],
 'Finans ve muhasebe':['Moliya va buxgalteriya','Финансы и бухгалтерия','Finance and accounting'],'Muhasebe':['Buxgalteriya','Бухгалтерия','Accounting'],
 'İnsan kaynakları':['Kadrlar','Кадры','Human resources'],'Kadro ve açık pozisyonlar':['Shtat va bo‘sh lavozimlar','Штат и вакансии','Staff and open positions'],
 'Araçlar ve demirbaş':['Transport va inventar','Транспорт и инвентарь','Vehicles and equipment'],
 'Kurulum takibi':['Tashkil etish nazorati','Контроль создания','Setup tracking'],
 'Kararları imzalar':['Qarorlarni imzolaydi','Подписывает решения','Signs decisions'],'Oy verir':['Ovoz beradi','Голосует','Votes'],
 'Tutanak tutar, oy vermez':['Bayonnoma yuritadi, ovoz bermaydi','Ведёт протокол, не голосует','Keeps minutes, does not vote'],
 'Heyet başkanı':['Kengash raisi','Председатель совета','Board chair'],'Üye':['A’zo','Член','Member'],'Heyet sekreteri':['Kengash kotibi','Секретарь совета','Board secretary'],
 'platform kullanıcısı değil':['platforma foydalanuvchisi emas','не пользователь платформы','not a platform user'],
 'Fiş':['Order','Ордер','Voucher'],'Belgeli':['Hujjatli','С документом','With document'],'Belge eksik':['Hujjat yetishmaydi','Нет документа','Document missing'],
 'Borç':['Debet','Дебет','Debit'],'Alacak':['Kredit','Кредит','Credit'],'Fişler':['Orderlar','Ордера','Vouchers'],
 'Belgesi eksik fişler':['Hujjati yetishmayotgan orderlar','Ордера без документа','Vouchers missing documents'],
 'Kuruluş belgeleri':['Tashkil etish hujjatlari','Учредительные документы','Founding documents'],'Yetkililer':['Vakolatli shaxslar','Уполномоченные лица','Authorised persons'],
 'Banka hesapları':['Bank hisoblari','Банковские счета','Bank accounts'],'Açık işler':['Ochiq ishlar','Открытые задачи','Open tasks'],
 'Kişiler':['Xodimlar','Сотрудники','People'],'Adımlar':['Qadamlar','Шаги','Steps'],'örnek, kurgusal':['namuna, shartli','пример, условный','sample, fictional']
});

const DIRAD=()=>SABLON.pid==='TR'?'Kurucu şirket':((MOTOR.PROFILLER[SABLON.pid]||{}).dirad||'Direksiya');
const HEYAD=()=>SABLON.pid==='TR'?'Şirket YK':((MOTOR.PROFILLER[SABLON.pid]||{}).heyad||'Kurucu heyet');
/* Heyet: hokimlik ve MIIT temsilcileri (A1). Başkan/sekreter görevleri örnek tasarımdır. */
function heyetListe(){
  const k=id=>KISI[id]||{};
  return [
    {ad:'Bahodir Yusupov',gorev:'Heyet başkanı',kurum:'Viloyat hokimligi · hokim yardımcısı',yetki:'Kararları imzalar'},
    {u:k('yk'),gorev:'Üye',kurum:'Viloyat hokimligi',yetki:'Oy verir'},
    {u:k('so'),gorev:'Üye',kurum:'MIIT',yetki:'Oy verir'},
    {u:k('ka'),gorev:'Heyet sekreteri',kurum:DIRAD()+' direktörü',yetki:'Tutanak tutar, oy vermez'}
  ];
}
const heyetAdim=()=>SABLON.adimlar.filter(a=>a.birim===HEYAD());
function kurBelgeler(id){ const a=ADIM[id]; if(!a) return '';
  return a.belgeler.map((b,i)=>{ const v=S.adim[id].bel[i];
    return `<div class="urow"><button class="pw" data-act="evrak" data-id="${id}" data-i="${i}" aria-label="${esc(b)}">${kagit(evrakCtx({id,i}),.09)}</button><span class="nm">${esc(b)}<small>${v?`yüklü · ${tarih(v.t)}`:'henüz yüklenmedi'}</small></span>${v?gvDurum('tamam'):gvDurum('onay_bekliyor').replace('g-apr','g-kilit').replace(/title="[^"]*"/,'title="bekliyor"')}</div>`; }).join(''); }
const kurSat=(ik,ad,alt,sag)=>`<div class="urow"><span class="ava">${ic(ik)}</span><span class="nm">${ad}${alt?`<small>${alt}</small>`:''}</span>${sag||''}</div>`;

function heyetSayfa(){
  const L=heyetListe(), a1=ADIM.A1;
  return `<div class="page-h"><span class="ico">${ic('users')}</span><div><h1>Heyet üyeleri</h1><p class="num">${L.length} kişi · ${esc(HEYAD())} · hokimlik ve MIIT temsilcileri</p></div></div>`
    +kutu('kh-uye','users','Üyeler',L.length,L.map(x=>{ const u=x.u, ad=u?u.ad:x.ad;
      return `<div class="urow">${avatar(u||{ad},30)}<span class="nm">${esc(ad)}<small>${esc(x.gorev)} · ${esc(x.kurum)}${u?'':' · platform kullanıcısı değil'}</small></span><span class="pill">${ic(/imza/i.test(x.yetki)?'pen':/tutanak/i.test(x.yetki)?'file':/oy/i.test(x.yetki)?'hands':'user')}${esc(x.yetki)}</span></div>`; }).join(''),true,'pad0')
    +(a1?kutu('kh-kur','stamp','Heyetin kuruluşu',`${a1.belgeler.filter((_,i)=>S.adim.A1.bel[i]).length}/${a1.belgeler.length}`,kurSat('route',esc(a1.ad),'Kuruluş adımı',ref('A1')+pill(S.adim.A1.d))+kurBelgeler('A1'),true,'pad0'):'')
    +`<div class="note">Heyet platformda kararlarını kaydeder; hokimlik ve bakanlık kurum olarak muhataptır. Başkan ve sekreter görevleri örnek, kurgusal.</div>`;
}
function kararlarSayfa(){
  const L=heyetAdim(), biten=L.filter(a=>bitti(a.id)).sort((x,y)=>(S.adim[x.id].bit||'')<(S.adim[y.id].bit||'')?-1:1);
  const no=id=>{ const i=biten.findIndex(a=>a.id===id); return i<0?null:i+1; };
  return `<div class="page-h"><span class="ico">${ic('stamp')}</span><div><h1>Heyet kararları</h1><p class="num">${L.length} karar · ${biten.length} alındı · ${L.length-biten.length} bekliyor</p></div></div>`
    +kutu('kk-list','list','Karar defteri',`${biten.length}/${L.length}`,L.map(a=>{ const st=S.adim[a.id], n=no(a.id);
      return `<div class="urow"><span class="ava num" style="font-weight:700">${n?'№ '+n:'—'}</span><span class="nm">${esc(a.ad)}<small>${n?`alındı · ${tarih(st.bit)}`:'henüz alınmadı'} · muhatap: ${esc(a.muhatap)}</small></span>${ref(a.id)}${pill(st.d)}<button class="pw" data-act="evrak" data-id="${a.id}" data-i="0" aria-label="${esc(a.belgeler[0])}">${kagit(evrakCtx({id:a.id,i:0}),.09)}</button></div>`; }).join(''),true,'pad0')
    +`<div class="note">Karar numarası, karar alınınca (adım onaylanınca) sırayla verilir. Kararın belgesi adımın evrakıdır.</div>`;
}
function firmaSayfa(){
  const d=ADIM.A13, f=finans(), dir=KISI.ka, ml=KISI.ml, hk=KISI.hk, uzd=SABLON.pid!=='TR';
  const bir=birimListe();
  return `<div class="page-h"><span class="ico">${ic('building')}</span><div><h1>${esc(ORNEK.kurucu)}</h1><p class="num">${esc(DIRAD())} · kurucu firma · ${bir.length} birim · ${ORNEK.kisiler.length+ORNEK.ekPersonel.length} kişi</p></div></div>`
    +kutu('fr-kart','building','Firma bilgisi','',[
      kurSat('flag','Hukuki biçim',uzd?'Hokimlik yanında devlet kurumu (sanayi bölgesi direksiyası) · VMQ-134 m.9':'Anonim şirket'),
      kurSat('users','Kurucu',esc(HEYAD()),`<button class="link" data-act="sayfa" data-id="heyet">Heyet üyeleri</button>`),
      kurSat('user','Direktör',dir?`${esc(dir.ad)} · ${esc(dir.gorev)}`:'—'),
      kurSat('stamp','Kuruluş adımı',d?esc(d.ad):'—',d?ref('A13')+pill(S.adim.A13.d):'')
    ].join(''),true,'pad0')
    +(d?kutu('fr-bel','file','Kuruluş belgeleri',`${d.belgeler.filter((_,i)=>S.adim.A13.bel[i]).length}/${d.belgeler.length}`,kurBelgeler('A13'),true,'pad0'):'')
    +kutu('fr-yet','key','Yetkililer',3,[
      dir&&`<div class="urow">${avatar(dir,30)}<span class="nm">${esc(dir.ad)}<small>${esc(dir.gorev)}</small></span><span class="pill">${ic('pen')}Birinci imza</span></div>`,
      ml&&`<div class="urow">${avatar(ml,30)}<span class="nm">${esc(ml.ad)}<small>${esc(ml.gorev)}</small></span><span class="pill">${ic('coin')}Ödemede ikinci imza</span></div>`,
      hk&&`<div class="urow">${avatar(hk,30)}<span class="nm">${esc(hk.ad)}<small>${esc(hk.gorev)}</small></span><span class="pill">${ic('hands')}Sözleşme parafı</span></div>`].filter(Boolean).join(''),true,'pad0')
    +kutu('fr-hes','bank','Banka hesapları',ORNEK.hesaplar.length,ORNEK.hesaplar.map(h=>kurSat('bank',esc(h.ad),`${esc(h.tur)} · <code>${esc(h.iban)}</code>`,`<span class="num">${h.pasif?'—':para(f.hb[h.id])}</span>`)).join(''),false,'pad0')
    +`<div class="note">Yetki dağılımı örnek, kurgusal. Firmanın birimleri, finansı, muhasebesi ve İK'sı soldaki menüde bu firmanın altındadır.</div>`;
}
/* Birimler: kişilerin birimleri + adımların yürüten birimleri + idari işler */
function birimListe(){
  const ust=['Kurucu heyet','Şirket YK','Kurucu ortaklar'], s=[];
  const ekle=b=>{ if(b&&!ust.includes(b)&&!s.includes(b)) s.push(b); };
  ORNEK.kisiler.forEach(k=>k.birimler.forEach(ekle)); SABLON.adimlar.forEach(a=>ekle(a.birim)); ORNEK.ekPersonel.forEach(p=>ekle(p.birim));
  return s;
}
const BIRIS={Hukuk:'Tescil, sözleşme, hukuki görüşler',Mali:'Bütçe, fizibilite, finansman',Muhasebe:'Para hareketlerinin kaydı ve belgeleri','İK':'Kadro, işe alım, iş sözleşmeleri',Arazi:'Arazi kullanıcıları, muvafakat, kadastro',Planlama:'Yer seçimi, izinler, planlar',Harita:'Ölçüm, sınır ve haritalar','Fen işleri':'Proje ve altyapı yapımı','Satış':'Tahsis, açık artırma, yatırımcı',Devir:'İşletmeye devir',
  'İdari işler':'Ofis, araç ve destek'};
/* Her birimin kendi ikonu (ikon setinden); tanımsız birim genel şema ikonunu alır */
const BIRIK={Hukuk:'gavel',Mali:'coin',Muhasebe:'book','İK':'idcard',Arazi:'pin',Planlama:'layout',Harita:'map','Fen işleri':'helmet','Satış':'tag',Devir:'key','İdari işler':'brief'};
const birimIk=b=>BIRIK[b]&&IC[BIRIK[b]]?BIRIK[b]:'sitemap';
/* Her birimin kendi rengi (fabriq 2026-12-31: "her birime ayrı renk olmalı"); renk tonları birbirinden uzak seçildi */
const BIRENK={Hukuk:'#a78bfa',Mali:'#facc15',Muhasebe:'#a3e635','İK':'#f472b6',Arazi:'#d6a26b',Planlama:'#60a5fa',Harita:'#2dd4bf','Fen işleri':'#fb923c','Satış':'#4ade80',Devir:'#f87171','İdari işler':'#94a3b8'};
const birimRenk=b=>BIRENK[b]||'var(--accent)';
/* Kutu başlığındaki ilk ikonu birim renginde kutucuğa alır */
const birimIkKutu=(h,b)=>h.replace(/(<button class="box-h"[^>]*>)(<svg class="i"[\s\S]*?<\/svg>)/,(m,a,svg)=>`${a}<span class="br-ik" style="--bc:${birimRenk(b)};flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:var(--r-s);background:color-mix(in srgb,var(--bc) 24%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--bc) 45%,transparent);color:var(--bc)">${svg.replace('<svg class="i"','<svg class="i" style="color:var(--bc);stroke-width:2.1;width:18px;height:18px"')}</span>`);
function birimlerSayfa(){
  const B=birimListe();
  const veri=b=>{ const kisi=ORNEK.kisiler.filter(k=>k.birimler.includes(b)), ek=ORNEK.ekPersonel.filter(p=>p.birim===b), ad=SABLON.adimlar.filter(a=>a.birim===b);
    const acik=ad.filter(a=>['acik','devam','onayda'].includes(S.adim[a.id].d)), biten=ad.filter(a=>bitti(a.id)).length; return {kisi,ek,ad,acik,biten}; };
  const top=B.reduce((t,b)=>t+veri(b).acik.length,0);
  return `<div class="page-h"><span class="ico">${ic('sitemap')}</span><div><h1>Birimler</h1><p class="num">${B.length} birim · ${esc(ORNEK.kurucu)} içinde · ${top} açık iş</p></div></div>`
    +B.map(b=>{ const v=veri(b), so=v.kisi[0];
      const govde=(so?`<div class="urow">${avatar(so,30)}<span class="nm">${esc(so.ad)}<small>Sorumlu · ${esc(so.gorev)}</small></span>${so.izin?'<span class="pill onayda">izinde</span>':''}</div>`:'')
        +v.kisi.slice(1).map(k=>`<div class="urow">${avatar(k,26)}<span class="nm">${esc(k.ad)}<small>${esc(k.gorev)}</small></span></div>`).join('')
        +v.ek.map(p=>`<div class="urow">${avatar(p,26)}<span class="nm">${esc(p.ad)}<small>${esc(p.gorev)}</small></span></div>`).join('')
        +(v.ad.length?`<div class="urow"><span class="ava">${ic('route')}</span><span class="nm">Adımlar<small>${v.biten}/${v.ad.length} tamam</small></span><span class="refs" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end">${v.ad.map(a=>ref(a.id)).join('')}</span></div>`
          :`<div class="urow"><span class="ava">${ic('route')}</span><span class="nm">Kurulum adımı yok<small>${b==='Muhasebe'?'Para hareketlerini kaydeder':'Destek birimi'}</small></span>${b==='Muhasebe'?`<button class="link" data-act="sayfa" data-id="muhasebe">Muhasebe</button>`:''}</div>`)
        +(v.acik.length?`<div class="urow"><span class="ava">${ic('play')}</span><span class="nm">Açık işler<small>${v.acik.map(a=>esc(a.id+' · '+a.ad)).join(' · ')}</small></span></div>`:'');
      const n=v.kisi.length+v.ek.length;
      return birimIkKutu(kutu('br-'+b,birimIk(b),`${esc(b)}<small style="display:block;font-weight:400;color:var(--muted)">${esc(BIRIS[b]||'')}</small>`,`<span class="gvku" title="${n} kişi">${[...v.kisi,...v.ek].slice(0,4).map(k=>avatar(k,22)).join('')}</span>${v.ad.length?gvOran(v.biten+'/'+v.ad.length):''}${v.acik.length?`<span class="gvd g-run" title="${v.acik.length} açık iş" style="width:20px;height:20px;margin-left:4px">${ic('play')}</span>`:''}`,govde,false,'pad0'),b); }).join('')
    +`<div class="note">Birim sorumlusu ilk kayıtlı kişidir. Kişi ve rol değişikliği: Kullanıcılar ve roller.</div>`;
}
/* Muhasebe: her para hareketi bir fiş. Borç/alacak: bütçe kalemi ve banka hesabı. */
const MH_EKSIK=['Ofis kirası ve giderler','Personel maaşları, ekim']; // örnek: belgesi henüz gelmemiş
const mhOrnek=new Set(ORNEK.hareketler.map(h=>h.ad));
const mhBelgeli=h=>mhOrnek.has(h.ad)&&!MH_EKSIK.includes(h.ad);
function mhFisler(){ return S.hareket.map((h,i)=>({h,i})).sort((a,b)=>a.h.t<b.h.t?-1:a.h.t>b.h.t?1:a.i-b.i).map((x,j)=>Object.assign(x,{no:'M-'+String(j+1).padStart(4,'0')})); }
const mhEksikSay=()=>S.hareket.filter(h=>!mhBelgeli(h)).length;
function muhasebeSayfa(){
  const F=mhFisler(), ek=F.filter(x=>!mhBelgeli(x.h)), kal=k=>{ const b=ORNEK.butce.find(z=>z[0]===k); return b?(b[0]==='X'?'':b[0]+' · ')+b[1]:k; };
  const hs=id=>(ORNEK.hesaplar.find(x=>x.id===id)||{ad:id}).ad;
  const satir=x=>{ const h=x.h, gi=h.tur==='giris', bo=gi?hs(h.hesap):'Gider: '+kal(h.kalem), al=gi?'Kaynak: '+kal(h.kalem):hs(h.hesap), ok=mhBelgeli(h);
    return `<div class="urow"><span class="num" style="flex:none;width:58px;font-size:var(--fs-1);font-weight:700;white-space:nowrap;color:var(--muted)">${x.no}</span><span class="nm">${esc(h.ad)}<small>${tarih(h.t)} · Borç: ${esc(bo)} · Alacak: ${esc(al)}${h.adim?' · '+h.adim:''}</small></span><span class="tu ${gi?'up':'dn'} num">${para(h.tutar)}</span>${ok?`<button class="pw" data-act="evrak" data-g="har:${x.i}" aria-label="Belge">${kagit(evrakCtx({g:'har:'+x.i}),.09)}</button>`:'<span class="pill onayda">belge eksik</span>'}</div>`; };
  const borc=S.hareket.reduce((t,h)=>t+h.tutar,0);
  return `<div class="page-h"><span class="ico">${ic('book')}</span><div><h1>Muhasebe</h1><p class="num">${F.length} fiş · borç = alacak ${para(borc)}</p></div></div>
    <div class="fin3"><div><b>${F.length}</b><span>${ic('list')}fiş</span></div><div><b class="up">${F.length-ek.length}</b><span>${ic('check')}belgeli</span></div><div><b class="${ek.length?'dn':''}">${ek.length}</b><span>${ic('alert')}belge eksik</span></div></div>`
    +(ek.length?kutu('mh-ek','alert','Belgesi eksik fişler',ek.length,ek.map(satir).join(''),true,'pad0'):'')
    +kutu('mh-fis','book','Fişler',F.length,F.slice().reverse().map(satir).join(''),true,'pad0')
    +`<div class="note">Her para hareketi (Banka ve hareketler) bir fiş olur. Borç ve alacak bütçe kalemi ile banka hesabına yazılır; resmî hesap planı kodları mevzuattan teyit edilince eklenecek. Fişleri Mali ve Muhasebe girer.</div>`;
}
function kurVar(sy){ return ['heyet','kararlar','firma','birimler','muhasebe'].includes(sy); }
function kurSayfa(sy){ return sy==='heyet'?heyetSayfa():sy==='kararlar'?kararlarSayfa():sy==='firma'?firmaSayfa():sy==='birimler'?birimlerSayfa():muhasebeSayfa(); }
