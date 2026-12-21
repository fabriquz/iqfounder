/* ---------- V101: her adımın yanında bakanlık karşılığı (hat sayfalarında). Her adımın iki yanı: dolu ya da boş.
   Boş yanda "Gerek yok / Adım öner"; öneri = Türkiye'de nasıl yapıldığı (madde) + Özbekistan için uyarlanmış adım. Veri: bakanlik-veri.js ---------- */
const BK={ac:{},sec:{}};
try{ BK.sec=JSON.parse(localStorage.getItem('iq61-bakanlik-sec')||'{}'); }catch(e){}
const BKY={}, BKEK={};   // adım/kapı id -> bakanlık yanı; hat -> yalnız bakanlıkta olan satırlar
BKV.forEach(m=>m.rows.forEach((r,j)=>{ if(r.l.id) BKY[r.l.id]=r.r; else if(m.k!=='Ö') (BKEK[m.k]=BKEK[m.k]||[]).push(Object.assign({key:m.k+'-ek'+j},r)); }));
const bkSec=(key,b)=>BK.sec[key]||b.sec;
// Açılır-kapanır kart: kapalıyken yalnız konu ikonu + ad; açılınca kurumlar, süre ve dayanak
const bkAcik=(key,pair)=>BK.ac[key]!==undefined?BK.ac[key]:(!!pair&&ui.acik===pair);
function bkKart(s,l,key,pair){
  const ik=/^Onay makamı/.test(s.ad)?'gate':konuIk(s.ad,'flag'), op=bkAcik(key,pair);
  const alt=String(s.alt||'').split(' · ').map(x=>{ const m=x.match(/^(Süre|Dayanak):\s*(.*)$/); return m?`<span>${ic(m[1]==='Süre'?'clock':'book')}<span>${m[1]}: ${esc(m[2])}</span></span>`:`<span>${esc(x)}</span>`; }).join('');
  return `<div class="bkc ${l?'l':''} ${op?'op':''}"><button class="bkch" data-act="bkkart" data-id="${key}" data-v="${op?1:0}" aria-expanded="${op}"><span class="bki">${ic(ik)}</span><span class="bkn"><b>${esc(s.ad)}</b>${s.tey?'<span class="tag teyit sm">teyit bekliyor</span>':''}</span><span class="chev">${ic('chev')}</span></button>`
    +(op?`<div class="bkd">${s.who&&s.who.length?`<div class="bkw">${s.who.map(w=>`<span class="tag">${ic(kurumIk(w))}${esc(w)}</span>`).join('')}</div>`:''}<div class="bka">${alt}</div></div>`:'')+'</div>';
}
function bkKutu(b,key){
  const sec=bkSec(key,b), op=!!BK.ac[key], t=b.tr, oz=sec==='yok'?b.ng:(t&&t.oner?t.oner:'Öneri henüz yazılmadı.');
  let h=`<div class="bkx ${sec==='oner'?'on':''}"><div class="bkt"><span class="bkg"><button class="${sec==='yok'?'on':''}" data-act="bksec" data-id="${key}" data-v="yok" aria-pressed="${sec==='yok'}">${ic('minus')}Gerek yok</button><button class="${sec==='oner'?'on':''}" data-act="bksec" data-id="${key}" data-v="oner" aria-pressed="${sec==='oner'}">${ic('bulb')}Adım öner</button></span>`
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
function bkYan(id){ const r=BKY[id]; if(!r) return bkKutu({sec:'yok',ng:'Bakanlık karşılığı henüz bağlanmadı.',tr:null},'r'+id); return r.bos?bkKutu(r.bos,'r'+id):bkKart(r,0,'k'+id,id); }
// Yalnız bakanlıkta olan adımlar: sol yan boş
function bkEk(hat){ return (BKEK[hat]||[]).map(r=>`<div class="bkp"><div class="bkpl">${bkKutu(r.l.bos,'l'+r.key)}</div><div class="bkpr">${bkKart(r.r,0,'k'+r.key)}</div></div>`).join(''); }
function bkAnahtar(hat){ const L=[]; hatAdim(hat).forEach(a=>{ L.push(a.id); SABLON.kapilar.filter(k=>k.sonra===a.id).forEach(k=>L.push(k.id)); }); return L; }
function bkSay(hat){ let d=0,y=0,n=0; bkAnahtar(hat).forEach(id=>{ const r=BKY[id]; if(r&&!r.bos) d++; else if(r&&bkSec('r'+id,r.bos)==='oner') n++; else y++; }); d+=(BKEK[hat]||[]).length; return {d,y,n}; }
function bkTik(act,id,b){
  if(act==='bkac'){ BK.ac[id]=!BK.ac[id]; }
  else if(act==='bkkart'){ BK.ac[id]=b.dataset.v!=='1'; }
  else if(act==='bksec'){ BK.sec[id]=b.dataset.v; try{ localStorage.setItem('iq61-bakanlik-sec',JSON.stringify(BK.sec)); }catch(e){} }
  else if(act==='bkhep'){ const K=bkAnahtar(id).filter(x=>BKY[x]&&BKY[x].bos).map(x=>'r'+x).concat((BKEK[id]||[]).map(r=>'l'+r.key)), any=K.some(k=>BK.ac[k]); K.forEach(k=>{ BK.ac[k]=!any; }); }
  ciz();
}
