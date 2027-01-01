/* ---------- İşletime hazırlık: kurulum bitince bölgeyi işletecek birimler ve onları hazırlayan kurulum adımları ----------
   Liste, büyük bir sanayi bölgesinin işletim menüsünden alındı (kullanıcının verdiği liste, 2026-12-05). Belirli bir işletim yazılımına bağlı değildir.
   Satır: [modül, alt modüller, kaynak adımlar, 'M' | 'T', dayanak veya not]
   M = mevzuat bu işletim işini doğrudan öngörüyor (madde yazılı). T = önerilen tasarım: işletim için gerekli, Özbekistan'da sayan madde bulunamadı. */
const ISL=[
 {id:'gn',ad:'Genel',ik:'home',m:[
  ['Pano','Karar destek',['G6'],'T','Devir listesi panonun ilk verisidir'],
  ['Belgeler ve imzalar','Evrak ve arşiv, Raporlar',['G6'],'T','Kurulumun bütün evrakı arşive geçer'] ]},
 {id:'yy',ad:'Yatırım ve yerleşim',ik:'map',m:[
  ['Yatırımcı adayları','',['D1','G15'],'T','Hedef sektör ve çapa yatırımcı listesi ilk aday listesidir'],
  ['Başvurular','',['G8'],'M','PF-153 m.4: başvuruyu direksiya 10 iş günü inceler, hokim 5 günde onaylar; O‘RQ-604 m.26-28'],
  ['Yerleşim süreci','',['G7','G8'],'M','ZRU-604 m.29: katılımcı statüsü yatırım anlaşması ve sicil kaydıyla'],
  ['Parseller','',['B6','D11','G2'],'M','ZRU-604 m.21: kadastro planı ve sınırlar'],
  ['Parsel düzenleme','',['D11'],'T','Detaylı planlama projesi; düzenleme usulü okunmadı'],
  ['Sözleşmeler','',['A7','G16','G8'],'M','PF-41 m.3(j): üç taraflı kira sözleşmesi; O‘RQ-604 m.34: yatırım anlaşması'],
  ['İnşaat projeleri','',['D10','G8'],'M','ZRU-604 m.7: şehircilik faaliyeti onaylı genel plana göre'],
  ['İşyeri ruhsatları','',['G12'],'M','ZRU-604 m.25: izin ve ruhsatlar tek pencere ilkesiyle'],
  ['Teşvik takibi','',['G9'],'M','ZRU-604 m.37-39: gümrük muafiyeti ve KDV ertelemesi'],
  ['Kiralama','',['G1','G7'],'M','ZRU-604 m.25: arazi e-açık artırmayla kiraya verilir'] ]},
 {id:'fh',ad:'Firmalar ve hizmetler',ik:'users',m:[
  ['Tek Durak Ofis masası','',['G12'],'M','ZRU-604 m.25: tek pencere'],
  ['Firmalar','',['G8'],'M','ZRU-604 m.29: katılımcı sicili'],
  ['Bölge türü modülü','',['A12','C10','C12','A8'],'M','PF-41 m.2: SEZ veya sanayi bölgesi; O‘RQ-604 m.20: tür kuruluş kararıyla belirlenir'],
  ['Üyeler ve tesisler','',['G8'],'M','ZRU-604 m.29: katılımcı sicili'],
  ['Bölge içi teknopark','',['D16'],'T','Master planda yer ayrılır'],
  ['Firma talepleri','',['G12'],'T','Tek pencere iş akışından çıkar'],
  ['Müşteri ilişkileri','',['D1','G15','G8'],'T','Aday ve katılımcı kayıtları'],
  ['Tadilat ve yazı talepleri','',['G12'],'T','Tek pencere iş akışından çıkar'],
  ['Hizmet karnesi ve anket','',['G13'],'T','Hizmet listesi tarifeden gelir'],
  ['Duyurular ve kesintiler','',['G14'],'T','Şebeke listesi kesinti duyurusunun temelidir'],
  ['Kapasite paylaşımı','',['G2'],'T','Parsel envanterinden'],
  ['Ek hizmetler','',['G13'],'T','Tarifede tanımlanır'],
  ['Ortak tesisler ve kreş','',['D16'],'T','Master planda yer ayrılır'],
  ['Kongre merkezi','',['D16'],'T','Master planda yer ayrılır'] ]},
 {id:'oa',ad:'Operasyon ve altyapı',ik:'helmet',m:[
  ['Arıza ve bakım','Arıza ve talepler, İş emirleri, Bakım planlama',['G4','G14'],'T','Garanti belgeleri ve bakım planı'],
  ['Saha takip','',['G11','G14'],'T','Saha kadrosu ve varlık listesi'],
  ['Araç ve cihazlar','',['G14'],'T','Kurulumdaki araç ve cihazlar devredilir'],
  ['Saha uygulaması','',['G11'],'T','Saha kadrosu'],
  ['Kazı ve izinler','',['D12','G14'],'T','Şebeke projeleri ve as-built çizimler'],
  ['İSG ve çalışma izinleri','',['G14'],'T','İSG ve acil durum planı'],
  ['Giriş ve ziyaretçi','',['G11'],'T','Güvenlik kadrosu'],
  ['Canlı saha izleme','',['G14'],'T','Varlık ve şebeke listesi'],
  ['Acil durum ve kriz','',['G14'],'T','İSG ve acil durum planı'],
  ['Dijital altyapı','',['D12','F7'],'T','Haberleşme şebekesi'],
  ['Şantiye denetimi','',['F3','F5'],'T','Şehircilik Kanunu m.27, m.32 (yapı denetimi) adımına bağlı'],
  ['Harita ve varlıklar','Harita, Varlıklar, Dijital ikiz 3B',['D4','D11','G14'],'T','Halihazır harita, parselasyon ve as-built'],
  ['Abone ve fatura','',['F7','G13'],'M','ZRU-604 m.25: kamu hizmeti ve enerji tek sözleşmeyle'],
  ['Enerji ve sayaçlar','',['F7','G14'],'M','ZRU-604 m.25: ortak sayaç, tek sözleşme'],
  ['Enerji müdürlüğü','',['G11'],'T','Enerji kadrosu'],
  ['Güç ve kapasite','',['D5','D14'],'T','Bağlantı anlaşmaları (VMQ-256; elektrik reglamenti teyit bekliyor)'],
  ['Firma enerji kıyası','',['F7'],'T','Sayaç verisinden'] ]},
 {id:'go',ad:'Gelişim ofisleri',ik:'flag',m:[
  ['Dış ticaret ve kümeler','',['G11'],'T','Kadro ve plan'],
  ['Made in Uzbekistan','',['G11'],'T','Kadro ve plan'],
  ['Kümelenme','',['D2','G11'],'T','Bölge türü ve uzmanlaşma'],
  ['İstihdam ofisi','',['G11'],'M','ZRU-604 m.22: 1 yılda iş yeri yaratılmazsa tasfiye riski; istihdam izlenir'],
  ['Aday havuzu','',['G11'],'T','Kadro ve plan'],
  ['Eğitim ve sanayi','',['G11'],'T','Kadro ve plan'],
  ['Dijital dönüşüm ofisi','',['G11'],'T','Kadro ve plan'],
  ['Yeşil dönüşüm ofisi','',['G11'],'T','Kadro ve plan'],
  ['Sıfır atık','',['C7','G11'],'T','Ekologik ekspertiza sonucu; atık usulü okunmadı'],
  ['Karbon ve çevre','',['C7','G11'],'T','Ekologik ekspertiza sonucu (O‘RQ-1036)'] ]},
 {id:'fy',ad:'Finans ve yönetim',ik:'wallet',m:[
  ['Aidat ve hizmet bedelleri','',['G13'],'T','Tarife'],
  ['Gelir noktaları','',['G13','D16'],'T','Tarife ve ticari alanlar'],
  ['Ticari alanlar','',['D16'],'T','Master planda yer ayrılır'],
  ['Bankamatikler','',['D16'],'T','Master planda yer ayrılır'],
  ['Şarj istasyonları','',['D16'],'T','Master planda yer ayrılır'],
  ['Satınalma ve ihale','',['F1'],'T','Kurulumdaki ihale düzeni sürer'],
  ['Tedarik merkezi','',['G11'],'T','Kadro ve plan'],
  ['Teminat mektupları','',['E4','F1'],'T','Kredi ve yapım teminatları'],
  ['Yönetim organları','',['A9','A13'],'M','O‘RQ-604 m.24 ve VMQ-134 m.9 (direksiya ustavı ve direktör)'],
  ['Strateji ve performans','',['C1'],'M','ZRU-604 m.6, m.21: gelişim programı ve iş planı'],
  ['Teftiş ve uyum','',['A8','G10','G17'],'M','O‘RQ-604 m.22, m.25: yetkili devlet organı koordine eder, denetler ve izler'],
  ['Kalite belgeleri','',['G14'],'T','Kabul ve garanti belgeleri'],
  ['Konsolide rapor','',['G10','G17'],'M','O‘RQ-604 m.25: yıllık denetim; m.22: katılımcı ve süre izleme'],
  ['Basın ve halkla ilişkiler','',['G11'],'T','Kadro ve plan'],
  ['Web sitesi','',['G11'],'T','Kadro ve plan'],
  ['İnsan kaynakları','',['G11'],'T','Kadro planı'] ]},
 {id:'ay',ad:'Ayarlar',ik:'list',m:[
  ['Kullanıcılar ve roller','Roller ve yetkiler',['G11'],'T','Kadro ve görevlendirmeler'],
  ['Kurum ve bakanlık bağlantıları','Kurum entegrasyonları, Bakanlık kullanıcıları',['A8','A13'],'M','ZRU-604 m.25: yetkili devlet organı koordine eder'],
  ['Denetim izi','',['G6'],'T','Kurulum kaydı devredilir'] ]},
 {id:'is',ad:'İşletmeci şirketi',ik:'building',m:[
  ['Kurum yapısı','',['A2','A9','A13'],'M','O‘RQ-604 m.24 (direksiya), m.25'],
  ['Kurum panosu','',['A9','A13'],'T','Kurucunun kendi ekranları sürer'],
  ['Muhasebe','',['A3','A13'],'T','Kurucunun muhasebesi sürer'],
  ['Bütçe ve finansman','',['E1','E4'],'T','Maliyet, kaynak ve kredi planı'],
  ['Vergi ve e-faktura','',['A3','A13'],'T','Vergi kaydı (STIR) tescille alınır'],
  ['İK ve bordro','',['G11'],'T','Kadro planı'] ]},
 {id:'fa',ad:'Firma hesabı',ik:'idcard',m:[
  ['Firmam','Tek Durak Ofis, Ruhsat ve izin dosyam, Firma bilgilerim, Belgelerim',['G8','G12'],'M','ZRU-604 m.25, m.29'],
  ['Talepler ve hizmetler','İnşaatım, Tadilat, Misafir ve araç, İnternet, Ortak tesisler, Teknoparkım',['G12','G13','D16'],'T','Tek pencere, tarife ve ortak alanlar'],
  ['Ödemeler ve enerji','Aidat ve ödemelerim, Enerji karnem, Teminatlarım',['G13','F7'],'M','ZRU-604 m.25: tek sözleşme, ortak sayaç'] ]}
];
IC.gear='M12 15a3 3 0 100-6 3 3 0 000 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1';
// adım -> işletim modülleri (adım satırında "İşletimde" için)
const ISL_ADIM={}; ISL.forEach(g=>g.m.forEach(r=>r[2].forEach(id=>{ (ISL_ADIM[id]=ISL_ADIM[id]||[]).push(r[0]); })));
const islSira=id=>SABLON.sira.indexOf(id);
// Modül durumu: kaynak adımlardan. Devirden sonra gelen adım (ör. G10 yıllık denetim) hazır olmayı engellemez.
function islDurum(r){
  const var_=r[2].filter(id=>ADIM[id]), g6=islSira('G6');
  if(!var_.length) return 'yok';
  const gerek=var_.filter(id=>g6<0||islSira(id)<g6);
  if(var_.every(bitti)) return 'hazir';
  if(!gerek.length) return 'sonra';
  if(gerek.every(bitti)) return 'hazir';
  return var_.some(id=>bitti(id)||['devam','onayda'].includes(S.adim[id].d))?'suruyor':'bekliyor';
}
function islEksik(){ const L=[]; ISL.forEach(g=>g.m.forEach(r=>{ const d=islDurum(r); if(d==='suruyor'||d==='bekliyor') L.push(r[0]); })); return L; }
const ISD={hazir:['Hazır','tamam','check'],suruyor:['Hazırlanıyor','devam','play'],bekliyor:['Bekliyor','','clock'],yok:['Adım yok','late','alert'],sonra:['Devirle başlar','acik','key']};
const islPill=d=>`<span class="gvd g-${({tamam:'ok',devam:'run',acik:'acik',late:'late'})[ISD[d][1]]||'kilit'}" title="${ISD[d][0]}" role="img" aria-label="${ISD[d][0]}">${ic(ISD[d][2])}</span>`; // görsel anlatım
function islRef(id){ if(!ADIM[id]) return `<span class="ref no" title="Bu profilde kapalı">${id}</span>`; const g6=islSira('G6');
  return g6>=0&&islSira(id)>g6?`<button class="ref soft" data-act="git" data-id="${id}" title="${esc(ADIM[id].ad)}">${ic('clock')}${id} · devirden sonra</button>`:ref(id); }
function islSatir(r){ const d=islDurum(r);
  return `<div class="isl-r ${ui.bagId&&r[2].includes(ui.bagId)?'hl':''}"><span class="isl-n"><b>${esc(r[0])}</b>${r[1]?`<small>${esc(r[1])}</small>`:''}</span><span class="refs">${r[2].map(islRef).join('')}</span><span class="isl-k" title="${esc(r[4])}"><span class="ks ${r[3]}">${ic(r[3]==='M'?'scale':'bulb')}${r[3]==='M'?'Mevzuat':'Öneri'}</span><small>${esc(r[4])}</small></span>${islPill(d)}</div>`; }
function islSay(g){ const c={hazir:0,suruyor:0,bekliyor:0,yok:0,sonra:0}; g.m.forEach(r=>c[islDurum(r)]++); return c; }
function isletimSayfa(){
  const T={hazir:0,suruyor:0,bekliyor:0,yok:0,sonra:0,M:0}; let n=0;
  ISL.forEach(g=>g.m.forEach(r=>{ n++; T[islDurum(r)]++; if(r[3]==='M')T.M++; }));
  const yeni=SABLON.adimlar.filter(a=>a.hat==='H').map(a=>a.id); // H aşaması: işletmeye hazırlık ve devir
  return `<div class="page-h"><span class="ico">${ic('gear')}</span><div><h1>İşletime hazırlık</h1><p class="num">${n} işletim modülü · ${T.hazir} hazır · ${T.suruyor} hazırlanıyor · ${T.bekliyor} bekliyor · ${T.sonra} devirle başlar · ${T.M} mevzuat dayanaklı</p></div></div>
    ${gvLejant([['gear','Modül','Kurulum bitince bölge bu birimlerle işler',''],['route','Hazırlayan adım','Adım bitince modül hazır başlar',''],['scale','Mevzuat','Madde bu işletim işini öngörüyor','m'],['bulb','Öneri','İşletim için gerekli, sayan madde bulunamadı','o']])}
    <div class="isl-ust"><span class="lab">İşletime hazırlık adımları</span><span class="refs">${yeni.map(x=>ref(x)).join('')}</span></div>
    ${ISL.map((g,i)=>{ const c=islSay(g); return kutu('isl-'+g.id,g.ik,esc(g.ad),`${c.hazir}/${g.m.length}`,`<div class="isl-t">${g.m.map(islSatir).join('')}</div>`,i===1,'pad0'); }).join('')}`;
}
// Devir aşamasının (UZ'de H) sayfasında kapalı kutu: Takip menüsü kalktı, İşletime hazırlık buraya taşındı (fabriq 2027-01-01)
function isletimKutu(){
  const T={hazir:0,suruyor:0,bekliyor:0,yok:0,sonra:0,M:0}; let n=0;
  ISL.forEach(g=>g.m.forEach(r=>{ n++; T[islDurum(r)]++; if(r[3]==='M')T.M++; }));
  const ic_=`<p class="num isl-oz">${n} işletim modülü · ${T.hazir} hazır · ${T.suruyor} hazırlanıyor · ${T.bekliyor} bekliyor · ${T.sonra} devirle başlar · ${T.M} mevzuat dayanaklı</p>
    ${gvLejant([['gear','Modül','Kurulum bitince bölge bu birimlerle işler',''],['route','Hazırlayan adım','Adım bitince modül hazır başlar',''],['scale','Mevzuat','Madde bu işletim işini öngörüyor','m'],['bulb','Öneri','İşletim için gerekli, sayan madde bulunamadı','o']])}
    ${ISL.map(g=>{ const c=islSay(g); return kutu('isl-'+g.id,g.ik,esc(g.ad),`${c.hazir}/${g.m.length}`,`<div class="isl-t">${g.m.map(islSatir).join('')}</div>`,false,'pad0'); }).join('')}`;
  return `<div id="isl-hazir">${kutu('isl-hazir','gear','İşletime hazırlık',`${T.hazir}/${n}`,ic_,false)}</div>`;
}
// Adım satırında: bu adım hangi işletim modüllerini hazırlar
function islAdimSatir(a){ const L=ISL_ADIM[a.id]; if(!L) return '';
  return `<div class="timer isl-a">${ic('gear')}<span><span>İşletimde:</span> ${[...new Set(L)].map(x=>`<b>${esc(x)}</b>`).join('<i>, </i>')}</span><span style="flex:1"></span><button class="link" data-act="islgit" data-id="${a.id}">İşletime hazırlık</button></div>`; }
// G6: modül bazında devir listesi
function islDevir(){ const e=islEksik();
  return `<div class="timer ${e.length?'':'ok'}">${ic(e.length?'alert':'check')}<span>${e.length?`<b>${e.length}</b> <span>işletim modülü hazır değil; devir kapanmaz.</span>`:'<span>Bütün işletim modülleri hazır.</span>'}</span><span style="flex:1"></span><button class="link" data-act="islgit" data-id="">Devir listesi</button></div>`; }
