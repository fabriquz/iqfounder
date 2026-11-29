# iqfounder (eski adı IQOstim)

OSB / sanayi bölgesi kurulum platformu. Kaynak `iqostim/` altında:

- `cekirdek/` platform sürümleri (güncel: `v61/`, platform sürümü V101, `/platform` adresinde parola kapısının arkasında sunulur)
- `yan-yana/` bakanlık karşılıklarının verisini üretir: `python3 iqostim/yan-yana/gen3.py` → `cekirdek/v61/bakanlik-veri.js`. Karşılıklar platformda A–G sayfalarında her adımın yanında görünür (kod `cekirdek/v61/bakanlik.js`). `index.html` aynı verinin tek başına önizlemesidir.
- `site-v2/` tanıtım sitesi
- `mimari/` mimari ve adım katalogları
- `kaynaklar/` mevzuat (TR: `mevzuat/`, UZ: `mevzuat-uz/`) ve ülke profilleri
- `rapor/`, `logo/`, `ekran/`


Varsayılan ülke profili Özbekistan'dır; Türkiye yalnız yöneticide "Ülke uyarlaması" ekranında referans olarak durur.
Yayın (Vercel): açılış sayfası `public/` (tanıtım sitesi, `iqostim/site-v2/` kopyası). `/platform` isteğini `api/platform.js` karşılar: parola doğruysa `iqostim/cekirdek/v61/index.html` dosyasını verir. Parola Vercel ortam değişkeni `PLATFORM_PAROLA` ile değiştirilebilir.
Derleme: `python3 iqostim/cekirdek/v61/build.py`.
