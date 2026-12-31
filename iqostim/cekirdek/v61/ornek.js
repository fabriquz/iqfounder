/* IQFounder v50 — örnek kurulum (kurgusal veri). Başlangıç durumu, olaylar motordan geçirilerek üretilir. */
const ORNEK = {
  kurucu: '[Kurucu adı]', // örnek ad yok (fabriq 2026-11-30): yer tutucu
  kurulum: { ad:'[Bölge adı]', tur:'', alan:null, // örnek bölge yok: ad yer tutucu, alan/tür boş
    baslangic:'2026-06-15', hedefAy:45 },
  // Kullanıcılar: yalnız kurucunun kendi birimleri. Dış kurumlar kullanıcı değil, muhataptır.
  kisiler: [
    { id:'ka', ad:'Kerem Aydın',      rol:'Kurucu yöneticisi', birimler:[], gorev:'Genel müdür', bas:'2026-06-15' },
    { id:'yk', ad:'Selin Arslan',     rol:'Şirket YK',   birimler:['Şirket YK','Kurucu ortaklar'], gorev:'Yönetim kurulu üyesi', bas:'2026-06-15' },
    { id:'hk', ad:'Deniz Kaya',       rol:'Hukuk',       birimler:['Hukuk'], gorev:'Hukuk müşaviri', bas:'2026-07-01' },
    { id:'ml', ad:'Murat Çelik',      rol:'Mali',        birimler:['Mali'], gorev:'Mali işler müdürü', bas:'2026-07-01' },
    { id:'mh', ad:'Gülnara Ahmedova', rol:'Muhasebe',    birimler:['Muhasebe'], gorev:'Muhasebe uzmanı', bas:'2026-08-01' },
    { id:'ik', ad:'Emre Tan',         rol:'İK',          birimler:['İK'], gorev:'İnsan kaynakları sorumlusu', bas:'2026-08-01' },
    { id:'ar', ad:'Aziz Rahimov',     rol:'Arazi',       birimler:['Arazi'], gorev:'Arazi edinim uzmanı', bas:'2026-08-10' },
    { id:'pl', ad:'Elif Demir',       rol:'Planlama',    birimler:['Planlama'], gorev:'Şehir plancısı', bas:'2026-08-10' },
    { id:'hr', ad:'Timur Yıldız',     rol:'Harita',      birimler:['Harita'], gorev:'Harita mühendisi', bas:'2026-08-17', izin:true },
    { id:'fn', ad:'Bora Şahin',       rol:'Fen işleri',  birimler:['Fen işleri'], gorev:'İnşaat mühendisi', bas:'2026-09-01' },
    { id:'st', ad:'Nilufar Usmanova', rol:'Satış ve devir', birimler:['Satış','Devir'], gorev:'Satış ve devir sorumlusu', bas:'2026-09-01' },
    { id:'dn', ad:'Cem Öztürk',       rol:'Danışman',    birimler:[], atanan:['C6'], gorev:'Jeoloji danışmanı', bas:'2026-10-01' },
    { id:'so', ad:'Leyla Koç',        rol:'Salt okur',   birimler:[], gorev:'Ortak temsilcisi', bas:'2026-06-15' }
  ],
  ekPersonel: [
    { ad:'Rustam Nazarov', gorev:'Şoför', birim:'İdari işler', bas:'2026-08-12' },
    { ad:'Ayşe Polat', gorev:'Ofis asistanı', birim:'İdari işler', bas:'2026-07-15' },
    { ad:'Jamshid Karimov', gorev:'Saha teknikeri', birim:'Harita', bas:'2026-09-08' }
  ],
  acikPoz: [['Kontrol mühendisi','Fen işleri · Hat F açılınca','planlı'],['Proje koordinatörü','Planlama · Hat D açılınca','ilanda']],
  // Tutarlar milyon USD, kurgusal. [hesap] pasif: henüz açılmadı.
  hesaplar: [
    { id:'h1', ad:'İşletme hesabı', tur:'Vadesiz USD', iban:'UZ•• •••• •••• 4821' },
    { id:'h2', ad:'Sermaye ve arazi hesabı', tur:'Vadesiz USD', iban:'UZ•• •••• •••• 7305' },
    { id:'h3', ad:'Kredi hesabı', tur:'Yönetim şirketi statüsü sonrası açılacak (E3)', iban:'henüz yok', pasif:true }
  ],
  butce: [['A','Şirket kuruluşu ve hukuk',4.5],['B','Arazi edinimi',620],['C','Etüt ve izinler',18],['D','Plan ve projeler',42],['E','Finansman giderleri',55],['F','Altyapı yapımı',1450],['G','Satış ve devir',12],['X','Personel, ofis ve araçlar',96]],
  hareketler: [
    ['2026-07-24','giris',150,'Ortak sermaye, 1. taksit','h2','A','A3'],['2026-07-28','giris',100,'Ortak sermaye, 2. taksit','h1','A','A3'],
    ['2026-07-30','cikis',0.4,'Sicil tescil ve noter masrafı','h1','A','A2'],['2026-08-05','cikis',0.2,'İmza sirküleri ve vekalet','h1','A','A4'],
    ['2026-08-12','cikis',6.5,'Arazi aracı ve binek araç alımı','h1','X'],['2026-08-20','cikis',1.1,'Drone ve ölçüm ekipmanı','h1','X'],
    ['2026-09-01','cikis',3.2,'Personel maaşları, ağustos','h1','X'],['2026-09-18','cikis',2.4,'Tapu kayıtları ve harçlar','h1','B','B2'],
    ['2026-10-01','cikis',3.4,'Personel maaşları, eylül','h1','X'],['2026-10-06','cikis',1.8,'Ekspertiz raporu','h1','B','B7'],
    ['2026-09-12','cikis',2.6,'Ön fizibilite raporu, danışman','h1','D','D3'],['2026-10-20','cikis',46.5,'Arazi kullanıcılarına devir bedeli ve tazminat avansı, 9 parsel','h2','B','B7'],
    ['2026-11-01','cikis',3.4,'Personel maaşları, ekim','h1','X'],['2026-11-10','cikis',0.9,'Ofis kirası ve giderler','h1','X']
  ].map(h=>({ t:h[0], tur:h[1], tutar:h[2], ad:h[3], hesap:h[4], kalem:h[5], adim:h[6] })),
  araclar: [['Arazi aracı 4x4','01 A 501 IQ','ar','2027-01-15'],['Binek araç','01 A 502 IQ','ka','2026-12-05'],['Drone (haritalama)','SN DR-2208','hr','2027-03-01'],['GNSS ölçüm seti','SN GN-7741','hr','2027-06-10']],
  varyant: { tamUsul:true, ihtisas:false, hazine:true }, // imar planında sanayi alanı yok → tam usul; karma; 1 Hazine parseli
  parseller: [
    ['412/1','R. Karimov',9.2,'vaat'],['412/2','Yusupov ailesi',7.8,'vaat'],['412/3','D. Rahimova',8.4,'vaat'],
    ['412/4','A. Tursunov',6.1,'vaat'],['413/1','Nurmatov kardeşler',10.3,'vaat'],['413/2','S. Aliyev',7.5,'vaat'],
    ['413/3','M. Hasanova',5.9,'vaat'],['413/4','B. Ergashev',8.8,'vaat'],['414/1','Z. Qodirov',6.6,'vaat'],
    ['414/2','İsmoilov ailesi',7.2,'pazarlik'],['414/3','O. Sobirov',9.4,'pazarlik'],['414/4','L. Azimova',4.8,'pazarlik'],
    ['415/1',(typeof SABLON==='undefined'||SABLON.pid==='UZD')?'Devlet (hokimlik)':'Devlet',8.0,'hazine']
  ].map(p => ({ no:p[0], malik:p[1], alan:p[2], d:p[3] })),
  // [tarih, işlem, kimlik, belge sırası]
  senaryo: [
    ['2026-06-16','bas','A1'],['2026-06-24','bel','A1',0],['2026-06-29','bel','A1',1],['2026-06-29','gonder','A1'],['2026-06-30','onay','A1'],
    ['2026-07-01','bas','A2'],['2026-07-03','bel','A2',0],['2026-07-08','bel','A2',1],['2026-07-17','bel','A2',2],['2026-07-20','bel','A2',3],['2026-07-20','gonder','A2'],['2026-07-20','onay','A2'],
    ['2026-07-21','bas','A3'],['2026-07-23','bel','A3',0],['2026-07-24','bel','A3',1],['2026-07-28','bel','A3',2],['2026-07-28','gonder','A3'],['2026-07-28','onay','A3'],
    ['2026-07-29','bas','A4'],['2026-08-03','bel','A4',0],['2026-08-04','bel','A4',1],['2026-08-05','bel','A4',2],['2026-08-05','gonder','A4'],['2026-08-05','onay','A4'],
    ['2026-08-06','kanit','Ö1'],['2026-08-07','gec','Ö1'],
    ['2026-08-10','bas','A5'],['2026-08-14','bel','A5',0],['2026-08-14','gonder','A5'],['2026-08-14','onay','A5'],
    ['2026-08-17','bas','D0'],['2026-08-21','bel','D0',0],['2026-08-21','gonder','D0'],['2026-08-24','onay','D0'],
    ['2026-08-25','bas','D1'],['2026-09-02','bel','D1',0],['2026-09-02','bel','D1',1],['2026-09-02','gonder','D1'],['2026-09-03','onay','D1'],
    ['2026-09-04','bas','D2'],['2026-09-05','bel','D2',0],['2026-09-05','gonder','D2'],['2026-09-06','onay','D2'],
    ['2026-09-07','bas','D3'],['2026-09-12','bel','D3',0],['2026-09-12','bel','D3',1],['2026-09-12','gonder','D3'],['2026-09-13','onay','D3'],
    ['2026-09-07','bas','B1'],['2026-09-08','bel','B1',0],['2026-09-10','bel','B1',1],['2026-09-12','bel','B1',2],['2026-09-12','bel','B1',3],['2026-09-12','gonder','B1'],['2026-09-14','onay','B1'],
    ['2026-09-14','bas','E1'],['2026-09-16','bel','E1',0],['2026-09-17','bel','E1',1],['2026-09-17','gonder','E1'],['2026-09-18','onay','E1'],
    ['2026-09-15','bas','B2'],['2026-09-17','bel','B2',0],['2026-09-18','bel','B2',1],['2026-09-18','gonder','B2'],['2026-09-20','onay','B2'],
    ['2026-09-19','bas','E2'],['2026-09-24','bel','E2',0],['2026-09-26','bel','E2',1],['2026-09-26','gonder','E2'],['2026-09-27','onay','E2'],
    ['2026-09-28','bas','B7'],['2026-10-06','bel','B7',0]
  ]
};
// Tutarlar önce TL ölçeğinde yazılmıştı; USD ölçeğine çevrilir (proje maliyeti ≈150 mn USD).
ORNEK.butce.forEach(b=>{b[2]=+(b[2]/15).toFixed(3);}); ORNEK.hareketler.forEach(h=>{h.tutar=+(h.tutar/15).toFixed(3);});
// Devlet akışı (UZD, 2026-12-23): örnek kurulum devlet kurulumudur. Kurucu heyet (hokimlik ve MIIT temsilcileri) ve direksiya; bölge türü: sanayi bölgesi. Kurgusal.
if(SABLON.pid!=='TR'){
  const UZB=SABLON.pid==='UZD', UK=UZB?'UZ':SABLON.pid;
  ORNEK.kurucu=UZB?'Sanayi bölgesi direksiyası':'Sanayi bölgesi '+((MOTOR.PROFILLER[SABLON.pid]||{}).dirad||'yönetimi').toLocaleLowerCase('tr');
  ORNEK.varyant=Object.assign({},ORNEK.varyant,{sez:false,szona:true});
  const K=id=>ORNEK.kisiler.find(k=>k.id===id);
  Object.assign(K('yk'),{rol:'Kurucu heyet',birimler:['Kurucu heyet'],gorev:UZB?'Kurucu heyet üyesi (hokimlik temsilcisi)':'Kurucu heyet üyesi (yerel yönetim temsilcisi)'});
  Object.assign(K('ka'),{gorev:UZB?'Direksiya direktörü':((MOTOR.PROFILLER[SABLON.pid]||{}).dirad||'Bölge yönetimi')+' başkanı'});
  Object.assign(K('so'),{gorev:UZB?'MIIT temsilcisi':'Bakanlık temsilcisi'});
  K('ar').gorev='Arazi ve kadastro uzmanı';
  ORNEK.hesaplar=[
    { id:'h1', ad:'İşletme hesabı', tur:UZB?'Direksiya bütçesi':'Bölge yönetimi bütçesi', iban:UK+'•• •••• •••• 4821' },
    { id:'h2', ad:'Altyapı bütçesi hesabı', tur:'Bütçe tahsisi', iban:UK+'•• •••• •••• 7305' },
    { id:'h3', ad:'Bölge altyapı fonu', tur:'Arazi geliri, açık artırmadan sonra açılacak (G7)', iban:'henüz yok', pasif:true }];
  const BA={A:UZB?'Kurucu yapı ve direksiya':'Kurucu yapı ve bölge yönetimi',B:'Arazi ve kadastro',E:'Bütçe ve fon giderleri'}; ORNEK.butce.forEach(b=>{ if(BA[b[0]]) b[1]=BA[b[0]]; });
  const HA={'Ortak sermaye, 1. taksit':['Bütçe tahsisi, 1. dilim','E'],'Ortak sermaye, 2. taksit':['Bütçe tahsisi, 2. dilim','E'],'Sicil tescil ve noter masrafı':['Heyet çalışma giderleri','A','A1'],'İmza sirküleri ve vekalet':['Bölge türü seçimi notu, danışman','A','A12'],'Tapu kayıtları ve harçlar':['Kadastro kayıtları ve harçlar','B','B2']};
  ORNEK.hareketler.forEach(h=>{ const y=HA[h.ad]; if(y){ h.ad=y[0]; h.kalem=y[1]; h.adim=y[2]; } });
  ORNEK.senaryo=[
    ['2026-06-16','bas','A1'],['2026-06-22','bel','A1',0],['2026-06-24','bel','A1',1],['2026-06-24','gonder','A1'],['2026-06-25','onay','A1'],
    ['2026-06-26','bas','A12'],['2026-07-03','bel','A12',0],['2026-07-03','gonder','A12'],['2026-07-06','onay','A12'],
    ['2026-07-07','kanit','Ö1'],['2026-07-08','gec','Ö1'],
    ['2026-07-09','bas','D2'],['2026-07-14','bel','D2',0],['2026-07-14','gonder','D2'],['2026-07-15','onay','D2'],
    ['2026-07-16','bas','D15'],['2026-07-20','bel','D15',0],['2026-07-20','gonder','D15'],['2026-07-21','onay','D15'],
    ['2026-07-16','bas','D0'],['2026-07-24','bel','D0',0],['2026-07-24','gonder','D0'],['2026-07-27','onay','D0'],
    ['2026-07-16','bas','B1'],['2026-07-22','bel','B1',0],['2026-07-28','bel','B1',1],['2026-08-05','bel','B1',2],['2026-08-05','gonder','B1'],['2026-08-07','onay','B1'],
    ['2026-07-16','bas','D3'],['2026-08-10','bel','D3',0],['2026-08-12','bel','D3',1],['2026-08-12','gonder','D3'],['2026-08-14','onay','D3'],
    ['2026-08-10','bas','B2'],['2026-08-18','bel','B2',0],['2026-08-24','bel','B2',1],['2026-08-24','gonder','B2'],['2026-08-26','onay','B2'],
    ['2026-08-17','bas','E1'],['2026-08-28','bel','E1',0],['2026-09-02','bel','E1',1],['2026-09-02','gonder','E1'],['2026-09-04','onay','E1'],
    ['2026-08-27','bas','B7'],['2026-09-10','bel','B7',0]
  ];
}
