/* IQOstim v50 — süreç şablonu (veri). Profil: Türkiye, özel OSB (4562 m.26). Kaynak: mimari/ozel-osb-katalog.md
   Motor bu dosyayı okur; mevzuat değişince kod değil bu şablon değişir. */
const SABLON = {
  profil: 'Türkiye', tur: 'Özel OSB (m.26)', surum: 'TR-özel 0.1',
  hatlar: [
    { id:'A', ad:'Kurucu şirket ve tüzel kişilik', kisa:'Şirket',    ikon:'building', aktif:true },
    { id:'B', ad:'Arazi',                           kisa:'Arazi',     ikon:'map',      aktif:true },
    { id:'C', ad:'Yer ve çevre izinleri',           kisa:'İzinler',   ikon:'shield',   aktif:true },
    { id:'D', ad:'Planlama ve projeler',            kisa:'Planlama',  ikon:'layout',   aktif:false },
    { id:'E', ad:'Finansman',                       kisa:'Finansman', ikon:'wallet',   aktif:false },
    { id:'F', ad:'Yapım',                           kisa:'Yapım',     ikon:'helmet',   aktif:false },
    { id:'G', ad:'Satış ve devir',                  kisa:'Satış',     ikon:'key',      aktif:false }
  ],
  // onkosul: sert (mevzuat/risk gereği, açılmaz). oneri: yumuşak (uyarı verir, geçilebilir).
  kapilar: [
    { id:'Ö1',  ad:'Kurucu şirket hazır',            makam:'Ticaret sicili',            kanit:'Sicil tasdiknamesi',              dayanak:'TTK; 4562 m.26',        teyit:false, onkosul:['A4'] },
    { id:'Ö2',  ad:'Arazi hakkı güvende',            makam:'Noter, tapu',               kanit:'Satış vaadi sözleşmeleri dökümü', dayanak:'Yön. m.5/5',            teyit:false, onkosul:['B3'] },
    { id:'Ö3',  ad:'Talep iletildi',                 makam:'Valilik',                   kanit:'Valilik uygun görüş yazısı',      dayanak:'m.26; YSY m.5',         teyit:false, onkosul:['C3'] },
    { id:'Ö4',  ad:'Yer seçimi kesinleşti',          makam:'Bakanlık',                  kanit:'Kesinleştirme yazısı',            dayanak:'m.4; YSY m.20-22',      teyit:true,  onkosul:['C9'] },
    { id:'Ö5',  ad:'Tüzel kişilik',                  makam:'Bakanlık',                  kanit:'OSB sicil numarası yazısı',       dayanak:'m.4; Yön. m.5',         teyit:true,  onkosul:['A8'] },
    { id:'Ö6',  ad:'Arazi OSB sınırında tescilli',   makam:'Tapu, Bakanlık',            kanit:'Onaylı sınır paftası',            dayanak:'Yön. m.5/5',            teyit:false, onkosul:['B6'] },
    { id:'Ö7',  ad:'İmar planı onaylı',              makam:'Bakanlık',                  kanit:'İmar planı onay yazısı',          dayanak:'Yön. m.37, m.45',       teyit:true,  onkosul:['D10'] },
    { id:'Ö8',  ad:'Parselasyon onaylı',             makam:'Bakanlık',                  kanit:'Parselasyon onayı',               dayanak:'Yön. m.39',             teyit:true,  onkosul:['D11'] },
    { id:'Ö9',  ad:'Finansman kapandı',              makam:'Banka',                     kanit:'Kredi sözleşmesi',                dayanak:'Öneri',                 teyit:true,  onkosul:['E2','E4'] },
    { id:'Ö10', ad:'Projeler onaylı',                makam:'Bakanlık, dağıtım şirketi', kanit:'Proje onay yazıları',             dayanak:'m.26',                  teyit:false, onkosul:['D13'] },
    { id:'Ö11', ad:'Altyapı tamam',                  makam:'Kabul komisyonu',           kanit:'Bağlantı ve kabul tutanakları',   dayanak:'Öneri',                 teyit:false, onkosul:['F7'] },
    { id:'Ö12', ad:'Hazır, satışa açık',             makam:'Yönetim kurulu',            kanit:'Hazır kararı',                    dayanak:'m.15, m.18',            teyit:false, onkosul:['G5'] }
  ],
  // [id, ad, sorumlu birim, muhatap, belgeler, dayanak, teyit, sert önkoşullar, ek]
  adimlar: [
    ['A1','İş modeli ve ortaklık yapısı','Kurucu ortaklar','Ortaklar',['Niyet mektubu','Ortaklar sözleşmesi taslağı'],'Öneri',false,[]],
    ['A2','Şirketin kurulması','Hukuk','Ticaret sicili',['Ana sözleşme','MERSİS kaydı','Sicil tescil belgesi','Sicil gazetesi ilanı'],'TTK; m.26',false,['A1']],
    ['A3','Vergi, banka, sermaye','Mali','Vergi dairesi, banka',['Vergi levhası','Banka hesap yazısı','Sermaye dekontları'],'Öneri',false,['A2']],
    ['A4','Yetkililer','Hukuk','Noter',['Yönetim kurulu yetki kararı','İmza sirküleri','Vekaletnameler'],'Öneri',false,['A3']],
    ['A5','Proje kararı ve bütçe','Şirket YK','Şirket YK',['Proje kararı (alan, tür, bütçe tavanı)'],'Öneri',false,['Ö1']],
    ['A6','Kuruluş protokolü hazırlama','Hukuk','Bakanlık',['Protokol taslağı','Tapu ve sınır dosyası'],'Yön. m.5/5, 5/6',false,['Ö4','Ö2']],
    ['A7','Protokol imzası','Şirket YK','Valilik',['İmzalı protokol'],'m.4',true,['A6']],
    ['A8','Bakanlık onayı ve sicil','Hukuk','Bakanlık',['Başvuru dosyası','Şirket organ kararı','Bakanlık onay yazısı'],'Yön. m.5/1, 5/6',true,['A7']],
    ['A9','OSB organları ve müdürlük','Şirket YK','Bakanlık',['Heyet üye listesi','Yönetim ve denetim kurulu kararı','Bakanlığa bildirim','Bölge müdürü ataması'],'m.6-10',true,['Ö5']],

    ['B1','Aday alan ve ön değerlendirme','Planlama','Şirket YK',['Paftalar','İmar durumu yazısı','Ön değerlendirme notu'],'Öneri',false,['Ö1']],
    ['B2','Mülkiyet tespiti','Arazi','Tapu müdürlüğü',['Tapu kayıt örnekleri','Parsel tablosu'],'Öneri',false,['B1'],{oneri:['D4']}],
    ['B3','Malik pazarlığı ve satış vaadi','Arazi','Noter',['Ekspertiz raporu','Satış vaadi sözleşmeleri'],'m.26 (kamulaştırma yok)',false,['B2'],{ozel:'vaat'}],
    ['B4','Hazine ve kamu arazisi','Arazi','Milli emlak',['Satış başvurusu','Satış kararı'],'Usul teyit bekliyor',true,['B2'],{kosul:'hazine', ozel:'hazine'}],
    ['B5','Tapu devirleri','Arazi','Tapu müdürlüğü',['Tapu senetleri','Tevhit belgesi'],'Öneri (risk kuralı: Ö4 öncesi engel)',false,['Ö2','Ö4','B4'],{ozel:'tapu'}],
    ['B6','Sınır onayı','Harita','Bakanlık',['Sınır paftaları','Bakanlık sınır onayı'],'Yön. m.5/5',false,['B5']],

    ['C1','Bilgilendirme raporu ve talep dilekçesi','Planlama','Valilik',['Bilgilendirme raporu','Kuruluş talep dilekçesi'],'YSY m.5/1',true,['Ö1','A5'],{oneri:['D3']}],
    ['C2','İl özel idaresi ve belediye görüşü','Hukuk','İl özel idaresi, belediye',['İl özel idaresi görüş yazısı','Belediye görüş yazısı'],'YSY m.5/2',false,['C1']],
    ['C3','Valilik uygun görüşü ve iletim','Hukuk','Valilik',['Valilik uygun görüş yazısı','Bakanlığa iletim yazısı'],'m.26',false,['C2']],
    ['C4','Bakanlık etüdü ve yer seçimi komisyonu','Planlama','Bakanlık',['Eşik analizi','Komisyon tutanağı'],'m.4',false,['Ö3'],{kosul:'tamUsul'}],
    ['C5','Kurum görüşleri','Planlama','DSİ, tarım, çevre, kültür, AFAD, karayolları',['Kurum görüş yazıları'],'YSY m.20-21',true,['C4'],{kosul:'tamUsul'}],
    ['C6','Gözlemsel jeolojik etüt','Planlama','Etüt firması',['Jeolojik etüt raporu'],'YSY m.22',true,['Ö3']],
    ['C7','ÇED','Planlama','Çevre il müdürlüğü',['ÇED başvuru dosyası','ÇED kararı'],'İhtisas OSB’de şart',true,['Ö3'],{kosul:'ihtisas'}],
    ['C8','Mera ve Hazine tescil şartları','Arazi','Milli emlak, mera komisyonu',['Vasıf değişikliği','Hazine tescil yazısı'],'YSY m.22',true,['Ö3'],{kosul:'hazine'}],
    ['C9','Yer seçiminin kesinleşmesi','Planlama','Bakanlık',['Kesinleştirme yazısı'],'m.4',false,['C5','C6','C7','C8']],

    ['D1','Ön talep ve pazar etüdü','Satış','Şirket YK',['Ön talep formları','Ön satış mektupları'],'Öneri',true,['Ö1']],
    ['D2','Tür ve büyüklük','Planlama','Şirket YK',['Tür ve alan kararı'],'m.3',false,['D1']],
    ['D3','Ön fizibilite','Planlama','Danışman',['Ön fizibilite raporu'],'Öneri',false,['D2']],
    ['D4','Halihazır harita ve kadastro','Harita','Kadastro',['Halihazır harita','Paftalar'],'Öneri',false,['Ö1']],
    ['D5','Altyapı ihtiyacı ve ön görüşler','Planlama','Dağıtım şirketleri',['İhtiyaç raporu','Ön görüş yazıları'],'Öneri',false,['D2']],
    ['D6','Konsept proje','Planlama','Plancı firma',['Kaba yerleşim','Açıklama notu'],'Öneri',false,['D3','D4','D5'],{ozel:'konsept'}],
    ['D7','Fizibilite ve finansal model','Mali','Danışman',['Fizibilite raporu','Nakit akışı'],'Öneri',false,['D6']],
    ['D8','İmar planı hazırlama','Planlama','Plancı firma',['Nazım plan','Uygulama planı','Plan şartnamesi'],'Yön. m.36, m.45',true,['Ö4','Ö5','C6']],
    ['D9','Plan için kurum görüşleri','Planlama','İlgili kurumlar',['Görüş yazıları'],'Öneri',false,['D8']],
    ['D10','Bakanlık imar onayı','Planlama','Bakanlık',['Komisyon kararı','Askı ve itiraz tutanağı','Onay yazısı'],'Yön. m.37',false,['D9']],
    ['D11','Parselasyon planı','Harita','Bakanlık',['Parselasyon planı','Tescil belgeleri'],'Yön. m.39',true,['Ö7','Ö6']],
    ['D12','Altyapı uygulama projeleri','Fen işleri','Proje firmaları',['Yol, su, kanal, arıtma','Elektrik, doğalgaz, haberleşme'],'m.26',false,['Ö7']],
    ['D13','Proje onayları','Fen işleri','Bakanlık, dağıtım şirketi',['Bakanlık proje onayı','Elektrik proje onayı'],'m.26',false,['D12']],
    ['D14','Bağlantı anlaşmaları','Planlama','Dağıtım şirketi, DSİ',['Enerji bağlantı anlaşması','Su tahsis yazısı'],'Öneri',false,['D5']],

    ['E1','Maliyet ve kaynak planı','Mali','Şirket YK',['Maliyet tablosu','Kaynak planı'],'m.12',false,['D1','D7']],
    ['E2','Ortak sermaye ve katkılar','Mali','Ortaklar, banka',['Sermaye artırım kararı','Dekontlar'],'Öneri',false,['E1']],
    ['E3','Banka kredisi başvurusu','Mali','Banka',['Başvuru dosyası','Teminat önerisi'],'Öneri',false,['E1','Ö5']],
    ['E4','Kredi sözleşmesi ve teminat','Mali','Banka',['Kredi sözleşmesi','Teminat belgeleri'],'Öneri',false,['E3']],
    ['E5','Bakanlık kredisi ve teşvik uygunluğu','Mali','Bakanlık',['Uygunluk yazısı'],'m.14; Yön. m.49-51',true,['E1']],
    ['E6','Arsa satış geliri takibi','Mali','Satış',['Satış sözleşmeleri','Tahsilat dökümü'],'m.12, m.15',false,['E1']],

    ['F1','İhale ve sözleşme','Fen işleri','Yükleniciler',['İhale dokümanı','Teklifler','Sözleşme'],'Öneri',true,['Ö9','Ö10']],
    ['F2','Yer teslimi','Fen işleri','Yüklenici',['Yer teslim tutanağı'],'Öneri',false,['F1','Ö6']],
    ['F3','Kontrollük','Fen işleri','Kontrol firması',['Kontrol sözleşmesi'],'Öneri',false,['F2']],
    ['F4','Yapım ve hakediş','Fen işleri','Yüklenici',['İş programı','Hakediş raporları'],'Öneri',false,['F3']],
    ['F5','Bölge müdürlüğü binası','Fen işleri','OSB',['Yapı ruhsatı','Kullanma izni'],'m.4',false,['F2']],
    ['F6','Geçici kabul','Fen işleri','Kabul komisyonu',['Geçici kabul tutanağı','Eksik iş listesi'],'Öneri',false,['F4']],
    ['F7','Enerji, su, doğalgaz devreye alma','Fen işleri','Dağıtım şirketleri',['Bağlantı tutanakları'],'Öneri',false,['F6','D14']],

    ['G1','Tahsis, satış ve kiralama ilkeleri','Şirket YK','OSB yönetim kurulu',['İlke kararı'],'m.15, m.18',true,['Ö5']],
    ['G2','Parsel envanteri','Devir','Tapu',['Parsel listesi'],'Öneri',false,['Ö6','Ö8']],
    ['G3','Parsel bazında altyapı doğrulama','Devir','Kontrollük',['Parsel tutanakları'],'Öneri',false,['G2','Ö11']],
    ['G4','Kesin kabul','Fen işleri','Kabul komisyonu',['Kesin kabul tutanağı'],'Öneri',false,['F6']],
    ['G5','Hazır kararı','Şirket YK','Yönetim kurulu',['Hazır kararı'],'m.15, m.18',false,['G1','G3','G4']],
    ['G6','Devir','Devir','InvestMagnet, IQPark',['Envanter aktarım tutanağı'],'Öneri',false,['Ö12']]
  ].map(a => Object.assign({ id:a[0], hat:a[0][0], ad:a[1], birim:a[2], muhatap:a[3], belgeler:a[4], dayanak:a[5], teyit:a[6], onkosul:a[7], oneri:[] }, a[8]||{})),
  // tetik: adım/kapı olayı; gun: süre. Sayaç bilgilendirir, süreci kendiliğinden kapatmaz.
  sayaclar: [
    { id:'S1', ad:'Görüş yazısı bekleme süresi',     tetik:'C2', olay:'basladi', gun:30,  bagli:'C2' },
    { id:'S2', ad:'Satış vaadi opsiyon bitişi',       tetik:'B3', olay:'basladi', gun:270, bagli:'B3' },
    { id:'S3', ad:'Kurum görüşleri süresi',           tetik:'C4', olay:'tamam',   gun:30,  bagli:'C5', teyit:true },
    { id:'S4', ad:'Yer seçimi çalışması süresi',      tetik:'Ö3', olay:'gecildi', gun:365, bagli:'C9', teyit:true },
    { id:'S5', ad:'İmar askı, itiraz ve onay süresi', tetik:'D10',olay:'basladi', gun:29,  bagli:'D10' }
  ]
};
