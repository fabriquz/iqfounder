/* ---------- V101: özel sektör ve bakanlık akışı yan yana. Her adımın iki yanı: dolu ya da boş.
   Boş yanda "Gerek yok / Adım öner"; öneri = Türkiye'de nasıl yapıldığı (madde) + Özbekistan için uyarlanmış adım. Veri: bakanlik-veri.js ---------- */
const BK={hat:'C',ac:{},sec:{}};
try{ BK.sec=JSON.parse(localStorage.getItem('iq61-bakanlik-sec')||'{}'); }catch(e){}
const bkSec=(key,b)=>BK.sec[key]||b.sec;
function bkKart(s,v){
  return `<div class="bkc ${v?'v':''}"><div class="bkn">${s.id?`<span class="bki">${s.id}</span>`:''}<b>${esc(s.ad)}</b>${s.tey?'<span class="tag teyit">teyit bekliyor</span>':''}</div>`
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
function bakanlikSayfa(){
  const m=BKV.find(x=>x.k===BK.hat)||BKV[0], R=m.rows; let o=0,d=0,y=0,n=0;
  R.forEach((r,j)=>{ if(!r.l.bos) o++; const b=r.r.bos; if(!b) d++; else if(bkSec(m.k+'r'+j,b)==='oner') n++; else y++; });
  const chips=BKV.map(x=>`<button class="chip ${x.k===m.k?'on':''}" data-act="bkhat" data-id="${x.k}" data-noc>${x.k==='Ö'?'':`<b>${x.k}</b> `}${esc(x.ad)}</button>`).join('');
  const rows=R.map((r,j)=>`<div class="bkrw">${r.l.bos?bkKutu(r.l.bos,m.k+'l'+j):bkKart(r.l)}${r.r.bos?bkKutu(r.r.bos,m.k+'r'+j):bkKart(r.r,1)}</div>`).join('');
  return `<div class="page-h"><span class="ico">${ic('layout')}</span><div><h1>Bakanlık akışı <span class="tag">V101</span></h1><p>Her adımın iki yanı var: dolu ya da boş. Boş yanda “Gerek yok” ya da “Adım öner” seçilir.</p></div></div>
    <div class="chips" style="display:flex;flex-wrap:wrap">${chips}</div>
    <div class="bkhd"><h2>Özel sektör akışı <span class="num">${o} adım</span></h2><h2 class="v">Bakanlık akışı <span class="num">${d} dolu · ${y} gerek yok · ${n} öneri</span></h2></div>
    <div class="bkal"><button class="btn sm" data-act="bkhep">Kutuları aç / kapat</button></div>
    <div class="bkl">${rows}</div>
    <p class="uynot">Kısaltmalar: 4562 = Türkiye OSB Kanunu, Uyg. Yön. = OSB Uygulama Yönetmeliği, Yer Seçimi Yön. = OSB Yer Seçimi Yönetmeliği, ZRU-604 = Özbekistan Özel Ekonomik Bölgeler Kanunu. Öneriler taslaktır.</p>`;
}
function bkTik(act,id,b){
  if(act==='bkhat'){ BK.hat=id; BK.ac={}; }
  else if(act==='bkac'){ BK.ac[id]=!BK.ac[id]; }
  else if(act==='bksec'){ BK.sec[id]=b.dataset.v; try{ localStorage.setItem('iq61-bakanlik-sec',JSON.stringify(BK.sec)); }catch(e){} }
  else if(act==='bkhep'){ const any=Object.keys(BK.ac).some(k=>BK.ac[k]); BK.ac={};
    if(!any){ const m=BKV.find(x=>x.k===BK.hat); m.rows.forEach((r,j)=>{ if(r.l.bos) BK.ac[m.k+'l'+j]=1; if(r.r.bos) BK.ac[m.k+'r'+j]=1; }); } }
  ciz();
}
