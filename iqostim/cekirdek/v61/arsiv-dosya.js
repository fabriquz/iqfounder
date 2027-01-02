/* ---------- Dijital arşiv: saklama, basım ve örnek evrak (2027-01-02) ----------
   fabriq: "yüklenen evraklar ya da kabul edilen dayanaklar nerede arşivlenecek; isteyen kullanıcı nereden basıp fiziki kurulum dosyası oluşturacak"
   ve "önce sistemi kur, altyapıyı hazırla; gerçek veri gelince gerçek evrakla çalışırsın, şimdi örnek evrak üretirsin".
   - Saklama: arşiv evrakı kurulum evrakıyla aynı depoda (DEPO, anahtar dsKey(adım, sıra)); ayrı yer yok. Dayanak ve resmî yayın S.ars.ev'de.
   - Basım: mühürle kurulum dosyası açılır (dosya.js dsKesin); evrakı olmayan numaraya yer tutucu sayfa, resmî yayına QR kod.
   - Tek evrak: satırdaki "Aç" evrakın kendisini yeni sekmede açar; oradan yazdırılır.
   - Örnek evrak: boş satırlara "ÖRNEK" filigranlı belge (deneme.js dnResim); kayıtta dn:1; gerçek evrak yüklenince yerine geçer.
     Örnek varken kurulum dosyasının sürüm mührü vurulmaz (dosya.js). */
document.head.insertAdjacentHTML('beforeend',`<style id="ard-css">
.ar-bd{display:inline-flex;align-items:center;gap:9px;font:inherit;border:1.5px solid rgba(255,154,82,.55);background:rgba(255,154,82,.08);color:#ffb27a;border-radius:9px;padding:6px 12px;cursor:pointer;text-align:left}
.ar-bd svg{width:18px;height:18px;flex:none}.ar-bd b{display:block;color:#fff;font-size:13px}.ar-bd small{display:block;font-size:11px;color:#f5b98c}
.ar-bd.on{border-color:#ff9a52;background:rgba(255,154,82,.16)}.ar-bd:disabled{cursor:default;opacity:.8}
.ar-sk p{display:flex;gap:8px;align-items:flex-start;margin:0 0 7px;font-size:12.5px;color:#c9d6e3;line-height:1.45}.ar-sk p svg{width:14px;height:14px;flex:none;margin-top:2px;color:#5fd39a}
.ar-sk .ar-k{display:block;margin-top:4px}
.ar-dn{border:1.5px dashed #9aa9c9;background:repeating-linear-gradient(135deg,rgba(154,169,201,.10) 0 10px,rgba(154,169,201,.03) 10px 20px)}
.ar-dn .ar-s{width:100%;justify-content:center;margin-top:6px;padding:7px}.ar-dn .ar-s.dn-p{background:#c9d3ea;border-color:#c9d3ea;color:#0a1e33;font-weight:700}
.ar-dn p{margin:0 0 4px;font-size:12px;color:#c9d6e3;line-height:1.45}
#ars .ar-sag{max-height:calc(100vh - 86px);overflow:auto;scrollbar-width:thin}
</style>`);
function arsBdTus(c,dur){ const ok=dur==='muhur';
  return `<button class="ar-bd ${ok?'on':''}" data-ar="dosya" ${ok?'':'disabled'} title="${ok?'Kurulum dosyasını aç: yazdır, arşivi indir':'Kurulum dosyası mühürden sonra açılır'}">${ic(ok?'print':'folder')}<span><b>Bölge dosyası</b><small>${ok?'Yazdır (A4) · arşivi indir (ZIP)':`${c.g} evrak içinde · mühürden sonra yazdırılır`}</small></span></button>`; }
function arsSaklaKart(){ const x=S.ars||{}, ev=Object.values(x.ev||{}), dos=ev.filter(v=>v.t==='dosya'), dn=dos.filter(v=>v.dn).length;
  return `<section class="ar-kt ar-sk"><h4>Evrak nerede duruyor</h4>
    <p>${ic('check')}<span><b>Bölge dosyasında:</b> kurulum evrakıyla aynı yer, aynı adım numarası</span></p>
    <p>${ic('check')}<span>Her belgede parmak izi (SHA-256), yükleyen ve tarih</span></p>
    <p>${ic('check')}<span>Dayanak ve resmî yayın bağlantısı da evrak kaydı olarak dosyada; basılı dosyada yer tutucu sayfa olur</span></p>
    <p>${ic('check')}<span>Mühürden sonra kayıt değişmez; kayıp evrakın sureti gelince yerine konur</span></p>
    <span class="ar-k">${dos.length} belge${dn?` (${dn} örnek)`:''} · ${ev.filter(v=>v.t==='link').length} resmî yayın · ${ev.filter(v=>v.t==='day').length} dayanak · bu sürümde belgeler bu bilgisayarın tarayıcı deposunda</span></section>`; }
/* Deneme: birimin kendi işini örnekle bitirir (her birim yalnız kendi işini; sıradaki birime geçer) */
async function arsOrnekIs(kapsam){ const b=arsB(), me=arsDj(), t=bugun(); let n=0;
  const L=[]; arsAdimlar(b).forEach(a=>{ if(kapsam==='hat'&&a.hat!==arsUi.hat) return; a.belgeler.forEach((_,i)=>{ if(arsSahip(a,i,S,b)===me) L.push([a,i]); }); });
  for(const [a,i] of L){ const k=arsK(a,i), v=S.ars.ev[k]; n++;
    if(me==='topla'){ if(v) v.talep=t; else arsIsaret('bul',k,n%5===0?'yok':'var'); }
    else if(me==='tara') await arsOrnekBelge(a,i,b);
    else if(me==='day'){ if(!v&&arsDonem(a,b)){ arsOnayla(a,i); S.ars.ev[k].dn=1; } else arsEvYaz(k,{t:'day',tur:'uygulanmadi',not:'ÖRNEK dayanak (deneme)',kim:'Örnek',ts:t,dn:1}); }
    else { arsIsaret('tyt',k,{kim:ben().ad,t}); if(S.ars.duz) delete S.ars.duz[k]; } }
  kayit(t,'Örnek',`Dijital arşiv: ${ARS_IS[me]} ${n} işi örnekle bitirdi`,'ARS'); sakla(); return n; }
function arsDenemeKart(){ if(!S.ars||S.ars.durum!=='kayit') return '';
  if(arsDj()){ const me=arsDj(), b=arsB(), say=h=>arsAdimlar(b).filter(a=>!h||a.hat===h).reduce((t,a)=>t+a.belgeler.filter((_,i)=>arsSahip(a,i,S,b)===me).length,0), nh=say(arsUi.hat), nt=say(null); if(!nt) return '';
    return `<section class="ar-kt ar-dn"><h4><span class="dn-tg">DENEME</span> Örnekle dene</h4><p>İşlerinizi örnek kayıtla bitirir, sıradaki birime geçirir.</p>${nh?`<button class="ar-s dn-p" data-ar="ornis" data-id="hat">${ic('flask')}Bu aşamadaki işlerim (${nh})</button>`:''}${nt!==nh?`<button class="ar-s" data-ar="ornis" data-id="tum">${ic('flask')}Bütün işlerim (${nt})</button>`:''}</section>`; }
  if(!arsBak()) return ''; const b=arsB(), L=arsAdimlar(b), yok=S.ars.yok||{};
  const bos=h=>L.filter(a=>(!h||a.hat===h)&&!yok[a.id]).reduce((t,a)=>t+a.belgeler.filter((_,i)=>arsDurum(a,i,S,b)==='n').length,0);
  const nh=bos(arsUi.hat), nt=bos(null), dn=Object.values(S.ars.ev||{}).filter(v=>v.dn).length;
  return `<section class="ar-kt ar-dn"><h4><span class="dn-tg">DENEME</span> Örnek evrak</h4>
    <p>Boş satırlara “ÖRNEK” filigranlı belge konur. Gerçek evrak yüklenince yerine geçer.</p>
    ${nh?`<button class="ar-s dn-p" data-ar="ornek" data-id="hat">${ic('flask')}Bu aşamayı örnekle doldur (${nh})</button>`:''}
    ${nt&&nt!==nh?`<button class="ar-s" data-ar="ornek" data-id="tum">${ic('flask')}Bütün arşivi örnekle doldur (${nt})</button>`:''}
    ${dn?`<button class="ar-s" data-ar="ornsil">${ic('x')}Örnek belgeleri kaldır (${dn})</button>`:''}
    ${!nh&&!nt&&!dn?'<p class="ar-k">Boş satır yok.</p>':''}</section>`; }
/* Evrakı veren kurum: muhatabın ilki; "SEZ: … · sanayi bölgesi: …" biçiminde bölge türüne uyan kısım */
function arsKurum(a,b){ const v=arsVaryant(b), P=String(a.muhatap||'').split(/\s+·\s+/).map(x=>x.trim()).filter(Boolean);
  let x=P.find(q=>/^SEZ\s*:/i.test(q)?v.sez:/^[^:]{2,30}:/.test(q)?!v.sez:true)||P[0]||''; x=x.replace(/^[^:]{2,30}:\s*/,''); return x.split(/,\s*/)[0]; }
/* Örnek belge: A4 görüntü, adımın gerçek muhatabı ve bölgenin kuruluş tarihiyle; uydurma sayı yok */
async function arsOrnekBelge(a,i,b){ const kt=arsKt(b), ad=bknDurum(b).ad;
  const kurum=arsKurum(a,b);
      const u=dnResim(a.belgeler[i],`${no(a.id)} · ${a.ad}`,[`Bölge: ${ad}`,`Kurum: ${kurum||'—'}`,`Tarih: ${kt?tarih(kt):'—'}`,'Arşiv kopyası (örnek)']);
      const dosya=`${a.id}-${i+1}-ornek.png`, iz=SHA256(u), key=dsKey(a.id,i);
      await DEPO.koy(key,{blob:new Blob([u],{type:'image/png'}),ad:dosya,tur:'image/png',boyut:u.length,iz}); if(typeof DS_IMG!=='undefined') delete DS_IMG[key];
      S.ars.ev[arsK(a,i)]={t:'dosya',dosya,tur:'image/png',boyut:u.length,iz,no:'',tarih:kt||'',kurum,kim:'Örnek',ts:bugun(),dn:1}; arsTemiz(arsK(a,i)); }
async function arsOrnekDoldur(kapsam){ const b=arsB(), L=arsAdimlar(b), yok=S.ars.yok||{}; let n=0;
  for(const a of L){ if(yok[a.id]||(kapsam==='hat'&&a.hat!==arsUi.hat)) continue;
    for(let i=0;i<a.belgeler.length;i++){ if(arsDurum(a,i,S,b)!=='n') continue;
      await arsOrnekBelge(a,i,b); n++; } }
  kayit(bugun(),'Örnek',`Dijital arşiv: ${n} örnek belge konuldu${kapsam==='hat'?' ('+arsUi.hat+' aşaması)':''}`,'ARS'); sakla(); return n; }
function arsOrnekSil(){ let n=0; Object.keys(S.ars.ev||{}).forEach(k=>{ const v=S.ars.ev[k]; if(v&&v.dn){ delete S.ars.ev[k]; arsTemiz(k); if(S.ars.durum==='muhur') arsAdimaIsle(k); n++; } });
  kayit(bugun(),kimAd(ben()),`Dijital arşiv: ${n} örnek belge kaldırıldı`,'ARS'); sakla(); return n; }
/* Tek evrakı aç: belgenin kendisi yeni sekmede; oradan yazdırılır */
function arsEvAc(k){ const [id,j]=k.split('|'), w=window.open('','_blank');
  DEPO.al(dsKey(id,+j)).then(v=>{ if(!v||!v.blob){ if(w) w.close(); arsUi.msg='Belge bu bilgisayarın deposunda bulunamadı.'; return arsCiz(); }
    const u=URL.createObjectURL(v.blob); if(w) w.location.href=u; else window.open(u,'_blank'); setTimeout(()=>URL.revokeObjectURL(u),60000); },()=>{ if(w) w.close(); }); }
function arsEkTik(a,k,t){
  if(a==='evac'){ arsEvAc(k); return true; }
  if(a==='ornek'){ if(S.ars.durum!=='kayit') return true; arsUi.msg='Örnek belgeler hazırlanıyor…'; arsCiz();
    arsOrnekDoldur(t.dataset.id).then(n=>{ arsUi.msg=`${n} örnek belge konuldu.`; arsCiz(); },()=>{ arsUi.msg='Örnek belge konulamadı: tarayıcı deposu kapalı.'; arsCiz(); }); return true; }
  if(a==='ornis'){ arsUi.msg='Örnekle bitiriliyor…'; arsCiz(); arsOrnekIs(t.dataset.id).then(n=>{ arsUi.msg=`${n} iş örnekle bitti.`; arsCiz(); },()=>{ arsUi.msg='Örnek belge konulamadı: tarayıcı deposu kapalı.'; arsCiz(); }); return true; }
  if(a==='ornsil'){ const n=arsOrnekSil(); arsUi.msg=`${n} örnek belge kaldırıldı.`; arsCiz(); return true; }
  return false; }
