/* IQFounder v60 — süreç motoru. Çekirdek (adım zinciri) + ülke profili (ayar) = şablon.
   Her adım/kapı: ne ister (girdi), ne üretir (çıktı), dayanağı. Önkoşul elle yazılmaz; girdi/çıktıdan türetilir.
   Profil: hangi adım açık, hangi sırada, hangi makam onaylar. Sıra bozulursa dogrula() eksik girdiyi yakalar. */
const MOTOR=(function(){
// ---- Ürünler (girdi/çıktı adları) ----
const ART={
ortak_taslak:'Ortaklık yapısı taslağı',sirket_tescil:'Şirket sicil tescili',sermaye_hesapta:'Sermaye hesapta',yetki_belgeleri:'Yetki ve imza belgeleri',kurucu_hazir:'Kurucu yapı hazır',
proje_karari:'Proje kararı ve arazi bütçesi',ilke_taslagi:'Tahsis ve fiyat ilkeleri taslağı',on_talep:'Ön talep formları',tur_alan:'Tür ve alan kararı',on_fizibilite:'Ön fizibilite raporu',
aday_alan:'Aday alan',parsel_tablo:'Parsel ve malik tablosu',halihazir:'Halihazır harita',altyapi_ihtiyac:'Altyapı ihtiyaç raporu',konsept:'Konsept proje',fizibilite:'Fizibilite ve finansal model',
kaynak_plani:'Maliyet ve kaynak planı',arazi_fonu:'Arazi için ortak sermaye',vaat:'Satış vaadi sözleşmeleri',hazine_karar:'Hazine satış kararı',arazi_hakki:'Arazi hakkı güvende',
tapu_kurucuda:'Tapu kurucuda',devlet_tahsis:'Arazi kullanıcı muvafakati ve devlet arazisi',talep_dosyasi:'Talep dosyası',ioi_belediye:'İl özel idaresi ve belediye görüşü',valilik_uygun:'Valilik uygun görüşü',
talep_iletildi:'Talep iletildi',etut_komisyon:'Bakanlık etüdü ve komisyon kararı',kurum_gorusleri:'Kurum görüşleri',jeoloji:'Jeolojik etüt',ced:'ÇED kararı',tescil_sartlari:'Mera ve Hazine tescilleri',
yer_kesin_adim:'Yer seçimi kesinleşme yazısı',yer_kesin:'Yer seçimi kesinleşti',bolge_karari:'Bölge kuruluş kararı',sinir_onayi:'Onaylı OSB sınırı',arazi_sinirda:'Arazi OSB sınırında tescilli',
protokol_taslak:'Kuruluş protokolü taslağı',protokol_imza:'İmzalı protokol',onay_sicil:'Bakanlık onayı ve sicil',tuzel_kisilik:'Tüzel kişilik',organlar:'OSB organları',
imar_taslak:'İmar planı taslağı',plan_gorusleri:'Plan kurum görüşleri',imar_adim:'İmar onay dosyası',imar_onay:'İmar planı onaylı',parselasyon_adim:'Parselasyon dosyası',parselasyon_onay:'Parselasyon onaylı',
altyapi_proje:'Altyapı uygulama projeleri',proje_onay_adim:'Proje onay dosyaları',projeler_onayli:'Projeler onaylı',baglanti_anlasma:'Enerji ve su bağlantı anlaşmaları',
kredi_basvuru:'Kredi başvurusu',kredi_sozlesme:'Kredi sözleşmesi ve teminat',finansman_kapandi:'Finansman kapandı',kredi_uygunluk:'Bakanlık kredi uygunluğu',satis_takip:'Satış geliri takibi',
ihale:'İhale ve yapım sözleşmesi',yer_teslim:'Yer teslimi',kontrol:'Kontrollük',yapim:'Yapım ve hakediş',bina:'Bölge müdürlüğü binası',gecici_kabul:'Geçici kabul',enerji_su:'Enerji, su, gaz devrede',altyapi_tamam:'Altyapı tamam',
ilkeler_kabul:'Tahsis ilkeleri kabul edildi',envanter:'Parsel envanteri',parsel_dogrulama:'Parsel altyapı doğrulaması',kesin_kabul:'Kesin kabul',hazir_karar:'Hazır kararı',hazir:'Hazır, satışa açık',devir:'Devir'
};
const HATLAR=[
 {id:'A',ad:'Kurucu yapı ve tüzel kişilik',kisa:'Kurucu',ikon:'building'},{id:'B',ad:'Arazi',kisa:'Arazi',ikon:'map'},{id:'C',ad:'Yer ve çevre izinleri',kisa:'İzinler',ikon:'shield'},
 {id:'D',ad:'Planlama ve projeler',kisa:'Planlama',ikon:'layout'},{id:'E',ad:'Finansman',kisa:'Finansman',ikon:'wallet'},{id:'F',ad:'Yapım',kisa:'Yapım',ikon:'helmet'},{id:'G',ad:'Satış ve devir',kisa:'Satış',ikon:'key'}
].map(h=>Object.assign({aktif:true},h));
// ---- Kapılar: [id, ad, makam, kanıt, dayanak, teyit, girdi, çıktı] ----
const KAPI_KAT=[
['Ö1','Kurucu yapı hazır','Ticaret sicili','Sicil tasdiknamesi','TTK; Kanun m.26',false,['yetki_belgeleri'],'kurucu_hazir'],
['Ö2','Arazi hakkı güvende','Noter, tapu','Satış vaadi sözleşmeleri dökümü','Uyg. Yön. m.5(5)',false,['vaat'],'arazi_hakki'],
['Ö3','Talep iletildi','Valilik','Valilik uygun görüş yazısı','Kanun m.26; YSY m.5(1)',true,['valilik_uygun'],'talep_iletildi'],
['Ö4','Yer seçimi kesinleşti','Bakanlık','Kesinleştirme yazısı','Kanun m.4; YSY m.22',true,['yer_kesin_adim'],'yer_kesin'],
['Ö5','Tüzel kişilik','Bakanlık','OSB sicil numarası yazısı','Kanun m.4; Uyg. Yön. m.5(1)',false,['onay_sicil'],'tuzel_kisilik'],
['Ö6','Arazi OSB sınırında tescilli','Tapu, Bakanlık','Onaylı sınır paftası','Uyg. Yön. m.5(5)',false,['sinir_onayi'],'arazi_sinirda'],
['Ö7','İmar planı onaylı','Bakanlık','İmar planı onay yazısı','Uyg. Yön. m.37',false,['imar_adim'],'imar_onay'],
['Ö8','Parselasyon onaylı','Bakanlık','Parselasyon onayı','Uyg. Yön. m.6(7), m.39',true,['parselasyon_adim'],'parselasyon_onay'],
['Ö9','Finansman kapandı','Banka','Kredi sözleşmesi','Öneri',true,['arazi_fonu','kredi_sozlesme'],'finansman_kapandi'],
['Ö10','Projeler onaylı','Bakanlık, dağıtım şirketi','Proje onay yazıları','Kanun m.26',false,['proje_onay_adim'],'projeler_onayli'],
['Ö11','Altyapı tamam','Kabul komisyonu','Bağlantı ve kabul tutanakları','Öneri',false,['enerji_su'],'altyapi_tamam'],
['Ö12','Hazır, satışa açık','Yönetim kurulu','Hazır kararı','Kanun m.15, m.18',false,['hazir_karar'],'hazir']
].map(k=>({id:k[0],ad:k[1],makam:k[2],kanit:k[3],dayanak:k[4],teyit:k[5],girdi:k[6],cikti:k[7]}));
// ---- Adımlar: [id, ad, birim, muhatap, belgeler, dayanak, teyit, girdi, çıktı, ek] ----
const D='Öneri';
const ADIM_KAT=[
['A1','İş modeli ve ortaklık yapısı','Kurucu ortaklar','Ortaklar',['Niyet mektubu','Ortaklar sözleşmesi taslağı'],D,false,[],'ortak_taslak'],
['A2','Şirketin kurulması','Hukuk','Ticaret sicili',['Ana sözleşme','MERSİS kaydı','Sicil tescil belgesi','Sicil gazetesi ilanı'],'TTK; Kanun m.26 (şirket türü sınırı yok)',false,['ortak_taslak'],'sirket_tescil'],
['A3','Vergi, banka, sermaye','Mali','Vergi dairesi, banka',['Vergi levhası','Banka hesap yazısı','Sermaye dekontları'],D,false,['sirket_tescil'],'sermaye_hesapta'],
['A4','Yetkililer','Hukuk','Noter',['Yönetim kurulu yetki kararı','İmza sirküleri','Vekaletnameler'],D,false,['sermaye_hesapta'],'yetki_belgeleri'],
['A5','Proje kararı ve bütçe','Şirket YK','Şirket YK',['Proje kararı (alan, tür, bütçe tavanı, arazi bütçesi)'],D,false,['kurucu_hazir'],'proje_karari'],
['A6','Kuruluş protokolü hazırlama','Hukuk','Bakanlık',['Protokol taslağı','Tapu ve sınır dosyası'],'Uyg. Yön. m.5(5), m.5(6)',false,['yer_kesin','arazi_sinirda'],'protokol_taslak'],
['A7','Protokol imzası','Şirket YK','Valilik',['İmzalı protokol'],'Kanun m.4; Uyg. Yön. m.5(1)',false,['protokol_taslak'],'protokol_imza'],
['A8','Bakanlık onayı ve sicil','Hukuk','Bakanlık',['Başvuru dosyası','Şirket organ kararı','Bakanlık onay yazısı'],'Uyg. Yön. m.5(1), m.5(6)',false,['protokol_imza'],'onay_sicil'],
['A9','OSB organları ve müdürlük','Şirket YK','Bakanlık',['Heyet üye listesi','Yönetim ve denetim kurulu kararı','Bakanlığa bildirim','Bölge müdürü ataması'],'Kanun m.6-10',false,['tuzel_kisilik'],'organlar'],

['B1','Aday alan ve ön değerlendirme','Planlama','Şirket YK',['Paftalar','İmar durumu yazısı','Ön değerlendirme notu'],D,false,['tur_alan'],'aday_alan'],
['B2','Mülkiyet tespiti','Arazi','Tapu müdürlüğü',['Tapu kayıt örnekleri','Parsel tablosu'],D,false,['aday_alan'],'parsel_tablo',{oneri:['D4']}],
['B3','Malik pazarlığı ve satış vaadi','Arazi','Noter',['Ekspertiz raporu','Satış vaadi sözleşmeleri'],'Kanun m.26 (kamulaştırma yok)',false,['parsel_tablo','arazi_fonu'],'vaat',{ozel:'vaat'}],
['B4','Hazine ve kamu arazisi','Arazi','Milli emlak',['Satış başvurusu','Satış kararı'],'Uyg. Yön. m.6(5); usul teyit bekliyor',true,['parsel_tablo'],'hazine_karar',{kosul:'hazine',ozel:'hazine'}],
['B5','Tapu devirleri','Arazi','Tapu müdürlüğü',['Tapu senetleri','Tevhit belgesi'],'YSY m.6/1-c (alanın mülkiyeti talep sahibinde); resmî metinden teyit edilemedi',true,['arazi_hakki','hazine_karar','arazi_fonu'],'tapu_kurucuda',{ozel:'tapu'}],
['B6','Sınır onayı','Harita','Bakanlık',['Sınır paftaları','Bakanlık sınır onayı'],'Uyg. Yön. m.5(5)',false,['tapu_kurucuda','yer_kesin'],'sinir_onayi'],
['B7','Arazi kullanıcı muvafakati ve devlet arazisi','Arazi','Hokimlik, Kadastro Ajansı',['Arazi kullanıcılarının yazılı muvafakati','Kadastro planı'],'ZRU-604 m.21; teyit bekliyor',true,['parsel_tablo','arazi_fonu'],'devlet_tahsis'],

['C1','Bilgilendirme raporu ve talep dilekçesi','Planlama','Valilik',['Bilgilendirme raporu','Kuruluş talep dilekçesi'],'YSY m.5(1)',true,['kurucu_hazir','proje_karari'],'talep_dosyasi',{oneri:['D3']}],
['C2','İl özel idaresi ve belediye görüşü','Hukuk','İl özel idaresi, belediye',['İl özel idaresi görüş yazısı','Belediye görüş yazısı'],'YSY m.5(2)',true,['talep_dosyasi'],'ioi_belediye'],
['C3','Valilik uygun görüşü ve iletim','Hukuk','Valilik',['Valilik uygun görüş yazısı','Bakanlığa iletim yazısı'],'Kanun m.26',false,['ioi_belediye'],'valilik_uygun'],
['C4','Bakanlık etüdü ve yer seçimi komisyonu','Planlama','Bakanlık',['Eşik analizi','Komisyon tutanağı'],'Kanun m.4',false,['talep_iletildi'],'etut_komisyon',{kosul:'tamUsul'}],
['C5','Kurum görüşleri','Planlama','DSİ, tarım, çevre, kültür, AFAD, karayolları',['Kurum görüş yazıları'],'YSY m.20-21 (eski metin)',true,['etut_komisyon'],'kurum_gorusleri',{kosul:'tamUsul'}],
['C6','Gözlemsel jeolojik etüt','Planlama','Etüt firması',['Jeolojik etüt raporu'],'YSY m.22 (eski metin)',true,['talep_iletildi'],'jeoloji'],
['C7','ÇED','Planlama','Çevre il müdürlüğü',['ÇED başvuru dosyası','ÇED kararı'],'YSY m.22 (ihtisas OSB’de şart)',true,['talep_iletildi'],'ced',{kosul:'ihtisas'}],
['C8','Mera ve Hazine tescil şartları','Arazi','Milli emlak, mera komisyonu',['Vasıf değişikliği','Hazine tescil yazısı'],'YSY m.22 (eski metin)',true,['talep_iletildi'],'tescil_sartlari',{kosul:'hazine'}],
['C9','Yer seçiminin kesinleşmesi','Planlama','Bakanlık',['Kesinleştirme yazısı'],'Kanun m.4; YSY m.22',false,['kurum_gorusleri','jeoloji','ced','tescil_sartlari'],'yer_kesin_adim'],
['C10','Bölge kuruluş kararı','Planlama','MIIT, Cumhurbaşkanlığı',['Cumhurbaşkanı kararı'],'ZRU-604 m.20-22; teyit bekliyor',true,['talep_iletildi','jeoloji','ced'],'bolge_karari'],

['D0','Tahsis ve fiyat ilkeleri taslağı','Şirket YK','Şirket YK',['İlke taslağı (tahsis, fiyat, kiralama, devir şartları)'],'Kanun m.15, m.18; Uyg. Yön. m.23(2). Taslağın erkene alınması: öneri',false,['proje_karari'],'ilke_taslagi'],
['D1','Ön talep formu ve ön tahsis','Satış','Şirket YK',['Ön talep formları (YSY Ek-2)','Ön tahsis niyet mektupları (bağlayıcı değil)'],'YSY Ek-2; Uyg. Yön. m.54/A (06.11.2026 değişikliği, metin teyit bekliyor)',true,['ilke_taslagi'],'on_talep'],
['D2','Tür ve büyüklük','Planlama','Şirket YK',['Tür ve alan kararı'],'Kanun m.3',false,['on_talep'],'tur_alan'],
['D3','Ön fizibilite','Planlama','Danışman',['Ön fizibilite raporu'],D,false,['tur_alan'],'on_fizibilite'],
['D4','Halihazır harita ve kadastro','Harita','Kadastro',['Halihazır harita','Paftalar'],D,false,['aday_alan'],'halihazir'],
['D5','Altyapı ihtiyacı ve ön görüşler','Planlama','Dağıtım şirketleri',['İhtiyaç raporu','Ön görüş yazıları'],D,false,['tur_alan'],'altyapi_ihtiyac'],
['D6','Konsept proje','Planlama','Plancı firma',['Kaba yerleşim','Açıklama notu'],D,false,['on_fizibilite','halihazir','altyapi_ihtiyac'],'konsept',{ozel:'konsept'}],
['D7','Fizibilite ve finansal model','Mali','Danışman',['Fizibilite raporu','Nakit akışı'],D,false,['konsept'],'fizibilite'],
['D8','İmar planı hazırlama','Planlama','Plancı firma',['Nazım plan','Uygulama planı','Plan şartnamesi'],'Uyg. Yön. m.36, m.45 (m.45 okunamadı)',true,['yer_kesin','tuzel_kisilik','jeoloji'],'imar_taslak'],
['D9','Plan için kurum görüşleri','Planlama','İlgili kurumlar',['Görüş yazıları'],D,false,['imar_taslak'],'plan_gorusleri'],
['D10','Bakanlık imar onayı','Planlama','Bakanlık',['Komisyon kararı','Askı ve itiraz tutanağı','Onay yazısı'],'Uyg. Yön. m.37',false,['plan_gorusleri'],'imar_adim'],
['D11','Parselasyon planı','Harita','Bakanlık',['Parselasyon planı','Tescil belgeleri'],'Uyg. Yön. m.6(7), m.39 (m.39 okunamadı)',true,['imar_onay','arazi_sinirda'],'parselasyon_adim'],
['D12','Altyapı uygulama projeleri','Fen işleri','Proje firmaları',['Yol, su, kanal, arıtma','Elektrik, doğalgaz, haberleşme'],'Kanun m.26',false,['imar_onay'],'altyapi_proje'],
['D13','Proje onayları','Fen işleri','Bakanlık, dağıtım şirketi',['Bakanlık proje onayı','Elektrik proje onayı'],'Kanun m.26',false,['altyapi_proje'],'proje_onay_adim'],
['D14','Bağlantı anlaşmaları','Planlama','Dağıtım şirketi, DSİ',['Enerji bağlantı anlaşması','Su tahsis yazısı'],D,false,['altyapi_ihtiyac','tuzel_kisilik'],'baglanti_anlasma'],

['E1','Maliyet ve kaynak planı','Mali','Şirket YK',['Maliyet tablosu','Kaynak planı'],'Kanun m.12 (gelirler)',false,['on_talep','on_fizibilite','ilke_taslagi'],'kaynak_plani'],
['E2','Ortak sermaye ve katkılar','Mali','Ortaklar, banka',['Sermaye artırım kararı','Dekontlar'],D,false,['kaynak_plani'],'arazi_fonu'],
['E3','Banka kredisi başvurusu','Mali','Banka',['Başvuru dosyası','Teminat önerisi'],D,false,['kaynak_plani','tuzel_kisilik','fizibilite'],'kredi_basvuru'],
['E4','Kredi sözleşmesi ve teminat','Mali','Banka',['Kredi sözleşmesi','Teminat belgeleri'],D,false,['kredi_basvuru'],'kredi_sozlesme'],
['E5','Bakanlık kredisi ve teşvik uygunluğu','Mali','Bakanlık',['Uygunluk yazısı'],'Kanun m.14; Uyg. Yön. m.49-51 (okunamadı)',true,['kaynak_plani'],'kredi_uygunluk'],
['E6','Arsa satış geliri takibi','Mali','Satış',['Satış sözleşmeleri','Tahsilat dökümü'],'Kanun m.12, m.15',false,['kaynak_plani','ilkeler_kabul'],'satis_takip'],

['F1','İhale ve sözleşme','Fen işleri','Yükleniciler',['İhale dokümanı','Teklifler','Sözleşme'],'Öneri; Bakanlık kredili OSB’de ihale usulü teyit bekliyor',true,['finansman_kapandi','projeler_onayli'],'ihale'],
['F2','Yer teslimi','Fen işleri','Yüklenici',['Yer teslim tutanağı'],D,false,['ihale','arazi_sinirda'],'yer_teslim'],
['F3','Kontrollük','Fen işleri','Kontrol firması',['Kontrol sözleşmesi'],D,false,['yer_teslim'],'kontrol'],
['F4','Yapım ve hakediş','Fen işleri','Yüklenici',['İş programı','Hakediş raporları'],D,false,['kontrol'],'yapim'],
['F5','Bölge müdürlüğü binası','Fen işleri','OSB',['Yapı ruhsatı','Kullanma izni'],'Kanun m.4, m.10',false,['yer_teslim'],'bina'],
['F6','Geçici kabul','Fen işleri','Kabul komisyonu',['Geçici kabul tutanağı','Eksik iş listesi'],D,false,['yapim'],'gecici_kabul'],
['F7','Enerji, su, doğalgaz devreye alma','Fen işleri','Dağıtım şirketleri',['Bağlantı tutanakları'],'Kanun m.20',false,['gecici_kabul','baglanti_anlasma'],'enerji_su'],

['G1','Tahsis, satış ve kiralama ilkelerinin kabulü','Şirket YK','OSB yönetim kurulu',['İlke kararı'],'Kanun m.15, m.18; Uyg. Yön. m.23(2)',false,['tuzel_kisilik','ilke_taslagi'],'ilkeler_kabul'],
['G2','Parsel envanteri','Devir','Tapu',['Parsel listesi'],D,false,['arazi_sinirda','parselasyon_onay'],'envanter'],
['G3','Parsel bazında altyapı doğrulama','Devir','Kontrollük',['Parsel tutanakları'],D,false,['envanter','altyapi_tamam'],'parsel_dogrulama'],
['G4','Kesin kabul','Fen işleri','Kabul komisyonu',['Kesin kabul tutanağı'],D,false,['gecici_kabul'],'kesin_kabul'],
['G5','Hazır kararı','Şirket YK','Yönetim kurulu',['Hazır kararı'],'Kanun m.15, m.18',false,['ilkeler_kabul','parsel_dogrulama','kesin_kabul'],'hazir_karar'],
['G6','Devir','Devir','IQInvest, IQPark',['Envanter aktarım tutanağı'],D,false,['hazir'],'devir']
].map(a=>Object.assign({id:a[0],hat:a[0][0],ad:a[1],birim:a[2],muhatap:a[3],belgeler:a[4],dayanak:a[5],teyit:a[6],girdi:a[7],cikti:a[8],oneri:[]},a[9]||{}));
const SAYACLAR=[
 {id:'S1',ad:'Görüş yazısı bekleme süresi',tetik:'C2',olay:'basladi',gun:30,bagli:'C2',yalniz:['TR']},
 {id:'S2',ad:'Satış vaadi opsiyon bitişi',tetik:'B3',olay:'basladi',gun:270,bagli:'B3'},
 {id:'S3',ad:'Kurum görüşleri süresi',tetik:'C4',olay:'tamam',gun:30,bagli:'C5',teyit:true},
 {id:'S4',ad:'Yer seçimi çalışması süresi',tetik:'Ö3',olay:'gecildi',gun:365,bagli:'C9',teyit:true},
 {id:'S5',ad:'İmar askı, itiraz ve onay süresi',tetik:'D10',olay:'basladi',gun:29,bagli:'D10',yalniz:['TR']},
 {id:'S6',ad:'Bakanlar Kurulu inceleme süresi',tetik:'C3',olay:'basladi',gun:30,bagli:'C3',yalniz:['UZ','UZ-SEZ']}
];
// ---- Bölümler (ülke uyarlamasında taşınan birimler). Sıra = kurulum sırası. ----
const BLOKLAR=[
 {id:'k',ad:'Kurucu yapı',ik:'building',adimlar:['A1','A2','A3','A4','A5']},
 {id:'t',ad:'Ön talep ve tahsis ilkeleri',ik:'list',adimlar:['D0','D1','D2','D3']},
 {id:'o',ad:'Aday alan ve ön proje',ik:'cube',adimlar:['B1','B2','D4','D5','D6','D7']},
 {id:'f',ad:'Sermaye ve kaynak planı',ik:'wallet',adimlar:['E1','E2']},
 {id:'v',ad:'Arazi hakkı',ik:'key',adimlar:['B3','B4','B7']},
 {id:'p',ad:'Tapu devri',ik:'file',adimlar:['B5']},
 {id:'y',ad:'Yer seçimi ve izinler',ik:'shield',adimlar:['C1','C2','C3','C4','C5','C6','C7','C8','C9','C10']},
 {id:'s',ad:'Sınır onayı',ik:'map',adimlar:['B6']},
 {id:'h',ad:'Bölge tüzel kişiliği',ik:'gate',adimlar:['A6','A7','A8','A9']},
 {id:'i',ad:'İmar ve projeler',ik:'layout',adimlar:['D8','D9','D10','D11','D12','D13','D14']},
 {id:'kr',ad:'Kredi ve finansman',ik:'bank',adimlar:['E3','E4','E5']},
 {id:'yp',ad:'Yapım',ik:'helmet',adimlar:['F1','F2','F3','F4','F5','F6','F7']},
 {id:'sd',ad:'Satış ve devir',ik:'truck',adimlar:['G1','E6','G2','G3','G4','G5','G6']}
];
const ARAZI_SECENEK={
 mulkiyet:{ad:'Mülkiyet şart',not:'Tapu, talepten önce kurucuya geçer (YSY m.6/1-c). Resmî metinden teyit edilemedi.'},
 vaat:{ad:'Satış vaadi yeterli',not:'Talep satış vaadiyle verilir, tapu yer seçimi kesinleşince devredilir.'},
 devlet:{ad:'Devlet arazisi',not:'Arazi devletindir; arazi kullanıcılarının yazılı muvafakati ve e-açık artırmayla kira esastır (ZRU-604 m.7, m.21, m.25).'}
};
const MAKAM_SECENEK=['Ticaret sicili','Noter, tapu','Valilik','Bakanlık','Tapu, Bakanlık','Banka','Kabul komisyonu','Yönetim kurulu','Bakanlık, dağıtım şirketi','Hokimlik','MIIT','Cumhurbaşkanlığı','Direksiya, MIIT','Devlet tescil makamı','Kadastro, hokimlik','Bakanlar Kurulu','Yönetim şirketi, MIIT'];
// ---- Ülke profilleri ----
const PROFILLER={
 TR:{id:'TR',ad:'Türkiye',tur:'Özel OSB (m.26)',surum:'TR-özel 0.2',ayar:{arazi:'mulkiyet'},
   kapali:['B7','C10'],bloklar:BLOKLAR.map(b=>b.id),duzelt:{}},
 UZ:{id:'UZ',ad:'Özbekistan',tur:'Özel sanayi bölgesi, yönetim şirketi (ZRU-604 m.14, m.25)',surum:'UZ 0.2',ayar:{arazi:'devlet'},
   kapali:['B3','B4','B5','C4','C5','C8','C9'],bloklar:BLOKLAR.map(b=>b.id).filter(x=>x!=='p'),
   duzelt:{
    C1:{ad:'Bölge teklif dosyası (m.21 paketi)',muhatap:'Hokimlik, MIIT',belgeler:['Cumhurbaşkanı kararı taslağı','Gelişim programı ve iş planı','Kadastro planı ve sınırlar','Arazi kullanıcıları listesi ve yazılı muvafakatler'],dayanak:'ZRU-604 m.21 (teklif ekleri)',teyit:false},
    C2:{ad:'Hokimlik görüşü ve önericilik',muhatap:'Hokimlik',belgeler:['Hokimlik öneri yazısı'],dayanak:'ZRU-604 m.20: teklifi kamu önericisi (hokimlik veya bakanlık) verir; özel kurucu doğrudan veremez. Hokimlik görüş süresi teyit bekliyor',teyit:true},
    C3:{ad:'Bakanlar Kurulu incelemesi (30 gün) ve Cumhurbaşkanlığına iletim',muhatap:'Bakanlar Kurulu, Cumhurbaşkanlığı İdaresi',belgeler:['Bakanlar Kurulu uygun görüşü','Cumhurbaşkanlığı İdaresi’ne iletim yazısı'],dayanak:'ZRU-604 m.20 (30 gün içinde inceler, uygunsa iletir)',teyit:false},
    C10:{ad:'Bölge kuruluş kararı (Cumhurbaşkanı)',muhatap:'Cumhurbaşkanı, Bakanlar Kurulu',belgeler:['Cumhurbaşkanı kararı','Bakanlar Kurulu işletme kararı'],dayanak:'ZRU-604 m.20 (en çok 30 yıl; ardından Bakanlar Kurulu kararı)',teyit:false},
    B7:{ad:'Arazi kullanıcı muvafakati ve devlet arazisi',muhatap:'Hokimlik, kadastro',belgeler:['Arazi kullanıcılarının yazılı muvafakati','Kadastro planı'],dayanak:'ZRU-604 m.21, m.7 (tarım dışı devlet arazisi; tarım arazisi kategori değişikliği şart)',teyit:false,ozel:'vaat'},
    A1:{ad:'Kurucu yapı: heyet veya kurucu şirket kararı',muhatap:'Hokimlik, bakanlık, ortaklar',belgeler:['Kurucu heyet kararı (hokimlik, bakanlık temsilcileri) veya ortaklar niyet mektubu','Ortaklık ve rol dağılımı taslağı'],dayanak:'Öneri. Teklifi kamu önericisi verir (ZRU-604 m.20); yönetim şirketi AŞ veya LŞ olur (m.25)',teyit:false},
    A2:{ad:'Şirketin kurulması (yönetim şirketi)',muhatap:'Devlet tescil makamı',belgeler:['Şirket tüzüğü','Devlet tescil belgesi'],dayanak:'ZRU-604 m.25 (AŞ veya LŞ biçimi); tescil usulü teyit bekliyor',teyit:true},
    B2:{ad:'Arazi ve kullanıcı tespiti',muhatap:'Kadastro',belgeler:['Kadastro kayıt örnekleri','Arazi kullanıcıları tablosu'],dayanak:'ZRU-604 m.21 (arazi kullanıcıları listesi)',teyit:false},
    A9:{ad:'Yönetim şirketi organları ve bölge müdürlüğü',muhatap:'Yetkili devlet organı',belgeler:['Yönetim kurulu kararı','Yetkili organa bildirim','Bölge müdürü ataması'],dayanak:'ZRU-604 m.25 (yetkili organ koordine ve denetler; yıllık bağımsız denetim)',teyit:false},
    G2:{ad:'Parsel envanteri',muhatap:'Kadastro',belgeler:['Parsel listesi'],dayanak:'Öneri',teyit:false},
    D8:{ad:'Master plan ve genel plan hazırlama',dayanak:'ZRU-604 m.1 (genel plan), m.7 (şehircilik onaylı genel plana göre)',teyit:false},
    D10:{ad:'Genel plan onayı',muhatap:'Hokimlik, yönetim şirketi',belgeler:['Genel plan','Onay yazısı'],dayanak:'ZRU-604 m.1 (genel planı vilayet hokimi, yetkili organ veya yönetim şirketiyle uyumlu onaylar)',teyit:false},
    A6:{ad:'Yatırım anlaşması hazırlama',muhatap:'MIIT',belgeler:['Yatırım anlaşması taslağı','Kira ve alt kira şartları'],dayanak:'OSTİM Global örneği (Haziran 2024); kanuni dayanak teyit bekliyor',teyit:true},
    A7:{ad:'Anlaşma imzası',muhatap:'MIIT',belgeler:['İmzalı yatırım anlaşması'],dayanak:'OSTİM Global örneği; kanuni dayanak teyit bekliyor',teyit:true},
    A8:{ad:'Yönetim şirketi statüsü',muhatap:'MIIT, Hükümet',belgeler:['Hükümet kararı','Yönetim şirketi statü yazısı'],dayanak:'ZRU-604 m.14, m.25 (AŞ veya LŞ, yabancı yatırımcı katılabilir); statü verme usulü teyit bekliyor',teyit:true},
    G1:{ad:'Parsel tahsis ilkeleri (e-açık artırma ve kira)',dayanak:'ZRU-604 m.25 (arazi e-açık artırmayla kiraya verilir)',teyit:false},
    B6:{girdi:['devlet_tahsis','yer_kesin'],ad:'Sınır ve kadastro kaydı',muhatap:'Kadastro',belgeler:['Sınır paftaları','Kadastro kaydı'],dayanak:'ZRU-604 m.21 (kadastro planı ve sınırlar)',teyit:false},
    gate:{
     'Ö1':{makam:'Devlet tescil makamı',kanit:'Tescil belgesi',dayanak:'Tescil usulü teyit bekliyor',teyit:true},
     'Ö2':{girdi:['devlet_tahsis'],ad:'Arazi kullanım hakkı güvende',kanit:'Yazılı muvafakat dökümü',dayanak:'ZRU-604 m.21',teyit:false},
     'Ö6':{ad:'Arazi bölge sınırında kayıtlı',makam:'Kadastro, hokimlik',kanit:'Onaylı sınır paftası',dayanak:'ZRU-604 m.21',teyit:false},
     'Ö7':{ad:'Genel plan onaylı',makam:'Hokimlik',kanit:'Genel plan onay yazısı',dayanak:'ZRU-604 m.1',teyit:false},
     'Ö3':{ad:'Teklif iletildi',makam:'Bakanlar Kurulu',kanit:'Bakanlar Kurulu iletim yazısı',dayanak:'ZRU-604 m.20',teyit:false},
     'Ö4':{ad:'Bölge kuruluş kararı çıktı',makam:'Cumhurbaşkanlığı',kanit:'Cumhurbaşkanı kararı',girdi:['bolge_karari'],dayanak:'ZRU-604 m.20',teyit:false},
     'Ö5':{ad:'Yönetim şirketi statüsü kazanıldı',makam:'Yönetim şirketi, MIIT',kanit:'Statü yazısı',dayanak:'ZRU-604 m.25; statü verme usulü teyit bekliyor',teyit:true}
    }}}
};
// ---- Özbekistan bölge türleri: aynı profil, tür başına kuran makam, yönetici ve adım uyarlaması ----
(function(){
 const UZP=PROFILLER.UZ;
 const D=(ad,muhatap,belgeler,dayanak,teyit)=>({ad,muhatap,belgeler,dayanak,teyit});
 const G=(ad,makam,kanit,dayanak,teyit)=>({ad,makam,kanit,dayanak,teyit});
 const tur=(id,ad,tur,bt,duz,gate)=>{ PROFILLER[id]={id,ulke:'UZ',ad,tur,surum:'UZ 0.3',ayar:Object.assign({},UZP.ayar),kapali:UZP.kapali.slice(),bloklar:UZP.bloklar.slice(),bt,
   duzelt:Object.assign({},UZP.duzelt,duz,{gate:Object.fromEntries(Object.keys(Object.assign({},UZP.duzelt.gate,gate)).map(k=>[k,Object.assign({},UZP.duzelt.gate[k],gate[k])]))})}; };
 UZP.ad='Özbekistan · Özel sanayi bölgesi'; UZP.ulke='UZ';
 UZP.bt={kisa:'Özel sanayi bölgesi',bir:'Yatırımcı kurar ve işletir',ad:'Özel sanayi bölgesi (özel yönetimli)',akis:'Özel sektör akışı',
  kuran:'Hükümet (yatırım sözleşmesi ve bölge işleyiş kuralları)',onerir:'Hokimlik veya bakanlık (kamu önericisi şart)',yonetir:'Yatırımcının kurduğu yönetim şirketi (yabancı ortak olabilir)',
  arazi:'Devlet arazisi, yönetim şirketine tahsis; katılımcılara e-açık artırma ve kira',girenler:'Online açık artırma, yatırım anlaşması, katılımcı sertifikası',
  zincir:['Kamu önericisi teklif eder','Yatırımcı yönetim şirketini kurar','Yatırım sözleşmesi (Hükümet Komisyonu)','Bölge işleyiş kuralları (hükümet kararı)','Arazi tahsisi, master plan, altyapı'],
  dayanak:'ZRU-604 m.14, m.20, m.25; УП-41 (04.03.2025) m.8; ПП-243 (04.08.2025)'};
 const direksiyonA={
  A3:D('Direksiyon bütçesi ve hesabı','Maliye makamı',['Bütçe kaydı','Hesap açılış yazısı'],'Öneri',true)};
 const sez=Object.assign({},direksiyonA,{
  A1:D('Teklif sahipleri: bakanlıklar ve hokimlik','Hokimlik, bakanlıklar',['Teklif sahibi kurumların ortak kararı'],'ZRU-604 m.20: teklifi kamu önericisi verir',false),
  A2:D('Direksiyonun kurulması (devlet kuruluşu)','Bakanlar Kurulu',['Direksiyon kuruluş kararı'],'Direksiyonu Bakanlar Kurulu kurar (BK № 196, 10.04.2017); güncel usul teyit bekliyor',true),
  A4:D('İdari Konsey ve direktör','Bakanlar Kurulu',['İdari Konsey bileşimi','Direktör ataması'],'BK № 196 tip yapı; konsey bileşimi metni okunmadı, teyit bekliyor',true),
  A6:D('Direksiyon tüzüğü taslağı','Bakanlık',['Tüzük taslağı'],'BK № 196 (Ek 6-9 direksiyon tüzükleri)',false),
  A7:D('Tüzüğün onayı','Bakanlar Kurulu',['Onaylı tüzük'],'BK № 196; onay usulü teyit bekliyor',true),
  A8:D('Direksiyonun tescili ve statüsü','Bakanlık, devlet tescil makamı',['Tescil ve statü yazısı'],'Tescil usulü teyit bekliyor',true),
  A9:D('İdari Konsey toplantısı ve direksiyon müdürlüğü','Bakanlık',['İdari Konsey kararı','Müdür ataması'],'BK № 196 tip yapı; teyit bekliyor',true)});
 tur('UZ-SEZ','Özbekistan · Özel ekonomik bölge','Özel ekonomik bölge, devlet direksiyonu (ZRU-604 m.20-22)',
  {kisa:'Özel ekonomik bölge',bir:'Cumhurbaşkanı kararıyla devlet kurar',ad:'Serbest / özel ekonomik bölge (SEZ, FEZ)',akis:'Bakanlık akışı',
   kuran:'Cumhurbaşkanı (ferman veya karar)',onerir:'Bakanlıklar (ekonomi, yatırım, maliye) ve vilayet hokimliği',yonetir:'Direksiyon (devlet kuruluşu) ve İdari Konsey',
   arazi:'Devlet arazisi direksiyona tahsis edilir (hokimlik ve kadastro, yaklaşık 1 ay)',girenler:'Online açık artırma, yatırım anlaşması, katılımcı sertifikası',
   zincir:['Bakanlıklar ve hokimlik teklif eder','Bakanlar Kurulu inceler (30 gün)','Cumhurbaşkanı kuruluş kararı','Sınır ve kadastro, direksiyon kurulur','Genel plan, altyapı, katılımcılar'],
   dayanak:'ZRU-604 m.20-22; BK № 196 (10.04.2017)'},
  sez,
  {'Ö1':G('Kurucu yapı hazır','Bakanlar Kurulu','Direksiyon kuruluş kararı','BK № 196; usul teyit bekliyor',true),
   'Ö5':G('Direksiyon kuruldu','Bakanlar Kurulu','Tüzük ve statü yazısı','BK № 196; usul teyit bekliyor',true)});
 tur('UZ-KSZ','Özbekistan · Küçük sanayi bölgesi','Küçük sanayi bölgesi, Kenes kararı (BK № 134, 09.03.2020)',
  {kisa:'Küçük sanayi bölgesi',bir:'Kenes kararıyla hokimlik kurar',ad:'Küçük sanayi bölgesi (KSZ)',akis:'Bakanlık akışı',
   kuran:'Vilayet veya Taşkent halk deputatları Kenesi (Ekonomi ve Sanayi Bakanlığı ile mutabık)',onerir:'Vilayet idari konseyi (mutabakat dosyası)',yonetir:'Hokimlik yanında tek direksiyon (devlet kurumu); özel yönetim sözleşmeyle mümkün',
   arazi:'Atıl üretim alanı veya tarım dışı boş arazi; Kenes kararı tahsis için yeterli temel',girenler:'Muhürlü zarf ihalesi, yatırım başvurusu ve iş planı, katılımcı sertifikası',
   zincir:['Mutabakat dosyası (gerekçe, arazi, altyapı maliyeti)','Ekonomi ve Sanayi Bakanlığı mutabakatı','Kenes kuruluş kararı','Direksiyon, master plan (İdari Konsey onayı)','İhale, sertifika, üretim 6 ay içinde'],
   dayanak:'BK № 134 (09.03.2020) m.3-9'},
  Object.assign({},direksiyonA,{
   A1:D('Teklif: vilayet idari konseyi','Hokimlik',['Yeni KSZ gerekçesi ve hesaplı analiz'],'BK № 134 m.6',false),
   A2:D('Direksiyonun kurulması (hokimlik yanında devlet kurumu)','Hokimlik',['Direksiyon kuruluş kararı'],'BK № 134 m.8-9',false),
   A4:D('İdari Konsey bileşimi','Hokimlik, Ekonomi ve Sanayi Bakanlığı',['İdari Konsey kararı'],'BK № 134; konsey bileşimi teyit bekliyor',true),
   A6:D('Direksiyon tüzüğü taslağı (Ek-1 yapısı)','Hokimlik',['Tüzük taslağı'],'BK № 134 m.8, Ek-1',false),
   A7:D('Tüzüğün hokimlikçe onayı','Hokimlik',['Onaylı tüzük'],'BK № 134 m.8',false),
   A8:D('Direksiyonun tescili','Hokimlik, devlet tescil makamı',['Tescil belgesi'],'Tescil usulü teyit bekliyor',true),
   A9:D('Direktör ataması','Hokimlik, Ekonomi ve Sanayi Bakanlığı',['İdari Konsey kararı','Bakanlık mutabakatı'],'BK № 134 m.9',false),
   C1:D('Mutabakat dosyası (m.6)','Hokimlik, Ekonomi ve Sanayi Bakanlığı',['Gerekçe ve hesaplı analiz','Arazi sınır ve alan bilgisi, atıl alan listesi','Altyapı maliyet hesabı ve finansman kaynağı'],'BK № 134 m.6',false),
   C2:D('İdari Konsey önerisi','Hokimlik',['Öneri yazısı'],'BK № 134 m.6',false),
   C3:D('Ekonomi ve Sanayi Bakanlığı mutabakatı','Ekonomi ve Sanayi Bakanlığı',['Mutabakat yazısı'],'BK № 134 m.4',false),
   C10:D('KSZ kuruluş kararı (Kenes)','Vilayet veya Taşkent Kenesi',['Kenes kararı'],'BK № 134 m.4',false)}),
  {'Ö1':G('Kurucu yapı hazır','Hokimlik','Direksiyon kuruluş kararı','BK № 134 m.8',false),
   'Ö3':G('Mutabakat alındı','Ekonomi ve Sanayi Bakanlığı','Mutabakat yazısı','BK № 134 m.4',false),
   'Ö4':G('Kuruluş kararı çıktı','Kenes','Kenes kararı','BK № 134 m.4',false),
   'Ö5':G('Direksiyon kuruldu','Hokimlik','Tüzük ve tescil belgesi','BK № 134 m.8; tescil usulü teyit bekliyor',true)});
 tur('UZ-YSZ','Özbekistan · Genç sanayi bölgesi','Genç sanayi ve girişimcilik bölgesi (BK № 294, 10.05.2021)',
  {kisa:'Genç sanayi bölgesi',bir:'Hokimlik kurar, Bakanlar Kurulu onaylar',ad:'Genç sanayi ve girişimcilik bölgesi (Yosh sanoat)',akis:'Bakanlık akışı',
   kuran:'Bakanlar Kurulu kararı (hokimlik kararı ve bakanlık uygunluk görüşüyle)',onerir:'Vilayet veya Taşkent hokimliği',yonetir:'Küçük ve genç bölgeler için ortak tek direksiyon',
   arazi:'Atıl üretim alanı veya tarım dışı arazi; yatırım yeri online açık artırma veya kira',girenler:'18-30 yaş Özbek girişimciler; Genç Girişimcileri Destekleme Fonu, ticari banka kredisi',
   zincir:['Hokimlik dosyayı bakanlığa verir','Bakanlık uygunluk görüşü (1 hafta)','Bakanlar Kurulu kararı (10 gün)','Ortak direksiyon, altyapı programı','Açık artırma, kira, fon kredisi'],
   dayanak:'BK № 294 (10.05.2021) Ek-1 m.3-7, m.23'},
  Object.assign({},direksiyonA,{
   A1:D('Teklif: vilayet veya Taşkent hokimliği','Hokimlik',['Hokimlik teklif yazısı'],'BK № 294 m.4',false),
   A2:D('Ortak direksiyon (küçük ve genç bölgeler)','Hokimlik',['Direksiyon kuruluş kararı'],'2023 değişikliğiyle ortak tek direksiyon; tam metin teyit bekliyor',true),
   A4:D('Koordinasyon: hokim yardımcıları ve Gençlik İşleri Ajansı','Hokimlik',['Koordinasyon kararı'],'BK № 294 Ek-1; teyit bekliyor',true),
   A6:D('Direksiyon tüzüğü taslağı','Hokimlik',['Tüzük taslağı'],'Tüzük metni bu çalışmada okunmadı, teyit bekliyor',true),
   A7:D('Tüzüğün hokimlikçe onayı','Hokimlik',['Onaylı tüzük'],'Teyit bekliyor',true),
   A8:D('Direksiyonun tescili','Hokimlik, devlet tescil makamı',['Tescil belgesi'],'Tescil usulü teyit bekliyor',true),
   A9:D('Direktör ataması','Hokimlik',['Direktör atama kararı'],'Teyit bekliyor',true),
   C1:D('Bakanlık dosyası (m.5)','Hokimlik, yatırım bakanlığı',['Kadastro planı özeti ve sınırlar','Arazi sahipleri ve kullanıcıları listesi, yazılı rızalar','Yol-ulaşım ve mühendislik altyapı programı'],'BK № 294 Ek-1 m.5',false),
   C2:D('Hokimlik kararı (sınırlar)','Hokimlik',['Hokimlik kararı'],'BK № 294 m.4',false),
   C3:D('Bakanlık uygunluk görüşü (1 hafta)','Yatırım bakanlığı',['Uygunluk görüşü'],'BK № 294 m.6; bakanlığın 2025 sonrası adı teyit bekliyor',true),
   C10:D('Bakanlar Kurulu kararı (10 gün)','Bakanlar Kurulu',['Bakanlar Kurulu kararı'],'BK № 294 m.7',false)}),
  {'Ö1':G('Kurucu yapı hazır','Hokimlik','Direksiyon kuruluş kararı','Teyit bekliyor',true),
   'Ö3':G('Bakanlık uygunluk görüşü alındı','Yatırım bakanlığı','Uygunluk görüşü','BK № 294 m.6',true),
   'Ö4':G('Kuruluş kararı çıktı','Bakanlar Kurulu','Bakanlar Kurulu kararı','BK № 294 m.7',false),
   'Ö5':G('Direksiyon kuruldu','Hokimlik','Tüzük ve tescil belgesi','Teyit bekliyor',true)});
})();
// ---- Arazi şartına göre türetilen ek girdiler ----
function ayarGirdi(ay){
 const g={};
 if(ay.arazi==='mulkiyet') g.C1=['tapu_kurucuda'];
 else if(ay.arazi==='vaat'){ g.C1=['arazi_hakki']; g.B5=['yer_kesin']; }
 else if(ay.arazi==='devlet') g.C1=['devlet_tahsis'];
 return g;
}
function etkin(pid,ed){
 const p=PROFILLER[pid], d=ed||{};
 return {id:pid,ad:p.ad,tur:p.tur,surum:p.surum,duzelt:p.duzelt,
  ayar:Object.assign({},p.ayar,d.ayar),
  kapali:(d.kapali||p.kapali).slice(),
  bloklar:(d.bloklar||p.bloklar).slice(),
  adimSira:Object.assign({},d.adimSira),
  makam:Object.assign({},d.makam)};
}
function blokAdimlari(e,bid){ const b=BLOKLAR.find(x=>x.id===bid); return (e.adimSira[bid]||b.adimlar).slice(); }
const ADIM=Object.fromEntries(ADIM_KAT.map(a=>[a.id,a]));
function sirala(e){
 const flat=[]; e.bloklar.forEach(bid=>blokAdimlari(e,bid).forEach(id=>{ if(!e.kapali.includes(id)) flat.push({id,blok:bid}); }));
 return {flat,ag:ayarGirdi(e.ayar)};
}
function girdiOf(a,e,ag){
 const dz=e.duzelt[a.id];
 const g=(dz&&dz.girdi?dz.girdi:a.girdi).slice();
 (ag[a.id]||[]).forEach(x=>{ if(!g.includes(x)) g.push(x); });
 return g;
}
function kapiOf(e){ return KAPI_KAT.map(k=>Object.assign({},k,(e.duzelt.gate||{})[k.id]||{},e.makam[k.id]?{makam:e.makam[k.id]}:{})); }
// ---- Doğrulama: her girdinin üreticisi açık mı, önce mi geliyor? ----
function dogrula(e){
 const {flat,ag}=sirala(e), hata=[], pos={}, ureticiAdim={};
 flat.forEach((x,i)=>{ pos[x.id]=i; ureticiAdim[ADIM[x.id].cikti]=x.id; });
 const kapilar=kapiOf(e), kapiUret={}, kapiPos={};
 kapilar.forEach(k=>{ kapiUret[k.cikti]=k; const ps=k.girdi.map(a=>pos[ureticiAdim[a]]).filter(v=>v!==undefined); kapiPos[k.id]=ps.length===k.girdi.length?Math.max(...ps)+.5:null; });
 const kimUretir=key=>{ const a=ADIM_KAT.find(z=>z.cikti===key); return a?a.id:(KAPI_KAT.find(z=>z.cikti===key)||{}).id; };
 const bak=(id,gir,p)=>gir.forEach(key=>{
   let kp=null, kid=null;
   if(ureticiAdim[key]!==undefined){ kid=ureticiAdim[key]; kp=pos[kid]; }
   else if(kapiUret[key]){ kid=kapiUret[key].id; kp=kapiPos[kid]; }
   const ad=ART[key]||key;
   if(kp===null||kp===undefined) hata.push({tur:'eksik',id,urun:ad,uretici:kimUretir(key),mesaj:`${id}, “${ad}” ister. Bunu üreten ${kimUretir(key)||'adım'} bu profilde kapalı.`});
   else if(kp>=p) hata.push({tur:'sonra',id,urun:ad,uretici:kid,mesaj:`${id}, “${ad}” ister. Bunu üreten ${kid} ondan sonra geliyor.`});
 });
 flat.forEach((x,i)=>bak(x.id,girdiOf(ADIM[x.id],e,ag),i));
 kapilar.forEach(k=>{ k.girdi.forEach(key=>{ if(ureticiAdim[key]===undefined) hata.push({tur:'eksik',id:k.id,urun:ART[key]||key,uretici:kimUretir(key),mesaj:`${k.id} kapısı “${ART[key]||key}” ister. Bunu üreten ${kimUretir(key)||'adım'} kapalı.`}); }); });
 return hata;
}
// Türkiye mevzuatına bağlı dayanak, başka ülke profilinde gösterilmez: o ülkenin karşılığı bağlanana kadar "teyit bekliyor".
const TR_DAYANAK=/Kanun m\.|YSY|Uyg\. Yön|TTK|ÇED|\bOSB’de/;
function trMaske(pid,n,dz){ if(pid==='TR'||(dz&&dz.dayanak)) return; if(TR_DAYANAK.test(n.dayanak||'')){ n.dayanak='Bu ülkedeki karşılığı henüz bağlanmadı'; n.teyit=true; } }
// ---- Şablon üretimi (uygulamanın okuduğu biçim) ----
function kur(pid,ed){
 const e=etkin(pid,ed), {flat,ag}=sirala(e);
 const ureticiAdim={}; flat.forEach(x=>{ ureticiAdim[ADIM[x.id].cikti]=x.id; });
 const kapiler=kapiOf(e), kapiUret={}; kapiler.forEach(k=>{ kapiUret[k.cikti]=k.id; });
 const uretici=key=>ureticiAdim[key]||kapiUret[key];
 const adimlar=flat.map(x=>{ const a=ADIM[x.id], n=Object.assign({},a,e.duzelt[a.id]||{});
   n.girdi=girdiOf(a,e,ag); trMaske(pid,n,e.duzelt[a.id]); n.onkosul=n.girdi.map(uretici).filter(Boolean); n.blok=x.blok; n.oneri=(a.oneri||[]).filter(o=>!e.kapali.includes(o)); return n; });
 const kapilar=kapiler.map(k=>{ const n=Object.assign({},k); trMaske(pid,n,(e.duzelt.gate||{})[k.id]); n.onkosul=k.girdi.map(a=>ureticiAdim[a]).filter(Boolean); return n; });
 const aktif=new Set(adimlar.map(a=>a.id)), kid=new Set(kapilar.map(k=>k.id));
 const sayaclar=SAYACLAR.filter(s=>(!s.yalniz||s.yalniz.includes(pid))&&aktif.has(s.bagli)&&(aktif.has(s.tetik)||kid.has(s.tetik)));
 return {profil:e.ad,pid,bt:PROFILLER[pid].bt||null,tur:e.tur,surum:e.surum,hatlar:HATLAR.map(h=>Object.assign({},h)),kapilar,adimlar,sayaclar,sira:flat.map(x=>x.id),etkin:e,hatalar:dogrula(e)};
}
return {ART,HATLAR,BLOKLAR,PROFILLER,ADIM,ADIM_KAT,KAPI_KAT,ARAZI_SECENEK,MAKAM_SECENEK,etkin,kur,dogrula,blokAdimlari,ayarGirdi,girdiOf,kapiOf};
})();
// Etkin profil ve yönetici düzenlemesi
let _PID='UZ', _ED=null;
try{ const p=localStorage.getItem('iq60-profil'); if(p&&MOTOR.PROFILLER[p]) _PID=p; _ED=JSON.parse(localStorage.getItem('iq60-uyarlama-'+_PID)||'null'); }catch(e){}
let SABLON=MOTOR.kur(_PID,_ED);
if(SABLON.hatalar.length){ _ED=null; SABLON=MOTOR.kur(_PID,null); }
