# iqfounder (eski adı IQOstim)

OSB / sanayi bölgesi kurulum platformu. Kaynak `iqostim/` altında:

- `cekirdek/` platform sürümleri (güncel: `v61/`, `/platform` adresinde parola kapısının arkasında sunulur)
- `yan-yana/` V101: özel sektör ve bakanlık akışını yan yana gösteren çalışma ekranı (`/platform/yan-yana`, aynı parola kapısı, platform menüsünden açılır; derleme `python3 iqostim/yan-yana/gen3.py`)
- `site-v2/` tanıtım sitesi
- `mimari/` mimari ve adım katalogları
- `kaynaklar/` mevzuat (TR: `mevzuat/`, UZ: `mevzuat-uz/`) ve ülke profilleri
- `rapor/`, `logo/`, `ekran/`


Varsayılan ülke profili Özbekistan'dır; Türkiye yalnız yöneticide "Ülke uyarlaması" ekranında referans olarak durur.
Yayın (Vercel): açılış sayfası `public/` (tanıtım sitesi, `iqostim/site-v2/` kopyası). `/platform` isteğini `api/platform.js` karşılar: parola doğruysa `iqostim/cekirdek/v61/index.html` dosyasını verir. Parola Vercel ortam değişkeni `PLATFORM_PAROLA` ile değiştirilebilir.
Derleme: `python3 iqostim/cekirdek/v61/build.py`.
