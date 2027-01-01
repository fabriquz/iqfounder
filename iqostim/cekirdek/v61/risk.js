/* ---------- Risk kaydı (2027-01-01'den beri adımın içinde, uyari.js adimRisk; #riskler riskli adımı açar). Kurulum risklerinin tek tablosu: olasılık ve etki seçilir, düzey hesaplanır.
   Başlangıç listesi: UNIDO Sanayi Parkları Rehberi (2019) s.103–104'teki risk alanları + Özbekistan mevzuatındaki süre riskleri (ZRU-604 m.22).
   Kayıt tarayıcıda tutulur (iq61-risk); kurulum örneği sıfırlansa da silinmez. ---------- */
const RISKV=[
 {id:'r1',alan:'Planlama',ad:'Arazi hakkı belirsizliği: kullanıcı hakları, haciz, dava',adim:['B2','B7'],birim:'Arazi',onlem:'Kadastro kaydı ve yazılı muvafakatler eksiksiz; hak sahibi listesi kapanmadan teklif verilmez',kay:'UNIDO s.103'},
 {id:'r2',alan:'Planlama',ad:'Arazi kullanım uyumsuzluğu: master plan, ekosistem, komşu yerleşim',adim:['C7','D16'],birim:'Planlama',onlem:'Çevresel ve sosyal yönetim planı; master plan uzlaşması erken alınır',kay:'UNIDO s.103'},
 {id:'r3',alan:'Planlama',ad:'Yerel altyapı kapasitesi ve trafik yükü yetersiz',adim:['D5','D14'],birim:'Planlama',onlem:'Altyapı ihtiyaç raporu ve bağlantı anlaşmaları fizibiliteden önce',kay:'UNIDO s.103'},
 {id:'r4',alan:'Geliştirme',ad:'İnşaat süresi ve maliyet aşımı',adim:['F1','F4'],birim:'Fen işleri',onlem:'İnşaat yönetim planı; aşamalı yapım; hakediş takibi',kay:'UNIDO s.103'},
 {id:'r5',alan:'Finansal',ad:'Kur ve faiz dalgalanması, finansmana erişim',adim:['E3','E4','E5'],birim:'Mali',onlem:'Kaynak planında yedek kaynak; kur riskini paylaşan kredi yapısı',kay:'UNIDO s.103'},
 {id:'r6',alan:'Pazar',ad:'Talep tahmininin tutmaması, düşük doluluk',adim:['D3','G15'],birim:'Satış',onlem:'Pazar ve talep etüdü; çapa yatırımcı; ihtiyatlı aşamalandırma',kay:'UNIDO s.103'},
 {id:'r7',alan:'Mevzuat',ad:'Bir yıl içinde katılımcı bulunamazsa bölgenin tasfiyesi',adim:['G7'],birim:'Satış',onlem:'Tanıtım planı açık artırmadan önce başlar; ön talep formları canlı tutulur',kay:'ZRU-604 m.22'},
 {id:'r8',alan:'Mevzuat',ad:'Katılımcı yatırıma süresinde başlamazsa kira feshi',adim:['G8'],birim:'Satış',onlem:'Yatırım anlaşmasında takvim; katılımcı süre takibi',kay:'ZRU-604 m.22'},
 {id:'r9',alan:'İşletme',ad:'Kaza ve olağan dışı durumlar: hava, su, toprak, altyapı, insan sağlığı',adim:['G14'],birim:'Fen işleri',onlem:'İSG ve acil durum planı; işletmeye devirden önce tatbikat',kay:'UNIDO s.104'}
];
const RKA=['Planlama','Geliştirme','Finansal','Pazar','Mevzuat','İşletme','Stratejik'];
const RKS=[['','Seçin'],['1','Düşük'],['2','Orta'],['3','Yüksek']];
const RKD=[['acik','Açık'],['izle','İzleniyor'],['kapandi','Kapandı']];
let RK={d:{},ek:[]};
try{ RK=Object.assign({d:{},ek:[]},JSON.parse(localStorage.getItem('iq61-risk')||'{}')); }catch(e){}
const rkSakla=()=>{ try{ localStorage.setItem('iq61-risk',JSON.stringify(RK)); }catch(e){} };
const rkList=()=>RISKV.concat(RK.ek);
const rkDur=r=>Object.assign({o:'',e:'',s:'acik'},RK.d[r.id]||{});
function rkDuzey(d){ if(!d.o||!d.e) return ['Değerlendirilmedi','']; const x=d.o*d.e; return x>=6?['Yüksek','late']:x>=3?['Orta','onayda']:['Düşük','gecildi']; }
const rkAcik=()=>rkList().filter(r=>rkDur(r).s!=='kapandi').length;
function rkSec(kind,id,v,L){ return `<select data-rkc="${kind}" data-id="${id}" aria-label="${kind==='o'?'Olasılık':kind==='e'?'Etki':'Durum'}">${L.map(x=>`<option value="${x[0]}" ${String(v)===x[0]?'selected':''}>${esc(x[1])}</option>`).join('')}</select>`; }
function rkRef(id){ return ADIM[id]&&dugum(id)?ref(id):`<span class="ref no" title="Bu profilde kapalı">${id}</span>`; }
function rkSatir(r){ const d=rkDur(r), z=rkDuzey(d);
  return `<div class="rk-r ${d.s==='kapandi'?'kp':''}"><span class="rk-n"><b>${esc(r.ad)}</b><small>${esc(r.alan)} · ${esc(r.birim)} · ${esc(r.kay)}</small><small class="rk-o">${esc(r.onlem)}</small></span>
    <span class="refs">${r.adim.map(rkRef).join('')}</span>
    <label class="rk-s">Olasılık${rkSec('o',r.id,d.o,RKS)}</label><label class="rk-s">Etki${rkSec('e',r.id,d.e,RKS)}</label>
    <span class="pill ${z[1]}">${ic(z[1]==='late'?'alert':z[1]==='gecildi'?'check':z[1]?'chart':'search')}${z[0]}</span><label class="rk-s">Durum${rkSec('s',r.id,d.s,RKD)}</label>${r.ek?`<button class="link" data-act="rksil" data-id="${r.id}">Sil</button>`:'<span></span>'}</div>`; }
function riskSayfa(){
  const L=rkList(), F=ui.frm, say={Yüksek:0,Orta:0,Düşük:0,Değerlendirilmedi:0};
  L.forEach(r=>{ if(rkDur(r).s!=='kapandi') say[rkDuzey(rkDur(r))[0]]++; });
  const opt=(l,v)=>l.map(x=>`<option ${v===x?'selected':''}>${esc(x)}</option>`).join('');
  const gr=RKA.filter(a=>L.some(r=>r.alan===a));
  return `<div class="page-h"><span class="ico">${ic('alert')}</span><div><h1>Risk kaydı</h1><p class="num">${L.length} risk · ${rkAcik()} açık · ${say.Yüksek} yüksek · ${say.Orta} orta · ${say.Düşük} düşük · ${say.Değerlendirilmedi} değerlendirilmedi</p></div></div>
    ${gvLejant([['chart','Olasılık × Etki','Seçin, düzey kendiliğinden hesaplanır',''],['route','İlgili adım','Her riskin yanında ilgili kurulum adımı var','']])}
    ${gr.map(a=>{ const R=L.filter(r=>r.alan===a); return kutu('rk-'+a,gvRiskIk(a),esc(a),R.length,`<div class="rk-t">${R.map(rkSatir).join('')}</div>`,true,'pad0'); }).join('')}
    ${kutu('rk-ekle','plus','Risk ekle','',`<div class="frm"><label>Risk<input data-f="rkad" value="${esc(F.rkad||'')}" placeholder="Ne olabilir?"></label><label>Alan<select data-f="rkalan">${opt(RKA,F.rkalan||'Planlama')}</select></label><label>İlgili adım<input data-f="rkadim" value="${esc(F.rkadim||'')}" placeholder="Örn. D7"></label><label>Önlem<input data-f="rkonlem" value="${esc(F.rkonlem||'')}" placeholder="Ne yapılacak?"></label><label>&nbsp;<button class="btn sm" data-act="rkekle">${ic('plus')}Ekle</button></label></div>`,false)}`;
}
function rkDegis(kind,id,v){ RK.d[id]=Object.assign(rkDur({id}),{[kind]:v}); rkSakla(); ui.fx.row=null; ciz(); }
function rkOlay(act,id){
  if(act==='rkekle'){ const F=ui.frm, ad=(F.rkad||'').trim(); if(!ad){ toast('Risk adı gerekli.'); return true; }
    const adim=(F.rkadim||id||'').toUpperCase().split(/[\s,;]+/).filter(Boolean);
    RK.ek.push({id:'e'+Date.now().toString(36),alan:F.rkalan||'Planlama',ad,adim,birim:ben().birimler[0]||ben().rol,onlem:(F.rkonlem||'').trim()||'Önlem yazılmadı',kay:'Kurucu kaydı',ek:true});
    ['rkad','rkadim','rkonlem'].forEach(k=>delete F[k]); rkSakla(); ciz(); toast('Risk eklendi.'); return true; }
  if(act==='rksil'){ RK.ek=RK.ek.filter(r=>r.id!==id); delete RK.d[id]; rkSakla(); ciz(); toast('Risk silindi.'); return true; }
  return false;
}
