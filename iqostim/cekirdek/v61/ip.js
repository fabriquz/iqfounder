/* ---------- IQPark kalıbı (deneme, 2026-12-31) ----------
   IQFounder içeriği IQPark'ın ekran düzeninde: rol seçerek giriş, solda kurucunun kendi işleri (sol menü),
   üstte bölgeye dönük kurulum işleri (A–G numaralı şerit, her başlık açılınca adımları), Ana sayfa = kurulumun kompakt özeti.
   Veri, adım, kapı ve kartlar değişmez; yalnız kabuk ve görünüm değişir. */
Object.assign(IC,{
  bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  chart:'M3 3v18h18M7 15l4-4 3 3 5-6',
  gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  flask:'M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3',
  route:'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 15V9a4 4 0 0 1 4-4h4M18 9v6a4 4 0 0 1-4 4h-4',
  folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'
});
// Yeni kabuğun metinleri: [Özbekçe, Rusça, İngilizce]
/* İki işli giriş ve İşlerim (2027-01-02) */
Object.assign(DIL,{
 'Kıta':['Qit’a','Континент','Continent'],'Asya':['Osiyo','Азия','Asia'],'Avrupa':['Yevropa','Европа','Europe'],'Orta Doğu':['Yaqin Sharq','Ближний Восток','Middle East'],'Afrika':['Afrika','Африка','Africa'],
 'Bakanlık ve hokimlik':['Vazirlik va hokimlik','Министерство и хокимият','Ministry and hokimiyat'],'Hokimlik':['Hokimlik','Хокимият','Hokimiyat'],'Vilayetinizi seçin':['Viloyatingizni tanlang','Выберите вашу область','Select your region'],
 'Bütün bölgeleri tek ekrandan izler ve mühürler':['Barcha zonalarni bitta ekrandan kuzatadi va muhrlaydi','Следит за всеми зонами на одном экране и заверяет печатью','Monitors and seals all zones from one screen'],
 'Bakanlık girişi':['Vazirlik kirishi','Вход министерства','Ministry sign-in'],
 'Kurulmuş bölge':['Tashkil etilgan zona','Созданная зона','Established zone'],'Evrakını dijital arşive alır':['Hujjatlarini raqamli arxivga oladi','Переносит документы в цифровой архив','Moves its documents into the digital archive'],
 'Bölgenizi seçin':['Zonangizni tanlang','Выберите вашу зону','Select your zone'],'Biriminizi seçin':['Bo‘limingizni tanlang','Выберите ваш отдел','Select your unit'],
 'Dijitalleştirme birimi':['Raqamlashtirish bo‘limi','Отдел оцифровки','Digitalisation unit'],'Kurulum birimi':['Tashkil etish bo‘limi','Отдел создания','Setup unit'],
 'Yeni bölge':['Yangi zona','Новая зона','New zone'],'Adım adım kurar':['Bosqichma-bosqich tashkil etadi','Создаёт шаг за шагом','Sets it up step by step'],
 'Kararlar ve onaylar':['Qarorlar va tasdiqlar','Решения и утверждения','Decisions and approvals'],'Atanan işler':['Biriktirilgan ishlar','Назначенные задачи','Assigned tasks'],
 'Örnek kurulum: parola sormadan girersiniz.':['Namunaviy tashkil etish: parolsiz kirasiz.','Пример: вход без пароля.','Sample setup: you sign in without a password.'],
 'Evrak toplama':['Hujjat yig‘ish','Сбор документов','Document collection'],'Tarama ve kayıt':['Skanerlash va qayd','Сканирование и регистрация','Scanning and registration'],'Mevzuat dayanağı':['Huquqiy asos','Правовое основание','Legal basis'],'Teyit':['Tekshirish','Сверка','Verification'],
 'Henüz kurulmuş bölge eklenmedi':['Hali tashkil etilgan zona qo‘shilmagan','Созданные зоны ещё не добавлены','No established zone added yet'],'Bakanlık girişinden bölge ekle':['Vazirlik kirishidan zona qo‘shish','Добавить зону через вход министерства','Add a zone from the ministry sign-in'],
 'sıra sizde':['navbat sizda','ваша очередь','your turn'],'Sıra sizde':['Navbat sizda','Ваша очередь','Your turn'],'sırada bekleyen':['navbatda turgan','в очереди','in queue'],'Sırada bekleyen':['Navbatda turgan','В очереди','In queue'],'biten':['tugagan','завершено','done'],
 'Şu an açık işiniz yok. Önünüzdeki iş bitince burada en üstte çıkar.':['Hozir ochiq ishingiz yo‘q. Oldingizdagi ish tugagach, bu yerda eng yuqorida chiqadi.','Сейчас открытых задач нет. Когда завершится предыдущая работа, ваша появится здесь первой.','You have no open task now. When the work before yours is done, it appears here at the top.'],
 'Bitince açılır':['Tugagach ochiladi','Откроется после завершения','Opens when this is done'],'Sürüyor':['Jarayonda','В работе','In progress'],'Geri gönderildi':['Qaytarildi','Возвращено','Sent back'],'Kurucu imzasında':['Ta’sischi imzosida','На подписи у учредителя','With the founder for signature'],'Kurucu yönetiminde':['Ta’sischi boshqaruvida','У управления учредителя','With the founder'],'Kurucu onayında':['Ta’sischi tasdig‘ida','На утверждении учредителя','With the founder for approval'],'Onayınızı bekliyor':['Tasdig‘ingizni kutmoqda','Ждёт вашего утверждения','Awaiting your approval'],
 'Size düşen kurulum adımı yok':['Sizga tegishli qadam yo‘q','Для вас нет шагов создания','No setup step assigned to you'],'Daha az göster':['Kamroq ko‘rsatish','Показать меньше','Show less'],
});
Object.assign(DIL,{
 'Onayınızda':['Tasdig‘ingizda','У вас на утверждении','Awaiting you'],'Süren':['Jarayonda','В работе','In progress'],'Onay noktası':['Tasdiq nuqtasi','Точка утверждения','Approval point'],
 'Kurulum yönetim sistemi':['Tashkil etishni boshqarish tizimi','Система управления созданием зоны','Setup management system'],
 'Kurucu yönetimi':['Ta’sischi boshqaruvi','Управление учредителя','Founder management'],
 'Görünümler':['Ko‘rinishlar','Виды','Views'],'Kayıtlar':['Qaydlar','Записи','Records'],'Finans ve İK':['Moliya va kadrlar','Финансы и кадры','Finance and HR'],
 'Simülasyon alanı':['Simulyatsiya maydoni','Зона симуляции','Simulation area'],'Canlı akış':['Jonli oqim','Живой поток','Live flow'],
 'Özbekistan':['O‘zbekiston','Узбекистан','Uzbekistan'],'Bildirimler':['Bildirishnomalar','Уведомления','Notifications'],
 'Kurulum yönetimi':['Tashkil etish boshqaruvi','Управление созданием','Setup management'],
 'Başlık sayfası':['Qism sahifasi','Страница раздела','Section page'],'kapı':['tasdiq nuqtasi','точка утверждения','approval point'],'şimdi':['hozir','сейчас','now'],
 'Kurulan bölgenin nabzı':['Qurilayotgan hudud pulsi','Пульс создаваемой зоны','Pulse of the zone being built'],
 'Onayınızı bekleyenler':['Tasdig‘ingizni kutayotganlar','Ждут вашего утверждения','Awaiting your approval'],
 'Dikkat gerektirenler':['E’tibor talab qiladiganlar','Требуют внимания','Need attention'],
 'Başlanabilir':['Boshlash mumkin','Можно начать','Ready to start'],'Sırada':['Navbatda','В очереди','Queued'],
 'geçilen kapı':['o‘tilgan tasdiq nuqtasi','пройдено точек утверждения','approval points passed'],'Sıradaki iş':['Navbatdagi ish','Следующая задача','Next task'],
 'Adımı aç':['Qadamni ochish','Открыть шаг','Open step'],'Aşamalar':['Qismlar bo‘yicha','По разделам','By section'],
 'Kurulum sayıları':['Tashkil etish ko‘rsatkichlari','Показатели создания','Setup figures'],
 'Tamamlanan adım':['Bajarilgan qadam','Выполнено шагов','Steps done'],'Süren adım':['Jarayondagi qadam','Шагов в работе','Steps in progress'],
 'Onay bekleyen adım':['Tasdiq kutayotgan qadam','Шагов на утверждении','Steps awaiting approval'],'Başlanabilir adım':['Boshlash mumkin bo‘lgan qadam','Шагов можно начать','Steps ready to start'],
 'Geçilen kapı':['O‘tilgan tasdiq nuqtasi','Пройдено точек утверждения','Approval points passed'],'Açık risk':['Ochiq xavf','Открытые риски','Open risks'],
 'Sanayi bölgesi':['Sanoat zonasi','Промышленная зона','Industrial zone'],'şimdi burada':['hozir shu yerda','сейчас здесь','now here'],
 'adım':['qadam','шагов','steps'],'adım tamam':['qadam bajarildi','шагов выполнено','steps done'],
 'Kim olarak giriyorsunuz?':['Kim sifatida kirasiz?','Кем вы входите?','Who are you signing in as?'],
 'Görevinizi seçin; yalnız size ait ekranlar açılır.':['Lavozimingizni tanlang; faqat sizga tegishli ekranlar ochiladi.','Выберите должность; откроются только ваши экраны.','Choose your role; only your screens will open.'],
 'Kurucu heyet ve kurucu firmanın yönetimi: kararlar, onaylar ve kapılar':['Ta’sischilar kengashi va ta’sischi kompaniya boshqaruvi: qarorlar, tasdiqlar va tasdiq nuqtalari','Учредительный совет и руководство компании-учредителя: решения, утверждения и точки утверждения','Founding board and founder company management: decisions, approvals and approval points'],
 'Kurulumu yürüten birimler: hukuk, mali, arazi, planlama, harita, fen işleri, satış':['Tashkil etishni olib boruvchi bo‘limlar: huquq, moliya, yer, rejalashtirish, xarita, texnik ishlar, sotuv','Отделы, ведущие создание: право, финансы, земля, планирование, картография, технические работы, продажи','Units running the setup: legal, finance, land, planning, mapping, engineering, sales'],
 'Danışman ve okuyucu':['Maslahatchi va kuzatuvchi','Консультант и наблюдатель','Consultant and viewer'],
 'Atanan işi yapan danışman ve kurulumu izleyen ortak temsilcisi':['Biriktirilgan ishni bajaruvchi maslahatchi va jarayonni kuzatuvchi sherik vakili','Консультант по назначенной работе и представитель партнёра, наблюдающий за созданием','The consultant doing assigned work and the partner representative following the setup'],
 'Öteki kişiler':['Boshqa xodimlar','Другие сотрудники','Other people'],
 'Sanayi bölgesi dijital kurulum platformu':['Sanoat zonasini raqamli tashkil etish platformasi','Цифровая платформа создания промышленных зон','Digital industrial zone setup platform'],
 'Yeni bölgeyi adım adım kurar, mevcut bölgeyi dijital arşive alır':['Yangi zonani bosqichma-bosqich tashkil etadi, mavjud zonani raqamli arxivga oladi','Шаг за шагом создаёт новую зону, действующую переносит в цифровой архив','Builds a new zone step by step, brings an existing zone into the digital archive'],
 'Dünya küresi: ülkeye basınca o ülke seçilir':['Yer shari: mamlakatni bossangiz, u tanlanadi','Глобус: нажмите на страну, чтобы выбрать её','Globe: click a country to select it'],
 'Seçili ülke':['Tanlangan mamlakat','Выбранная страна','Selected country'],'Kuruluma hazır ülkeler':['Tashkil etishga tayyor mamlakatlar','Страны, готовые к созданию','Countries ready for setup'],'Diğer ülkeler':['Boshqa mamlakatlar','Другие страны','Other countries'],
 'Sanayi bölgesi kurulum sistemi':['Sanoat zonasini tashkil etish tizimi','Система создания промышленной зоны','Industrial zone setup system'],
 'Kurulum adımları, kapılar ve evrak tek platformda':['Tashkil etish qadamlari, tasdiq nuqtalari va hujjatlar bitta platformada','Шаги создания, точки утверждения и документы на одной платформе','Setup steps, approval points and documents on one platform'],
 'Kurucu ve birimlerin işleri tek ekranda':['Ta’sischi va bo‘limlar ishlari bitta ekranda','Дела учредителя и отделов на одном экране','The founder’s and units’ work on one screen'],
 'Kurulum dosyası ve mevzuat dayanağı her an hazır':['Tashkil etish yig‘majildi va huquqiy asos doim tayyor','Дело о создании и правовая основа всегда под рукой','Setup dossier and legal basis always ready'],
 'Örnek kurulum · Özbekistan':['Namunaviy tashkil etish · O‘zbekiston','Пример создания · Узбекистан','Sample setup · Uzbekistan'],
 'Kapalı devre kurulum platformu':['Yopiq tashkil etish platformasi','Закрытая платформа создания','Closed setup platform'],
 'Örnek kurulum: renkli isme tıklayınca parola sormadan o kişi olarak girersiniz.':['Namunaviy tashkil etish: rangli ismni bossangiz, parolsiz shu xodim sifatida kirasiz.','Пример: нажмите на цветное имя, чтобы войти этим сотрудником без пароля.','Sample setup: click a coloured name to sign in as that person without a password.'],
 'Oturumu kapat':['Seansni yopish','Завершить сеанс','Sign out'],'Rol seçimine dön':['Lavozim tanloviga qaytish','Вернуться к выбору роли','Back to role choice'],
 'Sürüm V101':['V101 versiya','Версия V101','Version V101'],
 'Kurulum aşamaları ağı':['Tashkil etish qismlari tarmog‘i','Сеть разделов создания','Network of setup sections'],
 'Kurucu yapı ve tüzel kişilik':['Ta’sischilar tuzilmasi va yuridik shaxs','Структура учредителей и юрлицо','Founder structure and legal entity'],
 'Ortak temsilcisi':['Sherik vakili','Представитель партнёра','Partner representative'],
 'Kurucu heyet üyesi (hokimlik temsilcisi)':['Ta’sischilar kengashi a’zosi (hokimlik vakili)','Член учредительного совета (представитель хокимията)','Founding board member (hokimiyat representative)'],
 'Direksiya direktörü':['Direksiya direktori','Директор дирекции','Directorate director'],
 'MIIT temsilcisi':['MIIT vakili','Представитель МИИТ','MIIT representative'],
 'Arazi ve kadastro uzmanı':['Yer va kadastr mutaxassisi','Специалист по земле и кадастру','Land and cadastre specialist']
});
const IPS=['pano','ana','akis']; // sekmeli üç ekran
let IPLOGO='';
const ipLogo=()=>IPLOGO||(IPLOGO=(document.querySelector('.top .logo')||{}).innerHTML||'IQFounder');
function ipGirdi(){ try{ return sessionStorage.getItem('ip-gir')==='1'; }catch(e){ return true; } }
/* Sıra (fabriq 2027-01-01): site → platforma gir → giriş (1 Ülke, 2 Kim) → bakanlık ana sayfası ya da bölge. Platform her açılışta girişle başlar;
   yalnız platformun kendi yenilemeleri (bölge değiştirme, ülke seçimi, ülke uyarlaması) girişi atlar: onlar önce 'ip-ic' bırakır. */
/* Geri zinciri (fabriq 2027-01-01 "geriye basınca siteyi açıyor"): giriş ekranı tarayıcı geçmişinde kendi yerini alır (#giris).
   Girişte seçilen ekran onun üstüne eklenir; Geri: bölge → Bakanlık ana sayfası → giriş → site. */
function ipGecmisGiris(){ try{ history.replaceState({iq:'giris'},'','#giris'); history.pushState({iq:1},'','#giris'); }catch(e){} gYol.length=0; gSon=null; }
function ipCikis(){ try{ sessionStorage.removeItem('ip-gir'); }catch(e){} ui.sheet=null; gYol.length=0; gSon=null; if(typeof bknKapa==='function') bknKapa(); if(typeof arsKapa==='function') arsKapa(); ciz(); window.scrollTo(0,0); }
function ipIcYenile(){ try{ sessionStorage.setItem('ip-ic','1'); }catch(e){} }
try{ if(sessionStorage.getItem('ip-ic')!=='1') sessionStorage.removeItem('ip-gir'); sessionStorage.removeItem('ip-ic'); }catch(e){}
function ipSayi(){
  const A=SABLON.adimlar, K=SABLON.kapilar, g={tamam:0,devam:0,onay:0,acik:0,kilit:0,gerekmez:0};
  A.forEach(a=>{ const x=DGRUP[akD({id:a.id,a})]||'kilit'; g[x]=(g[x]||0)+1; });
  return {ab:A.filter(a=>bitti(a.id)).length, am:A.length, kb:K.filter(k=>bitti(k.id)).length, km:K.length, g};
}
const ipHs=h=>{ const ad=h.it.filter(z=>z.a), b=ad.filter(z=>bitti(z.id)).length; return [b,ad.length]; };
function ipSimdi(){ const L=gorSira(); return L[gorSimdi(L)]; }
const ipDurumR={tamam:'t',gerekmez:'t',devam:'d',onay:'o',acik:'a',kilit:'k'};

/* Sol menü: kurucunun kendi işleri
   Temizlik turu (fabriq 2027-01-01 "hepsini yap"): 21 sayfa → 14. Yol haritası Ana sayfada (onay noktaları kutusu),
   heyet tek sayfa, kullanıcılar Kadro'da, Kurulum dosyası Evrak'ta, Konsept proje D7 adımında, demirbaş Finans'ta,
   Ülke uyarlaması ve IQIndustry bağlantısı menüde yok (yönetici aracı, adresle açılır). Eski adresler uyari.js yonlen'de.
   Yetki: her kişi yalnız kendi ekranlarını görür (ipGrupIzin); izinli() aynı tabloyu kullanır. */
function ipGrupIzin(u){
  if(onaylar(u)||['Kurucu heyet','Şirket YK'].includes(u.rol)) return {kh:1,dr:1,fn:1,ikg:1,ky:1};
  if(u.rol==='Bakanlık') return {kh:1,dr:1,ky:1}; /* bakanlık bölgeyi izler; şirketin banka, kadro, muhasebe kaydını görmez */
  if(u.rol==='Salt okur') return {ky:1};
  const b=u.birimler||[], o={ky:1};
  if(b.some(x=>['Mali','Muhasebe'].includes(x))) o.fn=1;
  if(b.includes('İK')) o.ikg=1;
  return o; }
function sayfaGrup(sy){ return {heyet:'kh',kararlar:'kh',firma:'dr',birimler:'dr',kullanicilar:'ikg',butce:'fn',kasa:'fn',muhasebe:'fn',araclar:'fn',ik:'ikg',evrak:'ky',dosya:'ky',kayit:'ky',arazi:'ky',konsept:'ky'}[sy]||null; }
function ipSide(){
  const sy=ui.sayfa, u=ben(), n=isler(u).n, G=ipGrupIzin(u);
  const nav=(id,ik,t,c='')=>`<button class="ip-ni ${sy===id?'on':''}" data-act="sayfa" data-id="${id}">${ic(ik)}<span class="t">${t}</span>${c}</button>`;
  const say1=(v,cl='')=>v?`<span class="ip-bd ${cl}">${v}</span>`:'';
  const grup=(gid,ik,t,ic2,ici)=>{ const ids=ici.map(x=>x[0]), ac=ui.kutu['ip-'+gid]!==undefined?ui.kutu['ip-'+gid]:ids.includes(sy);
    return `<button class="ip-ni ip-gr ${ids.includes(sy)&&!ac?'on':''}" data-act="kutu" data-id="ip-${gid}" data-v="${ac?1:0}" aria-expanded="${ac}">${ic(ik)}<span class="t">${t}</span>${ic2||''}<span class="ip-cv ${ac?'ac':''}">${ic('chev')}</span></button>`
      +(ac?`<div class="ip-sub">${ici.map(x=>nav(...x)).join('')}</div>`:''); };
  const ust=`<div class="ip-lg" aria-label="IQFounder"><span class="ip-pl">${ipLogo()}</span><small>Kurulum yönetim sistemi</small></div>`;
  const kc=h=>`<fieldset class="ip-fs ip-fs-k"><legend>Kurucu yönetimi</legend>${h}</fieldset>`; /* sol menünün tamamı kurucu yönetimi */
  if(u.dj) return ust+`<fieldset class="ip-fs ip-fs-k"><legend>Dijital arşiv</legend><div class="ip-nv"><button class="ip-ni" data-ar="ac">${ic('undo')}<span class="t">İşlerime dön</span></button>${nav('dosya','folder','Kurulum dosyası')}</div></fieldset>`;
  if(u.rol==='Danışman') return ust+kc(`<div class="ip-nv">${nav('islerim','brief','İşlerim',say1(n))}</div>`);
  const orta=[
    G.kh?nav('heyet','users',HEYAD(),`<span class="ip-c">${heyetAdim().filter(a=>bitti(a.id)).length}/${heyetAdim().length}</span>`):'',
    G.dr?grup('dr','building',DIRAD(),'',[['firma','building','Firma bilgisi'],['birimler','sitemap','Birimler',`<span class="ip-c">${birimListe().length}</span>`]]):'',
    G.fn?grup('fn','wallet','Finans ve muhasebe','',[['butce','wallet','Bütçe ve harcamalar'],['kasa','bank','Banka ve hareketler'],['muhasebe','book','Muhasebe',say1(mhEksikSay(),'r')],['araclar','truck','Araçlar ve demirbaş']]):'',
    G.ikg?nav('ik','idcard','İnsan kaynakları'):''].join('');
  const alt=`<fieldset class="ip-fs ip-fs-d"><legend>Deneme</legend>${nav('sim','flask','Simülasyon alanı')}${onaylar(u)?nav('deneme','undo','Sıfırlama'):''}</fieldset>`;
  return ust+kc(`<div class="ip-nv">`
    +(isliBirim(u)&&SABLON.adimlar.some(a=>yurutur(u,a))?nav('islerim','brief','İşlerim',say1(n)):'')+nav('pano','home','Ana sayfa')
    +(orta?'<hr>'+orta:'')
    +'<hr>'
    +grup('ky','folder','Kayıtlar','',[['evrak','file','Evrak ve kurulum dosyası'],['kayit','list','Kayıt'],['arazi','map','Parseller']])
    +`</div><div class="ip-alt">${alt}</div>`);
}

/* Üst çubuk: yer, bildirim, dil, kişi */
function ipUst(){
  const u=ben(), c=$('#crumb'), y=gYol[gYol.length-1], sy=ui.sayfa, hid=sy.startsWith('hat-')?sy.slice(4).toUpperCase():null;
  const ad=hid?`${hid} · ${(akHatlar().find(h=>h.id===hid)||{}).kisa||''}`:(SAYAD[sy]||sy);
  /* Üst çubukta tek satır: Geri · Kurulum yönetimi A–G · bildirim · dil · kişi (sayfa adı yalnız şerit yoksa) */
  const sr=ipSerit();
  const gb=y?`<button class="ip-geri" data-act="geri" title="Geri: ${esc(yerAd(y))}" aria-label="Geri: ${esc(yerAd(y))}">${ic('undo')}</button>`:'';
  if(c) c.innerHTML=(u.rol==='Bakanlık'?bknKirinti():bknBu().tip==='dijital'&&!isliBirim(u)&&!u.dj?`<button class="bk-kir" data-ar="ac" title="Bölgenin dijital arşivi">${ic('folder')}Dijital arşiv</button>`:'')+gb+(sr?'':`<strong>${esc(ad)}</strong>`); /* bakanlık kırıntısı yalnız Bakanlık rolüne (temizlik 9, 43) */ /* A–G şeridi üst çubuğun bir altında (#ipust) */
  const iu=$('#ipust'); if(iu) iu.innerHTML=sr+ipSekme();
  document.documentElement.classList.toggle('ip-srt',!!sr); /* şerit varsa logo hücresi üst bandın tam yüksekliğinde */
  /* Asistan üst çubuktan kalktı: sağ altta küçük yuvarlak düğme */
  const as=$('#btn-asistan'); if(as) as.hidden=true; /* Asistan kalktı (temizlik 14): sorduğu sorular adımın Ayrıntılar kutusunda; düğme DOM'da gizli durur (ciz ona yazıyor) */
  const dl=$('#btn-dil'); if(dl) dl.title='Dil değiştir';
  const w=$('#who'); if(w){ w.innerHTML=`${avatar(u,30,true)}<span class="ip-wn"><b>${esc(u.dj?u.ad:u.ad.split(' ')[0])}</b><small>${esc(u.rol)}</small></span>${ic('chev')}`; w.title=`${u.ad} · ${u.rol}`; }
}

/* Üst şerit: bölgeye dönük kurulum işleri, A–G */
function ipSerit(){
  if(ben().rol==='Danışman'||ben().dj) return '';
  const H=akHatlar(), sy=ui.sayfa, hon=sy.startsWith('hat-')?sy.slice(4).toUpperCase():null, si=ipSimdi();
  const dd=h=>{ const [b,m]=ipHs(h);
    return `<div class="ip-dd" role="menu"><header class="ip-ddg" data-act="ipgit" data-id="${h.id}" role="link" title="${esc(h.ad)} sayfasını aç"><span class="ip-ddh" style="--hc:${h.c}">${h.id}</span><div><b>${esc(h.ad)}</b><small>${b}/${m} adım tamam</small></div>${ic('chev')}</header>
      <div class="ip-ddl">${h.it.filter(z=>z.a).map(z=>{ const g=DGRUP[akD(z)]||'kilit', n=z.a, sm=si&&(si.z.id===z.id||(si.z.k&&si.z.k.sonra===z.id));
        return `<button class="ip-ddi s-${ipDurumR[g]||'k'} ${sm?'simdi':''}" data-act="ipadim" data-id="${z.id}" role="menuitem"><i></i><span class="id">${z.id}</span><span class="ad">${esc(n.ad)}${kapiAdim(z.id).map(muhur).join('')}</span>${sm?'<em>şimdi</em>':''}</button>`; }).join('')}</div></div>`; };
  return `<fieldset class="ip-ak ip-fs"><legend>Kurulum yönetimi</legend>
    <div class="ip-aks">${H.map((h,i)=>{ const [b,m]=ipHs(h), p=m?Math.round(b*100/m):0, ac=ui.ipAc===h.id;
      return `${i?`<span class="ip-ok">${ic('chev')}</span>`:''}<div class="ip-akw"><button class="ip-akb ${hon===h.id?'on':''} ${si&&si.h.id===h.id?'simdi':''} ${m&&b===m?'bt':''} " data-act="ipgit" data-id="${h.id}" title="${esc(h.ad)} · ${b}/${m}"><span class="ip-akn" style="--p:${p};--hc:${h.c}">${h.id}</span><span class="ip-akl">${esc(h.kisa)}</span></button></div>`; /* hapçığa basınca doğrudan aşama sayfası; açılır liste kalktı */ }).join('')}</div></fieldset>`; /* başlık üstte ortada, çerçeve aşamaları kapsar */
}
function ipSekme(){ return ''; } // Dijital ve Saat görünümü sekmeleri tamamen kalktı (fabriq 2026-12-31; kod temizlik turu 46)

/* Ana sayfa: aşama ağı (ipAg), sayılar, sıradaki iş */
function ipAg(){
  const H=akHatlar(), si=ipSimdi(), say=ipSayi(), W=760, Hh=600, cx=380, cy=300, rx=268, ry=220;
  const pt=(a,r1,r2)=>[cx+Math.cos(a)*r1, cy+Math.sin(a)*r2];
  const N=H.map((h,i)=>{ const a=-Math.PI/2+i*2*Math.PI/H.length, [x,y]=pt(a,rx,ry); return {h,a,x,y}; });
  const yay=(x,y,r,p)=>{ const L=2*Math.PI*r; return `<circle cx="${x}" cy="${y}" r="${r}" class="ip-yb"/><circle cx="${x}" cy="${y}" r="${r}" class="ip-yv" stroke-dasharray="${(L*p).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 ${x} ${y})"/>`; };
  // A–G halkası: her adım bir dilim, dilim adımın durum renginde (iğnelerle aynı renkler)
  const dilim=(x,y,r,it)=>{ const k=it.length; if(!k) return ''; const bos=k>1?.09:0;
    return `<circle cx="${x}" cy="${y}" r="${r}" class="ip-yb"/>`+it.map((z,j)=>{ const a1=-Math.PI/2+j*2*Math.PI/k+bos/2, a2=-Math.PI/2+(j+1)*2*Math.PI/k-bos/2, g=ipDurumR[DGRUP[akD(z)]||'kilit']||'k';
      const P=a=>`${(x+Math.cos(a)*r).toFixed(1)} ${(y+Math.sin(a)*r).toFixed(1)}`;
      return k===1?`<circle cx="${x}" cy="${y}" r="${r}" class="ip-sd s-${g}"/>`:`<path d="M${P(a1)} A${r} ${r} 0 ${a2-a1>Math.PI?1:0} 1 ${P(a2)}" class="ip-sd s-${g}"/>`; }).join(''); };
  let s=`<svg class="ip-agv" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Kurulum aşamaları ağı"><defs>
    <radialGradient id="ipgl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff9a52" stop-opacity=".32"/><stop offset=".55" stop-color="#ff9a52" stop-opacity=".07"/><stop offset="1" stop-color="#ff9a52" stop-opacity="0"/></radialGradient>
    <radialGradient id="ipgn" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx+70}" ry="${ry+52}" class="ip-or"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="ip-or"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.55}" ry="${ry*.55}" class="ip-or"/>
    <ellipse cx="${cx}" cy="${cy}" rx="250" ry="200" fill="url(#ipgl)"/>`;
  // sıra halkası A→B→…→G
  s+=N.slice(1).map((n,i)=>{ const o=N[i], g=akDurum(o.h); return `<line x1="${o.x}" y1="${o.y}" x2="${n.x}" y2="${n.y}" class="ip-sh ${g==='tamam'?'t':''}"/>`; }).join('');
  // merkezden aşamalara çizgiler, üstünde akan nokta
  s+=N.map((n,i)=>{ const g=akDurum(n.h); return `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" class="ip-ln g-${g}" style="--hc:${n.h.c}"/>`
    +(g==='kilit'?'':`<circle r="3.4" class="ip-ak-n" style="--hc:${n.h.c}"><animateMotion dur="${3.2+i*.35}s" repeatCount="indefinite" path="M${cx},${cy} L${n.x.toFixed(1)},${n.y.toFixed(1)}"/></circle>`); }).join('');
  // aşama düğümleri ve çevresinde adım noktaları
  s+=N.map(n=>{ const h=n.h, [b,m]=ipHs(h), g=akDurum(h), it=h.it.filter(z=>z.a), k=it.length, yay2=Math.min(2.3,.32*k), sim=si&&si.h.id===h.id;
    const dots=it.map((z,j)=>{ const aa=n.a+(k>1?(-yay2/2+yay2*j/(k-1)):0), r1=46, r2=r1+14+(j%2)*12, [x1,y1]=[n.x+Math.cos(aa)*r1,n.y+Math.sin(aa)*r1], [x2,y2]=[n.x+Math.cos(aa)*r2,n.y+Math.sin(aa)*r2], gd=DGRUP[akD(z)]||'kilit';
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="ip-dl s-${ipDurumR[gd]||'k'}"/><g class="ip-pin" data-act="ipdot" data-id="${z.id}" data-x="${(x2/W*100).toFixed(2)}" data-y="${(y2/Hh*100).toFixed(2)}" role="button" tabindex="0" aria-label="${z.id} · ${esc((z.a||z.k).ad)}"><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="11" class="ip-hit"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${z.k?4.6:3.6}" class="ip-dt s-${ipDurumR[gd]||'k'} ${z.k?'kp':''}" style="--hc:${h.c}"/></g>`; }).join('');
    // yazı merkeze dönük tarafta durur; adım noktaları dışarı açılır
    const sn=Math.sin(n.a), cs=Math.cos(n.a), dik=Math.abs(sn)>.55, lx=dik?n.x:n.x-cs*44, ly=dik?(sn<0?n.y+52:n.y-58):n.y-3, an=dik?'middle':(cs>0?'end':'start');
    return `<g class="ip-nd g-${g} ${sim?'simdi':''}" style="--hc:${h.c}" data-act="ipgit" data-id="${h.id}" role="button" tabindex="0" aria-label="${esc(h.ad)} · ${b}/${m}">${dots}
      ${sim?`<circle cx="${n.x}" cy="${n.y}" r="40" class="ip-pu"/>`:''}<circle cx="${n.x}" cy="${n.y}" r="36" fill="url(#ipgn)"/><circle cx="${n.x}" cy="${n.y}" r="29" class="ip-nb"/>${dilim(n.x,n.y,29,it)}
      <text x="${n.x}" y="${n.y+7}" class="ip-nh">${h.id}</text>
      <text x="${lx}" y="${ly}" class="ip-nl" text-anchor="${an}">${esc(tx(h.kisa))}</text><text x="${lx}" y="${ly+17}" class="ip-ns" text-anchor="${an}">${sim?tx('şimdi burada')+' · ':''}${b}/${m} ${tx('adım')}</text></g>`; }).join('');
  // merkez: kurulum göstergesi (fabriq 2026-12-31): saat gibi 60 çentik (her adım bir çentik), dolan halka, ucunda ibre, ortada yüzde
  const p=say.am?say.ab/say.am:0, R=58, yz=Math.round(p*100), uc=-Math.PI/2+p*2*Math.PI;
  const cen=Array.from({length:say.am},(_,i)=>{ const a=-Math.PI/2+(i+.5)*2*Math.PI/say.am, uzun=i%5===4, r1=R+10, r2=R+(uzun?19:15);
    return `<line x1="${(cx+Math.cos(a)*r1).toFixed(1)}" y1="${(cy+Math.sin(a)*r1).toFixed(1)}" x2="${(cx+Math.cos(a)*r2).toFixed(1)}" y2="${(cy+Math.sin(a)*r2).toFixed(1)}" class="ip-cn ${i<say.ab?'t':''} ${uzun?'u':''}"/>`; }).join('');
  s+=`<g class="ip-mz" role="img" aria-label="${tx('Kurulum')} %${yz} · ${say.ab}/${say.am} ${tx('adım tamam')}"><title>${tx('Sanayi bölgesi')} · ${say.ab}/${say.am} ${tx('adım tamam')}</title><circle cx="${cx}" cy="${cy}" r="${R+26}" fill="url(#ipgn)"/>${cen}<circle cx="${cx}" cy="${cy}" r="${R}" class="ip-nb m"/>${yay(cx,cy,R,p).replace(/ip-yv/,'ip-yv m')}
    <circle cx="${(cx+Math.cos(uc)*R).toFixed(1)}" cy="${(cy+Math.sin(uc)*R).toFixed(1)}" r="6" class="ip-ibu"/>
    <text x="${cx}" y="${cy-20}" class="ip-mk">${tx('Kurulum')}</text><text x="${cx}" y="${cy+11}" class="ip-my">%${yz}</text><text x="${cx}" y="${cy+30}" class="ip-ma">${say.ab}/${say.am} ${tx('adım')}</text></g>`;
  return s+'</svg>';
}
function ipGosterge(p,ad,alt,cl){ const r=52, L=Math.PI*1.5*r, v=(L*Math.max(0,Math.min(1,p))).toFixed(1);
  return `<div class="ip-gs ${cl||''}"><svg viewBox="0 0 140 120" aria-hidden="true"><g transform="rotate(135 70 66)"><circle cx="70" cy="66" r="${r}" class="ip-gb" stroke-dasharray="${L.toFixed(1)} 999"/><circle cx="70" cy="66" r="${r}" class="ip-gv" stroke-dasharray="${v} 999"/></g>
    ${Array.from({length:13},(_,i)=>{ const a=(135+i*270/12)*Math.PI/180; return `<line x1="${(70+Math.cos(a)*40).toFixed(1)}" y1="${(66+Math.sin(a)*40).toFixed(1)}" x2="${(70+Math.cos(a)*43).toFixed(1)}" y2="${(66+Math.sin(a)*43).toFixed(1)}" class="ip-gt"/>`; }).join('')}
    <text x="70" y="74" class="ip-gn">${ad[0]}</text></svg><b>${ad[1]}</b><small>${alt}</small></div>`; }
function ipPano(){
  // Ana sayfa (fabriq 2026-12-31): logo kartı, "nabız" başlığı, köşe süsleri ve tekrar eden göstergeler kalktı; tek satır sayılar + ağ + sıradaki iş.
  const u=ben(), o=isler(u), say=ipSayi(), H=akHatlar(), si=ipSimdi(), ra=rkAcik(), on=o.onay.length+o.kap.length;
  const sn=si&&(si.z.a||si.z.k), snH=si&&si.h, yz=say.am?Math.round(say.ab*100/say.am):0;
  // Sağ sütun (fabriq 2026-12-31): kompakt, sade, oval hapçıklar
  const kpi=[['gate',`${say.kb}/${say.km}`,'Onay',''],['clock',on,'Onayınızda',on?'ac':''],
    ['play',say.g.devam,'Süren',''],['unlock',say.g.acik,'Başlanabilir',''],['alert',ra,'Açık risk',ra?'rk':'']];
  const oac=!!ui.kutu['ip-onay'];
  const hp=`<div class="ip-hp">${kpi.map(([i,v,t,c])=>i==='gate'?`<button class="${c} ${oac?'on':''}" data-act="kutu" data-id="ip-onay" data-v="${oac?1:0}" title="Onay noktalarını aç"><i>${ic(i)}</i><b>${v}</b><span>${t}</span></button>`:`<div class="${c}" title="${t}"><i>${ic(i)}</i><b>${v}</b><span>${t}</span></div>`).join('')}</div>`;
  /* Yol haritası Ana sayfaya birleşti (temizlik 17, 21): sağdaki A–H listesi yerine onay noktaları kutusu, varsayılan kapalı */
  const HS=SABLON.hatlar.map(h=>h.id), K=SABLON.kapilar.slice().sort((a,b)=>(HS.indexOf(a.hat)-HS.indexOf(b.hat))||((a.hno||0)-(b.hno||0))), onk=`<div class="ip-asl ip-onk"><button class="ip-onh" data-act="kutu" data-id="ip-onay" data-v="${oac?1:0}" aria-expanded="${oac}">${ic('gate')}<b>Onay noktaları</b><span>${say.kb}/${say.km}</span><span class="ip-cv ${oac?'ac':''}">${ic('chev')}</span></button>${oac?`<div class="ip-onl">${K.map(k=>`<button class="s-${yhDurum(k.id)}" data-act="git" data-id="${k.id}" style="--hc:${hcol(k.hat)}"><span class="h">${k.hat}</span><span class="n"><b>${noKisa(k.id)}</b>${esc(k.ad)}</span><span class="d">${ic(bitti(k.id)?'check':'gate')}</span></button>`).join('')}</div>`:''}</div>`;
  return `<section class="ip-pn"><div class="ip-png"><div class="ip-ag"><div class="ip-agw">${ipAg()}</div><div class="ip-lj"><span class="s-t"><i></i>Tamam</span><span class="s-d"><i></i>Sürüyor</span><span class="s-o"><i></i>Onayda</span><span class="s-a"><i></i>Başlanabilir</span><span class="s-k"><i></i>Sırada</span><span class="ip-ljn">${ic('eye')}Noktaya basın: adım bilgisi açılır</span></div></div>
      <aside class="ip-yan">
        ${sn?`<div class="ip-nxw">${SH.asama(snH.id)}<button class="ip-nx" data-act="ipadim" data-id="${si.z.id}"><span class="ip-ddh" style="--hc:${snH.c}">${snH.id}</span><span class="t"><small>Sıradaki iş · ${AD[akD(si.z)]||''}</small><b>${si.z.id} · ${esc(sn.ad)}</b></span>${ic('chev')}</button></div>`:''}
        ${hp}
        ${onk}
      </aside></div></section>`;
}

/* Giriş (temizlik turu 1–8, 42; fabriq 2027-01-01): tek giriş. 1) Ülke, 2) Kim olarak giriyorsunuz?
   Bakanlık en üstte → bakanlık ana sayfası; kurucu ve birimler → kendi sıradaki işi; danışman → İşlerim.
   Ülke yalnız burada seçilir; içeride üst çubukta yalnız gösterilir. */
/* Yerel yönetim girişinde seçilebilen birimler: seçili ülkenin birinci kademe resmî idari birimlerinin hepsi (idari-birim.js; UZ 14, KZ 20, TR 81…).
   fabriq 2027-01-02: "şehirlerin isimleri bile sığmamış; açılır kapanır sıralı kutucuk" → tek sütun, alfabetik, ad tam görünür;
   liste altta tam sığarsa altta, sığmazsa ve üstte sığarsa üstte açılır; ikisine de sığmazsa (81 il gibi) geniş tarafta açılıp görünür kaydırma çubuğuyla kayar. Birim kutusu da aynı biçimde. */
function hokVil(){ return idariListe(); }
/* Kurulmuş bölge girişi: bakanlığın eklediği, kuruluma geçmemiş bölgeler; seçim bu bilgisayarda hatırlanır */
const DJ_BKEY=()=>'iq-dj-bolge-'+SABLON.pid;
function djBolgeler(){ return bknListe().filter(b=>b.tip==='dijital'&&b.ars!=='kuruluma'); }
function djBolge(){ const L=djBolgeler(); let id=''; try{ id=localStorage.getItem(DJ_BKEY())||''; }catch(e){} return L.find(b=>b.id===id)||(L.length===1?L[0]:null); }
function ipSecSheet(){
  const ne=ui.sheet, hok=ne==='hok', act={hok:'iphoksec',birim:'ipbirsec',djb:'ipdjb',djbir:'ipdjbir'}[ne], K=ORNEK.kisiler.find(x=>x.kap==='hokimlik');
  const kisiR=(k,r)=>`<button class="ul-r" data-act="ipgir" data-id="${k.id}">${avatar(k,22)}<span class="nm">${esc(r)}</span></button>`;
  const L=hok?hokVil().map(v=>`<button class="ul-r ${K&&K.vil===v?'on':''}" data-act="iphok" data-id="${esc(v)}" title="${esc(hokAd(v))}">${ic('building')}<span class="nm">${esc(v)}</span></button>`)
    :ne==='djb'?(()=>{ const s=djBolge(), B=djBolgeler().map(b=>({b,ad:bknDurum(b).ad})).sort((x,y)=>x.ad.localeCompare(y.ad,'tr')); return B.length?B.map(({b,ad})=>`<button class="ul-r ${s&&s.id===b.id?'on':''}" data-act="ipdjsec" data-id="${esc(b.id)}" title="${esc([b.tur,b.vilayet].filter(Boolean).join(' · '))}">${ic('building')}<span class="nm">${esc(ad)}</span></button>`)
      :[`<span class="ul-r gi-yk">Henüz kurulmuş bölge eklenmedi</span>`,`<button class="ul-r" data-act="ipdjekle">${ic('plus')}<span class="nm">Bakanlık girişinden bölge ekle</span></button>`]; })()
    :ne==='djbir'?ORNEK.dijital.map(k=>kisiR(k,tx(k.ad))) /* iş sırasıyla: topla, tara, dayanak, teyit */
    :ORNEK.kisiler.filter(k=>k.birimler.length&&k.id!=='yk').map(k=>({k,r:tx(k.rol)})).sort((x,y)=>x.r.localeCompare(y.r,'tr')).map(({k,r})=>kisiR(k,r));
  const b=[...document.querySelectorAll(`[data-act="${act}"]`)].find(x=>x.offsetParent), r=b?b.getBoundingClientRect():null, y=L.length*30+10;
  let st=ulkeYer(act);
  if(r){ const alt=innerHeight-r.bottom-14, ust=r.top-14, asagi=y<=alt?true:y<=ust?false:alt>=ust, /* altta sığarsa altta, yoksa üstte sığarsa üstte, ikisine de sığmazsa geniş tarafta kayar */ h=Math.min(y,asagi?alt:ust);
    st=`left:${Math.round(r.left)}px;min-width:${Math.round(r.width)}px;max-height:${Math.round(h)}px;${asagi?`top:${Math.round(r.bottom+6)}px`:`bottom:${Math.round(innerHeight-r.top+6)}px`}`; }
  return `<div class="ul-scr" data-act="kapat"></div><div class="ul-dd ip-dd2" role="listbox" aria-label="${hok?esc((idari()||{}).sec||'Seçin'):ne==='djb'?'Bölgenizi seçin':'Birim seç'}" style="${st}">${L.join('')}</div>`; }
function ipGiris(){
  /* fabriq 2027-01-02: "iki işi yapıyor platform: kurulmuş olanları dijitalleştiriyor, ikincisi yeni bölgeler için; bakanlık en üstte" ve
     "kurulmuş olanları dijitalleştiren birimler başkadır". Üstte kıta + ülke; altında devlet kartı (bakanlık ve yerel yönetim), onun altında iki iş yan yana.
     Seçilen kişi kendi ekranına girer (örnek kurulum, parola yok). */
  const K=ORNEK.kisiler, bir1=K.find(k=>k.rol==='Bakanlık'&&k.kap!=='hokimlik'), hok=K.find(k=>k.kap==='hokimlik'), yon=K.find(k=>k.id==='ka'), dan=K.find(k=>k.rol==='Danışman');
  const I=idari()||{}, yy=hokYY(), uzb=SABLON.pid==='UZD', db=djBolge();
  const kb=(act,id,res,k,t,sec,ek='')=>`<button class="ul-kb ip-sb ${sec?'':'git'}" data-act="${act}" ${id?`data-id="${id}"`:''} ${ek}>${res}<span><small>${k}</small><b>${t}</b></span>${ic('chev')}</button>`;
  const ust=`<div class="gi-c ust"><div class="gi-h">${SH.dj('bakanlik')}<span class="gi-t"><b>${hok?`Bakanlık ve ${esc(yy.toLocaleLowerCase('tr'))}`:'Bakanlık'}</b><small>Bütün bölgeleri tek ekrandan izler ve mühürler</small>
      <div class="gi-2">${bir1?kb('ipgir',bir1.id,ic('building'),'Bakanlık',uzb?'MIIT':'Bakanlık girişi'):''}${hok?kb('iphoksec','',ic('building'),esc(yy),esc(I.sec||'Seçin'),1,`aria-label="${esc(I.sec||'Seçin')}"`):''}</div></span></div></div>`;
  const kur=`<div class="gi-c"><div class="gi-h">${SH.dj('bolge')}<span><b><i>1</i>Kurulmuş bölge</b><small>Evrakını dijital arşive alır</small></span></div>
      ${kb('ipdjb','',ic('building'),'Kurulmuş bölge',db?esc(bknDurum(db).ad):'Bölgenizi seçin',1)}
      ${kb('ipdjbir','',ic('users'),'Dijitalleştirme birimi','Biriminizi seçin',1)}</div>`;
  const yeni=`<div class="gi-c"><div class="gi-h">${SH.asama('F')}<span><b><i>2</i>Yeni bölge</b><small>Adım adım kurar</small></span></div>
      ${yon?kb('ipgir',yon.id,avatar(yon,26),'Kararlar ve onaylar','Kurucu yönetimi'):''}
      ${kb('ipbirsec','',ic('users'),'Kurulum birimi','Biriminizi seçin',1)}
      ${dan?kb('ipgir',dan.id,avatar(dan,26),'Atanan işler','Danışman'):''}</div>`;
  /* Sol yarı dünya küresi (fabriq 2027-01-02, kure.js): logo ve ürün tanımı kürenin üstünde ortada; küre ülke seçicidir. */
  return `<div class="ip-gr2" role="dialog" aria-label="Giriş"><div class="ip-gl kr"><div class="kr-lg"><span class="ip-pl g">${ipLogo()}</span><span class="kr-tx"><b>Sanayi bölgesi dijital kurulum platformu</b><small>Yeni bölgeyi adım adım kurar, mevcut bölgeyi dijital arşive alır</small></span></div>
      <canvas id="ip-kure" aria-label="Dünya küresi: ülkeye basınca o ülke seçilir"></canvas><span class="kr-lb" hidden>${esc(ulkeSimdi().ad)}</span><span class="kr-hv" hidden></span>
      <div class="kr-lj"><span><i class="s"></i>Seçili ülke</span><span><i class="h"></i>Kuruluma hazır ülkeler</span><b>${ULKE_HAZIR.length}</b><span><i class="d"></i>Diğer ülkeler</span></div></div>
    <div class="ip-grr"><div class="tr"><button class="btn" data-act="dilsec">${ic('flag')}${ui.dil.toUpperCase()}</button></div>
      <div class="ip-gc">${ulkeGirisTus()}
      <div class="gi-w">${ust}<div class="gi-bag"><i></i></div><div class="gi-2">${kur}${yeni}</div></div>
      <p class="nt">${ic('alert')}Örnek kurulum: parola sormadan girersiniz.</p></div></div></div>`;
}

/* Ağdaki iğneye (adım noktasına) basınca adım baloncuğu: yerinde açılır, sayfa yeniden çizilmez.
   Numara iç kimlikle yazılır; sira.js gözcüsü (noCevir) ekranda görünen numaraya (A1…) bir kez çevirir. */
function ipBalKapat(){ document.querySelectorAll('.ip-bal').forEach(x=>x.remove()); document.querySelectorAll('.ip-pin.on').forEach(x=>x.classList.remove('on')); }
function ipBal(id){
  const pin=document.querySelector(`.ip-pin[data-id="${id}"]`), w=pin&&pin.closest('.ip-agw'); if(!w) return;
  const acik=pin.classList.contains('on'); ipBalKapat(); if(acik) return;
  const z=dugum(id), h=akHatlar().find(x=>x.it.some(q=>q.id===id)); if(!z) return;
  const zz=h.it.find(q=>q.id===id), d=akD(zz), g=ipDurumR[DGRUP[d]||'kilit']||'k', x=+pin.dataset.x, y=+pin.dataset.y;
  const el=document.createElement('div');
  el.className=`ip-bal ${y<30?'alt':''} ${x<22?'sol':x>78?'sag':''}`; el.style.left=x+'%'; el.style.top=y+'%'; el.setAttribute('role','dialog');
  el.innerHTML=`<header><span class="ip-ddh" style="--hc:${h.c}">${h.id}</span><div><small>${esc(tx(h.kisa))} · ${id}</small><b>${esc(z.ad)}</b></div><button class="x" data-act="ipbalx" aria-label="Kapat">${ic('x')}</button></header>
    <p><span class="ip-du s-${g}"><i></i>${esc(AD[d]||'')}</span>${z.birim?`<span class="ip-bb">${ic('users')}${esc(z.birim)}</span>`:''}</p>
    <button class="btn sm pri" data-act="ipadim" data-id="${id}">Adımı aç${ic('chev')}</button>`;
  w.appendChild(el); pin.classList.add('on');
}
function ipOlay(act,id){
  if(act==='ipdot'){ ipBal(id); return true; }
  if(act==='ipbalx'){ ipBalKapat(); return true; }
  if(act==='ipak'){ ui.ipAc=ui.ipAc===id?null:id; ciz(); return true; }
  if(act==='ipgit'){ ui.ipAc=null; git('hat-'+id.toLowerCase(),null); return true; }
  if(act==='ipadim'){ ui.ipAc=null; const n=dugum(id); if(!n) return true; ui.evrak=null; ui.fx.row=id; git('hat-'+n.hat.toLowerCase(),id,true); return true; }
  if(act==='ipdjsec'){ try{ localStorage.setItem(DJ_BKEY(),id); }catch(e){} ui.sheet='djbir'; ui.fx.sheet=1; ciz(); ciz(); return true; } /* bölge seçilince birim listesi açılır; ikinci çizim listeyi düğmenin yeni yerine oturtur */
  if(act==='ipdjekle'){ ipOlay('ipgir',ORNEK.kisiler.find(k=>k.rol==='Bakanlık'&&k.kap!=='hokimlik').id); bknUi.form=true; bknUi.sek=null; bknCiz(); return true; }
  if(act==='ipdjbir'&&!djBolge()){ ui.sheet='djb'; ui.fx.sheet=1; ciz(); return true; } /* önce bölge */
  if(['iphoksec','ipbirsec','ipdjb','ipdjbir'].includes(act)){ const k={iphoksec:'hok',ipbirsec:'birim',ipdjb:'djb',ipdjbir:'djbir'}[act]; ui.sheet=ui.sheet===k?null:k; ui.fx.sheet=1; ciz(); return true; }
  if(act==='iphok'){ hokVilSec(id); return ipOlay('ipgir','hm'); }
  if(act==='ipgir'){ ui.kisi=id; try{ localStorage.setItem('iq50-kisi',id); sessionStorage.setItem('ip-gir','1'); }catch(e){} ui.sheet=null; const ia=ilkAdres; ilkAdres='';
    ipGecmisGiris();
    /* İki iş ayrı kayıtta: dijitalleştirme birimi seçtiği kurulmuş bölgede, kurulum kişileri kurulan bölgede çalışır. Etkin bölge öteki işe aitse önce o değişir. */
    if(KISI[id].dj){ const b=djBolge(); if(!b){ ipCikis(); return true; } bknGir(b.id,'arsiv'); ciz(); return true; }
    if(KISI[id].rol!=='Bakanlık'){ const kurulan=b=>b.tip!=='dijital'||b.ars==='kuruluma', e=bknBu(); if(!kurulan(e)){ const b=bknListe().find(kurulan); if(b){ bknGir(b.id); return true; } } }
    /* Bakanlık rolü her zaman Bakanlık ana sayfasıyla başlar: tarayıcı adres çubuğunda eski bölge adresini (#adim/A1 gibi) tutsa da. */
    if(KISI[id].rol==='Bakanlık'){ ciz(); bknAc(); return true; }
    if(!(ia&&ia!=='pano'&&ia!=='bakanlik'&&adresGit(ia))) siradakiGit(); return true; }
  if(act==='ipcik'){ ipCikis(); try{ history.replaceState({iq:'giris'},'','#giris'); }catch(e){} return true; }
  return false;
}
// Açık A–G listesi: dışına tıklayınca kapanır.
document.addEventListener('click',e=>{ if(!ui.ipAc||e.target.closest('.ip-akw')) return; ui.ipAc=null; if(!e.target.closest('[data-act]')) ciz(); },true);
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&document.querySelector('.ip-bal')) ipBalKapat(); if(e.key==='Escape'&&ui.ipAc){ ui.ipAc=null; ciz(); } if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.ip-pin')){ e.preventDefault(); ipBal(e.target.closest('.ip-pin').dataset.id); } });
// Baloncuk: dışına basınca kapanır
document.addEventListener('click',e=>{ if(document.querySelector('.ip-bal')&&!e.target.closest('.ip-bal,.ip-pin')) ipBalKapat(); },true);
