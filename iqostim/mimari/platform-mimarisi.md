# IQOstim platform mimarisi (özel OSB, m.26) — taslak

Girdi: `ozel-osb-katalog.md` (7 hat, 12 kapı Ö1-Ö12, 57 adım), `surec-mimarisi.md`. Bu doküman yazılım mimarisidir, ekran tasarımı değildir. Kod yok.

## 1. İlkeler

1. **Robot yönetir, yapmaz.** Adım tamamlanınca sonrakini açar, her şeyi kayda alır, yol gösterir. Kurum işini kullanıcı yapar; platform sonucu (yazı, tutanak, karar) kayıt altına alır.
2. **Süreç kod değil veridir.** Hat, kapı, adım, önkoşul ve sayaçlar sürümlü şablon olarak veritabanında durur. Mevzuat değişince kod değil şablon değişir.
3. **Çekirdek + ülke profili.** Motor ülkeden bağımsız; Türkiye mevzuatı bir profil paketidir. Özbekistan sonra ikinci paket olur.
4. **Teyit edilemeyen kural işaretlenir.** Her kural/adımda `teyit_durumu` (teyitli / teyit bekliyor) alanı vardır; arayüz "teyit bekliyor" etiketini gösterir.
5. **Kurucu merkezli çok kiracılık.** En üstte kurucu şirket (kiracı), altında birden çok OSB kurulumu (her biri ayrı dosya).
6. **Tek parça ama modüler.** İlk sürümde tek dağıtım birimi (modüler monolit); modül sınırları net, ileride ayrılabilir.

## 2. Katmanlar

```
┌──────────────────────────────────────────────────────────────┐
│ 1. Web arayüzü (React/Next.js, TR, mobil uyumlu)            │
├──────────────────────────────────────────────────────────────┤
│ 2. API katmanı (REST + OpenAPI, oturum/yetki, kiracı bağlamı)│
├───────────────┬──────────────┬──────────────┬────────────────┤
│ Süreç motoru  │ Kurum-       │ Belge ve     │ Harita ve      │
│ (hat/kapı/    │ kullanıcı-   │ başvuru      │ parsel         │
│ adım/sayaç)   │ yetki        │              │                │
├───────────────┼──────────────┼──────────────┼────────────────┤
│ Bildirim ve   │ Raporlama    │ AI asistan   │ Denetim kaydı  │
│ sayaç         │              │              │                │
├───────────────┴──────────────┴──────────────┴────────────────┤
│ 3. Arka plan işleri (kuyruk + zamanlayıcı)                   │
├──────────────────────────────────────────────────────────────┤
│ 4. Veri: PostgreSQL+PostGIS │ Dosya deposu (S3 uyumlu)       │
├──────────────────────────────────────────────────────────────┤
│ 5. Entegrasyon bağdaştırıcıları (e-posta, e-imza, harita,    │
│    InvestMagnet, IQPark, ileride Bakanlık/TAKBİS)            │
└──────────────────────────────────────────────────────────────┘
```

## 3. Modüller

| Modül | İşi |
|---|---|
| **Süreç motoru** | Şablondan kurulum örneği üretir; adım ve kapı durumlarını yürütür; önkoşulları değerlendirir; sonrakini açar. Bölüm 5. |
| **Kurum-kullanıcı-yetki** | Kurucu, OSB kurulumu, iç birimler, kullanıcılar, roller, adım atamaları. Bölüm 6. |
| **Belge ve başvuru** | Adıma bağlı evrak şablonu/örneği, yükleme, sürümleme, "evrak tamam" kontrolü, kuruma gidecek başvuru paketi (liste + örnekler). Platform başvuruyu kuruma kendisi vermez; paketi hazırlar, sonucu (ör. valilik uygun görüş yazısı) kullanıcı yükler. |
| **Harita ve parsel** | Parsel, sınır, malik, satış vaadi durumu, tapu devri; PostGIS geometri; Ö2/Ö6/Ö8 kapılarına veri verir. |
| **Bildirim ve sayaç** | Sayaçlar (imar askı 1 hf, itiraz 1 hf, onay 15 gün, yer seçimi 1 yıl, opsiyon/vade bitişleri) ve gecikme uyarıları; e-posta ve uygulama içi bildirim. |
| **Raporlama** | Kapı ilerlemesi, kritik yol, geciken adımlar, bütçe/nakit görünümü; ileride Bakanlık izleme ekranı için salt okunur kesit. |
| **AI asistan** | Adıma bağlamlı yol gösterir: evrak örneği, "şu kuruma git, şu belgeyi al", mevzuat dayanağı. Bölüm 9. |
| **Denetim kaydı** | Her durum değişikliği ve veri değişikliği değiştirilemez olay olarak yazılır. |
| **Ülke profili** | Şablon + parametre paketi (mevzuat, kurum adları, süreler, belge türleri, dil). |

## 4. Veri modeli (ana tablolar)

Tüm iş tablolarında `kurucu_id` bulunur; PostgreSQL satır düzeyi güvenlik (RLS) ile kiracı izolasyonu yapılır.

**Kurum ve yetki**
- `kurucu` — kurucu şirket (unvan, MERSİS, vergi no, ülke profili, durum)
- `birim` — kurucunun iç birimi (hukuk, mali, arazi, planlama, harita, fen işleri, satış, devir, YK)
- `kullanici`, `uyelik` (kullanici × kurucu × birim × rol)
- `muhatap_kurum` — dış kurum kataloğu (valilik, Bakanlık, tapu, milli emlak, DSİ, banka, dağıtım şirketi…); kullanıcı değil, adımda "muhatap"

**Kurulum ve süreç**
- `osb_kurulum` — bir OSB dosyası (ad, tür karma/ihtisas, alan ha, profil, durum, devir tarihi)
- `sablon_surum` — süreç şablonu (profil, sürüm, geçerlilik)
- `sablon_hat`, `sablon_kapi`, `sablon_adim`, `sablon_iliski` (önkoşul kenarları: adım→adım, adım→kapı, kapı→adım), `sablon_kosul` (varyant koşulu, ör. "imar planında sanayi alanı")
- `hat`, `kapi`, `adim` — şablondan üretilmiş kurulum örnekleri; durum, atanan birim/kişi, planlanan/gerçek tarih
- `adim_karar`, `adim_sevk`, `adim_onay` — adımın karar → sevk → evrak → özel iş → onay hâlleri
- `sayac` — başlangıç tetikleyicisi, süre, bitiş, durum
- `kural` — mevzuat kuralı (metin, dayanak madde, `teyit_durumu`), adım/kapıya bağlı

**Belge**
- `belge_tur` (şablonda), `belge` (adım, tür, durum), `belge_surum` (dosya referansı, özet değeri, yükleyen), `basvuru` (muhatap, tarih, sonuç belgesi)

**Arazi (PostGIS)**
- `parsel` (ada/parsel, alan, `geom`, malik, tür: özel/Hazine/mera, durum), `parsel_islem` (ekspertiz, satış vaadi/opsiyon, cayma şartı, tapu devri, tevhit), `sinir` (OSB sınırı geometrisi), `parselasyon`

**Finans**
- `butce_kalem`, `kaynak` (sermaye/kredi/arsa satışı), `hareket`, `kredi_teminat`, `on_talep` (yatırımcı ön talebi/ön satış)

**Kayıt**
- `olay` — salt-ekleme denetim kaydı (kim, ne, hangi nesne, önce/sonra, zaman, önceki kaydın özeti → zincir)
- `bildirim`, `asistan_oturum`, `asistan_mesaj`

## 5. Süreç motoru: kapı ve adım mantığı

### Durumlar
- **Adım:** `kilitli` → `acik` → `devam` → `onayda` → `tamam` (yan: `reddedildi`, `beklemede`, `atlandi` (varyant koşulu yüzünden gereksiz))
- **Kapı:** `kapali` → `hazir` (tüm önkoşullar tamam) → `onay_bekliyor` → `gecildi`
- **Hat:** adımlarından türetilir, ayrı durum tutulmaz.

### Kurallar
1. **Önkoşul değerlendirmesi.** Bir adımın önkoşulları `sablon_iliski` kenarlarıdır (VE mantığı; gerekirse "şunlardan biri" grubu). Bir adım tamamlanınca veya kapı geçilince motor, ona bağlı kenarları yeniden değerlendirir; önkoşulu tam olanları `kilitli`den `acik`a alır. Örnek: A4 tamam → Ö1 `hazir`; Ö1 geçildi → B1, C1, D1 açılır.
2. **Adım tamamlama koşulu.** Adımın kendi şablonu der ki: gerekli karar var mı, hangi belgeler zorunlu, onay gerekiyor mu. Zorunlu belge yüklenmeden ve onay (varsa) alınmadan `tamam` olmaz.
3. **Kapı onayı.** Kapı, makam tarafından (Bakanlık, valilik, sicil, banka…) verilen bir karardır. Platform bunu **kapıya bağlı kanıt belgesi** (onay yazısı, sicil kaydı) ve onay tarihiyle kullanıcıdan kaydeder. Makamın kararını platform veremez; kullanıcı kayıt eder, yetkili rol onaylar.
4. **Sert ve yumuşak önkoşul.** Mevzuat gereği zorunlu önkoşul **sert** (açılmaz). Öneri niteliğindeki ([Ö]) önkoşul **yumuşak** (uyarı verir, gerekçeyle geçilebilir, kayıt altına alınır). Tek istisna risk kuralı: B5 tapu devri, Ö4 öncesinde **uyarı değil engel**dir; Ö2'de yer seçimi şartlı satış vaadi zorunlu kontrol listesindedir.
5. **Varyant.** `sablon_kosul` kurulum açılırken sorulan sorularla (ör. "imar planında sanayi alanı var mı", "ihtisas mı", "Hazine parseli var mı") hesaplanır; C4-C5 yerine kısa yol adımları açılır, gereksiz adımlar `atlandi` olur. Kurulum sırasında cevap değişirse motor yeniden hesaplar ve değişikliği olay kaydına yazar.
6. **Paralellik.** Hatlar bağımsız ilerler; motor "bekleyen tek kapı" ve **kritik yol** (en geç biten önkoşul zinciri) hesaplar. Kullanıcının ekranı "şu kapıyı şu adım tutuyor" diyebilir.
7. **Sayaçlar.** Şablon, bir olay (adım tamamlandı, kapı geçildi, belge tarihi) ve süre tanımlar; motor sayacı başlatır, yaklaşırken ve geçince bildirim üretir. Sayaçlar bilgilendiricidir, süreci kendiliğinden kapatmaz.
8. **Geri alma ve düzeltme.** Tamamlanmış adım geri açılabilir (yetkili rol, gerekçeli); ona bağlı sonraki adımlar `beklemede`ye alınır, hiçbiri silinmez. Her şey olay kaydına gider.
9. **Eşzamanlılık.** Durum geçişleri tek veritabanı işleminde yapılır, adım satırında iyimser kilit (`surum`) kullanılır.
10. **Robotun bitişi.** G5 hazır kararı ve G6 devir tamamlanınca `osb_kurulum.durum = devredildi`; kayıt salt okunur olur, envanter InvestMagnet/IQPark'a aktarılır.

### Neden hazır motor değil, özel motor
BPMN/Temporal gibi araçlar iş akışı çalıştırır ama burada akış insanlarla kurumlar arasında günler-aylar süren, belgeye ve onay yazısına bağlı bir **takip** işidir. Önkoşul grafı + durum makinesi + sayaç yeterli, küçük ve şablon verisiyle yönetilebilir. Dış bir motor hem bağımlılık hem de ülke şablonu yönetimini zorlaştırır. Karar: **PostgreSQL üzerinde veri güdümlü, özel motor** (kural değerlendirmesi tek modülde, birim testli).

## 6. Yetki modeli

- **Kapsam zinciri:** kurucu → OSB kurulumu → hat/adım. Kullanıcı bir veya daha çok kurulumda rol alır.
- **Roller (kurucunun iç birimleri):** Kurucu yöneticisi, Şirket YK, Hukuk, Mali, Arazi, Planlama/İmar, Harita, Fen işleri, Satış, Devir, Danışman (dış hizmet, kısıtlı), Salt okur.
- **Kural:** adım şablonu "sorumlu birim" ve "onaylayan rol" taşır. Kullanıcı kendi birimindeki adımı yürütür; **onay yetkisi ayrı** (yürüten onaylayamaz) — iki göz ilkesi.
- **Danışman/yüklenici:** davetle girer, yalnız atandığı adım ve belgeleri görür, süre sınırlı.
- **Dış kurum (valilik, Bakanlık, tapu…) kullanıcı değildir.** Muhatap olarak kayıtlıdır. Çıktıları (yazı, karar) kurucu birimi yükler. İleride Bakanlık için ayrı, salt okunur izleme ekranı: yalnız kendi onay makamı olduğu adımlar ve kapılar, kurucunun açtığı kapsamda.
- **Uygulama:** rol-izin matrisi + kurulum düzeyinde üyelik; PostgreSQL RLS ile `kurucu_id` izolasyonu; her isteğin yetki kararı olay kaydına yalnız değişiklikte yazılır, okuma kaydı hassas belgelerde ayrı.
- **Kimlik:** OIDC tabanlı (yönetilen kimlik sağlayıcı), e-posta + iki aşamalı doğrulama; kurumsal SSO sonra.

## 7. Entegrasyonlar

| Entegrasyon | Durum | Not |
|---|---|---|
| E-posta / bildirim | MVP | Sayaç ve görev bildirimi |
| Dosya deposu | MVP | S3 uyumlu, sürümlü, şifreli |
| Harita altlığı | MVP | Açık altlık + kullanıcı yüklü KML/GeoJSON/DXF; sınır ve parsel çizimi |
| E-imza / noter | Sonra | Önce yalnız imzalı belgenin yüklenmesi |
| InvestMagnet, IQPark | Sonra (devir) | Devirde envanter + OSB verisi aktarımı (API/dosya) |
| TAKBİS, MEGSİS, Bakanlık sistemleri | Sonra, belirsiz | Kamu API erişimi şart; başta elle girilir **[T]** |
| Banka | Kapsam dışı | Kredi sürecini kullanıcı yürütür, sonuç belgesi yüklenir |
| Bakanlık izleme ekranı | Sonra | Salt okunur kesit |

**Önemli sınır:** Hiçbir kamu sistemine platformdan otomatik başvuru yapılmaz. Platform yönetir ve kaydeder; başvuruyu kurucu yapar.

## 8. Ülke profili katmanı

Bir profil paketi şunlardan oluşur: şablon sürümü (hat/kapı/adım), kural ve dayanak kataloğu, muhatap kurum kataloğu, belge türü ve örnekleri, süre parametreleri, para birimi, dil. Kurulum açılırken profil seçilir ve **sürüm kilitlenir** (kurulum, yarıda değişen şablondan etkilenmez; yükseltme bilinçli ve kayıtlıdır). Türkiye paketi önce; Özbekistan paketi aynı motorla sonra. Ülkeye özgü alan gerekirse `ozellik` (JSONB) alanı kullanılır, çekirdek şema değişmez.

## 9. AI asistan

- **Ne yapar:** adım ekranında "bu adımda ne yapılır, hangi kurum, hangi belge, örnek evrak, mevzuat dayanağı" sorularını yanıtlar; kullanıcının dosyasındaki duruma göre (hangi kapı bekliyor, hangi belge eksik) konuşur.
- **Ne yapmaz:** başvuru göndermez, kayıt değiştirmez, kapı geçmez, hukuki karar vermez.
- **Yapı:** Claude modeli, API üzerinden. Bağlam: adım şablonu + kural/dayanak kataloğu (RAG, platformun kendi içeriği) + kullanıcının kurulum özeti. Araçlar **salt okunur** (adım, belge listesi, sayaç sorgusu). `[T]` işaretli kurallarda yanıt "teyit bekliyor" der, kesin söylemez.
- **Kayıt:** konuşmalar `asistan_oturum` olarak saklanır; asistanın kullandığı kaynak adım/kural kimliği yanıtın yanında tutulur.
- **Gizlilik:** kullanıcı belgeleri modele yalnız kullanıcı o adımda soru sorarsa ve ilgili belge seçilirse gider; kiracı verisi başka kiracıya sızmaz; veri eğitimde kullanılmaz (sözleşme şartı).

## 10. Teknoloji yığını (öneri)

| Alan | Seçim | Gerekçe |
|---|---|---|
| Arayüz | TypeScript, React/Next.js | Tek dil, mobil uyumlu |
| API | TypeScript, NestJS (modüler monolit), OpenAPI | Modül sınırları açık, tek dil |
| Veritabanı | PostgreSQL 16 + PostGIS | İlişkisel + coğrafi; RLS; JSONB profil alanları |
| Kuyruk/zamanlayıcı | PostgreSQL tabanlı kuyruk (pg-boss türü) | Ek altyapı yok; sayaç ve bildirim işleri için yeter |
| Dosya | S3 uyumlu nesne deposu, sunucu tarafı şifreleme | Sürümleme, ömür kuralları |
| Arama | PostgreSQL tam metin | Ayrı arama motoru gerekmez |
| Kimlik | OIDC, yönetilen kimlik hizmeti | Güvenlik yükünü azaltır |
| AI | Claude API | Asistan |
| Dağıtım | Konteyner, yönetilen bulut (tek bölge), yönetilen Postgres, günlük yedek, ortam ayrımı (geliştirme/ön/üretim) | "Her şey bulutta" |
| İzleme | Merkezî günlük, hata izleme, sağlık kontrolü | |

Bulut sağlayıcı ve bölge, veri yerleşimi sorusuna bağlıdır (bkz. sorular).

## 11. Güvenlik ve kayıt

- Tüm trafik TLS; belge ve DB şifreli; sırlar yönetilen kasada.
- Denetim kaydı salt-ekleme; her olay önceki olayın özetini taşır (zincir), değişiklik tespiti mümkün.
- Belge sürümleri silinmez, yalnız yeni sürüm eklenir; belge özet değeri saklanır.
- Kiracı izolasyonu RLS + uygulama testleri.
- Yedek: günlük tam, sürekli WAL; geri yükleme provası.
- Kişisel veri (KVKK / ülke karşılığı): kişisel alanlar ayrılır, silme/anonimleştirme yolu tanımlıdır; yasal saklama olay kaydı için istisnadır.

## 12. İlk sürüm (MVP) kapsamı ve sırası

**Ölçüt:** Bir kurucu şirket, tek bir özel OSB kurulumunu A1'den Ö6'ya kadar (şirket, arazi, yer seçimi, tüzel kişilik, sınır tescili) platformda yürütebilsin. Bu, riskin ve mevzuat belirsizliğinin en yoğun olduğu bölümdür.

| Sıra | Dilim | İçerik |
|---|---|---|
| 0 | Temel | Kiracı, kullanıcı, rol, giriş, denetim kaydı, dosya deposu, ortam |
| 1 | Süreç motoru çekirdeği | Şablon şeması, kurulum üretimi, adım/kapı durumları, önkoşul değerlendirmesi, olay kaydı; Türkiye şablonu **Hat A, B, C** (24 adım, Ö1-Ö6) |
| 2 | Belge ve evrak | Adıma bağlı belge türü, yükleme, sürüm, zorunlu belge kontrolü, kapı kanıtı |
| 3 | Parsel ve harita | Parsel tablosu, satış vaadi/opsiyon durumu ve bitiş sayacı, sınır, şartlı vaat kontrolü (Ö2, B5 engeli) |
| 4 | Sayaç ve bildirim | Bekleme/gecikme uyarıları, e-posta |
| 5 | AI asistan v1 | Adım bazlı soru-cevap, evrak örnekleri, "teyit bekliyor" davranışı |
| 6 | Pano ve rapor | Kapı ilerleme çubuğu, kritik yol, geciken adımlar |

**Sonraki sürümler:** v2 Hat D-E (planlama, imar, finans, bütçe/nakit), v3 Hat F-G (yapım, devir, InvestMagnet/IQPark), v4 Bakanlık izleme ekranı, çok kurulum raporu, ikinci ülke paketi (Özbekistan), kamu OSB şablonu.

## 13. Riskler

1. **Mevzuat teyidi:** 12 kapının birçoğu `[T]`. Motor etiketi taşır ama yanlış önkoşul sert tanımlanırsa kullanıcıyı gereksiz kilitler. Önlem: `[T]` kuralları varsayılan yumuşak, teyit sonrası sert.
2. **Şablon yönetimi:** Şablonları kim, nasıl günceller? Önlem: şablon düzenleme ayrı yönetici aracı + sürüm + onay (MVP'de dosyadan yükleme).
3. **Kamu veri erişimi:** TAKBİS/MEGSİS gibi sistemler erişime kapalı olabilir; MVP elle girişle çalışır.
4. **Ülke farkı:** Özbekistan'da kurucu, onay makamı ve arazi rejimi farklı; şablon + muhatap kataloğu ayrımı bunu karşılar, ama kapı kavramı da değişebilir (örn. tek pencere).

## 14. Sorular

1. **Veri yerleşimi:** İlk müşteri Türkiye'deki özel kurucu mu, yoksa Taşkent pilotu mu? Veri hangi ülkede tutulmalı (KVKK, Özbekistan yerelleştirme)? Bulut bölgesi buna göre seçilir.
2. **MVP sınırı:** İlk sürüm A1'den Ö6'ya (Hat A, B, C) önerisi uygun mu, yoksa tüm 57 adım tek seferde mi isteniyor?
3. **Onay yetkisi:** Kapı onayını platformda kim verir: kurucu yöneticisi tek başına mı, Şirket YK kararıyla mı (iki göz)?
4. **Şablon düzenleme:** Mevzuat teyidi ve şablon güncellemesini kim yapacak (siz, bir hukuk danışmanı, biz içerik olarak)? Şablonu ekrandan düzenleme aracı MVP'de gerekli mi, dosya yeterli mi?
5. **AI asistan kapsamı:** Asistan MVP'de olmalı mı, yoksa önce motor ve belge, asistan v2 mi? Kullanıcının belgelerini asistana okutmak isteniyor mu?
6. **Bakanlık izleme ekranı:** İlk sürümde hiç yok mu (öneri), yoksa salt okunur paylaşım linki yeter mi?
7. **Ticari model:** Kurucu başına mı, OSB kurulumu başına mı lisans? Veri modeli her ikisini de taşır; fatura kurgusu sonra.
