# OSB kurulum süreci mimarisi (taslak, onay bekliyor)

Kaynak: 4562 sayılı Kanun, OSB Uygulama Yönetmeliği, Yer Seçimi Yönetmeliği (eski metin), mevzuat notları (iqostim/kaynaklar/mevzuat/). Resmî metin teyidi yapılmadı (mevzuat.gov.tr bu ortamdan açılmıyor). Etiketler: **[M]** mevzuatta var, **[Ö]** öneri/mevzuatta yok, **[T]** teyit gerekir.

Ön kabul: 9 aşama kısıtı yok. Süreç sıralı aşamalar olarak değil, **paralel hatlar + kapılar** olarak kurulur. Adım sayısı katalogda mevzuattan çıkacak.

## 1. Üç yapı taşı

1. **Hat**: Aynı tür işlerin sürekli akışı. Bir hat kendi içinde sıralıdır, diğer hatlarla paralel yürür.
2. **Kapı (kilometre taşı)**: Mevzuatın koyduğu, bir makamın onayıyla geçilen eşik. Kapının önkoşulları (adımlar, belgeler, başka kapılar) ve bazen bir saati vardır.
3. **Adım**: Hat içindeki iş. Mevcut model aynen kalır: karar, sevk, evrak, adıma özel iş, onay. Adımın önkoşulu "şu adımlar bitti" veya "şu kapı geçildi" olabilir.

Ekranda "aşama 1–9" yerine kapılar ilerleme çubuğu olur. Kullanıcı hangi kapıya ne kadar kaldığını ve hangi adımın kapıyı tuttuğunu görür.

## 2. Aktörler

| Katman | Aktör | Rol |
|---|---|---|
| Kurucu | Kurucular kurulu (kamu: valilik/il özel idaresi, belediye, oda) veya kurucu şirket (özel) | Girişimi yürütür, karar alır. Hukuken tüzel kişilik değil **[M]** (tüzel kişilik protokol onayıyla doğar, m.4) |
| OSB organları | Müteşebbis heyet (15+15, vali başkan), yönetim kurulu (5+5), denetim kurulu (2+2), bölge müdürlüğü | Tüzel kişilikten sonra var olur **[M]** m.6-10 |
| Onay makamı | Bakanlık (Sanayi ve Teknoloji; tarıma dayalı ihtisasta Tarım ve Orman) | Yer seçimi, protokol, kamu yararı, imar, parselasyon, kredi **[M]** |
| Valilik | Uygun görüş verir, protokolü imzalar, heyet başkanı | Üç ayrı rol, platformda ayrı gösterilir **[M]** |
| Kurumlar | Yer seçimi komisyonu ve kurumlar (DSİ, tarım, çevre, AFAD, kültür, karayolları, savunma), tapu/kadastro, milli emlak, mahkeme, elektrik/doğalgaz/su idareleri, kamulaştırmayı yaptıran idare (valilik/İÖİ/belediye/YİKOB) | Görüş, tescil, bağlantı |
| Dış hizmet | Danışman, plancı, harita, proje, etüt, yüklenici, kontrollük, banka | Kurucunun sözleşmeli işi |

## 3. Hatlar

| Hat | İçeriği |
|---|---|
| A. Kurucu yapı ve organlar | Girişim, kurucu şirket (özel), katılımcılar ve oranlar, kurum kararları, katılma payı, protokol, tüzel kişilik, organlar, bölge müdürlüğü |
| B. Yer ve çevre izinleri | Bilgilendirme raporu, valilik görüşü, yer seçimi, kurum görüşleri, jeolojik etüt, ÇED (ihtisasta şart) |
| C. Planlama ve projeler | Talep ve büyüklük, ön fizibilite, fizibilite, konsept, imar planı, parselasyon, altyapı projeleri, bağlantı izinleri |
| D. Arazi | Mülkiyet tespiti, Hazine ve mera, kamu yararı kararı, kamulaştırma veya satın alma, tescil |
| E. Finansman | Maliyet ve plan, kurucu katkıları, Bakanlık kredisi (kamu) veya banka/ortak sermaye (özel), teminat |
| F. Yapım | İhale, sözleşme, yapım, hakediş, kabul, bağlantıların devreye alınması |
| G. Hazırlık ve devir | Parsel envanteri, altyapı doğrulama, bölge hazır kararı, InvestMagnet ve IQPark'a aktarım |

## 4. Kapılar (kritik yol)

| Kapı | Önkoşul | Onay makamı | Dayanak |
|---|---|---|---|
| K1 Girişim hazır | Kurucular anlaştı, yetkililer belirlendi (özel: şirket kuruldu) | Kurucular | **[Ö]**; özel için şirket kuruluşu ayrıca TTK |
| K2 Yer seçimi talebi iletildi | Bilgilendirme raporu, il özel idaresi ve belediye olumlu görüşü | Valilik uygun görüşü | **[M]** YSY m.5, Kanun m.26 **[T]** |
| K3 Yer seçimi kesinleşti | Komisyon kararı, kurum görüşleri (30 gün), gözlemsel jeolojik etüt, ihtisasta ÇED olumlu, mera/Hazine tescil şartları | Bakanlık | **[M]** m.4, YSY m.20-22 **[T]** |
| K4 Tüzel kişilik | K3; kurucu organ kararları; her kurucu en az %6; temsilci başına en az 100.000 TL yatırıldı; oda dahil; MH dağılımı; vali imzalı protokol | Bakanlık onayı + sicil | **[M]** m.4, m.13, Yön. m.5 |
| K5 Organlar çalışıyor | K4; heyet ilk toplantı; YK, DK seçildi; Bakanlığa bildirim | Müteşebbis heyet | **[M]** m.7-10 |
| K6 Kamu yararı kararı (yalnız kamu) | K4; MH kararı; YK başvurusu; 1/5000 veya 1/2000 paftalar; parsel listesi | Bakanlık | **[M]** Yön. m.6 |
| K7 Arazi OSB'de | Tescil, veya acele kamulaştırmada bedel yatırılıp el koyma | Mahkeme / tapu | **[M]** Yön. m.6/7 |
| K8 İmar planı onaylı | K3 (sınır), jeolojik etüt, kurum görüşleri; Bakanlık komisyonu, 1 hf askı, 1 hf itiraz, 15 gün karar | Bakanlık | **[M]** Yön. m.36-37 |
| K9 Parselasyon onaylı | K8, K7 | Bakanlık | **[M]** Yön. m.6/7, m.39 **[T]** |
| K10 Finansman kapandı | K4, fizibilite kabulü; kredi sözleşmesi veya ortak sermaye | Bakanlık (kamu kredisi) / banka | **[M]** m.14, Yön. m.49-51 **[T]** |
| K11 Altyapı projeleri onaylı | K8; Bakanlık ve kurum onayları | Bakanlık, dağıtım şirketi | **[M]** **[T]** |
| K12 Altyapı tamam | K10, K11, K7; ihale, yapım, geçici kabul, enerji/su bağlı | Yönetim kurulu (kabul komisyonu) | **[Ö]** kabul adımları |
| K13 Bölge hazır | K9, K12; kesin kabul, parsel doğrulaması | Müteşebbis heyet | **[Ö]** |
| K14 Devir | K13; envanter InvestMagnet ve IQPark'a aktarıldı | Yönetim kurulu | DigiTwins entegrasyonu |

Zaman sayaçları **[M]**: K4'ten itibaren 6 ay içinde kamulaştırmaya başlanmazsa veya 2 yıl içinde tespit-tescil davası açılmazsa Bakanlık tüzel kişiliği resen terkin edebilir (Yön. m.5/8). Yer seçimi çalışması 1 yılda sonuçlanmalı **[T]**. Platform bu sayaçları K4'te otomatik başlatır ve uyarır.

## 5. Bağımlılık ve paralellik haritası

```
A: K1 ──────────────┐
B:   K2 ── K3 ──────┼──► K4 ──► K5 ──┐
C:   fizibilite, ÇED (paralel, K3 öncesi başlar)   │
E:   katılma payı toplama (K4 şartı) ──┘            │
                                                    ▼
K4 ──► D: K6 ─► kamulaştırma / Hazine ─► K7 ──┐
K4 ──► C: imar planı ─► K8 ─► K9 ◄────────────┘
K4 ──► E: kredi ─► K10 ──┐
C: altyapı projeleri ─► K11 ─┴─► F: ihale ─► yapım ─► K12 ─► G: K13 ─► K14
```

Paralel yürüyenler: fizibilite, ÇED ve jeolojik etüt yer seçimi sürerken; katılma payı toplama ve kurum kararları protokolden önce; kamulaştırma, imar ve kredi K4'ten sonra üçlü paralel; altyapı projesi kamulaştırma sürerken; enerji ve su ön görüşleri erken.

## 6. Varyantlar (koşullu adımlar)

- **Kamu OSB**: Kurucular kurulu, MH, kamulaştırma, Bakanlık kredisi.
- **Özel OSB** (m.26): Kurucu şirket kurulur, kamulaştırma yok (satın alma), masraf kuruculara ait, plan ve projeler yine Bakanlık onaylı. **Kuruluşta tapu bilgisi ve sınır onayı aranıyor (Yön. m.5/5), bu yüzden arazi edinimi K4'ten önce başlayabilir [T].**
- **İmar planında zaten sanayi alanı** (m.4/2): Yer seçimi komisyonu atlanır, alan doğrudan kesinleştirilir; K2-K3 kısalır.
- **İhtisas OSB**: ÇED K3 şartı olur. **Tarıma dayalı ihtisas**: onay makamı Tarım ve Orman, ayrı şablon (sonra).

## 7. Mevcut v40 şablonuyla farklar

1. v40'ta aşamalar sıralı. Mimaride fizibilite, ÇED, etüt, katkı payı ve kurum kararları paralel.
2. ÇED v40'ta fizibiliteden sonra; ihtisas OSB'de yer seçimi kesinleşmesinin şartı **[M][T]**.
3. v40'ta parselasyon planı imar planına bağlı; mevzuatta ayrıca arazi tescilinden (veya el koymadan) sonra onaya gidiyor.
4. Kredi ve kamu yararı v40'ta doğru biçimde tüzel kişilikten sonra; sayaç (6 ay / 2 yıl) v40'ta yok, eklenecek.
5. Özel OSB'de arazi sırası v40'ta tüzel kişilikten sonra; tapu şartı nedeniyle önce olabilir **[T]**.
6. Valilik v40'ta tek rolle geçiyor; üç rolü ayrılacak.

## 8. Onay bekleyen kararlar

1. **Kapı + hat modeli** (aşama numarası yerine 14 kapı) uygun mu?
2. **Robot nerede biter?** Öneri: K14 devir. Ruhsatın 1/3 ve 1/2 eşikleri (heyete katılımcı, genel kurul) devirden sonra izlenecek göstergeler olarak kalsın mı, yoksa kapsam dışı mı?
3. **Resmî metin teyidi**: [T] işaretli noktalar için mevzuat.gov.tr'den güncel metni siz mi doğrulayacaksınız, yoksa belirsiz maddeleri "teyit bekliyor" etiketiyle platforma mı koyalım?
4. Onaylarsanız sıradaki çıktı: hat hat **adım kataloğu** (kim yapar, belge, kurum, onay, dayanak, tamamlanma şartı, sonraki adım) ve **Taşkent Özbek-Türk OSB örnek senaryosu**.
