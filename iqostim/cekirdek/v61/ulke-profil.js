// ---- Ülke profilleri (2026-12-31): OSTİM'in görüştüğü ülkeler. Veri ulke-profil-veri.js (o ülkenin resmî mevzuatından).
//      Kalıp UZD: aynı adım zinciri (girdi/çıktı), her adımın adı, birimi, kurumu, belgeleri ve dayanağı ülkenin kendi verisinden.
//      Özbekistan dayanağı başka ülkeye taşınmaz: ülke verisinde olmayan alan boş kalır. Ülkede olmayan adım kapalı; ülkeye özgü zorunlu adım ek adım olarak sıraya girer.
const ULKE_PROFIL_PID=[];
(function(){
 if(typeof ULKE_PROFIL_VERI==='undefined') return;
 const P=MOTOR.PROFILLER, U=P.UZD, ADIM=MOTOR.ADIM, KAT=MOTOR.ADIM_KAT;
 // Koşul: yalnız SEZ yolunda olan adım 'sez', yalnız sanayi bölgesi/park yolunda olan 'szona', ikisinde de olan koşulsuz
 const KOS=s=>{ const t=String(s||'').split(/[,\s]+/).filter(Boolean); if(!t.length) return ''; const sez=t.includes('sez'), dg=t.some(x=>x!=='sez'); return sez&&!dg?'sez':(!sez&&dg?'szona':''); };
 // Bölge yönetiminin adı (ülke verisindeki karşılığı: KZ/KG управляющая компания, AZ idarəedici təşkilat, MN паркийн захиргаа, ID pengelola kawasan)
 const DIRAD={KZ:'Yönetim şirketi',KG:'Yönetim şirketi',AZ:'Yönetici kuruluş',MN:'Park yönetimi',ID:'Bölge işletmecisi',TRD:'OSB yönetimi',GE:'Bölge yöneticisi',AL:'Geliştirici',TN:'Bölge yönetimi',EG:'Bölge yönetimi',IQ:'Bölge yönetimi',SA:'Bölge yönetimi',QA:'Bölge yönetimi',RW:'Geliştirici',NG:'Bölge yönetim şirketi',GH:'Geliştirici',CI:'Bölge yönetimi'};
 const HEYAD={TRD:'Müteşebbis heyet'};
 const ALAN=['ad','birim','muhatap','dayanak','sure','ucret','not'];
 // Birimler her ülkede aynı (fabriq 2027-01-01): bazı profillerde aynı işe başka birim adı verilmişti; standart ada çevrilir.
 const BSTD={'Yapım':'Fen işleri','Teknik':'Fen işleri','Proje':'Fen işleri','Çevre':'Planlama','Yönetim':'Devir','İşletme':'Devir','İşletim':'Devir'}, bStd=b=>BSTD[b]||b;
 Object.entries(ULKE_PROFIL_VERI).forEach(([pid,v])=>{
  const dz={}, kapali=new Set(U.kapali);
  (v.kapali||[]).forEach(k=>kapali.add(k.id));
  // Zincir (girdi/çıktı) UZD'den; içerik ülkeden
  Object.keys(ADIM).forEach(id=>{ const u=U.duzelt[id]||{}, a=v.adimlar[id];
   const o={}; ['girdi','cikti'].forEach(f=>{ if(u[f]) o[f]=u[f].slice?u[f].slice():u[f]; });
   if(!a){ if(o.girdi||o.cikti) dz[id]=o; return; }
   ALAN.forEach(f=>{ if(a[f]!==undefined) o[f]=a[f]; });
   if(o.birim) o.birim=bStd(o.birim);
   o.muhatap=o.muhatap||''; o.belgeler=(a.belgeler||[]).slice(); o.dayanak=o.dayanak||'Teyit bekliyor'; o.teyit=a.teyit===undefined?true:!!a.teyit; o.kosul=KOS(a.kosul);
   dz[id]=o; });
  dz.gate={};
  MOTOR.KAPI_KAT.forEach(k=>{ const u=(U.duzelt.gate||{})[k.id]||{}, g=(v.kapilar||{})[k.id]; const o={};
   if(u.girdi) o.girdi=u.girdi.slice();
   if(g){ ['ad','makam','kanit','dayanak'].forEach(f=>{ if(g[f]) o[f]=g[f]; }); o.teyit=g.teyit===undefined?true:!!g.teyit; }
   else { o.dayanak='Teyit bekliyor'; o.teyit=true; }
   dz.gate[k.id]=o; });
  // Sıra: UZD sırası; ek adımlar "sonra" adımının hemen ardından
  const sira=JSON.parse(JSON.stringify(U.adimSira));
  const blokOf=id=>Object.keys(sira).find(b=>sira[b].includes(id));
  (v.ek_adim||[]).forEach((e,i)=>{
   const hat=/^[A-H]$/.test(e.hat||'')?e.hat:((ADIM[e.sonra]||{}).hat||'G'), id=hat+pid+(i+1);
   const once=ADIM[e.sonra]&&!kapali.has(e.sonra)?e.sonra:null;
   const n={id,hat,ad:e.ad,birim:bStd(e.birim||'Kurucu heyet'),muhatap:e.muhatap||'',belgeler:(e.belgeler||[]).slice(),dayanak:e.dayanak||'Teyit bekliyor',teyit:e.teyit===undefined?false:!!e.teyit,
    girdi:once?[(dz[once]&&dz[once].cikti)||ADIM[once].cikti]:[],cikti:'ek_'+id,oneri:[],kosul:KOS(e.kosul),not:e.not,ek:true};
   if(!ADIM[id]){ KAT.push(n); ADIM[id]=n; }
   MOTOR.ART['ek_'+id]=e.ad;
   const b=once?blokOf(once):Object.keys(sira).filter(x=>sira[x].some(s=>(ADIM[s]||{}).hat===hat)).pop()||'sd';
   const L=sira[b]; let j=once?L.indexOf(once)+1:L.length; while(j<L.length&&ADIM[L[j]]&&ADIM[L[j]].ek&&ADIM[L[j]].girdi[0]===n.girdi[0]) j++;
   L.splice(j,0,id);
  });
  Object.keys(sira).forEach(b=>{ sira[b]=sira[b].filter(id=>!kapali.has(id)); });
  // Kapalı adımın çıktısını isteyen adım ve onay noktası, onun yerine kapalı adımın kendi girdisini bekler (zincir kopmaz)
  const gOf=id=>(dz[id]&&dz[id].girdi)||ADIM[id].girdi, cOf=id=>(dz[id]&&dz[id].cikti)||ADIM[id].cikti;
  const KAPI_CIKTI=new Set(MOTOR.KAPI_KAT.map(k=>k.cikti));
  for(let tur=0;tur<5;tur++){ let degisti=false;
   kapali.forEach(x=>{ if(!ADIM[x]) return; const c=cOf(x), yer=gOf(x).filter(g=>g!==c);
    const uyar=g=>{ if(!g.includes(c)) return g; degisti=true; const y=[]; g.forEach(z=>{ (z===c?yer:[z]).forEach(w=>{ if(!y.includes(w)) y.push(w); }); }); return y; };
    Object.keys(ADIM).forEach(id=>{ if(kapali.has(id)) return; const g=gOf(id), y=uyar(g); if(y!==g){ dz[id]=dz[id]||{}; dz[id].girdi=y; } });
    MOTOR.KAPI_KAT.forEach(k=>{ const o=dz.gate[k.id], g=o.girdi||k.girdi, y=uyar(g); if(y!==g) o.girdi=y.filter(z=>!KAPI_CIKTI.has(z)); }); });
   if(!degisti) break; }
  P[pid]={id:pid,ad:v.ulke,tur:v.tur,surum:pid+' 0.1',ayar:{arazi:'devlet'},kapali:[...kapali],bloklar:U.bloklar.slice(),adimSira:sira,duzelt:dz,
   birimMap:U.birimMap,adlar:[],yazim:[],ulke:true,dirad:DIRAD[pid]||'Bölge yönetimi',heyad:HEYAD[pid],klasor:v.klasor,kaynaklar:v.kaynaklar||[],kapaliNeden:v.kapali||[],
   art:{kontrol:'Teknik ve müellif denetimi',kesin_kabul:'İşletme izni',bina:'Bölge yönetim binası',satis_takip:'Arazi ve hizmet geliri takibi',jeoloji:'Mühendislik ve jeolojik etüt',gecici_kabul:'Kabul aktı',ced:'Çevresel değerlendirme sonucu'}};
  ULKE_PROFIL_PID.push(pid);
 });
})();
