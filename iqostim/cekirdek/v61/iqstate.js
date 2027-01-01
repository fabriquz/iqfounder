/* ---------- IQState bağlantısı (iq-core 0.2.0) ----------
   Kurulum kaydı, geçilen kapılar ve devir sunucuya yazılır (api/iqstate.js); olayları IQState'e sunucu gönderir.
   Tarayıcı olay göndermez: örnek senaryo her tarayıcıda baştan oynadığı için sunucu her kapıyı bir kez sayar.
   Kurulumlar devlet kurulumu olarak gider. Şimdilik tek örnek kayıt var, olaylar yalnız IQState deneme adresine gider. */
const IQS_ID='IQF-ORNEK-1'+(BOLGE_AKTIF==='b0'?'':'-'+BOLGE_AKTIF), IQS_API='/api/iqstate';
const IQS={d:null,hata:null,ilk:false,mesgul:false};
const IQS_VIL=[['qq','Karakalpakistan'],['xo','Harezm'],['na','Navoi'],['bu','Buhara'],['sa','Semerkant'],['qa','Kaşkaderya'],['su','Surhanderya'],['ji','Cizzah'],['si','Sirderya'],['tv','Taşkent bölgesi'],['ts','Taşkent şehri'],['nm','Namangan'],['an','Andican'],['fa','Fergana']];
const IQS_OLAY={'founding.started':'Kuruluş başladı','founding.gate_passed':'Kapı geçildi','founding.handed_over':'Bölge devredildi'};
const iqsOpt=(l,v)=>l.map(x=>`<option value="${x[0]}" ${v===x[0]?'selected':''}>${esc(x[1])}</option>`).join('');
// Tarih Taşkent saatiyle gösterilir (UTC+5)
const iqsTarih=t=>{ const d=new Date(new Date(t).getTime()+5*36e5).toISOString().slice(0,10).split('-'); return `${d[2]}.${d[1]}.${d[0]}`; };
const IQS_DUR={gonderildi:['tamam','Gönderildi'],bekliyor:['hazir','Bekliyor'],hata:['late','Hata, yeniden denenecek'],reddedildi:['late','IQIndustry kabul etmedi']};
async function iqsIstek(g){
  IQS.mesgul=true;
  try{
    const r=await fetch(g?IQS_API:IQS_API+'?kurulum='+IQS_ID,g?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({id:IQS_ID},g)),credentials:'same-origin'}:{credentials:'same-origin'});
    const j=await r.json().catch(()=>({}));
    if(r.ok){ IQS.d=j; IQS.hata=null; }
    else IQS.hata=j.db===false?'db':(j.hata||'Sunucu hatası');
    return r.ok;
  }catch(e){ IQS.hata='sunucu'; return false; }
  finally{ IQS.mesgul=false; IQS.ilk=true; if(ui.sayfa==='iqstate') ciz(); }
}
function iqsDevir(){ const st=S.adim.G6; return st&&st.d==='tamam'&&!dnVar('G6')&&Number.isInteger(S.devirParsel)?{parcels:S.devirParsel,at:st.bit}:null; }
// Geçilen kapıları ve devri sunucuya yazar. Kurulum kaydı yoksa sunucu bir şey yapmaz.
function iqsEsitle(){
  if(!IQS.d||!IQS.d.kurulum) return;
  const kapilar=SABLON.kapilar.filter(k=>S.kapi[k.id].d==='gecildi'&&S.kapi[k.id].t&&!dnVar(k.id)) /* örnek onay noktası IQIndustry'ye gitmez (deneme.js) */.map(k=>({gate:k.id,at:S.kapi[k.id].t}));
  const devir=iqsDevir();
  return iqsIstek(Object.assign({is:'esitle',kapilar},devir?{devir}:{}));
}
async function iqsBasla(){ if(await iqsIstek(null)) iqsEsitle(); }
function iqsSayac(){ const c={gonderildi:0,bekliyor:0,hata:0}; ((IQS.d&&IQS.d.olaylar)||[]).forEach(o=>{ c[o.durum==='reddedildi'?'hata':o.durum]++; }); return c; }
function iqsSatir(o){
  const ad=o.type==='founding.gate_passed'?`${o.data.gate} · ${KAPI[o.data.gate]?KAPI[o.data.gate].ad:''}`:o.type==='founding.handed_over'?`Bölge devredildi · ${o.data.parcels} parsel`:o.data.areaHa?`Kuruluş başladı · ${o.data.areaHa} ha`:'Kuruluş başladı';
  const [cls,t]=IQS_DUR[o.durum]||['plan',o.durum];
  return `<div class="urow"><span class="ava">${ic(o.type==='founding.gate_passed'?'gate':o.type==='founding.handed_over'?'key':'flag')}</span><span class="nm">${esc(ad)}<small><span data-noc>${esc(o.type)}</span> · ${iqsTarih(o.at)}${o.son_hata&&o.durum!=='gonderildi'?' · '+esc(o.son_hata):''}</small></span><span class="pill ${cls}">${t}</span></div>`;
}
function iqstateSayfa(){
  if(!IQS.ilk&&!IQS.mesgul) iqsBasla();
  const d=IQS.d, k=d&&d.kurulum, F=ui.frm, c=iqsSayac();
  const v=(f,b)=>F[f]!==undefined?F[f]:b;
  const bag=IQS.hata==='sunucu'?['late','Sunucuya ulaşılamadı']:IQS.hata==='db'?['late','Veritabanı bağlı değil']:!d?['plan','Bağlanıyor']:['tamam','Veritabanı bağlı'];
  const adr=!d?null:d.ayar.adres&&d.ayar.anahtar?['tamam','IQIndustry deneme adresi tanımlı']:['hazir','IQIndustry deneme adresi ve anahtarı bekleniyor'];
  const serit=`<div class="iqs-st"><span class="pill ${bag[0]}">${bag[1]}</span>${adr?`<span class="pill ${adr[0]}">${adr[1]}</span>`:''}${d&&k?`<span class="pill plan num">${c.gonderildi} gönderildi · ${c.bekliyor} bekliyor · ${c.hata} hata</span>`:''}</div>`;
  const hata=IQS.hata&&!['sunucu','db'].includes(IQS.hata)?`<div class="timer late">${ic('alert')}<span>${esc(IQS.hata)}</span></div>`:'';
  const form=`<div class="frm"><label>Vilayet<select data-f="iq_region"><option value="">Seçin</option>${iqsOpt(IQS_VIL,v('iq_region',k?k.region:''))}</select></label>
    <label>Alan (ha)<input data-f="iq_alan" inputmode="decimal" value="${esc(v('iq_alan',k?(k.areaHa==null?'':k.areaHa):(ORNEK.kurulum.alan??'')))}"></label>
    <label>Bölge kodu<input data-f="iq_zone" value="${esc(v('iq_zone',k&&k.zone||''))}" placeholder="Kod gelince yazılır"></label></div>
    <div class="acts" style="margin-top:8px"><button class="btn pri" data-act="iqs-kaydet" ${d?'':'disabled'}>${ic('check')}${k?'Kaydet':'Kurulumu kaydet'}</button></div>`;
  const ol=d&&k?d.olaylar:[];
  const liste=ol.length?`<div class="tbl">${ol.map(iqsSatir).join('')}</div><div class="acts" style="margin-top:8px"><button class="btn" data-act="iqs-gonder" ${c.bekliyor+c.hata&&d.ayar.adres?'':'disabled'}>${ic('send')}Yeniden dene</button></div>`
    :`<div class="note">${k?'Henüz olay yok.':'Kurulum kaydedilince ilk olay yazılır.'}</div>`;
  const dv=S.adim.G6&&S.adim.G6.d==='tamam'&&k&&!k.zone?`<div class="timer">${ic('clock')}<span>Devir olayı bölge kodunu bekliyor.</span></div>`:'';
  return `<div class="page-h"><span class="ico">${ic('send')}</span><div><h1>IQIndustry bağlantısı</h1><p>Kuruluşun aşamaları IQIndustry'ye gider. Ad, kişi, belge ve tutar gitmez.</p></div></div>
    ${serit}${hata}
    ${kutu('iqs-k','building','Kurulum kaydı',k?(IQS_VIL.find(x=>x[0]===k.region)||['',''])[1]:'kaydedilmedi',form,true)}
    ${kutu('iqs-o','list','Olaylar',d&&k?`${ol.length}`:'',dv+liste,true)}
    <div class="note">Örnek kayıt. Olaylar yalnız IQIndustry deneme adresine gider.</div>`;
}
function iqsTik(act){
  if(act==='iqs-kaydet'){ const F=ui.frm, k=IQS.d&&IQS.d.kurulum;
    const region=F.iq_region!==undefined?F.iq_region:k?k.region:'';
    if(!region) return toast('Vilayet seçilmeli.');
    const alan=String(F.iq_alan!==undefined?F.iq_alan:k?(k.areaHa==null?'':k.areaHa):(ORNEK.kurulum.alan??'')).replace(',','.').trim();
    const zone=String(F.iq_zone!==undefined?F.iq_zone:k&&k.zone||'').trim();
    iqsIstek({is:'kurulum',region,tenancy:'state',areaHa:alan===''?null:Number(alan),zone:zone||null,acilis:ORNEK.kurulum.baslangic})
      .then(ok=>{ if(ok){ ['iq_region','iq_alan','iq_zone'].forEach(f=>delete ui.frm[f]); iqsEsitle(); toast('Kurulum kaydedildi.'); } });
    return true; }
  if(act==='iqs-gonder'){ iqsIstek({is:'gonder'}).then(ok=>{ if(ok) toast('Yeniden denendi.'); }); return true; }
  return false;
}
// G6 İşletime devir: devredilen parsel sayısı (G2 parsel envanterinden). Devir olayı bu sayıyla gider.
function iqsDevirSatir(a){
  const st=S.adim[a.id], n=S.devirParsel, yaz=st.d==='devam'||st.d==='acik';
  return `<div class="timer ${Number.isInteger(n)?'ok':''}">${ic('map')}<span>Devredilen parsel sayısı</span><span style="flex:1"></span>${yaz?`<input class="iqs-n num" type="number" min="0" step="1" data-iqp value="${Number.isInteger(n)?n:''}" placeholder="G2 envanteri" aria-label="Devredilen parsel sayısı">`:`<b class="num">${Number.isInteger(n)?n:'—'}</b>`}</div>`;
}
// Yazarken kaydedilir ve "Onaya gönder" hemen açılır; sayfa yalnız kutudan çıkınca, olay bitince yeniden çizilir.
// (Önce change içinde hemen çiziliyordu: kutudan çıkarken basılan düğme kayboluyor, ilk tıklama boşa gidiyordu.)
const iqsParsel=v=>{ v=v.trim(); const n=v===''?null:Number(v); return n===null||(Number.isInteger(n)&&n>=0)?{n}:null; };
document.addEventListener('input',e=>{ const t=e.target; if(!t.matches||!t.matches('[data-iqp]')) return;
  const r=iqsParsel(t.value); if(!r) return; S.devirParsel=r.n; sakla();
  document.querySelectorAll('[data-act="gonder"]').forEach(b=>{ const m=eksik(b.dataset.id), not=b.nextElementSibling; b.disabled=m.length>0;
    if(not&&/^(ak-not|why)$/.test(not.className)) not.textContent=m.length?'Eksik: '+m.join(', '):''; }); });
document.addEventListener('change',e=>{ const t=e.target; if(!t.matches||!t.matches('[data-iqp]')) return;
  const r=iqsParsel(t.value); if(!r) return toast('Parsel sayısı tam sayı olmalı.');
  S.devirParsel=r.n; sakla(); setTimeout(ciz,0); });
Object.assign(DIL,{
'IQIndustry bağlantısı':['IQIndustry bilan bog‘lanish','Связь с IQIndustry','IQIndustry connection'],
"Kuruluşun aşamaları IQIndustry'ye gider. Ad, kişi, belge ve tutar gitmez.":['Tashkil etish bosqichlari IQIndustry’ga yuboriladi. Ism, shaxs, hujjat va summa yuborilmaydi.','Этапы создания передаются в IQIndustry. Имена, лица, документы и суммы не передаются.','Founding stages go to IQIndustry. Names, people, documents and amounts are not sent.'],
'Kurulum kaydı':['O‘rnatish yozuvi','Запись о создании','Setup record'],'kaydedilmedi':['saqlanmagan','не сохранено','not saved'],
'Olaylar':['Hodisalar','События','Events'],'Vilayet':['Viloyat','Область','Region'],'Seçin':['Tanlang','Выберите','Select'],
'Alan (ha)':['Maydon (ga)','Площадь (га)','Area (ha)'],'Bölge kodu':['Hudud kodi','Код зоны','Zone code'],'Kod gelince yazılır':['Kod berilgach yoziladi','Указывается после присвоения кода','Filled in when the code is issued'],
'Kaydet':['Saqlash','Сохранить','Save'],'Kurulumu kaydet':['O‘rnatishni saqlash','Сохранить запись','Save setup'],'Yeniden dene':['Qayta urinish','Повторить','Retry'],
'Veritabanı bağlı':['Ma’lumotlar bazasi ulangan','База данных подключена','Database connected'],'Veritabanı bağlı değil':['Ma’lumotlar bazasi ulanmagan','База данных не подключена','Database not connected'],
'Sunucuya ulaşılamadı':['Serverga ulanib bo‘lmadi','Сервер недоступен','Server unreachable'],'Bağlanıyor':['Ulanmoqda','Подключение','Connecting'],
'IQIndustry deneme adresi tanımlı':['IQIndustry sinov manzili belgilangan','Тестовый адрес IQIndustry задан','IQIndustry test address set'],
'IQIndustry deneme adresi ve anahtarı bekleniyor':['IQIndustry sinov manzili va kaliti kutilmoqda','Ожидаются тестовый адрес и ключ IQIndustry','Waiting for IQIndustry test address and key'],
'Henüz olay yok.':['Hozircha hodisa yo‘q.','Событий пока нет.','No events yet.'],'Kurulum kaydedilince ilk olay yazılır.':['O‘rnatish saqlangach birinchi hodisa yoziladi.','Первое событие появится после сохранения записи.','The first event is written once the setup is saved.'],
'Devir olayı bölge kodunu bekliyor.':['Topshirish hodisasi hudud kodini kutmoqda.','Событие передачи ждёт код зоны.','The handover event is waiting for the zone code.'],
'Örnek kayıt. Olaylar yalnız IQIndustry deneme adresine gider.':['Namunaviy yozuv. Hodisalar faqat IQIndustry sinov manziliga yuboriladi.','Пример записи. События уходят только на тестовый адрес IQIndustry.','Sample record. Events go only to the IQIndustry test address.'],
'Kuruluş başladı':['Tashkil etish boshlandi','Создание начато','Founding started'],'Bölge devredildi':['Hudud topshirildi','Зона передана','Zone handed over'],
'Gönderildi':['Yuborildi','Отправлено','Sent'],'Bekliyor':['Kutilmoqda','Ожидает','Pending'],'Hata, yeniden denenecek':['Xato, qayta uriniladi','Ошибка, будет повтор','Error, will retry'],'IQIndustry kabul etmedi':['IQIndustry qabul qilmadi','IQIndustry не принял','Rejected by IQIndustry'],
'Kurulum kaydedildi.':['O‘rnatish saqlandi.','Запись сохранена.','Setup saved.'],'Yeniden denendi.':['Qayta urinildi.','Повтор выполнен.','Retried.'],'Vilayet seçilmeli.':['Viloyatni tanlang.','Выберите область.','Select a region.'],
'Devredilen parsel sayısı':['Topshiriladigan uchastkalar soni','Число передаваемых участков','Parcels handed over'],'G2 envanteri':['G2 ro‘yxati','Реестр G2','G2 inventory'],
'Devredilen parsel sayısı yazılmadı':['Topshiriladigan uchastkalar soni yozilmagan','Не указано число передаваемых участков','Number of parcels handed over is missing'],
'Parsel sayısı tam sayı olmalı.':['Uchastkalar soni butun son bo‘lishi kerak.','Число участков должно быть целым.','Parcel count must be a whole number.'],
'Karakalpakistan':['Qoraqalpog‘iston','Каракалпакстан','Karakalpakstan'],'Harezm':['Xorazm','Хорезм','Khorezm'],'Navoi':['Navoiy','Навои','Navoi'],'Buhara':['Buxoro','Бухара','Bukhara'],'Semerkant':['Samarqand','Самарканд','Samarkand'],'Kaşkaderya':['Qashqadaryo','Кашкадарья','Kashkadarya'],'Surhanderya':['Surxondaryo','Сурхандарья','Surkhandarya'],'Cizzah':['Jizzax','Джизак','Jizzakh'],'Sirderya':['Sirdaryo','Сырдарья','Syrdarya'],'Taşkent bölgesi':['Toshkent viloyati','Ташкентская область','Tashkent region'],'Taşkent şehri':['Toshkent shahri','город Ташкент','Tashkent city'],'Namangan':['Namangan','Наманган','Namangan'],'Andican':['Andijon','Андижан','Andijan'],'Fergana':['Farg‘ona','Фергана','Fergana']
});
KALIP.push([/^Bölge devredildi · (\d+) parsel$/,['Hudud topshirildi · $1 uchastka','Зона передана · $1 участков','Zone handed over · $1 parcels']],[/^Kuruluş başladı · (.+) ha$/,['Tashkil etish boshlandi · $1 ga','Создание начато · $1 га','Founding started · $1 ha']],[/^(\d+) gönderildi$/,['$1 yuborildi','$1 отправлено','$1 sent']],[/^(\d+) bekliyor$/,['$1 kutilmoqda','$1 ожидает','$1 pending']],[/^(\d+) hata$/,['$1 xato','$1 ошибок','$1 errors']]);
