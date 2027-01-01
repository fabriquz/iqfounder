/* ---------- Devlet sistemleri (fabriq 2027-01-02) ----------
   Bakanlığın ilk sorusu: "bizim sistemlerimizle çakışıyor mu?" Cevap: çakışmaz, bağlanır.
   Başvurusu bir devlet sisteminde yapılan adımda o sistem yazılır: başvuru orada yapılır, sonuç belgesi platforma kaydedilir.
   Yalnız kaynağı bulunan eşleşme yazılır; kaynağı zayıf olan teyit bekliyor işaretlidir. Kaynak listesi: iqostim/ekran/shaffof-sanoat/kaynaklar.md */
const DEVSIS_AD={
  sq:{ad:'Shaffof qurilish',ne:'İnşaat bakanlığının sistemi: ekspertiza, izin, kabul'},
  my:{ad:'my.gov.uz',ne:'Devlet hizmetleri portalı (YIDXP)'},
  ea:{ad:'E-auksion',ne:'Arazi ve parsel elektronik açık artırması'},
  iv:{ad:'invest.gov.uz',ne:'Yatırımcı portalı: boş parsel ve altyapı bilgisi'}};
const DEVSIS={UZD:{
  D13:[['sq','Şehircilik belgelerinin ekspertizası Shaffof qurilish üzerinden yürür; PF-104 (04.06.2026) Ek-1 m.3 ekspertiza.mc.uz entegrasyonu']],
  D14:[['my','Şebeke bağlantısı Davlat xizmatlari markazi veya YIDXP üzerinden: VMQ-256; PF-104 m.4(a): 01.07.2026’dan tek başvuru, tek ödeme']],
  F1:[['sq','Devlet programlarında genel tasarım ve yapım yüklenicisi 2023’ten beri Shaffof qurilish’te elektronik ihaleyle seçilir (2022 Cumhurbaşkanı kararı, spot.uz 18.11.2022); karar numarası teyit bekliyor',1]],
  F5:[['sq','Yapım ve işletme izinleri 01.05.2025’ten Shaffof qurilish’te çevrim içi; Şehircilik Kanunu m.31, m.32']],
  F6:[['sq','Kabul işlemleri Shaffof qurilish’te sayısallaştırılıyor (2025–2027 altyapı kararı); devlet kabul komisyonunun sistemdeki yeri teyit bekliyor',1]],
  G4:[['sq','İşletme izni ve teslim-kabul Shaffof qurilish’te çevrim içi (01.05.2025’ten); Şehircilik Kanunu m.32']],
  G7:[['ea','Sanayi bölgesi arazisini direksiya online açık artırmaya çıkarır: PF-41 m.4(v), m.4(d)'],['iv','Boş parsel ve şebeke bağlantı imkânı invest.gov.uz’de ilan edilir: PF-22 (16.02.2026) 2-ilova m.5, m.6']],
  G8:[['my','SEZ’e yatırım projesi yerleştirme başvurusu my.gov.uz (YIDXP) üzerinden direksiyaya yapılır, 12 iş günü']]
}};
const dsListe=a=>((DEVSIS[SABLON.pid]||{})[a.id])||[];
function dsChip(a){ const L=dsListe(a); if(!L.length) return '';
  return `<span class="dvs-c" title="Başvuru devlet sisteminde yapılır: ${esc(L.map(x=>DEVSIS_AD[x[0]].ad).join(', '))}">${ic('window')}${esc(L.map(x=>DEVSIS_AD[x[0]].ad).join(' · '))}</span>`; }
function dsSatir(a){ const L=dsListe(a); if(!L.length) return ''; /* içler kapalı kuralı: tek satır, basınca açılır */
  return kutu('dvs-'+a.id,'window',`Başvuru devlet sisteminde<small>${esc(L.map(x=>DEVSIS_AD[x[0]].ad).join(' · '))}</small>`,'',`<div class="dvs-s"><span>Platform başvuruyu tekrar etmez: başvuru orada yapılır, sonuç belgesi bu adıma kaydedilir.</span>
    <ul>${L.map(([k,d,t])=>`<li><em>${esc(DEVSIS_AD[k].ad)}</em><small>${esc(DEVSIS_AD[k].ne)}</small><p>${esc(d)}${t?' '+gvTeyit():''}</p></li>`).join('')}</ul></div>`,false,'in dvs-k'); }
