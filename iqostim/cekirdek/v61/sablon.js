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
ilkeler_kabul:'Tahsis ilkeleri kabul edildi',yonetici_secildi:'Yönetim şirketi seçildi',ta_sis_belgeleri:'Kuruluş sözleşmesi ve ustav',komisyon_uygun:'Hükümet Komisyonu uygun görüşü',yasak_kontrol:'Yasak faaliyet kontrolü',arazi_kategori:'Arazi kategorisi (tarım dışı)',plan_uzlasma:'Master plan uzlaşması',acik_artirma:'Parsel e-açık artırma sonucu',katilimci_kaydi:'Katılımcı kaydı ve yatırım anlaşması',tesvik:'Gümrük ve KDV teşviki',denetim_sunuldu:'Yıllık bağımsız denetim sunuldu',envanter:'Parsel envanteri',parsel_dogrulama:'Parsel altyapı doğrulaması',kesin_kabul:'Kesin kabul',hazir_karar:'Hazır kararı',hazir:'Hazır, satışa açık',devir:'İşletime devir',isletim_kadro:'İşletim kadrosu ve birimleri',tek_pencere:'Tek pencere ofisi çalışıyor',tarife:'Hizmet bedeli ve aidat tarifesi',isletim_paket:'İşletim belgeleri paketi',devam_karari:'Devam kararı',tanitim_plani:'Hedef sektör ve tanıtım planı'
,heyet_karari:'Kurucu heyet kararı',kol_secimi:'Bölge türü seçimi: SEZ veya sanayi bölgesi',oneri_yazisi:'Önerici teklif yazısı',vm_uygun:'Bakanlar Kurulu uygun görüşü',kengash_karari:'Meclis kararı ve sınır',direksiya_tescil:'Direksiya tescili ve direktör ataması',butce_ayrildi:'Altyapı bütçesi ayrıldı',sebeke_sinirda:'Şebekeler bölge sınırında',kira_sozlesme:'Üç taraflı kira sözleşmesi',izleme:'Katılımcı ve süre izleme tablosu',komisyon_uzlasi:'Hükümet Komisyonu uzlaşısı',isletmeci:'İşletmeci kararı',yatirim_basvuru:'Onaylı yatırım başvurusu'
};
const HATLAR=[
 {id:'A',ad:'Kurucu yapı ve tüzel kişilik',kisa:'Kurucu',ikon:'building'},{id:'B',ad:'Arazi',kisa:'Arazi',ikon:'map'},{id:'C',ad:'Yer ve çevre izinleri',kisa:'İzinler',ikon:'shield'},
 {id:'D',ad:'Planlama ve projeler',kisa:'Planlama',ikon:'layout'},{id:'E',ad:'Finansman',kisa:'Finansman',ikon:'wallet'},{id:'F',ad:'Yapım',kisa:'Yapım',ikon:'helmet'},{id:'G',ad:'Satış',kisa:'Satış',ikon:'tag'},{id:'H',ad:'İşletmeye hazırlık ve devir',kisa:'Devir',ikon:'key'}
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
['Ö12','Hazır, satışa açık','Yönetim kurulu','Hazır kararı','Kanun m.15, m.18',false,['hazir_karar'],'hazir'],
['Ö13','Devam kararı','Yönetim kurulu','Devam / dur kararı','Öneri. UNIDO Sanayi Parkları Rehberi s.46: fizibilite, devam / dur kararıyla sonuçlanır',false,['fizibilite'],'devam_karari']
].map(k=>({id:k[0],ad:k[1],makam:k[2],kanit:k[3],dayanak:k[4],teyit:k[5],girdi:k[6],cikti:k[7]}));
// ---- Adımlar: [id, ad, birim, muhatap, belgeler, dayanak, teyit, girdi, çıktı, ek] ----
const D='Öneri';
// Aşama, kimliğin ilk harfinden gelir; işletmeye hazırlık ve devir adımları iç kimlikleri G kalarak H aşamasında durur (kayıtlar bozulmaz).
const HAT_ES={G18:'H',G11:'H',G12:'H',G13:'H',G14:'H',G6:'H'};
const ADIM_KAT=[
['A1','İş modeli ve ortaklık yapısı','Kurucu ortaklar','Ortaklar',['Niyet mektubu','Ortaklar sözleşmesi taslağı'],D,false,[],'ortak_taslak'],
['A11','Kuruluş toplantısı, kuruluş sözleşmesi ve ustav','Hukuk','Kurucular (muassislar)',['Kuruluş toplantısı kararı (muassislarning qarori)','Kuruluş sözleşmesi (ta’sis shartnomasi) ve ustav'],'MChJ-K m.11-14; AJ-K m.10-13',false,['ortak_taslak'],'ta_sis_belgeleri'],
['A10','Yönetim şirketinin rekabetle seçimi','Şirket YK','Hükümet Komisyonu, MIIT',['Yönetim şirketi teklifi (altyapı ve yatırım yükümlülüğü)','Hükümet Komisyonu uzlaşı kararı'],'PF-41 m.8(a)(b); seçim usulü yönetmeliği ve sıra teyit bekliyor',true,['bolge_karari'],'yonetici_secildi'],
['A2','Şirketin kurulması','Hukuk','Ticaret sicili',['Ana sözleşme','MERSİS kaydı','Sicil tescil belgesi','Sicil gazetesi ilanı'],'TTK; Kanun m.26 (şirket türü sınırı yok)',false,['ortak_taslak'],'sirket_tescil'],
['A3','Vergi, banka, sermaye','Mali','Vergi dairesi, banka',['Vergi levhası','Banka hesap yazısı','Sermaye dekontları'],D,false,['sirket_tescil'],'sermaye_hesapta'],
['A4','Yetkililer','Hukuk','Noter',['Yönetim kurulu yetki kararı','İmza sirküleri','Vekaletnameler'],D,false,['sermaye_hesapta'],'yetki_belgeleri'],
['A5','Proje kararı ve bütçe','Şirket YK','Şirket YK',['Proje kararı (alan, tür, bütçe tavanı, arazi bütçesi)'],D,false,['kurucu_hazir'],'proje_karari'],
['A6','Kuruluş protokolü hazırlama','Hukuk','Bakanlık',['Protokol taslağı','Tapu ve sınır dosyası'],'Uyg. Yön. m.5(5), m.5(6)',false,['yer_kesin','arazi_sinirda'],'protokol_taslak'],
['A7','Protokol imzası','Şirket YK','Valilik',['İmzalı protokol'],'Kanun m.4; Uyg. Yön. m.5(1)',false,['protokol_taslak'],'protokol_imza'],
['A8','Bakanlık onayı ve sicil','Hukuk','Bakanlık',['Başvuru dosyası','Şirket organ kararı','Bakanlık onay yazısı'],'Uyg. Yön. m.5(1), m.5(6)',false,['protokol_imza'],'onay_sicil'],
['A9','OSB organları ve müdürlük','Şirket YK','Bakanlık',['Heyet üye listesi','Yönetim ve denetim kurulu kararı','Bakanlığa bildirim','Bölge müdürü ataması'],'Kanun m.6-10',false,['tuzel_kisilik'],'organlar'],

['B1','Aday alan ve ön değerlendirme','Planlama','Şirket YK',['Paftalar','İmar durumu yazısı','Ön değerlendirme notu','Aday alan karşılaştırma matrisi'],D,false,['tur_alan'],'aday_alan'],
['B2','Mülkiyet tespiti','Arazi','Tapu müdürlüğü',['Tapu kayıt örnekleri','Parsel tablosu'],D,false,['aday_alan'],'parsel_tablo',{oneri:['D4']}],
['B3','Malik pazarlığı ve satış vaadi','Arazi','Noter',['Ekspertiz raporu','Satış vaadi sözleşmeleri'],'Kanun m.26 (kamulaştırma yok)',false,['parsel_tablo','arazi_fonu'],'vaat',{ozel:'vaat'}],
['B4','Hazine ve kamu arazisi','Arazi','Milli emlak',['Satış başvurusu','Satış kararı'],'Uyg. Yön. m.6(5); usul teyit bekliyor',true,['parsel_tablo'],'hazine_karar',{kosul:'hazine',ozel:'hazine'}],
['B5','Tapu devirleri','Arazi','Tapu müdürlüğü',['Tapu senetleri','Tevhit belgesi'],'YSY m.6/1-c (alanın mülkiyeti talep sahibinde); resmî metinden teyit edilemedi',true,['arazi_hakki','hazine_karar','arazi_fonu'],'tapu_kurucuda',{ozel:'tapu'}],
['B6','Sınır onayı','Harita','Bakanlık',['Sınır paftaları','Bakanlık sınır onayı'],'Uyg. Yön. m.5(5)',false,['tapu_kurucuda','yer_kesin'],'sinir_onayi'],
['B7','Arazi kullanıcı muvafakati ve devlet arazisi','Arazi','Hokimlik, Kadastro Ajansı',['Arazi kullanıcılarının yazılı muvafakati','Kadastro planı'],'ZRU-604 m.21; teyit bekliyor',true,['parsel_tablo','arazi_fonu'],'devlet_tahsis'],
['B8','Tarım dışı arazi ve kategori değişikliği','Arazi','Tarım Bakanlığı, hokimlik',['Arazi kategorisi yazısı','Kategori değişikliği kararı (tarım arazisi ise)'],'ZRU-604 m.7; Arazi Kanunu m.24 okunmadı',true,['parsel_tablo'],'arazi_kategori'],

['C1','Bilgilendirme raporu ve talep dilekçesi','Planlama','Valilik',['Bilgilendirme raporu','Kuruluş talep dilekçesi'],'YSY m.5(1)',true,['kurucu_hazir','proje_karari','devam_karari'],'talep_dosyasi',{oneri:['D3']}],
['C11','Hükümet Komisyonu uygunluğu','Planlama','Hükümet Komisyonu (Hukumat komissiyasi)',['İş planı, master plan ve finansal verimlilik hesabı','Hükümet Komisyonu uygun görüşü'],'PF-41 m.5(b)',false,['talep_dosyasi'],'komisyon_uygun'],
['C2','İl özel idaresi ve belediye görüşü','Hukuk','İl özel idaresi, belediye',['İl özel idaresi görüş yazısı','Belediye görüş yazısı'],'YSY m.5(2)',true,['talep_dosyasi'],'ioi_belediye'],
['C3','Valilik uygun görüşü ve iletim','Hukuk','Valilik',['Valilik uygun görüş yazısı','Bakanlığa iletim yazısı'],'Kanun m.26',false,['ioi_belediye'],'valilik_uygun'],
['C4','Bakanlık etüdü ve yer seçimi komisyonu','Planlama','Bakanlık',['Eşik analizi','Komisyon tutanağı'],'Kanun m.4',false,['talep_iletildi'],'etut_komisyon',{kosul:'tamUsul'}],
['C5','Kurum görüşleri','Planlama','DSİ, tarım, çevre, kültür, AFAD, karayolları',['Kurum görüş yazıları'],'YSY m.20-21 (eski metin)',true,['etut_komisyon'],'kurum_gorusleri',{kosul:'tamUsul'}],
['C6','Gözlemsel jeolojik etüt','Planlama','Etüt firması',['Jeolojik etüt raporu'],'YSY m.22 (eski metin)',true,['talep_iletildi'],'jeoloji'],
['C7','ÇED','Planlama','Çevre il müdürlüğü',['ÇED başvuru dosyası','ÇED kararı','Çevresel ve sosyal yönetim planı','Şikâyet mekanizması'],'YSY m.22 (ihtisas OSB’de şart)',true,['talep_iletildi'],'ced',{kosul:'ihtisas'}],
['C8','Mera ve Hazine tescil şartları','Arazi','Milli emlak, mera komisyonu',['Vasıf değişikliği','Hazine tescil yazısı'],'YSY m.22 (eski metin)',true,['talep_iletildi'],'tescil_sartlari',{kosul:'hazine'}],
['C9','Yer seçiminin kesinleşmesi','Planlama','Bakanlık',['Kesinleştirme yazısı'],'Kanun m.4; YSY m.22',false,['kurum_gorusleri','jeoloji','ced','tescil_sartlari'],'yer_kesin_adim'],
['C10','Bölge kuruluş kararı','Planlama','MIIT, Cumhurbaşkanlığı',['Cumhurbaşkanı kararı'],'ZRU-604 m.20-22; teyit bekliyor',true,['talep_iletildi','jeoloji','ced'],'bolge_karari'],

['D0','Tahsis ve fiyat ilkeleri taslağı','Şirket YK','Şirket YK',['İlke taslağı (tahsis, fiyat, kiralama, devir şartları)'],'Kanun m.15, m.18; Uyg. Yön. m.23(2). Taslağın erkene alınması: öneri',false,['proje_karari'],'ilke_taslagi'],
['D1','Ön talep formu ve ön tahsis','Satış','Şirket YK',['Ön talep formları','Ön tahsis niyet mektupları (bağlayıcı değil)'],'YSY Ek-2; Uyg. Yön. m.54/A (06.11.2026 değişikliği, metin teyit bekliyor)',true,['ilke_taslagi'],'on_talep'],
['D2','Tür ve büyüklük','Planlama','Şirket YK',['Tür ve alan kararı'],'Kanun m.3',false,['on_talep'],'tur_alan'],
['D15','Faaliyet yasak listesi kontrolü','Planlama','MIIT, yönetim şirketi',['Faaliyet türleri kontrol listesi'],'ZRU-604 m.19',false,['tur_alan'],'yasak_kontrol'],
['D3','Ön fizibilite','Planlama','Danışman',['Ön fizibilite raporu','Pazar ve talep etüdü'],D,false,['tur_alan'],'on_fizibilite'],
['D4','Halihazır harita ve kadastro','Harita','Kadastro',['Halihazır harita','Paftalar'],D,false,['aday_alan'],'halihazir'],
['D5','Altyapı ihtiyacı ve ön görüşler','Planlama','Dağıtım şirketleri',['İhtiyaç raporu','Ön görüş yazıları','Atık ve enerji planı'],D,false,['tur_alan'],'altyapi_ihtiyac'],
['D6','Konsept proje','Planlama','Plancı firma',['Kaba yerleşim','Açıklama notu'],D,false,['on_fizibilite','halihazir','altyapi_ihtiyac'],'konsept',{ozel:'konsept'}],
['D7','Fizibilite ve finansal model','Mali','Danışman',['Fizibilite raporu','Nakit akışı','Ekonomik etki etüdü','Rol ve hizmet sunum modeli'],D,false,['konsept'],'fizibilite'],
['D8','İmar planı hazırlama','Planlama','Plancı firma',['Nazım plan','Uygulama planı','Plan şartnamesi'],'Uyg. Yön. m.36, m.45 (m.45 okunamadı)',true,['yer_kesin','tuzel_kisilik','jeoloji'],'imar_taslak'],
['D9','Plan için kurum görüşleri','Planlama','İlgili kurumlar',['Görüş yazıları'],D,false,['imar_taslak'],'plan_gorusleri'],
['D16','Master plan uzlaşması ve Mimari-Şehircilik Kurulu','Planlama','İnşaat ve Konut-Belediye Hizmetleri Bakanlığı, hokimlik',['Master plan uzlaşma yazıları (en çok 1 ay)','Mimari-Şehircilik Kurulu görüşü','Ortak tesis ve hizmet alanları listesi'],'Şehircilik Kanunu (O‘RQ-676) m.45, m.57-58',false,['imar_taslak'],'plan_uzlasma'],
['D10','Bakanlık imar onayı','Planlama','Bakanlık',['Komisyon kararı','Askı ve itiraz tutanağı','Onay yazısı'],'Uyg. Yön. m.37',false,['plan_gorusleri'],'imar_adim'],
['D11','Parselasyon planı','Harita','Bakanlık',['Detaylı planlama projesi (parselasyon)','Tescil belgeleri'],'Uyg. Yön. m.6(7), m.39 (m.39 okunamadı)',true,['imar_onay','arazi_sinirda'],'parselasyon_adim'],
['D12','Altyapı uygulama projeleri','Fen işleri','Proje firmaları',['Yol, su, kanal, arıtma','Elektrik, doğalgaz, haberleşme'],'Kanun m.26',false,['imar_onay'],'altyapi_proje'],
['D13','Proje onayları','Fen işleri','Bakanlık, dağıtım şirketi',['Proje uzmanlık (ekspertiz) sonucu','Şebeke işletmecisi proje onayı'],'Kanun m.26',false,['altyapi_proje'],'proje_onay_adim'],
['D14','Bağlantı anlaşmaları','Planlama','Dağıtım şirketi, DSİ',['Enerji bağlantı anlaşması','Su tahsis yazısı'],D,false,['altyapi_ihtiyac','tuzel_kisilik'],'baglanti_anlasma'],

['E1','Maliyet ve kaynak planı','Mali','Şirket YK',['Maliyet tablosu','Kaynak planı'],'Kanun m.12 (gelirler)',false,['on_talep','on_fizibilite','ilke_taslagi'],'kaynak_plani'],
['E2','Ortak sermaye ve katkılar','Mali','Ortaklar, banka',['Sermaye artırım kararı','Dekontlar'],D,false,['kaynak_plani'],'arazi_fonu'],
['E3','Banka kredisi başvurusu','Mali','Banka',['Başvuru dosyası','Teminat önerisi'],D,false,['kaynak_plani','tuzel_kisilik','fizibilite'],'kredi_basvuru'],
['E4','Kredi sözleşmesi ve teminat','Mali','Banka',['Kredi sözleşmesi','Teminat belgeleri'],D,false,['kredi_basvuru'],'kredi_sozlesme'],
['E5','Bakanlık kredisi ve teşvik uygunluğu','Mali','Bakanlık',['Uygunluk yazısı'],'Kanun m.14; Uyg. Yön. m.49-51 (okunamadı)',true,['kaynak_plani'],'kredi_uygunluk'],
['E6','Arsa satış geliri takibi','Mali','Satış',['Satış sözleşmeleri','Tahsilat dökümü'],'Kanun m.12, m.15',false,['kaynak_plani','ilkeler_kabul'],'satis_takip'],

['F1','İhale ve sözleşme','Fen işleri','Yükleniciler',['İhale dokümanı','Teklifler','Sözleşme','İnşaat yönetim planı'],'Öneri; Bakanlık kredili OSB’de ihale usulü teyit bekliyor',true,['finansman_kapandi','projeler_onayli'],'ihale'],
['F2','Yer teslimi','Fen işleri','Yüklenici',['Yer teslim tutanağı'],D,false,['ihale','arazi_sinirda'],'yer_teslim'],
['F3','Kontrollük','Fen işleri','Kontrol firması',['Kontrol sözleşmesi'],D,false,['yer_teslim'],'kontrol'],
['F4','Yapım ve hakediş','Fen işleri','Yüklenici',['İş programı','Hakediş raporları'],D,false,['kontrol'],'yapim'],
['F5','Bölge müdürlüğü binası','Fen işleri','OSB',['Yapı ruhsatı','İşletme izni'],'Kanun m.4, m.10',false,['yer_teslim'],'bina'],
['F6','Geçici kabul','Fen işleri','Kabul komisyonu',['Teslim-kabul akti (geçici kabul)','Eksik iş listesi'],D,false,['yapim'],'gecici_kabul'],
['F7','Enerji, su, doğalgaz devreye alma','Fen işleri','Dağıtım şirketleri',['Bağlantı tutanakları'],'Kanun m.20',false,['gecici_kabul','baglanti_anlasma'],'enerji_su'],

['G15','Hedef sektör ve tanıtım planı','Satış','Şirket YK, danışman',['Hedef sektör ve çapa yatırımcı listesi','Tanıtım planı ve takvimi'],'Öneri. UNIDO Sanayi Parkları Rehberi s.94–96 (sektör belirleme, çapa yatırımcı, tanıtım zamanlaması)',false,['fizibilite','devam_karari'],'tanitim_plani'],
['G1','Tahsis, satış ve kiralama ilkelerinin kabulü','Şirket YK','OSB yönetim kurulu',['İlke kararı','Yatırım başvurusu (katılımcıdan)','Katılımcı sertifikası'],'Kanun m.15, m.18; Uyg. Yön. m.23(2)',false,['tuzel_kisilik','ilke_taslagi'],'ilkeler_kabul'],
['G2','Parsel envanteri','Devir','Tapu',['Parsel listesi'],D,false,['arazi_sinirda','parselasyon_onay'],'envanter'],
['G3','Parsel bazında altyapı doğrulama','Devir','Kontrollük',['Parsel tutanakları'],D,false,['envanter','altyapi_tamam'],'parsel_dogrulama'],
['G4','Kesin kabul','Fen işleri','Kabul komisyonu',['Kesin kabul tutanağı'],D,false,['gecici_kabul'],'kesin_kabul'],
['G5','Hazır kararı','Şirket YK','Yönetim kurulu',['Hazır kararı'],'Kanun m.15, m.18',false,['ilkeler_kabul','parsel_dogrulama','kesin_kabul'],'hazir_karar'],
['G7','Parsel e-açık artırma','Satış','Yönetim şirketi',['Açık artırma ilanı ve şartnamesi','Açık artırma sonuç tutanağı'],'ZRU-604 m.25',false,['hazir_karar','tanitim_plani'],'acik_artirma'],
['G8','Yatırım anlaşması ve katılımcı kaydı','Hukuk','Yönetim şirketi, katılımcı',['Yatırım anlaşması (sonuçtan 3 iş günü içinde)','Katılımcı sicil kaydı bildirimi'],'ZRU-604 m.28 (son fıkra), m.29, m.34',false,['acik_artirma'],'katilimci_kaydi'],
['G9','Katılımcı teşvikleri: gümrük ve KDV','Mali','Gümrük, vergi',['Gümrük muafiyeti başvurusu','KDV ithalat erteleme belgesi'],'ZRU-604 m.37-39; uygulama usulü okunmadı',true,['katilimci_kaydi'],'tesvik'],
['G11','İşletim kadrosu ve birimleri','İK','Şirket YK',['İşletim teşkilat şeması (birimler ve görevler)','Kadro planı ve iş tanımları','İşe alım ve görevlendirme kararları'],'Öneri. Yönetim şirketi organları: ZRU-604 m.25; işletim birimlerini sayan madde bulunamadı',false,['organlar'],'isletim_kadro'],
['G12','Tek pencere ofisinin kurulması','Hukuk','Yönetim şirketi, yetkili devlet organı',['Tek pencere hizmet listesi ve iş akışı','Ofis görevlendirme kararı'],'ZRU-604 m.25 (izin ve ruhsatlar tek pencere ilkesiyle); ofisin iç düzenini sayan madde bulunamadı',false,['isletim_kadro','bina'],'tek_pencere'],
['G13','Hizmet bedeli ve aidat tarifesi','Mali','Şirket YK',['Hizmet bedeli ve aidat tarifesi','Abone, sayaç ve fatura kuralları'],'Öneri. Kamu hizmeti ve enerji tek sözleşmeyle: ZRU-604 m.25; tarife usulünü sayan madde bulunamadı',false,['ilkeler_kabul','baglanti_anlasma'],'tarife'],
['G14','İşletim belgeleri paketi','Fen işleri','Yükleniciler, kontrol firması',['Yapıldığı gibi (as-built) projeler','Garanti belgeleri ve bakım planı','Varlık, şebeke ve sayaç listesi','İSG ve acil durum planı'],'Öneri. Kabul belgeleri: Şehircilik Kanunu m.32; paketi sayan madde bulunamadı',false,['gecici_kabul','enerji_su'],'isletim_paket'],
['G6','İşletime devir','Devir','İşletim birimleri, bölge müdürlüğü',['Modül bazında devir listesi','Envanter aktarım tutanağı','İşletmeci sözleşmesi','Park içi geliştirme ve işletme kuralları'],D,false,['hazir','isletim_kadro','tek_pencere','tarife','isletim_paket'],'devir',{ozel:'devir'}],
['G10','Yıllık zorunlu bağımsız denetim','Mali','Bağımsız denetçi, yetkili devlet organı',['Bağımsız denetim raporu','Yetkili organa sunum yazısı'],'ZRU-604 m.25',false,['devir'],'denetim_sunuldu'],
// ---- Yalnız devlet akışında (UZD) açılan adımlar. Kaynak: kaynaklar/mevzuat-uz/10-eksik-adimlar-oneri.md §2, 11-teyit-kapatma.md ----
['A12','Bölge türü seçimi: SEZ mi, sanayi bölgesi mi','Kurucu heyet','MIIT',['Bölge türü seçimi notu (kuran makam, yetkili organ, arazi usulü)'],'PF-41 m.2 (yeni bölge yalnız SEZ veya sanayi bölgesi olarak kurulur); m.4, m.6, m.7 (kuran makam ve yetkili organ)',false,['heyet_karari'],'kol_secimi'],
['A13','Direksiya kuruluşu: ustav, direktör, tescil','Hukuk','SEZ: Vazirlar Mahkamasi · sanayi bölgesi: Viloyat hokimligi',['Direksiya ustavının onayı','Direktör atama kararı','Tüzel kişi tescil belgesi'],'O‘RQ-604 m.4, m.24 (SEZ: ustavı Vazirlar Mahkamasi onaylar, direktörü hokimin bakanlıkla uzlaşılmış önerisiyle atar); VMQ-134 m.9 (sanayi bölgesi: hokimlik yanında devlet kurumu, ustavı hokimlik onaylar); PF-153 m.1, m.6. Yeni direksiyanın tescil makamını sayan madde bulunamadı (PF-41 Yol haritası m.9 yalnız mevcut direksiyaların yeniden tescilini öngörür)',true,['yer_kesin'],'direksiya_tescil'],
['C12','Kuruluş kararı: meclis kararı ve sınır (sanayi bölgesi)','Planlama','Xalq deputatlari viloyat Kengashi, MIIT',['Meclis kuruluş kararı','Sınır kararı ve koordinatlar','Bakanlıkla uzlaşı yazısı'],'PF-41 m.4(b) (sanayi bölgesi master plana göre halk temsilcileri meclisi kararıyla kurulur); VMQ-134 m.4 (kuruluş ve sınır kararı bakanlıkla uzlaşılarak alınır)',false,['talep_iletildi','jeoloji','ced'],'kengash_karari',{kosul:'szona'}],
['E7','Mühendislik şebekelerinin bölge sınırına getirilmesi','Fen işleri','Energetika vazirligi, Iqtisodiyot va moliya vazirligi',['Şebeke getirme programı','Bütçe tahsis yazısı'],'VMQ-134 m.13; PF-41 m.18, m.19',false,['butce_ayrildi','altyapi_ihtiyac'],'sebeke_sinirda'],
['G16','Üç taraflı arazi kira sözleşmesi','Hukuk','Direksiya, Davlat aktivlarini boshqarish agentligi, kazanan',['Üç taraflı kira sözleşmesi'],'PF-41 m.3(j)',false,['acik_artirma'],'kira_sozlesme'],
['C13','Hükümet Komisyonu uzlaşısı','Planlama','Hukumat komissiyasi, MIIT',['İş planı ve master plan özeti','Finansal verimlilik hesabı','Hükümet Komisyonu uzlaşı yazısı'],'PF-41 m.5(b) (yeni bölge ve tarım dışı arazi için iş planı, master plan ve finansal verimlilik hesabıyla Hükümet Komisyonu uzlaşısı)',false,['talep_dosyasi'],'komisyon_uzlasi'],
['G18','İşletmecinin belirlenmesi: direksiya mı, rekabetle seçilen özel işletmeci mi','Devir','Viloyat hokimligi veya MIIT, Hukumat komissiyasi',['İşletme modeli kararı (direksiya mı, özel işletmeci mi)','Rekabet şartları: altyapı yapma ve yatırım yükümlülüğü (özel işletmeci seçilirse)','Hükümet Komisyonu uzlaşısı ve işletme anlaşması (özel işletmeci seçilirse)'],'PF-41 m.8(a) (özel yatırımcı yönetime rekabetle, gerekli altyapıyı yapma ve yatırım yükümlülüğü şartıyla alınır), m.8(b) (hokimlik, bakanlık veya kurum teklifiyle, Hükümet Komisyonu uzlaşısıyla, anlaşmayla devredilir); sanayi bölgesinde direksiya güvenilir yönetim sözleşmesiyle özel yönetim kuruluşuna verilebilir: VMQ-134 m.9. m.8(v) (alt kira izni) PF-68 m.4 (24.04.2026) ile yürürlükten kalktı. Rekabetin nasıl yapılacağını düzenleyen yönetmelik lex.uz’da bulunamadı',true,['kesin_kabul'],'isletmeci'],
['G17','Katılımcı ve süre izleme','Satış','MIIT',['Katılımcı listesi','Yatırıma başlama takip tablosu'],'O‘RQ-604 m.22 (1 yılda katılımcı yoksa ya da 6 ayda yatırım başlamazsa tasfiye riski); PF-41 m.5(d)',false,['katilimci_kaydi'],'izleme'],
['G19','Yatırım başvurularının incelenmesi','Satış','Direksiya, Viloyat hokimligi',['Yatırım başvurusu (iş planı ve yatırım anlaşması taslağıyla)','Direksiya inceleme tutanağı','Hokim onayı (SEZ)'],'SEZ: O‘RQ-604 m.26-28 (başvuru direksiyaya verilir, 10 iş günü içinde incelenir, karar tutanağı arazinin e-açık artırmaya çıkmasına dayanaktır), m.7 (arazi hokim kararıyla onaylanan başvuruya göre açık artırmaya çıkar); sanayi bölgesi: PF-153 m.4 (yerleşim kararı direksiyada 10 iş günü)',false,['ilkeler_kabul','tanitim_plani'],'yatirim_basvuru']
].map(a=>Object.assign({id:a[0],hat:HAT_ES[a[0]]||a[0][0],ad:a[1],birim:a[2],muhatap:a[3],belgeler:a[4],dayanak:a[5],teyit:a[6],girdi:a[7],cikti:a[8],oneri:[]},a[9]||{}));
const SAYACLAR=[
 {id:'S1',ad:'Görüş yazısı bekleme süresi',tetik:'C2',olay:'basladi',gun:30,bagli:'C2',yalniz:['TR']},
 {id:'S2',ad:'Satış vaadi opsiyon bitişi',tetik:'B3',olay:'basladi',gun:270,bagli:'B3'},
 {id:'S3',ad:'Kurum görüşleri süresi',tetik:'C4',olay:'tamam',gun:30,bagli:'C5',teyit:true},
 {id:'S4',ad:'Yer seçimi çalışması süresi',tetik:'Ö3',olay:'gecildi',gun:365,bagli:'C9',teyit:true},
 {id:'S5',ad:'İmar askı, itiraz ve onay süresi',tetik:'D10',olay:'basladi',gun:29,bagli:'D10',yalniz:['TR']},
 {id:'S7',ad:'Yatırıma başlama süresi (kira feshi riski)',tetik:'G7',olay:'tamam',gun:180,bagli:'G8',yalniz:['UZ','UZD']},
 {id:'S8',ad:'Katılımcı bulma süresi (tasfiye riski)',tetik:'Ö4',olay:'gecildi',gun:365,bagli:'G7',yalniz:['UZ','UZD']},
 {id:'S6',ad:'Bakanlar Kurulu inceleme süresi',tetik:'C3',olay:'basladi',gun:30,bagli:'C3',yalniz:['UZ','UZD']}
];
// ---- Bölümler (ülke uyarlamasında taşınan birimler). Sıra = kurulum sırası. ----
const BLOKLAR=[
 {id:'k',ad:'Kurucu yapı',ik:'building',adimlar:['A1','A11','A2','A3','A4','A5']},
 {id:'t',ad:'Ön talep ve tahsis ilkeleri',ik:'list',adimlar:['D0','D1','D2','D15','D3']},
 {id:'o',ad:'Aday alan ve ön proje',ik:'cube',adimlar:['B1','B2','D4','D5','D6','D7']},
 {id:'f',ad:'Sermaye ve kaynak planı',ik:'wallet',adimlar:['E1','E2']},
 {id:'v',ad:'Arazi hakkı',ik:'key',adimlar:['B3','B4','B7','B8']},
 {id:'p',ad:'Tapu devri',ik:'file',adimlar:['B5']},
 {id:'y',ad:'Yer seçimi ve izinler',ik:'shield',adimlar:['C1','C11','C2','C3','C4','C5','C6','C7','C8','C9','C10']},
 {id:'s',ad:'Sınır onayı',ik:'map',adimlar:['B6']},
 {id:'h',ad:'Bölge tüzel kişiliği',ik:'gate',adimlar:['A10','A6','A7','A8','A9']},
 {id:'i',ad:'İmar ve projeler',ik:'layout',adimlar:['D8','D9','D16','D10','D11','D12','D13','D14']},
 {id:'kr',ad:'Kredi ve finansman',ik:'bank',adimlar:['E3','E4','E5']},
 {id:'yp',ad:'Yapım',ik:'helmet',adimlar:['F1','F2','F3','F4','F5','F6','F7']},
 {id:'sd',ad:'Satış ve devir',ik:'truck',adimlar:['G15','G1','E6','G2','G3','G4','G5','G7','G8','G9','G11','G12','G13','G14','G6','G10']}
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
   kapali:['B7','C10','A10','A11','B8','C11','D15','D16','G7','G8','G9','G10'],bloklar:BLOKLAR.map(b=>b.id),duzelt:{}},
 UZ:{id:'UZ',ad:'Özbekistan',tur:'Özel sanayi zonu, yönetim şirketi (ZRU-604 m.14, m.25)',surum:'UZ 0.2',ayar:{arazi:'devlet'},
   kapali:['B3','B4','B5','C4','C5','C8','C9'],bloklar:BLOKLAR.map(b=>b.id).filter(x=>x!=='p'),
   duzelt:{
    C1:{ad:'Bölge teklif dosyası (m.21 paketi)',muhatap:'Hokimlik, MIIT',belgeler:['Cumhurbaşkanı kararı taslağı','Gelişim programı ve iş planı','Kadastro planı ve sınırlar','Arazi kullanıcıları listesi ve yazılı muvafakatler'],dayanak:'ZRU-604 m.21 (teklif ekleri)',teyit:false},
    C2:{girdi:['talep_dosyasi','komisyon_uygun'],ad:'Hokimlik görüşü ve önericilik',muhatap:'Hokimlik',belgeler:['Hokimlik öneri yazısı'],dayanak:'ZRU-604 m.20: teklifi kamu önericisi (hokimlik veya bakanlık) verir; özel kurucu doğrudan veremez. Hokimlik görüş süresi teyit bekliyor',teyit:true},
    C3:{ad:'Bakanlar Kurulu incelemesi (30 gün) ve Cumhurbaşkanlığına iletim',muhatap:'Bakanlar Kurulu, Cumhurbaşkanlığı İdaresi',belgeler:['Bakanlar Kurulu uygun görüşü','Cumhurbaşkanlığı İdaresi’ne iletim yazısı'],dayanak:'ZRU-604 m.20 (30 gün içinde inceler, uygunsa iletir)',teyit:false},
    C10:{ad:'Bölge kuruluş kararı (Cumhurbaşkanı)',muhatap:'Cumhurbaşkanı, Bakanlar Kurulu',belgeler:['Cumhurbaşkanı kararı','Bakanlar Kurulu işletme kararı'],dayanak:'ZRU-604 m.20 (en çok 30 yıl; ardından Bakanlar Kurulu kararı)',teyit:false},
    B7:{ad:'Arazi kullanıcı muvafakati ve devlet arazisi',muhatap:'Hokimlik, kadastro',belgeler:['Arazi kullanıcılarının yazılı muvafakati','Kadastro planı'],dayanak:'ZRU-604 m.21, m.7 (tarım dışı devlet arazisi; tarım arazisi kategori değişikliği şart)',teyit:false,ozel:'vaat'},
    A1:{ad:'Kurucu yapı: heyet veya kurucu şirket kararı',muhatap:'Hokimlik, bakanlık, ortaklar',belgeler:['Kurucu heyet kararı (hokimlik, bakanlık temsilcileri) veya ortaklar niyet mektubu','Ortaklık ve rol dağılımı taslağı'],dayanak:'Öneri. Teklifi kamu önericisi verir (ZRU-604 m.20); yönetim şirketi AŞ veya LŞ olur (m.25)',teyit:false},
    A2:{ad:'Elektronik devlet tescili (yönetim şirketi)',girdi:['ta_sis_belgeleri'],muhatap:'Davlat xizmatlari markazi, YIDXP',belgeler:['Elektronik tescil başvurusu','Tescil guvohnomasi'],dayanak:'ZRU-604 m.25 (AJ veya MChJ); VMQ-66 p.4, 9-13, 17: firma nomi rezervi, kurucu rızası (ERI), tescil en çok 30 dakika',teyit:false},
    A3:{muhatap:'Soliq qo‘mitasi (STIR), banka',dayanak:'MChJ-K m.15; AJ-K m.17 (ustav fondu tescilden en geç 1 yıl); VMQ-66 p.19 (banka hesabı); yabancı yatırımlı işletmede en az 400 mln so‘m (Karakalpakistan, Xorazm 200 mln): VMQ-66 11-ilova',teyit:false},
    B2:{ad:'Arazi ve kullanıcı tespiti',muhatap:'Kadastro',belgeler:['Kadastro kayıt örnekleri','Arazi kullanıcıları tablosu'],dayanak:'ZRU-604 m.21 (arazi kullanıcıları listesi)',teyit:false},
    A9:{ad:'Yönetim şirketi organları ve bölge müdürlüğü',muhatap:'Yetkili devlet organı',belgeler:['Yönetim kurulu kararı','Yetkili organa bildirim','Bölge müdürü ataması'],dayanak:'ZRU-604 m.25 (yetkili organ koordine ve denetler); MChJ-K m.42 (direktör); AJ-K m.14 (tescilden en çok 3 ay içinde organ yönetmelikleri)',teyit:false},
    G2:{ad:'Parsel envanteri',muhatap:'Kadastro',belgeler:['Parsel listesi'],dayanak:'Öneri',teyit:false},
    C7:{ad:'Devlet ekologik ekspertizası',muhatap:'Ekologiya, atrof-muhitni muhofaza qilish va iqlim o‘zgarishi vazirligi',belgeler:['Ekologik ekspertiza başvurusu','Ekspertiza sonucu','Çevresel ve sosyal yönetim planı','Şikâyet mekanizması'],dayanak:'O‘RQ-1036 (24.02.2025) m.6, 8, 11, 12, 15: yer seçimi materyalleri için zorunlu; 25 iş günü (en çok 3 ay uzar), bedeli yatırımcıdan',teyit:false},
    D13:{muhatap:'Akredite ekspertiz kuruluşu, şebeke işletmecisi',dayanak:'Şehircilik Kanunu (O‘RQ-676) m.23: deprem ve yangın ekspertizi zorunlu; doğrudan yatırımda keşif kısmı hariç',teyit:false},
    D14:{muhatap:'Hududiy elektr tarmoqlari AJ, gaz ta’minoti ve suv quvurlari tashkilotlari',dayanak:'VMQ-256 (31.03.2018): bağlantı yalnız Davlat xizmatlari markazi veya YIDXP üzerinden (gaz 2-ilova, ısı 3-ilova, su 4-ilova); güncel elektrik reglamenti bulunamadı (teyit)',teyit:true},
    F7:{muhatap:'Hududiy elektr tarmoqlari AJ, gaz ta’minoti ve suv quvurlari tashkilotlari',dayanak:'VMQ-256; ZRU-604 m.25 (ortak sayaç, tek sözleşme); PF-41 m.18',teyit:false},
    F5:{muhatap:'Yapı denetim müfettişliği (hududiy inspeksiya)',dayanak:'Şehircilik Kanunu m.27, m.32 (işletme izni: ruxsatnoma)',teyit:false},
    F6:{muhatap:'Müşteri (buyurtmachi), teknik ve yazar denetçileri',dayanak:'Şehircilik Kanunu m.32: kabul müşterinin teslim-kabul aktıyla yapılır; devlet kabul komisyonu yalnız devlet önemindeki yapıda',teyit:false},
    G4:{muhatap:'Müşteri (buyurtmachi), teknik denetçiler',dayanak:'Şehircilik Kanunu m.32 (teslim-kabul akti)',teyit:false},
    D8:{ad:'Master plan ve genel plan hazırlama',dayanak:'ZRU-604 m.1 (genel plan), m.7 (şehircilik onaylı genel plana göre)',teyit:false},
    D10:{girdi:['plan_gorusleri','plan_uzlasma'],ad:'Genel plan onayı',muhatap:'Hokimlik, yönetim şirketi',belgeler:['Genel plan','Onay yazısı'],dayanak:'ZRU-604 m.1 (genel planı vilayet hokimi, yetkili organ veya yönetim şirketiyle uyumlu onaylar)',teyit:false},
    A6:{ad:'Yatırım anlaşması hazırlama',girdi:['yer_kesin','arazi_sinirda','yonetici_secildi'],muhatap:'Hükümet Komisyonu (Hukumat komissiyasi), MIIT',belgeler:['Yatırım anlaşması taslağı','Kira ve alt kira şartları'],dayanak:'PQ-243 m.5(a) (Nurobod örneği): Hükümet Komisyonu anlaşmayı 1 ay içinde imzalar; genel süre kuralı bulunamadı',teyit:false},
    A7:{ad:'Anlaşma imzası',muhatap:'Hükümet Komisyonu (Hukumat komissiyasi)',belgeler:['İmzalı yatırım anlaşması'],dayanak:'PQ-243 m.5(a); PF-41 m.8',teyit:false},
    A8:{ad:'Bölgenin işleyiş kuralları (Hükümet kararı)',muhatap:'Vazirlar Mahkamasi, MIIT',belgeler:['Hükümet kararı','Yönetim şirketi statü yazısı'],dayanak:'ZRU-604 m.14; PQ-243 m.5(b): zon başına hükümet kararı, anlaşmadan sonra 1 ay içinde taslak. Statü yazısının ayrı kaynağı bulunamadı (teyit)',teyit:true},
    G1:{ad:'Parsel tahsis ilkeleri (e-açık artırma ve kira)',dayanak:'ZRU-604 m.25 (arazi e-açık artırmayla kiraya verilir)',teyit:false},
    B6:{girdi:['devlet_tahsis','yer_kesin'],ad:'Sınır ve kadastro kaydı',muhatap:'Kadastro',belgeler:['Sınır paftaları','Kadastro kaydı'],dayanak:'ZRU-604 m.21 (kadastro planı ve sınırlar)',teyit:false},
    gate:{
     'Ö1':{makam:'Davlat xizmatlari markazi',kanit:'Tescil guvohnomasi',dayanak:'VMQ-66 p.3, p.17',teyit:false},
     'Ö2':{girdi:['devlet_tahsis'],ad:'Arazi kullanım hakkı güvende',kanit:'Yazılı muvafakat dökümü',dayanak:'ZRU-604 m.21',teyit:false},
     'Ö6':{ad:'Arazi bölge sınırında kayıtlı',makam:'Kadastro, hokimlik',kanit:'Onaylı sınır paftası',dayanak:'ZRU-604 m.21',teyit:false},
     'Ö7':{ad:'Genel plan onaylı',makam:'Hokimlik',kanit:'Genel plan onay yazısı',dayanak:'ZRU-604 m.1',teyit:false},
     'Ö3':{ad:'Teklif iletildi',makam:'Bakanlar Kurulu',kanit:'Bakanlar Kurulu iletim yazısı',dayanak:'ZRU-604 m.20',teyit:false},
     'Ö4':{ad:'Bölge kuruluş kararı çıktı',makam:'Cumhurbaşkanlığı',kanit:'Cumhurbaşkanı kararı',girdi:['bolge_karari'],dayanak:'ZRU-604 m.20',teyit:false},
     'Ö5':{ad:'Yönetim şirketi statüsü kazanıldı',makam:'Yönetim şirketi, MIIT',kanit:'Statü yazısı',dayanak:'ZRU-604 m.25; statü verme usulü teyit bekliyor',teyit:true}
    }}}
};
// ---- Devlet akışı (UZD): bölgeyi devlet kurar (SEZ veya sanayi bölgesi). Platformun varsayılan ve tek görünen profili.
//      Özel sektör akışı (UZ) ve Türkiye (TR) platformda gösterilmez; özel akışın devir paketi proje dosyalarında (iqostim/devir-paketi-ozel-sektor/).
//      Dayanaklar: kaynaklar/mevzuat-uz/10-eksik-adimlar-oneri.md §2-3 ve 11-teyit-kapatma.md. Okunamayan satır "teyit" kalır.
(function(){
 const SIRA={k:['A1','A12'],t:['D2','D15','D0','D3'],o:['B1','B2','D4','D5','D6','D7'],f:['E1'],v:['B7','B8'],
  y:['C1','C13','C2','C6','C7','C3','C10','C12'],s:['B6'],h:['A13'],i:['D8','D9','D16','D10','D11','D12','D13','D14'],kr:['E5','E7'],
  yp:['F1','F2','F3','F4','F5','F6','F7'],sd:['G15','G1','G2','G3','G4','G19','G7','G16','E6','G8','G9','G17','G18','G11','G12','G13','G14','G6']};
 const acik=new Set(Object.values(SIRA).flat());
 const dz=JSON.parse(JSON.stringify(PROFILLER.UZ.duzelt));
 const ek={
  A1:{ad:'Kurucu heyet kararı (hokimlik ve MIIT temsilcileri)',birim:'Kurucu heyet',muhatap:'Viloyat hokimligi, MIIT',belgeler:['Kurucu heyet kararı','Görev dağılımı'],dayanak:'Öneri. Teklifi kamu önericisi (hokimlik veya bakanlık) verir: O‘RQ-604 m.20',teyit:false,cikti:'heyet_karari'},
  D2:{muhatap:'MIIT',girdi:['kol_secimi'],dayanak:'PF-41 m.2 (yeni bölge yalnız SEZ veya sanayi bölgesi); O‘RQ-604 m.9 (SEZ türleri); PF-41 m.5(b) (tarım dışı, altyapılı arazi)',teyit:false},
  D15:{muhatap:'MIIT, direksiya',dayanak:'O‘RQ-604 m.19 (SEZ’de yasak faaliyetler)'},
  D0:{birim:'Kurucu heyet',muhatap:'Kurucu heyet',girdi:['tur_alan'],dayanak:'PF-41 m.4(d)(e): sanayi bölgesinde en az 10 yıl kira, başlangıç bedeli arazi vergisinden az olamaz; m.3(g): SEZ’de piyasa değerine katsayı; m.5(g): 49 yıla kadar',teyit:false},
  D3:{dayanak:'Şehircilik Kanunu (O‘RQ-676) m.59: proje öncesi belge fizibilite veya hesaptır',teyit:false},
  B1:{muhatap:'Viloyat hokimligi',belgeler:['Aday alan paftaları','Ön değerlendirme notu','Aday alan karşılaştırma matrisi'],dayanak:'Sanayi bölgesinde yalnız mühendislik şebekesi olan tarım dışı arazi: VMQ-134 m.3; PF-41 m.5(b)',teyit:false},
  D4:{muhatap:'Kadastr agentligi'},
  D7:{ad:'Fizibilite ve iş planı',dayanak:'O‘RQ-604 m.21 (iş planı ve mali-ekonomik gerekçe); PF-41 m.5(b) (finansal verimliliği hesaplanmış iş planı)',teyit:false},
  E1:{ad:'Gelişim programı ve finansman kaynakları',muhatap:'Viloyat hokimligi, MIIT',belgeler:['Gelişim programı taslağı (tedbirler, sorumlular, finansman kaynakları)','Maliyet tablosu'],dayanak:'O‘RQ-604 m.21 (teklife gelişim programı taslağı eklenir)',teyit:false,girdi:['on_fizibilite','ilke_taslagi']},
  B7:{girdi:['parsel_tablo'],muhatap:'Viloyat hokimligi, Kadastr agentligi',dayanak:'O‘RQ-604 m.21 (arazi kullanıcılarının yazılı muvafakati), m.7 (tarım dışı arazi; tarım arazisinde kategori değişikliği şart)'},
  B8:{muhatap:'Viloyat hokimligi, Qishloq xo‘jaligi vazirligi, Kadastr agentligi',dayanak:'Arazi Kanunu m.9 (tarım dışı kategoriler arası geçiş: viloyat hokimi); tarım arazisinde Bakanlar Kurulu kararı; usul VMQ-246 (2026)',teyit:false},
  C1:{girdi:['kurucu_hazir','devam_karari','kaynak_plani'],muhatap:'Viloyat hokimligi, MIIT',belgeler:['Kuruluş kararı taslağı (SEZ: Cumhurbaşkanı kararı · sanayi bölgesi: meclis kararı)','Gelişim programı ve iş planı','Kadastro planı ve sınırlar','Arazi kullanıcıları listesi ve yazılı muvafakatler','Direksiya ustavı taslağı (SEZ)'],dayanak:'SEZ: O‘RQ-604 m.21 (teklif ekleri); sanayi bölgesi: VMQ-134 m.6 (gerekçe, sınır ve alan, altyapı ve finansman bilgisi), PF-41 m.4(b) (master plan esas)',teyit:false},
  C2:{ad:'Teklifin sunulması (önerici yazısı)',muhatap:'SEZ: MIIT veya Viloyat hokimligi → Vazirlar Mahkamasi · sanayi bölgesi: Xalq deputatlari viloyat Kengashi, MIIT',belgeler:['Önerici yazısı','Teklif dosyasının teslim kaydı'],dayanak:'SEZ: O‘RQ-604 m.20 (bakanlık veya hokimlik teklifi Vazirlar Mahkamasi’na verir); sanayi bölgesi: VMQ-134 m.4, m.6 (teklif bakanlığa ve halk temsilcileri meclisine sunulur), PF-41 m.4(b)',teyit:false,cikti:'oneri_yazisi',girdi:['talep_dosyasi','komisyon_uzlasi']},
  G6:{muhatap:'Direksiya, işletim birimleri',belgeler:['Modül bazında devir listesi','Envanter aktarım tutanağı','Parsel, kira sözleşmesi ve katılımcı listesinin aktarımı','İşletmeci sözleşmesi (özel işletmeci seçildiyse)','Bölge içi geliştirme ve işletme kuralları'],girdi:['hazir','isletmeci','isletim_kadro','tek_pencere','tarife','isletim_paket']},
  C6:{ad:'Mühendislik ve jeolojik etüt',muhatap:'Lisanslı etüt firması',belgeler:['Mühendislik ve jeolojik etüt raporu'],dayanak:'Şehircilik Kanunu m.45, m.11: plan belgeleri mühendislik etüdüne dayanır; ayrı izin yok',teyit:false},
  C7:{kosul:''},
  C3:{ad:'Bakanlar Kurulu incelemesi (30 gün, SEZ)',muhatap:'Vazirlar Mahkamasi',belgeler:['Bakanlar Kurulu uygun görüşü','Cumhurbaşkanlığı İdaresi’ne iletim yazısı'],girdi:['talep_iletildi'],cikti:'vm_uygun',kosul:'sez'},
  C10:{ad:'Kuruluş kararı: Cumhurbaşkanı kararı (SEZ)',muhatap:'Oʻzbekiston Respublikasi Prezidenti, Vazirlar Mahkamasi',girdi:['vm_uygun','jeoloji','ced'],kosul:'sez'},
  D10:{muhatap:'Viloyat hokimligi (sanayi bölgesinde tuman hokimligi)',dayanak:'O‘RQ-604 m.1 (genel planı viloyat hokimi onaylar); sanayi bölgesinde ilçe hokimi: PF-153 m.7',teyit:false},
  D11:{muhatap:'Direksiya, Qurilish bosh boshqarmasi',dayanak:'Şehircilik Kanunu m.57 (detaylı planlama projesi: parsel sınırları), m.58; m.45 (uzlaşma en çok 1 ay)',teyit:false},
  D12:{dayanak:'Şehircilik Kanunu m.60 (proje belgeleri); başlangıç belgesi: VMQ-200 Ek-3',teyit:false},
  D13:{muhatap:'Shaharsozlik hujjatlarini ekspertiza qilish respublika markazi, akredite kuruluş',dayanak:'Şehircilik Kanunu m.23 (deprem ve yangın ekspertizi zorunlu); VMQ-579 m.34 (15 veya 30 gün)',teyit:false},
  D14:{belgeler:['Elektrik bağlantı anlaşması','Gaz, su ve ısı teknik şartları ve bağlantı sözleşmeleri'],dayanak:'VMQ-555 (elektrik bağlantısı); VMQ-256 (gaz, ısı, su). Başvuru Davlat xizmatlari markazi veya YIDXP üzerinden',teyit:false},
  E5:{ad:'Altyapı için devlet bütçesi',muhatap:'Iqtisodiyot va moliya vazirligi, Viloyat hokimligi',belgeler:['Bütçe başvurusu (gelişim programıyla)','Bütçe tahsis kararı'],dayanak:'O‘RQ-604 m.6 (mühendislik ve yol altyapısına kaynak); PF-41 m.19 (2025-2027 bütçesinden ek kaynak)',teyit:false,girdi:['kaynak_plani','tuzel_kisilik'],cikti:'butce_ayrildi'},
  F1:{muhatap:'Yükleniciler',dayanak:'O‘RQ-684 m.19: bütçe parasıyla yapımda ihale zorunlu',teyit:false},
  F3:{ad:'Teknik ve müellif denetimi',muhatap:'Teknik denetim kuruluşu',belgeler:['Teknik denetim sözleşmesi'],dayanak:'Şehircilik Kanunu m.28 (teknik denetim), m.29 (müellif denetimi)',teyit:false},
  F5:{ad:'Direksiya binası',muhatap:'Qurilish va uy-joy kommunal xoʻjaligi sohasida nazorat qilish hududiy inspeksiyasi',dayanak:'Şehircilik Kanunu m.31 ve VMQ-200 Ek-5 (yapım izni); m.32 (işletme izni)',teyit:false},
  F6:{ad:'Altyapı kabulü: devlet kabul komisyonu',muhatap:'Davlat qabul komissiyasi',belgeler:['Devlet kabul komisyonu aktı','Eksik iş listesi'],dayanak:'Altyapı devlet kabul komisyonundan geçer: O‘RQ-604 m.7 (SEZ), PF-153 m.4¹ (sanayi bölgesi); Şehircilik Kanunu m.32. Komisyon üyeleri bulunamadı',teyit:true},
  F7:{girdi:['gecici_kabul','baglanti_anlasma','sebeke_sinirda']},
  G1:{ad:'Arazi tahsis ilkeleri (e-açık artırma ve kira)',muhatap:'Direksiya, Viloyat hokimligi, MIIT',belgeler:['İlke kararı (açık artırma, kira süresi, yatırım yükümlülüğü)','Başlangıç kira bedeli kararı'],dayanak:'Sanayi bölgesi: PF-41 m.4(d) (en az 10 yıl kira, online açık artırma), m.4(e) (başlangıç kira bedelini hokimlik belirler, arazi vergisinden az olamaz); SEZ: O‘RQ-604 m.7 (onaylı başvuruya göre e-açık artırma), PF-41 m.3(v) (Hükümet Komisyonu’nun seçtiği teklife doğrudan kira), m.3(g) (kira hakkı bedeli piyasa değerine katsayıyla)',teyit:false},
  E6:{ad:'Arazi gelirinin Fon’a aktarılması',muhatap:'Davlat aktivlarini boshqarish, transformatsiya va xususiylashtirish jamgʻarmasi',belgeler:['Tahsilat dökümü','Fon aktarım yazısı'],dayanak:'PF-41 m.3(j), m.4(j): arazi bedeli, açık artırma giderleri düşülerek Fon’a aktarılır; sanayi bölgesinde bu para genel plan, altyapı, bakım ve direksiya personeli için bölge geliştirme fonlarına yönlenir',teyit:false,girdi:['kira_sozlesme']},
  G4:{ad:'İşletme izni ve teslim-kabul',muhatap:'Qurilish va uy-joy kommunal xoʻjaligi sohasida nazorat qilish hududiy inspeksiyasi, iş sahibi',belgeler:['Teslim-kabul aktı','İşletme izni'],dayanak:'Şehircilik Kanunu m.32 (teslim-kabul aktı; işletme iznini hududiy inspeksiya verir); VMQ-200 Ek-6 (işletme izni)',teyit:false},
  G7:{ad:'Arazi tahsisi: e-açık artırma veya doğrudan kira',muhatap:'Direksiya; SEZ’de Hükümet Komisyonu',dayanak:'Sanayi bölgesi: en az 10 yıl, online açık artırma, PF-41 m.4(v)(d)(g); SEZ: onaylı başvuruya göre e-açık artırma, O‘RQ-604 m.7, m.28, veya Hükümet Komisyonu’nun seçtiği teklife doğrudan kira, PF-41 m.3(v); usul VMQ-71',teyit:false,girdi:['hazir','tanitim_plani','yatirim_basvuru']},
  G8:{ad:'Yatırım anlaşması ve katılımcı kaydı',muhatap:'Direksiya',belgeler:['Yatırım anlaşması (3 iş günü)','Tüzel kişi tescil başvurusu (5 iş günü)','Katılımcı sicil kaydı ve katılımcı belgesi (2 iş günü)'],dayanak:'O‘RQ-604 m.34 (anlaşma açık artırma sonucundan 3 iş günü içinde), m.29 (tescil başvurusu 5 iş günü, sicile kayıt 2 iş günü, vergi, gümrük ve istatistiğe 1 iş günü içinde bildirim); VMQ-452',teyit:false,girdi:['kira_sozlesme']},
  G11:{girdi:['tuzel_kisilik'],dayanak:'Öneri. Direksiyanın görevleri: O‘RQ-604 m.24; direksiya başkanı yapıyı değiştirebilir ve her proje için proje yöneticisi atanır: PF-153 m.6. İşletim birimlerini sayan madde bulunamadı'},
  B2:{muhatap:'Kadastr agentligi'},
  D5:{muhatap:'Hududiy elektr tarmoqlari AJ, gaz ta’minoti ve suv quvurlari tashkilotlari'},
  B6:{muhatap:'Kadastr agentligi'},
  D6:{ad:'Konsept proje ve master plan taslağı',belgeler:['Master plan taslağı (kaba yerleşim)','Açıklama notu'],dayanak:'Yeni bölge iş planı ve master plana dayanır: PF-41 m.5(b); sanayi bölgesi master plana göre kurulur: PF-41 m.4(b)',teyit:false},
  D8:{ad:'Genel plan hazırlama (master plana göre)',belgeler:['Genel plan taslağı','Plan açıklama notu']},
  G14:{muhatap:'Yükleniciler, teknik denetim kuruluşu'},
  D16:{muhatap:'Qurilish va uy-joy kommunal xoʻjaligi vazirligi, Viloyat hokimligi'},
  G2:{muhatap:'Kadastr agentligi'},
  G3:{muhatap:'Teknik denetim kuruluşu'},
  G16:{dayanak:'PF-41 m.3(j) (SEZ: direksiya, ajans ve kiracı), m.4(j) (sanayi bölgesi: direksiya, ajans ve açık artırma kazananı)'},
  G9:{muhatap:'Bojxona qoʻmitasi, Soliq qoʻmitasi',dayanak:'O‘RQ-604 m.37-39; uygulama usulü okunmadı'},
  G12:{dayanak:'O‘RQ-604 m.24 (direksiya yatırım başvurularını ve şebeke bağlantı izinlerini tek pencere ilkesiyle düzenler); ofisin iç düzenini sayan madde bulunamadı'},
  G13:{dayanak:'Öneri. Tarife usulünü sayan madde bulunamadı'},
  gate:{
   'Ö1':{ad:'Kurucu heyet hazır',makam:'Viloyat hokimligi',kanit:'Heyet kararı ve bölge türü seçimi notu',dayanak:'Öneri',teyit:false,girdi:['kol_secimi']},
   'Ö2':{makam:'Viloyat hokimligi, Kadastr agentligi'},
   'Ö3':{ad:'Teklif sunuldu',makam:'SEZ: Vazirlar Mahkamasi · sanayi bölgesi: Xalq deputatlari viloyat Kengashi',kanit:'Önerici yazısı ve teslim kaydı',dayanak:'O‘RQ-604 m.20; PF-41 m.4(b)',teyit:false,girdi:['oneri_yazisi']},
   'Ö4':{ad:'Kuruluş kararı çıktı',makam:'SEZ: Oʻzbekiston Respublikasi Prezidenti · sanayi bölgesi: Xalq deputatlari viloyat Kengashi',kanit:'Kuruluş kararı',dayanak:'O‘RQ-604 m.20; PF-41 m.4(b)',teyit:false,girdi:['bolge_karari','kengash_karari']},
   'Ö5':{ad:'Direksiya kuruldu',makam:'SEZ: Vazirlar Mahkamasi · sanayi bölgesi: Viloyat hokimligi',kanit:'Ustav onayı ve direktör atama kararı',dayanak:'O‘RQ-604 m.4, m.24; VMQ-134 m.9',teyit:false,girdi:['direksiya_tescil']},
   'Ö8':{makam:'Qurilish bosh boshqarmasi',kanit:'Onaylı detaylı planlama projesi',dayanak:'Şehircilik Kanunu m.57, m.45',teyit:false},
   'Ö9':{ad:'Altyapı bütçesi ayrıldı',makam:'Iqtisodiyot va moliya vazirligi',kanit:'Bütçe tahsis kararı',dayanak:'O‘RQ-604 m.6; PF-41 m.19',teyit:false,girdi:['butce_ayrildi']},
   'Ö10':{makam:'Shaharsozlik hujjatlarini ekspertiza qilish respublika markazi, şebeke işletmecisi',dayanak:'Şehircilik Kanunu m.23; VMQ-579 m.34',teyit:false},
   'Ö11':{makam:'Davlat qabul komissiyasi',kanit:'Devlet kabul aktı ve bağlantı tutanakları',dayanak:'O‘RQ-604 m.7 (SEZ); PF-153 m.4¹ (sanayi bölgesi). Komisyon üyeleri bulunamadı',teyit:true},
   'Ö12':{ad:'Arazi açık artırmaya hazır',makam:'Direksiya',kanit:'Devlet kabul aktı ve parsel listesi',dayanak:'Altyapı devlet kabulünden sonra arazi açık artırmaya çıkar: O‘RQ-604 m.7 (SEZ), PF-153 m.4¹ (sanayi bölgesi)',teyit:false,girdi:['ilkeler_kabul','parsel_dogrulama','kesin_kabul']},
   'Ö6':{makam:'Kadastr agentligi, Viloyat hokimligi'},
   'Ö7':{makam:'Viloyat hokimligi'},
   'Ö13':{makam:'Kurucu heyet',kanit:'Devam / dur kararı'}
  }};
 Object.keys(ek).forEach(id=>{ if(id==='gate') Object.keys(ek.gate).forEach(g=>{ dz.gate[g]=Object.assign({},dz.gate[g]||{},ek.gate[g]); }); else dz[id]=Object.assign({},dz[id]||{},ek[id]); });
 PROFILLER.UZD={id:'UZD',ad:'Özbekistan',tur:'Devlet eliyle kuruluş: SEZ veya sanayi bölgesi (PF-41 m.2)',surum:'UZD 0.1',ayar:{arazi:'devlet'},
  kapali:ADIM_KAT.map(a=>a.id).filter(id=>!acik.has(id)),bloklar:Object.keys(SIRA),adimSira:SIRA,duzelt:dz,
  birimMap:{'Şirket YK':'Kurucu heyet','Kurucu ortaklar':'Kurucu heyet'},
  adlar:[[/Yönetim şirketi/g,'Direksiya'],[/yönetim şirketi/g,'direksiya'],[/Şirket YK/g,'Kurucu heyet'],[/OSB yönetim kurulu|Yönetim kurulu/g,'Kurucu heyet']],
  yazim:[[/ZRU-(\d+)/g,'O‘RQ-$1'],[/(\d+)-ilova/g,'Ek-$1'],[/Yer kodeksi/g,'Arazi Kanunu']],
  art:{kontrol:'Teknik ve müellif denetimi',kesin_kabul:'İşletme izni',bina:'Direksiya binası',satis_takip:'Arazi geliri Fon’a aktarıldı',jeoloji:'Mühendislik ve jeolojik etüt',gecici_kabul:'Devlet kabul aktı',ced:'Ekologik ekspertiza sonucu'}};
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
  adimSira:Object.assign({},p.adimSira,d.adimSira),birimMap:p.birimMap||{},adlar:p.adlar||[],yazim:p.yazim||[],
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
const ciktiOf=(id,e)=>((e.duzelt[id]||{}).cikti)||ADIM[id].cikti;
const adUyar=(e,t)=>e.adlar.reduce((x,[r,y])=>x.replace(r,y),String(t||''));
const yazUyar=(e,t)=>e.yazim.reduce((x,[r,y])=>x.replace(r,y),String(t||''));
function kapiOf(e){ return KAPI_KAT.map(k=>Object.assign({},k,(e.duzelt.gate||{})[k.id]||{},e.makam[k.id]?{makam:e.makam[k.id]}:{})); }
// ---- Doğrulama: her girdinin üreticisi açık mı, önce mi geliyor? ----
function dogrula(e){
 const {flat,ag}=sirala(e), hata=[], pos={}, ureticiAdim={};
 flat.forEach((x,i)=>{ pos[x.id]=i; ureticiAdim[ciktiOf(x.id,e)]=x.id; });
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
 const ureticiAdim={}; flat.forEach(x=>{ ureticiAdim[ciktiOf(x.id,e)]=x.id; });
 const kapiler=kapiOf(e), kapiUret={}; kapiler.forEach(k=>{ kapiUret[k.cikti]=k.id; });
 const uretici=key=>ureticiAdim[key]||kapiUret[key];
 const adimlar=flat.map(x=>{ const a=ADIM[x.id], n=Object.assign({},a,e.duzelt[a.id]||{});
   n.girdi=girdiOf(a,e,ag); trMaske(pid,n,e.duzelt[a.id]); n.birim=e.birimMap[n.birim]||n.birim; n.muhatap=adUyar(e,n.muhatap); n.dayanak=yazUyar(e,n.dayanak); n.belgeler=n.belgeler.map(b=>yazUyar(e,b)); n.onkosul=n.girdi.map(uretici).filter(Boolean); n.blok=x.blok; n.oneri=(a.oneri||[]).filter(o=>!e.kapali.includes(o)); return n; });
 const kapilar=kapiler.map(k=>{ const n=Object.assign({},k); trMaske(pid,n,(e.duzelt.gate||{})[k.id]); n.makam=adUyar(e,n.makam); n.dayanak=yazUyar(e,n.dayanak); n.onkosul=k.girdi.map(a=>ureticiAdim[a]).filter(Boolean); return n; });
 const aktif=new Set(adimlar.map(a=>a.id)), kid=new Set(kapilar.map(k=>k.id));
 const sayaclar=SAYACLAR.filter(s=>(!s.yalniz||s.yalniz.includes(pid))&&aktif.has(s.bagli)&&(aktif.has(s.tetik)||kid.has(s.tetik)));
 return {profil:e.ad,pid,tur:e.tur,surum:e.surum,hatlar:HATLAR.map(h=>Object.assign({},h)),kapilar,adimlar,sayaclar,sira:flat.map(x=>x.id),etkin:e,hatalar:dogrula(e)};
}
return {ART,HATLAR,BLOKLAR,PROFILLER,ADIM,ADIM_KAT,KAPI_KAT,ARAZI_SECENEK,MAKAM_SECENEK,etkin,kur,dogrula,blokAdimlari,ayarGirdi,girdiOf,kapiOf};
})();
/*ULKEPROFIL*/
// Etkin profil ve yönetici düzenlemesi
// Platformda seçilebilen profiller: Özbekistan devlet akışı (varsayılan) ve Türkiye
const GORUNEN_PROFIL=['UZD'].concat(typeof ULKE_PROFIL_PID!=='undefined'?ULKE_PROFIL_PID:[]); // Ülke profilleri (Türkiye: TRD kamu OSB; eski özel OSB profili TR yalnız referans): üst çubuktaki ülke düğmesiyle seçilir (ulke.js)
let _PID='UZD', _ED=null;
try{ const p=localStorage.getItem('iq60-profil'); if(p&&GORUNEN_PROFIL.includes(p)) _PID=p; _ED=JSON.parse(localStorage.getItem('iq60-uyarlama-'+_PID)||'null'); }catch(e){}
if(MOTOR.PROFILLER[_PID].art) Object.assign(MOTOR.ART,MOTOR.PROFILLER[_PID].art);
let SABLON=MOTOR.kur(_PID,_ED);
if(SABLON.hatalar.length){ _ED=null; SABLON=MOTOR.kur(_PID,null); }
