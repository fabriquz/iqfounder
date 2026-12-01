/* ---------- V101: her adımın yanında bakanlık karşılığı (hat sayfalarında). Her adımın iki yanı: dolu ya da boş.
   Boş yanda "Gerek yok / Adım öner"; öneri = Türkiye'de nasıl yapıldığı (madde) + Özbekistan için uyarlanmış adım. Veri: bakanlik-veri.js ---------- */
const BK={ac:{},sec:{}};
try{ BK.sec=JSON.parse(localStorage.getItem('iq61-bakanlik-sec')||'{}'); }catch(e){}
const BKY={}, BKEK={};   // adım/kapı id -> bakanlık yanı; hat -> yalnız bakanlıkta olan satırlar
BKV.forEach(m=>m.rows.forEach((r,j)=>{ if(r.l.id) BKY[r.l.id]=r.r; else if(m.k!=='Ö') (BKEK[m.k]=BKEK[m.k]||[]).push(Object.assign({key:m.k+'-ek'+j},r)); }));
const bkSec=(key,b)=>BK.sec[key]||b.sec;
function bkKart(s,l){
  return `<div class="bkc ${l?'l':''}"><div class="bkn"><b>${esc(s.ad)}</b>${s.tey?'<span class="tag teyit">teyit bekliyor</span>':''}</div>`
    +(s.who&&s.who.length?`<div class="bkw">${s.who.map(w=>`<span class="tag">${esc(w)}</span>`).join('')}</div>`:'')+`<div class="bka">${esc(s.alt)}</div></div>`;
}
function bkKutu(b,key){
  const sec=bkSec(key,b), op=!!BK.ac[key], t=b.tr, oz=sec==='yok'?b.ng:(t&&t.oner?t.oner:'Öneri henüz yazılmadı.');
  let h=`<div class="bkx ${sec==='oner'?'on':''}"><div class="bkt"><span class="bkg"><button class="${sec==='yok'?'on':''}" data-act="bksec" data-id="${key}" data-v="yok" aria-pressed="${sec==='yok'}">Gerek yok</button><button class="${sec==='oner'?'on':''}" data-act="bksec" data-id="${key}" data-v="oner" aria-pressed="${sec==='oner'}">Adım öner</button></span>`
    +`<span class="bko">${esc(oz)}</span><button class="bkv" data-act="bkac" data-id="${key}" aria-expanded="${op}" aria-label="Kutuyu aç ya da kapat">${ic('chev')}</button></div>`;
  if(op){
    if(sec==='yok') h+=`<p>${esc(b.ng)}</p>`;
    else if(!t) h+='<p>Türkiye karşılığı henüz bağlanmadı.</p>';
    else h+=`<div class="bkr"><div class="bkh">Türkiye’de nasıl yapılıyor${t.tey?' <span class="tag teyit">teyit bekliyor</span>':''}</div><b>${esc(t.ad)}</b> · Muhatap: ${esc(t.muh)}<br>${esc(t.not)}${t.law?`<br><b>Dayanak:</b> ${esc(t.day)}`:''}</div>`
      +`<div class="bkr uz"><div class="bkh">Özbekistan için önerilen adım</div>${t.oner?esc(t.oner):'Türkiye’de mevzuat dayanağı olmadığı için öneri yazılmadı.'}</div>`;
  }
  return h+'</div>';
}
// Bir adımın ya da kapının bakanlık yanı
// Bölge türüne göre bakanlık yanı: devlet kuran türlerde direksiyon ve kuruluş kararı adımları, kapılarda güncel onay makamı
const BR=(ad,who,alt,tey)=>({id:'',ad,who,alt,tey:!!tey});
const BKT={
 'UZ-SEZ':{A1:BR('Teklifi birlikte verir',['Bakanlık','Hokimlik'],'Dayanak: m.20'),A2:BR('Direksiyonu kurar',['Bakanlar Kurulu'],'Dayanak: BK № 196',1),A3:BR('Direksiyon bütçesini ve hesabını açar',['Diğer kurum'],'Dayanak: öneri',1),A4:BR('İdari Konsey bileşimini belirler',['Bakanlar Kurulu'],'Dayanak: BK № 196',1),A6:BR('Tüzük taslağını hazırlatır',['Bakanlık'],'Dayanak: BK № 196'),A7:BR('Tüzüğü onaylar',['Bakanlar Kurulu'],'Dayanak: BK № 196',1),A8:BR('Direksiyonu tescil eder',['Diğer kurum'],'Dayanak: usul teyit',1),A9:BR('Direksiyonu koordine eder ve denetler',['Bakanlık'],'Dayanak: BK № 196',1)},
 'UZ-KSZ':{A1:BR('Mutabakat dosyasını alır',['Bakanlık','Hokimlik'],'Dayanak: BK № 134 m.6'),A2:BR('Direksiyonu kurar',['Hokimlik'],'Dayanak: BK № 134 m.8-9'),A3:BR('Direksiyon bütçesini açar',['Hokimlik'],'Dayanak: öneri',1),A4:BR('İdari Konsey bileşimini belirler',['Hokimlik','Bakanlık'],'Dayanak: BK № 134',1),A6:BR('Tüzük taslağını hazırlatır',['Hokimlik'],'Dayanak: BK № 134 Ek-1'),A7:BR('Tüzüğü onaylar',['Hokimlik'],'Dayanak: BK № 134 m.8'),A8:BR('Direksiyonu tescil eder',['Diğer kurum'],'Dayanak: usul teyit',1),A9:BR('Direktörü atar, bakanlıkla mutabık kalır',['Hokimlik','Bakanlık'],'Dayanak: BK № 134 m.9'),C1:BR('Mutabakat dosyasını inceler',['Bakanlık'],'Dayanak: BK № 134 m.6'),C2:BR('Teklifi bakanlığa ve Kenese sunar',['Hokimlik'],'Dayanak: BK № 134 m.6'),C3:BR('Mutabakat verir',['Bakanlık'],'Dayanak: BK № 134 m.4'),C10:BR('Kuruluş kararını verir',['Kenes'],'Dayanak: BK № 134 m.4')},
 'UZ-YSZ':{A1:BR('Teklifi hazırlar',['Hokimlik'],'Dayanak: BK № 294 m.4'),A2:BR('Ortak direksiyonu kurar',['Hokimlik'],'Dayanak: teyit',1),A3:BR('Direksiyon bütçesini açar',['Hokimlik'],'Dayanak: öneri',1),A4:BR('Koordinasyonu kurar',['Hokimlik'],'Dayanak: BK № 294',1),A6:BR('Tüzük taslağını hazırlatır',['Hokimlik'],'Dayanak: teyit',1),A7:BR('Tüzüğü onaylar',['Hokimlik'],'Dayanak: teyit',1),A8:BR('Direksiyonu tescil eder',['Diğer kurum'],'Dayanak: usul teyit',1),A9:BR('Direktörü atar',['Hokimlik'],'Dayanak: teyit',1),C1:BR('Dosyayı inceler',['Bakanlık'],'Dayanak: BK № 294 m.5'),C2:BR('Sınırları hokimlik kararıyla onaylar',['Hokimlik'],'Dayanak: BK № 294 m.4'),C3:BR('Uygunluk görüşünü verir (1 hafta)',['Bakanlık'],'Dayanak: BK № 294 m.6',1),C10:BR('Kararı verir (10 gün)',['Bakanlar Kurulu'],'Dayanak: BK № 294 m.7')}
};
function bkSatir(id){
  const t=BKT[SABLON.pid]; if(t&&t[id]) return t[id];
  const r=BKY[id], k=SABLON.kapilar.find(x=>x.id===id);
  if(r&&!r.bos&&k) return {id:'',ad:'Onay makamı: '+k.makam,who:[],alt:'Dayanak: '+k.dayanak,tey:!!k.teyit};
  return r;
}
function bkYan(id){ const r=bkSatir(id); if(!r) return bkKutu({sec:'yok',ng:'Bakanlık karşılığı henüz bağlanmadı.',tr:null},'r'+id); return r.bos?bkKutu(r.bos,'r'+id):bkKart(r); }
// Yalnız bakanlıkta olan adımlar: sol yan boş
function bkEk(hat){ return (BKEK[hat]||[]).map(r=>`<div class="bkp"><div class="bkpl">${bkKutu(r.l.bos,'l'+r.key)}</div><div class="bkpr">${bkKart(r.r)}</div></div>`).join(''); }
function bkAnahtar(hat){ const L=[]; hatAdim(hat).forEach(a=>{ L.push(a.id); SABLON.kapilar.filter(k=>k.sonra===a.id).forEach(k=>L.push(k.id)); }); return L; }
function bkSay(hat){ let d=0,y=0,n=0; bkAnahtar(hat).forEach(id=>{ const r=bkSatir(id); if(r&&!r.bos) d++; else if(r&&bkSec('r'+id,r.bos)==='oner') n++; else y++; }); d+=(BKEK[hat]||[]).length; return {d,y,n}; }
function bkTik(act,id,b){
  if(act==='bkac'){ BK.ac[id]=!BK.ac[id]; }
  else if(act==='bksec'){ BK.sec[id]=b.dataset.v; try{ localStorage.setItem('iq61-bakanlik-sec',JSON.stringify(BK.sec)); }catch(e){} }
  else if(act==='bkhep'){ const K=bkAnahtar(id).filter(x=>bkSatir(x)&&bkSatir(x).bos).map(x=>'r'+x).concat((BKEK[id]||[]).map(r=>'l'+r.key)), any=K.some(k=>BK.ac[k]); K.forEach(k=>{ BK.ac[k]=!any; }); }
  ciz();
}
