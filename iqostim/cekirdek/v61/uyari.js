/* ---------- Yapılacaklar ve Takip kalktı (fabriq 2027-01-01) ----------
   - Yapılacaklar sayfası yok: bölge ya da kişi açılınca doğrudan sıradaki adım açılır (önce kişinin kendi işi).
   - Eksik, geciken, bekleyen onay noktası ve açık riskler adımın başında uyarı olarak görünür.
   - Risk kaydı adımın içinde ("Riskler" kutusu); İşletime hazırlık devir aşamasının (H) sayfasında;
     Kurulum dosyası Kayıtlar'da; Kapılar Yol haritasında (her onay noktası aşamasının içinde).
   - Eski adresler boşa düşmez: #genel, #sirada → sıradaki adım; #riskler → riski olan adım; #isletim → H; #kapilar → #yol. */

/* Sıradaki adım: kişinin kendi işi (onay, onay noktası, yapılacak), yoksa kurulumun sıradaki adımı */
function siradakiId(){ const u=ben();
  if(u.rol!=='Danışman'&&!okur(u)){ const o=isler(u), l=[...o.onay,...o.kap,...o.yap]; if(l.length) return l[0].id; }
  const si=ipSimdi(); return si&&!SABLON.adimlar.every(a=>bitti(a.id))?si.z.id:null; }
function adimAc(id,kaydir){ const n=dugum(id); if(!n) return git('pano',null); ui.evrak=null; ui.ipAc=null; ui.fx.row=id; git('hat-'+n.hat.toLowerCase(),id,kaydir!==false); }
/* Girişte nereye: kurulum birimi ve danışman kendi İşlerim sayfasına (fabriq 2027-01-02); kurulum adımı olmayan Muhasebe kendi defterine; dijitalleştirme birimi arşive; kurucu yöneticisi sıradaki adıma */
const isliBirim=u=>u.rol==='Danışman'||(!!u.birimler.length&&!onaylar(u));
function siradakiGit(){ const u=ben(); if(u.dj) return arsAc()||ipCikis();
  if(isliBirim(u)) return u.id==='mh'&&!SABLON.adimlar.some(a=>yurutur(u,a))?git('muhasebe',null):git('islerim',null);
  const id=siradakiId(); return id?adimAc(id):git('pano',null); }
/* İşletime hazırlık hangi aşamada: devir adımının aşaması (UZ'de H), yoksa son aşama */
function islHat(){ const d=SABLON.adimlar.find(a=>a.ozel==='devir'); return d?d.hat:HAT.H?'H':SABLON.hatlar[SABLON.hatlar.length-1].id; }
function islGit(bag){ const h='hat-'+islHat().toLowerCase(); git(h,ui.sayfa===h?ui.acik:null,false);
  ui.kutu['isl-hazir']=true; if(bag) ISL.forEach(g=>{ if(g.m.some(r=>r[2].includes(bag))) ui.kutu['isl-'+g.id]=true; }); ciz();
  const e=document.querySelector(bag?'.isl-r.hl':'#isl-hazir')||document.querySelector('#isl-hazir'); if(e) e.scrollIntoView({block:'center'}); }
/* Riskli adım: sıradaki adımdan sonra açık riski olan ilk adım; yoksa riski olan ilk adım */
function rkAdim(a){ return rkList().filter(r=>r.adim.includes(a)); }
function rkGit(){ const sira=SABLON.sira.filter(id=>ADIM[id]&&dugum(id)), s=siradakiId(), i0=Math.max(0,sira.indexOf(s));
  const acik=id=>rkAdim(id).some(r=>rkDur(r).s!=='kapandi'), id=sira.slice(i0).find(acik)||sira.find(acik)||sira.find(x=>rkAdim(x).length);
  if(!id) return git('pano',null); adimAc(id); ui.kutu['a-risk']=true; ciz();
  const e=document.getElementById('a-risk'); if(e) e.scrollIntoView({block:'center'}); }
/* git() başında: eski sayfa adresleri yeni yerlerine */
function yonlen(sy){
  if(sy==='genel'||sy==='sirada') return siradakiGit;
  if(sy==='islerim'&&!isliBirim(ben())) return siradakiGit;
  if(sy==='riskler') return rkGit;
  if(sy==='isletim') return ()=>islGit(null);
  /* Temizlik turu (fabriq 2027-01-01): birleşen sayfaların eski adresleri yeni yerlerine */
  if(sy==='kapilar'||sy==='yol') return ()=>{ ui.kutu['ip-onay']=true; git('pano',null); };
  if(sy==='kararlar') return ()=>{ ui.kutu['kk-list']=true; git('heyet',null); };
  if(sy==='kullanicilar') return ()=>{ ui.kutu['u-list']=true; git('ik',null); };
  if(sy==='anim') return ()=>git('sim',null);
  return null; }

/* Adımın başında uyarılar: geciken süre, eksik, bekleyen onay noktası, açık risk. Sarı = dikkat. */
function adimUyari(a,st,aktif){
  if(!aktif) return '';
  const L=[], sy=sayaclar(a.id).filter(x=>x.kalan<0);
  sy.forEach(x=>L.push(`<span class="au-u">${ic('clock')}<b>${-x.kalan} gün gecikme</b><span>${esc(x.s.ad)} · bitiş ${tarih(x.bitis)}</span>${teyit(x.s)}</span>`));
  if(!a.belgeler.length&&(st.d==='devam'||st.d==='onayda')) eksik(a.id).forEach(e=>L.push(`<span class="au-u">${ic('alert')}<b>Eksik</b><span>${esc(e)}</span></span>`)); // evraklı adımda eksikler evrak akışında
  kapiAdim(a.id).forEach(k=>{ const d=S.kapi[k.id].d;
    if(d==='hazir') L.push(`<span class="au-u">${ic('gate')}<b>Onay noktası</b><span>${esc(k.ad)}: kanıt belgesi kaydedilmedi</span></span>`);
    if(d==='onay_bekliyor') L.push(`<span class="au-u">${ic('gate')}<b>Onay noktası</b><span>${esc(k.ad)}: ${esc(YONETICI.toLowerCase())} onayı bekleniyor</span></span>`); });
  const R=rkAdim(a.id).filter(r=>rkDur(r).s!=='kapandi');
  if(R.length) L.push(`<button class="au-u au-r" data-act="kutu" data-id="a-risk" data-v="0" title="Riskleri aç">${ic('alert')}<b>${R.length} açık risk</b><span>${R.map(r=>esc(r.ad.split(':')[0])).join(' · ')}</span>${ic('chev')}</button>`);
  return L.length?`<div class="au">${L.join('')}</div>`:''; }
/* Adımın içinde Riskler kutusu: olasılık, etki, durum burada seçilir; yeni risk bu adıma eklenir */
function adimRisk(a){
  const R=rkAdim(a.id), F=ui.frm, acik=R.filter(r=>rkDur(r).s!=='kapandi').length;
  const opt=(l,v)=>l.map(x=>`<option ${v===x?'selected':''}>${esc(x)}</option>`).join('');
  const ekle=`<div class="frm au-fr"><label>Risk<input data-f="rkad" value="${esc(F.rkad||'')}" placeholder="Ne olabilir?"></label><label>Alan<select data-f="rkalan">${opt(RKA,F.rkalan||'Planlama')}</select></label><label>Önlem<input data-f="rkonlem" value="${esc(F.rkonlem||'')}" placeholder="Ne yapılacak?"></label><label>&nbsp;<button class="btn sm" data-act="rkekle" data-id="${a.id}">${ic('plus')}Bu adıma risk ekle</button></label></div>`;
  return `<div id="a-risk">${kutu('a-risk','alert','Riskler',R.length?`${acik} açık`:'',`${R.length?`<div class="rk-t">${R.map(rkSatir).join('')}</div>`:`<p class="why au-bos">Bu adıma bağlı risk yok.</p>`}${ekle}`,false,'in')}</div>`; }

Object.assign(DIL,{
 'gün gecikme':['kun kechikish','дн. просрочки','days overdue'],'Eksik':['Yetishmaydi','Не хватает','Missing'],
 'Onay noktası':['Tasdiq nuqtasi','Точка утверждения','Approval point'],'kanıt belgesi kaydedilmedi':['dalil hujjati kiritilmagan','подтверждающий документ не внесён','proof document not recorded'],
 'açık risk':['ochiq xavf','открытых рисков','open risks'],'Riskler':['Xavflar','Риски','Risks'],'Riskleri aç':['Xavflarni ochish','Открыть риски','Open risks'],
 'Bu adıma bağlı risk yok.':['Bu qadamga bog‘liq xavf yo‘q.','С этим шагом не связано рисков.','No risks linked to this step.'],
 'Bu adıma risk ekle':['Bu qadamga xavf qo‘shish','Добавить риск к шагу','Add risk to this step'],
 'İşletime hazırlık':['Foydalanishga tayyorgarlik','Подготовка к эксплуатации','Operations readiness'],
 'adımda eksik':['qadamda yetishmaydi','шагах не хватает','steps missing items'],'gecikme':['kechikish','просрочка','overdue']
});

(function(){ const s=document.createElement('style'); s.textContent=`
.au{display:flex;flex-direction:column;gap:6px;margin:0 0 var(--s-3)}
.au-u{display:flex;align-items:center;gap:var(--s-2);padding:6px var(--s-3);border-radius:var(--r-s);background:rgba(245,180,0,.12);border:1.5px solid #f5b400;font-size:var(--fs-2);text-align:left;color:inherit;font:inherit;font-size:var(--fs-2)}
.au-u>svg.i{width:var(--ic-2);height:var(--ic-2);color:#f5b400;flex:none}.au-u b{color:#f5b400;white-space:nowrap}.au-u span{flex:1;min-width:0}
button.au-u{cursor:pointer;width:100%}button.au-u:hover{background:rgba(245,180,0,.2)}button.au-u>svg.i:last-child{transform:rotate(90deg);width:var(--ic-1);height:var(--ic-1)}
.isl-oz{margin:var(--s-2) var(--s-3);font-size:var(--fs-2);color:var(--muted)}
.au-fr{margin-top:var(--s-2);grid-template-columns:2fr 1fr 2fr auto}.au-bos{margin:var(--s-2) var(--s-3)}
`; document.head.appendChild(s); })();
