/* IQOstim v50 — örnek kurulum (kurgusal veri). Başlangıç durumu, olaylar motordan geçirilerek üretilir. */
const ORNEK = {
  kurucu: 'Turan Sanayi Parkları A.Ş.',
  kurulum: { ad:'Taşkent Özbek-Türk Sanayi Bölgesi', tur:'Karma', alan:100, baslangic:'2026-06-15', hedefAy:45 },
  // Kullanıcılar: yalnız kurucunun kendi birimleri. Dış kurumlar kullanıcı değil, muhataptır.
  kisiler: [
    { id:'ka', ad:'Kerem Aydın',      rol:'Kurucu yöneticisi', birimler:[] },
    { id:'yk', ad:'Selin Arslan',     rol:'Şirket YK',   birimler:['Şirket YK','Kurucu ortaklar'] },
    { id:'hk', ad:'Deniz Kaya',       rol:'Hukuk',       birimler:['Hukuk'] },
    { id:'ml', ad:'Murat Çelik',      rol:'Mali',        birimler:['Mali'] },
    { id:'ar', ad:'Aziz Rahimov',     rol:'Arazi',       birimler:['Arazi'] },
    { id:'pl', ad:'Elif Demir',       rol:'Planlama',    birimler:['Planlama'] },
    { id:'hr', ad:'Timur Yıldız',     rol:'Harita',      birimler:['Harita'] },
    { id:'fn', ad:'Bora Şahin',       rol:'Fen işleri',  birimler:['Fen işleri'] },
    { id:'st', ad:'Nilufar Usmanova', rol:'Satış ve devir', birimler:['Satış','Devir'] },
    { id:'dn', ad:'Cem Öztürk',       rol:'Danışman',    birimler:[], atanan:['C6'] },
    { id:'so', ad:'Leyla Koç',        rol:'Salt okur',   birimler:[] }
  ],
  varyant: { tamUsul:true, ihtisas:false, hazine:true }, // imar planında sanayi alanı yok → tam usul; karma; 1 Hazine parseli
  parseller: [
    ['412/1','R. Karimov',9.2,'vaat'],['412/2','Yusupov ailesi',7.8,'vaat'],['412/3','D. Rahimova',8.4,'vaat'],
    ['412/4','A. Tursunov',6.1,'vaat'],['413/1','Nurmatov kardeşler',10.3,'vaat'],['413/2','S. Aliyev',7.5,'vaat'],
    ['413/3','M. Hasanova',5.9,'vaat'],['413/4','B. Ergashev',8.8,'vaat'],['414/1','Z. Qodirov',6.6,'vaat'],
    ['414/2','İsmoilov ailesi',7.2,'pazarlik'],['414/3','O. Sobirov',9.4,'pazarlik'],['414/4','L. Azimova',4.8,'pazarlik'],
    ['415/1','Hazine',8.0,'hazine']
  ].map(p => ({ no:p[0], malik:p[1], alan:p[2], d:p[3] })),
  // [tarih, işlem, kimlik, belge sırası]
  senaryo: [
    ['2026-06-16','bas','A1'],['2026-06-24','bel','A1',0],['2026-06-29','bel','A1',1],['2026-06-29','gonder','A1'],['2026-06-30','onay','A1'],
    ['2026-07-01','bas','A2'],['2026-07-03','bel','A2',0],['2026-07-08','bel','A2',1],['2026-07-17','bel','A2',2],['2026-07-20','bel','A2',3],['2026-07-20','gonder','A2'],['2026-07-20','onay','A2'],
    ['2026-07-21','bas','A3'],['2026-07-23','bel','A3',0],['2026-07-24','bel','A3',1],['2026-07-28','bel','A3',2],['2026-07-28','gonder','A3'],['2026-07-28','onay','A3'],
    ['2026-07-29','bas','A4'],['2026-08-03','bel','A4',0],['2026-08-04','bel','A4',1],['2026-08-05','bel','A4',2],['2026-08-05','gonder','A4'],['2026-08-05','onay','A4'],
    ['2026-08-06','kanit','Ö1'],['2026-08-07','gec','Ö1'],
    ['2026-08-10','bas','A5'],['2026-08-14','bel','A5',0],['2026-08-14','gonder','A5'],['2026-08-14','onay','A5'],
    ['2026-08-10','bas','B1'],['2026-08-18','bel','B1',0],['2026-08-25','bel','B1',1],['2026-08-27','bel','B1',2],['2026-08-27','gonder','B1'],['2026-08-28','onay','B1'],
    ['2026-08-31','bas','B2'],['2026-09-14','bel','B2',0],['2026-09-18','bel','B2',1],['2026-09-18','gonder','B2'],['2026-09-20','onay','B2'],
    ['2026-09-22','bas','B3'],['2026-10-06','bel','B3',0],
    ['2026-08-17','bas','C1'],['2026-09-30','bel','C1',0],['2026-10-08','bel','C1',1],['2026-10-08','gonder','C1'],['2026-10-10','onay','C1'],
    ['2026-10-12','bas','C2'],['2026-11-05','bel','C2',0]
  ]
};
