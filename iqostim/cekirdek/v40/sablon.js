// Kurulum şablonları: KAMU OSB (4562 m.4, 7, 8, 9, 10, 13) ve ÖZEL OSB (4562 m.26).
// Adım: [ad, sorumlu, evrak[[ad,kurum,zorunlu]], entegrasyon[[sistem,sonuç]], görevler[], muhataplar[[ad,unvan,kurum]]]
SIS.mersis={ad:"MERSİS",ne:"Şirket kuruluşu ve ticaret sicili işlemleri",url:"https://mersis.ticaret.gov.tr"};
SIS.gib={ad:"GİB İnteraktif Vergi Dairesi",ne:"Vergi kaydı ve vergi levhası",url:"https://ivd.gib.gov.tr"};
const KOPYA=o=>JSON.parse(JSON.stringify(o));
const M0=KOPYA(MODULLER);
const KISI_KURUM=[["Hasan Er","Genel sekreter","İl özel idaresi"],["Ayşe Tan","İmar müdürü","Belediye"],["Kemal Ak","Genel sekreter","Sanayi odası"]];

// ---------------- KAMU OSB ----------------
const KAMU=KOPYA(M0);
KAMU[0].ad="Girişim ve kurucu yapı";
KAMU[0].adim[0]=["Girişimin başlatılması: kurucu adayı kurumların bir araya gelmesi","ek",
 [["Valilik koordinasyon yazısı","Valilik",1],["Kurum niyet yazıları","Kurucu adayı kurumlar",1],["Girişim toplantısı tutanağı","Kurucular kurulu",1]],
 [["kep","3 kurumdan niyet yazısı: il özel idaresi, belediye, sanayi odası"]],
 ["Valilikten koordinasyon talep et","Kurucu adayı kurumları (il özel idaresi, belediye, sanayi odası) toplantıya çağır","Girişim toplantısını yap ve tutanağa bağla","Kurumlardan niyet yazılarını al"],KISI_KURUM];
KAMU[0].adim[3]=["Ön mutabakat ve girişim yetkililerinin belirlenmesi","ay",
 [["Ön mutabakat tutanağı","Kurucular kurulu",1],["Girişim adına yazışma ve imza yetkisi kararı","Kurucular kurulu",1]],
 [["kep","Ön mutabakat kurumlara bildirildi"]],
 ["Ön mutabakat toplantısını yap","Girişim adına yazışacak ve imza atacak yetkilileri seç","Yetki kararını kurumlara bildir"],KISI_KURUM.slice(0,2)];
KAMU[3]={ad:"Müteşebbis heyet ve tüzel kişilik",ay:9,adim:[
 ["Katılımcı kurumların ve katılım oranlarının belirlenmesi","za",
  [["Katılım oranları ve heyet üye dağılımı tablosu","Kurulum Ofisi",1],["Katılımcılar için Bakanlık uygun görüşü","Bakanlık",1]],
  [["osbbs","Katılımcılar için uygun görüş talebi kayıtlı"]],
  ["Katılacak kurumları listele (sanayi odasının katılımı zorunlu)","Her kurumun katılım oranını ve kuruluş masrafı payını hesapla","15 asıl ve 15 yedek üyenin kurumlara dağılımını katılım oranına göre öner","Bakanlıktan uygun görüş iste"],
  [["Gökhan Er","OSB daire başkanı","Bakanlık"],...KISI_KURUM]],
 ["Kurumların karar organı kararları","za",
  [["İl genel meclisi kararı","İl özel idaresi",1],["Belediye meclisi kararı","Belediye",1],["Oda meclisi kararı","Sanayi odası",1]],
  [["kep","3 kuruma karar talep yazısı gönderildi"]],
  ["Her kuruma karar taslağı gönder","Kararda katılım, katılım payı ve kuruluş masraflarına katılma taahhüdü yer alsın","Kararları topla ve kontrol et"],KISI_KURUM],
 ["Müteşebbis heyet üyelerinin belirlenmesi","za",
  [["Asıl ve yedek üye bildirim yazıları","Kurucu kurumlar",1],["Üyelik engeli bulunmadığına dair beyanlar","Kurucu kurumlar",1],["Müteşebbis heyet üye listesi (15 asıl, 15 yedek)","Kurulum Ofisi",1]],
  [],
  ["Her kurumdan karar organınca seçilen asıl ve yedek üyeleri iste","Sayıların katılım oranına göre dağılıma uyduğunu kontrol et","Üyelik engellerini kontrol et","Üye listesini kesinleştir"],KISI_KURUM],
 ["Katılma paylarının yatırılması","co",
  [["İl özel idaresi adına açılan hesap yazısı","Banka",1],["Kurumların katılma payı dekontları","Banka",1]],
  [["banka","Kuruluş hesabı hareketleri izleniyor"]],
  ["İl özel idaresi adına kuruluş hesabı açtır","Her heyet temsilcisi için asgari tutarın yatırılmasını takip et","Dekontları topla","Tüzel kişilik sonrası hesabın OSB'ye devrini planla"],
  [["Hasan Er","Genel sekreter","İl özel idaresi"]]],
 M0[3].adim[0],
 ["Kuruluş protokolünün imzalanması","za",
  [["Kurum temsilcileri ve vali imzalı kuruluş protokolü","Kurucu kurumlar ve valilik",1],["Valilik imza yazısı","Valilik",1]],
  [["kep","İmza günü kurumlara bildirildi"]],
  ["İmza tarihini kurumlarla belirle","Kurum temsilcilerine ve valiye imzalat","İmzalı nüshaları çoğalt ve dağıt"],KISI_KURUM],
 ["Bakanlık onayı ve sicile kayıt (tüzel kişilik)","za",
  [["Bakanlık protokol onayı","Bakanlık",1],["OSB sicil kayıt belgesi","Bakanlık",1]],
  [["osbbs","Sicil no 412; tüzel kişilik kazanıldı"]],
  ["İmzalı protokolü Bakanlığa gönder","Onayı ve sicil kaydını al","Tüzel kişilik tarihini kayda geçir (kamulaştırma ve dava süreleri bu tarihten işler)"],
  [["Gökhan Er","OSB daire başkanı","Bakanlık"]]],
 ["Müteşebbis heyetin ilk toplantısı","ek",
  [["İlk toplantı çağrısı","Kurulum Ofisi",1],["İlk toplantı tutanağı","Müteşebbis heyet",1],["Toplantı ve müzakere defteri açılış onayı","Noter",1]],
  [],
  ["Gündemi hazırla ve üyeleri çağır","Başkanvekilini seç (vali başkan değilse başkan ve başkanvekili)","Toplantı ve müzakere defterini noterde açtır","Toplantı takvimini belirle (en az 3 ayda bir)"],[]],
 ["Yönetim ve denetim kurulunun seçimi","za",
  [["Yönetim kurulu seçim kararı","Müteşebbis heyet",1],["Denetim kurulu seçim kararı","Müteşebbis heyet",1],["Organ bildirimi","Bakanlık",1]],
  [["osbbs","Organ bilgileri bildirildi"]],
  ["Yönetim kurulunu seç: 5 asıl, 5 yedek (en az 4'ü heyet üyesi)","Denetim kurulunu seç: 2 asıl, 2 yedek","Yönetim kurulu başkanı ve başkanvekilini belirle","Organları 15 gün içinde Bakanlığa bildir"],[]],
 M0[3].adim[4]]};
const ONCUL_KAMU={"1.2":["1.1"],"1.3":["1.2"],"1.4":["1.3"],
 "2.1":["1.4"],"2.2":["2.1"],"2.3":["2.2"],"2.4":["2.3"],"2.5":["2.1"],"2.6":["2.4","2.5"],
 "3.1":["2.6"],"3.2":["2.6"],"3.3":["3.1","3.2"],"3.4":["3.3"],"3.5":["3.3"],
 "4.1":["1.4"],"4.2":["4.1"],"4.3":["4.2"],"4.4":["4.3"],"4.5":["2.6","4.3"],"4.6":["4.5","4.4"],"4.7":["4.6"],"4.8":["4.7"],"4.9":["4.8"],"4.10":["4.9"],
 "5.1":["3.4","4.7"],"5.2":["4.7"],"5.3":["5.1"],"5.4":["5.3"],"5.5":["5.1"],
 "6.1":["3.1","4.7"],"6.2":["6.1"],"6.3":["6.1","4.9"],"6.4":["6.3"],"6.5":["6.4"],"6.6":["6.2","6.4"],
 "7.1":["3.3","3.5"],"7.2":["7.1"],"7.3":["7.2","6.1"],"7.4":["7.2"],"7.5":["7.4"],"7.6":["3.2"],
 "8.1":["7.5","5.4"],"8.2":["8.1","6.6"],"8.3":["8.2"],"8.4":["8.2"],"8.5":["8.3"],"8.6":["7.6","8.3"],
 "9.1":["7.3","6.6"],"9.2":["9.1","8.6"],"9.3":["8.5"],"9.4":["9.2","9.3"]};
// Karar: [organ, metin, tutar]. Listede olmayan adımlar ofis müdürünün görevlendirmesiyle başlar.
const KARAR_KAMU={
 "1.1":["Kurucular kurulu","Girişimin başlatılması ve kurucu adayı kurumların çağrılması",0],
 "1.3":["Kurucular kurulu","Sanayi talep anketi ve bölge büyüklüğü çalışmasının yaptırılması",180e3],
 "1.4":["Kurucular kurulu","Ön mutabakat metninin kabulü ve girişim yetkililerinin belirlenmesi",0],
 "2.2":["Kurucular kurulu","Ön fizibilite için danışman firma seçimi",1.45e6],
 "2.3":["Kurucular kurulu","Yer seçimi başvurusunun valilik aracılığıyla Bakanlığa yapılması",0],
 "2.5":["Kurucular kurulu","Jeolojik ve jeoteknik etüt sözleşmesi",1.9e6],
 "2.6":["Kurucular kurulu","Onaylanan yer seçiminin kurucu kurumlara bildirilmesi",0],
 "3.1":["Kurucular kurulu","Halihazır harita ihalesi",2.3e6],
 "3.3":["Kurucular kurulu","Konsept projenin hazırlatılması",1.1e6],
 "3.4":["Kurucular kurulu","Fizibilite raporunun hazırlatılması ve kabulü",3.4e6],
 "3.5":["Kurucular kurulu","ÇED danışmanlık hizmeti alınması",650e3],
 "4.1":["Kurucular kurulu","Katılımcı kurumlar, katılım oranları ve heyet üye dağılımı önerisinin kabulü",0],
 "4.2":["Kurucular kurulu","Kurumlardan karar organı kararlarının istenmesi",0],
 "4.3":["Kurucular kurulu","Müteşebbis heyet üyelerinin kurumlardan istenmesi",0],
 "4.5":["Kurucular kurulu","Kuruluş protokolü taslağının hazırlanması",0],
 "4.6":["Kurucular kurulu","Kuruluş protokolünün imzaya açılması",0],
 "4.8":["Müteşebbis heyet","İlk toplantı: başkanvekili seçimi ve çalışma takvimi",0],
 "4.9":["Müteşebbis heyet","Yönetim ve denetim kurulunun seçimi",0],
 "4.10":["Yönetim kurulu","Bölge müdürünün atanması ve kuruluş giderleri",1.05e6],
 "5.1":["Müteşebbis heyet","Yatırım bütçesi ve finansman planının kabulü",0],
 "5.3":["Yönetim kurulu","Bakanlık kredi başvurusu yapılması",0],
 "5.4":["Yönetim kurulu","Kredi sözleşmesi ve teminat giderleri",1.2e6],
 "6.1":["Yönetim kurulu","Mülkiyet tespiti ve tapu kayıt giderleri",310e3],
 "6.2":["Yönetim kurulu","Hazine arazisi devir bedelinin ödenmesi",36.5e6],
 "6.3":["Yönetim kurulu","Kamulaştırma planının hazırlatılması",820e3],
 "6.4":["Yönetim kurulu","Kıymet takdiri ve uzlaşma görüşmelerinin başlatılması",0],
 "6.5":["Yönetim kurulu","Uzlaşılamayan parseller için dava açılması",0],
 "7.1":["Yönetim kurulu","İmar planının hazırlatılması",1.5e6],
 "7.3":["Yönetim kurulu","Parselasyon planının hazırlatılması",0],
 "7.4":["Yönetim kurulu","Altyapı uygulama projeleri ihalesi",7.8e6],
 "8.1":["Yönetim kurulu","Altyapı yapım işi ihalesinin yapılması",0],
 "8.2":["Yönetim kurulu","Yapım sözleşmesinin imzalanması",0],
 "8.4":["Yönetim kurulu","Bölge müdürlüğü binası ve ortak tesisler",24e6],
 "8.5":["Yönetim kurulu","Geçici kabul komisyonunun kurulması",0],
 "9.3":["Yönetim kurulu","Kesin kabul komisyonunun kurulması",0],
 "9.4":["Müteşebbis heyet","Bölge hazır kararı ve devir",0]};
// Onay makamı kurul olan adımlar (diğerleri ofis müdürü onaylar). Değer: onaylayan organ.
const ONAY_KAMU={"1.1":"Kurucular kurulu","1.4":"Kurucular kurulu","2.6":"Kurucular kurulu","3.4":"Kurucular kurulu","4.1":"Kurucular kurulu","4.3":"Kurucular kurulu","4.6":"Kurucular kurulu","4.9":"Müteşebbis heyet",
 "5.1":"Müteşebbis heyet","5.4":"Yönetim kurulu","6.3":"Yönetim kurulu","6.6":"Yönetim kurulu","7.2":"Yönetim kurulu","8.1":"Yönetim kurulu","8.5":"Yönetim kurulu","9.3":"Yönetim kurulu","9.4":"Müteşebbis heyet"};
const HAZIR_KAMU=[["6.6","Arazi bölge adına tescilli"],["7.3","İmar ve parselasyon planı onaylı"],["7.5","Altyapı projeleri onaylı"],["8.5","Altyapı inşaatı bitti (geçici kabul)"],["8.6","Enerji, su ve doğalgaz bağlı"],["9.2","Her parselin altyapısı doğrulandı"],["4.10","Bölge müdürlüğü çalışır durumda"],["9.4","Bölge hazır kararı alındı"]];

// ---------------- ÖZEL OSB ----------------
const OZEL=KOPYA(M0);
OZEL[0]={ad:"Kurucu şirket ve girişim",ay:5,adim:[
 ["Kurucu şirketin kurulması","za",
  [["Şirket ana sözleşmesi","Kurucu ortaklar",1],["Ticaret sicili tescil belgesi","Ticaret sicili müdürlüğü",1],["Ticaret Sicili Gazetesi ilanı","Ticaret sicili müdürlüğü",1]],
  [["mersis","Kuruluş başvurusu MERSİS'te kayıtlı"]],
  ["Şirket türünü (A.Ş.) ve ortaklık yapısını belirle","Ana sözleşmeyi hazırla (amaç: OSB kurmak ve işletmek)","MERSİS'te kuruluş başvurusunu yap","Ticaret siciline tescil ettir"],
  [["Nur Kaya","Müdür","Ticaret sicili müdürlüğü"]]],
 ["Vergi kaydı, banka hesabı ve sermaye","co",
  [["Vergi levhası","Vergi dairesi",1],["Şirket banka hesabı","Banka",1],["Sermaye ödeme dekontları","Banka",1]],
  [["gib","Vergi kaydı açıldı"],["banka","Sermaye hesabı hareketleri izleniyor"]],
  ["Vergi kaydını yaptır","Şirket hesabını aç","Ortakların sermaye ödemelerini takip et"],
  [["Leyla Sarı","Müdür yardımcısı","Vergi dairesi"]]],
 ["Şirket yetkililerinin belirlenmesi","za",
  [["Şirket yönetim kurulu yetki kararı","Şirket yönetim kurulu",1],["İmza sirküleri","Noter",1],["Vekaletnameler","Noter",0]],
  [],
  ["Şirket adına imza ve yazışma yetkililerini seç","İmza sirkülerini noterde düzenlet","Kurum başvurularında kullanılacak vekaletnameleri hazırla"],[]],
 M0[0].adim[1],M0[0].adim[2]]};
OZEL[1].adim[2]=["Yer seçimi talebinin valilik görüşüyle Bakanlığa iletilmesi","za",
 [["Kuruluş talep dilekçesi","Kurulum Ofisi",1],["Valilik uygun görüşü","Valilik",1],["Bakanlık başvuru kaydı","Bakanlık",1]],
 [["osbbs","Özel OSB talebi kayıtlı"]],
 ["Talep dilekçesini hazırla","Valilikten uygun görüş al","Talebi Bakanlığa ilet"],[["Gökhan Er","OSB daire başkanı","Bakanlık"]]];
OZEL[3]={ad:"Kuruluş ve tüzel kişilik",ay:6,adim:[
 M0[3].adim[0],
 ["Kuruluş protokolünün imzalanması","za",[["İmzalı kuruluş protokolü","Kurucu şirket ve valilik",1]],[],["İmza tarihini belirle","Şirket yetkilileri ve vali imzalasın","Nüshaları dağıt"],[]],
 ["Bakanlık onayı ve sicile kayıt (tüzel kişilik)","za",[["Bakanlık protokol onayı","Bakanlık",1],["OSB sicil kayıt belgesi","Bakanlık",1]],[["osbbs","Sicil kaydı yapıldı"]],["İmzalı protokolü Bakanlığa gönder","Onay ve sicil kaydını al"],[["Gökhan Er","OSB daire başkanı","Bakanlık"]]],
 ["OSB organlarının oluşturulması","za",[["Kurucu şirketin heyet üyesi belirleme kararı","Şirket yönetim kurulu",1],["Yönetim kurulu seçim kararı","Müteşebbis heyet",1],["Denetim kurulu seçim kararı","Müteşebbis heyet",1],["Organ bildirimi","Bakanlık",1]],[],["Kurucu şirketin heyet üyelerini belirle","İlk heyet toplantısını yap","Yönetim ve denetim kurulunu seç","Organları 15 gün içinde Bakanlığa bildir"],[]],
 M0[3].adim[4]]};
OZEL[4].adim[1]=["Ortak sermaye katkılarının tahsili","co",[["Sermaye artırım kararı","Şirket yönetim kurulu",0],["Tahsilat dekontları","Banka",1]],[["banka","Katkı tahsilatları izleniyor"]],["Ortaklara katkı çağrısı yap","Tahsilatları takip et"],[]];
OZEL[4].adim[2]=["Banka kredisi başvurusu","co",[["Kredi başvuru dosyası","Kurulum Ofisi",1],["Bankanın kredi teklifi","Banka",1]],[],["Fizibiliteyle kredi dosyasını hazırla","Bankalardan teklif al"],[]];
OZEL[4].adim[3]=["Kredi sözleşmesi ve teminatlar","co",[["Kredi sözleşmesi","Banka",1],["Teminat belgeleri","Kurulum Ofisi",1]],[],["Sözleşmeyi imzala","Teminatları ver"],[]];
OZEL[5]={ad:"Arazi edinimi (satın alma)",ay:16,adim:[
 M0[5].adim[0],
 ["Kamu arazilerinin satın alınması veya devri","ra",[["Hazine arazisi satış veya tahsis yazısı","Milli emlak müdürlüğü",1],["Mera vasıf değişikliği kararı","İl mera komisyonu",0]],[],["Kamu parsellerini belirle","Satış veya tahsis başvurusu yap","Bedeli öde"],[]],
 ["Özel mülklerin satın alınması","ra",[["Ekspertiz raporları","Değerleme firması",1],["Satış vaadi sözleşmeleri","Noter",1],["Tapu devir belgeleri","Tapu müdürlüğü",1]],[["takbis","Malik ve şerh bilgileri sorgulandı"]],["Her parsel için ekspertiz yaptır","Maliklerle pazarlık et ve sözleşme imzala","Tapu devirlerini yap (özel OSB kamulaştırma yapamaz)"],[["Recep Ay","Tapu müdürü","Tapu müdürlüğü"]]],
 ["Arazinin OSB adına tescili","md",[["Tescil belgeleri","Tapu müdürlüğü",1]],[],["Tevhit ve tescil başvurusu yap","Tapuları al"],[]]]};
const ONCUL_OZEL={"1.2":["1.1"],"1.3":["1.1"],"1.4":["1.3"],"1.5":["1.4"],
 "2.1":["1.5","1.2"],"2.2":["2.1"],"2.3":["2.2"],"2.4":["2.3"],"2.5":["2.1"],"2.6":["2.4","2.5"],
 "3.1":["2.6"],"3.2":["2.6"],"3.3":["3.1","3.2"],"3.4":["3.3"],"3.5":["3.3"],
 "4.1":["2.6"],"4.2":["4.1"],"4.3":["4.2"],"4.4":["4.3"],"4.5":["4.4"],
 "5.1":["3.4","1.2"],"5.2":["5.1"],"5.3":["5.1"],"5.4":["5.3"],"5.5":["5.1"],
 "6.1":["3.1"],"6.2":["6.1"],"6.3":["6.1","5.2"],"6.4":["6.2","6.3","4.3"],
 "7.1":["3.3","3.5"],"7.2":["7.1"],"7.3":["7.2","6.1"],"7.4":["7.2"],"7.5":["7.4"],"7.6":["3.2"],
 "8.1":["7.5","5.4"],"8.2":["8.1","6.4"],"8.3":["8.2"],"8.4":["8.2"],"8.5":["8.3"],"8.6":["7.6","8.3"],
 "9.1":["7.3","6.4"],"9.2":["9.1","8.6"],"9.3":["8.5"],"9.4":["9.2","9.3"]};
const KARAR_OZEL={
 "1.1":["Kurucu ortaklar","OSB kurmak amacıyla anonim şirket kurulması",0],
 "1.3":["Şirket yönetim kurulu","Şirket adına imza ve yazışma yetkililerinin belirlenmesi",0],
 "1.5":["Şirket yönetim kurulu","Bölge türü ve büyüklüğünün kabulü",0],
 "2.2":["Şirket yönetim kurulu","Ön fizibilite için danışman seçimi",0],
 "2.3":["Şirket yönetim kurulu","Özel OSB kuruluş talebinin valiliğe sunulması",0],
 "3.4":["Şirket yönetim kurulu","Fizibilite raporunun kabulü",0],
 "4.1":["Şirket yönetim kurulu","Kuruluş protokolünün hazırlanması",0],
 "4.4":["Şirket yönetim kurulu","Müteşebbis heyet üyelerinin belirlenmesi",0],
 "4.5":["Yönetim kurulu","Bölge müdürünün atanması",0],
 "5.1":["Şirket yönetim kurulu","Yatırım bütçesi ve finansman planının kabulü",0],
 "5.4":["Şirket yönetim kurulu","Kredi sözleşmesinin imzalanması",0],
 "6.3":["Şirket yönetim kurulu","Özel mülklerin satın alınması ve bedel sınırları",0],
 "7.1":["Yönetim kurulu","İmar planının hazırlatılması",0],
 "8.1":["Yönetim kurulu","Altyapı yapım işi ihalesi",0],
 "8.5":["Yönetim kurulu","Geçici kabul komisyonunun kurulması",0],
 "9.4":["Müteşebbis heyet","Bölge hazır kararı",0]};
const ONAY_OZEL={"1.1":"Kurucu ortaklar","1.5":"Şirket yönetim kurulu","2.6":"Şirket yönetim kurulu","3.4":"Şirket yönetim kurulu","4.2":"Şirket yönetim kurulu","4.4":"Şirket yönetim kurulu","5.1":"Şirket yönetim kurulu","5.4":"Şirket yönetim kurulu","6.3":"Şirket yönetim kurulu","8.1":"Yönetim kurulu","8.5":"Yönetim kurulu","9.4":"Müteşebbis heyet"};
const HAZIR_OZEL=[["6.4","Arazi OSB adına tescilli"],["7.3","İmar ve parselasyon planı onaylı"],["7.5","Altyapı projeleri onaylı"],["8.5","Altyapı inşaatı bitti (geçici kabul)"],["8.6","Enerji, su ve doğalgaz bağlı"],["9.2","Her parselin altyapısı doğrulandı"],["4.5","Bölge müdürlüğü çalışır durumda"],["9.4","Bölge hazır kararı alındı"]];

const SABLON={kamu:{ad:"Kamu OSB",mod:KAMU,oncul:ONCUL_KAMU,karar:KARAR_KAMU,onay:ONAY_KAMU,hazir:HAZIR_KAMU,tuzel:"4.7",kurulOrgan:"Kurucular kurulu"},
 ozel:{ad:"Özel OSB",mod:OZEL,oncul:ONCUL_OZEL,karar:KARAR_OZEL,onay:ONAY_OZEL,hazir:HAZIR_OZEL,tuzel:"4.3",kurulOrgan:"Şirket yönetim kurulu"}};
// Kurucular ve altlarındaki OSB kurulumları
const KURULUMLAR=[
 {id:"yeni-kamu",kurucu:"Yeşilova Kurucular Kurulu",ad:"Yeşilova Gıda İhtisas OSB",tip:"kamu",baslangic:null,ornek:false,not:"Sıfırdan"},
 {id:"yesilova",kurucu:"Yeşilova Kurucular Kurulu",ad:"Yeşilova Makine İhtisas OSB",tip:"kamu",baslangic:"2022-04-15",ornek:true,not:"Örnek, aşama 6"},
 {id:"yeni-ozel",kurucu:"Anadolu Sanayi Parkları A.Ş.",ad:"Anadolu Özel OSB",tip:"ozel",baslangic:null,ornek:false,not:"Sıfırdan"}];
// Kurum muhataplarının adları kurulum ofisi çalışanlarıyla karışmasın
[KAMU,OZEL].forEach(T=>T.forEach(m=>m.adim.forEach(a=>a[5].forEach(p=>{if(p[0]==="Gökhan Er")p[0]="Serkan Yıldız";if(p[0]==="Recep Ay")p[0]="Ali Kurt"}))));
EKIP.mh.unvan="Kurul başkanı";
