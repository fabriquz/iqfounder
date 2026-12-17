/* IQFounder — Canlı akış verisi. Film, SABLON.adimlar'dan (mevcut adım yapısı) otomatik üretilir.
   Bu dosya yalnız "hangi dış kurum/partner hangi adımda muhataptır" eşlemesini tutar. Dayanak: kaynaklar/mevzuat-uz/08-kurumlar.md, 05-evrak-madde-tablosu.md.
   Resmî Özbekçe adlar lex.uz yazımıyla. g:'d' devlet, 'p' partner (platformun önerisi, mevzuattan gelmez). Eşlemesi olmayan adım yalnız kurucunun içinde döner. */
const ANK={
 pre:{ad:'Oʻzbekiston Respublikasi Prezidenti',k:'Prezident',g:'d'},
 vm:{ad:'Oʻzbekiston Respublikasi Vazirlar Mahkamasi',k:'Vazirlar Mahkamasi',g:'d'},
 hk:{ad:'Hukumat komissiyasi',k:'Hukumat komissiyasi',g:'d'},
 kg:{ad:'Xalq deputatlari Kengashi',k:'Kengash',g:'d'},
 hok:{ad:'Hokimlik va direksiya',k:'Hokimlik',g:'d'},
 miit:{ad:'Investitsiyalar, sanoat va savdo vazirligi',k:'MIIT',g:'d'},
 dab:{ad:'Davlat aktivlarini boshqarish agentligi',k:'Davlat aktivlari',g:'d'},
 kad:{ad:'Kadastr agentligi',k:'Kadastr',g:'d'},
 adl:{ad:'Adliya vazirligi',k:'Adliya',g:'d'},
 sol:{ad:'Soliq qoʻmitasi',k:'Soliq',g:'d'},
 dxm:{ad:'Davlat xizmatlari markazi (YIDXP)',k:'Davlat xizmatlari',g:'d'},
 eko:{ad:'Ekologiya, atrof-muhitni muhofaza qilish va iqlim oʻzgarishi vazirligi',k:'Ekologiya',g:'d'},
 qur:{ad:'Qurilish va uy-joy kommunal xoʻjaligi vazirligi',k:'Qurilish vazirligi',g:'d'},
 ins:{ad:'Qurilish sohasida nazorat qilish inspeksiyasi',k:'Qurilish inspeksiyasi',g:'d'},
 ene:{ad:'Energetika vazirligi · Hududiy elektr tarmoqlari AJ',k:'Elektr',g:'d'},
 gaz:{ad:'Hududgaztaʼminot AJ',k:'Gaz',g:'d'},
 su:{ad:'Oʻzsuvtaʼminot AJ',k:'Su',g:'d'},
 kab:{ad:'Davlat qabul komissiyasi (üyeleri bulunamadı)',k:'Qabul komissiyasi',g:'d'},
 not:{ad:'Notarius',k:'Noter',g:'p'},
 ban:{ad:'Banka',k:'Banka',g:'p'},
 sig:{ad:'Sigorta kuruluşu',k:'Sigorta',g:'p'},
 pro:{ad:'Loyihalash byurosi (proje ve planlama bürosu)',k:'Proje bürosu',g:'p'},
 har:{ad:'Geodeziya va kadastr firması (harita)',k:'Harita firması',g:'p'},
 eks:{ad:'Ekspertiz ve etüt kuruluşu',k:'Ekspertiz',g:'p'},
 yuk:{ad:'Pudratchi (yüklenici)',k:'Yüklenici',g:'p'},
 den:{ad:'Nazorat firması (kontrollük)',k:'Denetim firması',g:'p'},
 dan:{ad:'Hukuk, mali ve fizibilite danışmanı',k:'Danışman',g:'p'},
 kat:{ad:'Ishtirokchi (katılımcı) firmalar',k:'Katılımcılar',g:'p'},
 mah:{ad:'Mahalla ve arazi kullanıcıları',k:'Arazi kullanıcıları',g:'p'}
};
const ANE={ A10:['hk','miit'],A11:['dxm'],C11:['hk','miit'],B8:['hok','kad'],D15:['miit'],D16:['qur','hok'],G7:['kat','dxm'],G8:['kat','dxm'],G9:['kat'],G10:['miit'],A1:['hok','miit'],A2:['adl','dxm'],A3:['sol','ban'],A4:['not'],D1:['kat'],D3:['dan'],B1:['hok','kad'],B2:['kad','mah'],D4:['har','kad'],
 D5:['gaz','su','ene'],D6:['pro'],D7:['dan','ban'],E2:['ban'],B7:['mah','hok','kad','dab'],C1:['hok','miit'],C2:['hok'],C3:['vm','pre'],C6:['eks'],C7:['eko'],
 C10:['pre','vm'],B6:['kad'],A6:['miit','hk'],A7:['hk','miit'],A8:['hk','miit'],A9:['miit','adl'],D8:['pro'],D9:['qur','eko','ene','gaz','su'],D10:['hok'],
 D11:['pro','kad'],D12:['pro'],D13:['qur','eks'],D14:['ene','gaz','su'],E3:['ban'],E4:['ban','sig'],E5:['miit'],F1:['yuk'],F2:['yuk'],F3:['den'],F4:['yuk','den'],
 F5:['ins'],F6:['kab','ins'],F7:['ene','gaz','su'],G1:['kat','dab','dxm'],E6:['kat'],G2:['kad'],G3:['den'],G4:['kab'],G14:['yuk','den'],G6:['kat'],G15:['dan','kat'] };
