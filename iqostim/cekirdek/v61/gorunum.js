/* ---------- İki görünüm: Dijital (maket, ana.js) ve Saat (akis.js) ---------- */
// Üst çubuktaki tek düğme ikisi arasında geçirir. Seçili görünüm (ui.gor) bütün sayfaların tasarımını belirler:
// dijitalde <html class="dj"> koyu tasarımı açar ve adımlar maketin yanında, saatte adımlar saatin yanında açılır.
// Akış sırası: A–G başlıkları, her başlıkta adımlar ve aralarındaki kapılar.
function gorSira(){ const L=[]; akHatlar().forEach((h,hi)=>h.it.forEach((z,zi)=>L.push({h,hi,zi,z}))); return L; }
function gorSimdi(L){ let i=L.findIndex(x=>['devam','onayda'].includes(akD(x.z))); if(i<0) i=L.findIndex(x=>['acik','hazir','onay_bekliyor'].includes(akD(x.z))); if(i<0) i=L.findIndex(x=>!bitti(x.z.id)); return i<0?L.length-1:i; }
const gorDj=()=>ui.gor!=='saat';
function gorSakla(v){ ui.gor=v; try{ localStorage.setItem('iq50-gor',v); }catch(e){} }
function gorAdimaGit(id){
  akDur();
  if(typeof IP!=='undefined'&&IP){ const n=dugum(id); if(!n) return git('pano',null); ui.fx.row=id; return git('hat-'+n.hat.toLowerCase(),id,true); } // IQPark kalıbı: Dijital/Saat yok, adım başlık sayfasında açılır
  const x=gorSira().find(y=>y.z.id===id); if(!x) return git('ana',null);
  if(gorDj()){ ui.anaAd=id; return git('ana',null); }
  ui.akis=ui.akis||{}; ui.akis[x.h.id]=x.zi; ui.akSec=x.h.id; ui.akK=null; ui.akIlk=true; ui.fx.ak=x.h.id; git('akis',null);
}
function gorHataGit(hid){ if(typeof IP!=='undefined'&&IP) return git('hat-'+hid.toLowerCase(),null); const L=gorSira().filter(x=>x.h.id===hid), x=L.find(y=>['devam','onayda','acik','hazir','onay_bekliyor'].includes(akD(y.z)))||L.find(y=>!bitti(y.z.id))||L[0]; if(x) gorAdimaGit(x.z.id); }
// Üst çubuğun ortasındaki anahtar: "Dijital görünüm | Saat görünümü"; seçili olan turuncu.
function gorTusu(){ const t=document.getElementById('btn-gor'); if(!t) return; t.hidden=!izinli('ana',ben()); const dj=gorDj();
  t.innerHTML=[['dijital','cube','Dijital görünüm',dj],['saat','clock','Saat görünümü',!dj]].map(([id,i,ad,on])=>`<button type="button" class="${on?'on':''}" data-act="gorcevir" data-id="${id}" aria-pressed="${on}" title="${ad}">${ic(i)}<span>${ad}</span></button>`).join(''); }
// Dijitalde açık olan adım saatte de açılır; saatte seçili başlık dijitalde de seçili gelir.
function gorCevir(id){
  // Seçili görünüme basınca o görünümün ana ekranına döner; zaten oradaysa bir şey yapmaz.
  if(id==='saat'&&!gorDj()&&ui.sayfa==='akis') return; if(id==='dijital'&&gorDj()&&ui.sayfa==='ana'&&!ui.anaAd) return;
  // Ana ekranlar dışındaki sayfada (Yapılacaklar, Parseller, Kapılar…) sayfa yerinde kalır, yalnız tasarım değişir.
  if(!['ana','akis'].includes(ui.sayfa)){ if((id==='saat')===!gorDj()) return; akDur(); gorSakla(id==='saat'?'saat':'dijital'); return void ciz(); }
  if(id==='saat'){ const a=ui.sayfa==='ana'&&ui.anaAd; gorSakla('saat'); return a?gorAdimaGit(a):git('akis',null); }
  if(ui.sayfa==='akis'&&ui.akSec) ui.anaSec=ui.akSec; // iki görünüm aynı A–G başlıklarını kullanır
  akDur(); ui.anaAd=null; gorSakla('dijital'); git('ana',null);
}
