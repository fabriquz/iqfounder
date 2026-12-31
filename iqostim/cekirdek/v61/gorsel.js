/* ---------- Görsel anlatım (deneme, 2026-12-31) ----------
   İlke: bir şey anlatılırken önce ikon ya da görsel, yazı en kısa hâliyle yanında.
   Bu dosya ilk iki örnek ekranı kurar: adım kartı (başlık sayfası) ve Yapılacaklar.
   Yeni yardımcılar burada; app.html yalnız bunları çağırır. CSS de burada (yalnız ölçü değişkenleri). */
const gvRenk=h=>(typeof AKH!=='undefined'&&AKH[h])||'var(--accent)';
const gvDG={tamam:'ok',gecildi:'ok',onayda:'apr',onay_bekliyor:'apr',devam:'run',acik:'acik',hazir:'acik',kilitli:'kilit',kapali:'kilit',plan:'kilit',atlandi:'kilit'};
/* Durum rozeti: yalnız ikon, renkli daire; adı ipucunda ve ekran okuyucuda */
const gvDurum=(d,b)=>`<span class="gvd g-${gvDG[d]||'kilit'} ${b?'b':''}" title="${AD[d]||''}" role="img" aria-label="${AD[d]||''}">${ic(PIK[d]||'lock')}</span>`;
/* Teyit bekliyor: sarı ünlem */
const gvTeyit=()=>`<span class="gvt" title="Mevzuat dayanağı teyit bekliyor" role="img" aria-label="teyit bekliyor">!</span>`;
/* Belge sayacı: her belge bir kâğıt ikonu, yüklenen dolu */
function gvBelMini(a,st){ if(!a.belgeler.length) return '';
  const n=a.belgeler.filter((_,i)=>st.bel[i]).length;
  return `<span class="gvbm" title="Belge ${n}/${a.belgeler.length}">${a.belgeler.map((_,i)=>`<i class="${st.bel[i]?'on':''}"></i>`).join('')}</span>`; }
/* Akış düğümü: üstte büyük ikon/görsel, altta tek kelime başlık + kısa değer */
const gvDug=(gor,bas,v,cls)=>`<div class="gvn ${cls||''}"><div class="gvg">${gor}</div><small>${bas}</small><b>${v}</b></div>`;
const gvOk=`<span class="gvo">${ic('arrow')}</span>`;

/* Adım kartı: Ne zaman → Kim → Nasıl → Onay → Ne, soldan sağa resimli akış */
function gvAdim(a,st,sor){
  const kil=st.d==='kilitli', bit=bitti(a.id);
  const g=(a.girdi||[]).map(x=>MOTOR.ART[x]||x);
  const tarihS=st.d==='tamam'&&st.bit?`<em class="ok">${ic('check')}${tarih(st.bit)}</em>`:(st.d==='devam'||st.d==='onayda')&&st.bas?`<em>${ic('play')}${tarih(st.bas)}</em>`:'';
  const once=gvDug(`<span class="gvi ${kil?'kilit':'ok'}">${ic(g.length?(kil?'lock':'file'):'play')}${g.length&&!kil?`<i class="gvc">${ic('check')}</i>`:''}</span>`,'Ne zaman',g.length?esc(g.join(', ')):'Hemen',`gv-once`)+(tarihS?'':'');
  const kim=gvDug(`<span class="gva">${avatar(sor,40)}<i class="gvbi">${ic(kurumIk(a.birim)==='building'?'users':kurumIk(a.birim))}</i></span>`,'Kim',`${esc(a.birim)}<span class="gvs">${esc(sor.ad)}</span>`);
  const nb=a.belgeler.filter((_,i)=>st.bel[i]).length;
  const nas=a.belgeler.length?gvDug(`<span class="gvk">${a.belgeler.slice(0,3).map((b,i)=>`<span class="gvp ${st.bel[i]?'on':''}" title="${esc(b)}">${kagit(evrakCtx({id:a.id,i}),.1)}<i>${ic(st.bel[i]?'check':'upload')}</i></span>`).join('')}</span>`,'Nasıl',`<span class="num">${nb}/${a.belgeler.length}</span> belge`):gvDug(`<span class="gvi">${ic('send')}</span>`,'Nasıl','Onaya gönder');
  const onay=gvDug(`<span class="gva">${avatar(YON,40)}<i class="gvbi st">${ic('stamp')}</i></span>`,'Onay',`${esc(YON.rol)}<span class="gvs">${esc(YON.ad)}</span>`);
  const ne=gvDug(`<span class="gvi buyuk ${bit?'ok':''}" style="--hc:${gvRenk(a.hat)}">${ic(konuIk(MOTOR.ART[a.cikti]||a.cikti||a.ad,'out'))}${bit?`<i class="gvc">${ic('check')}</i>`:''}</span>`,'Ne',esc(MOTOR.ART[a.cikti]||a.cikti||a.ad),'gv-ne');
  return `<div class="gvf">${[once,kim,nas,onay,ne].join(gvOk)}</div>`
    +(tarihS?`<div class="gvz">${ic('cal')}${tarihS}</div>`:''); }
/* Adım içi kapalı başlıklar (içleri kapalı kuralı): başlıkta ikon özeti, içinde resimli akış */
function gvListe(a,st,sor){ return n5Is(a.id,gvAdim(a,st,sor),`<span class="gvku">${avatar(sor,22)}${avatar(YON,22)}</span>${gvBelMini(a,st)}`)+gvKutular(a.id,a.dayanak,a,a.muhatap||'','İlgili kurum'); }
function gvKapiListe(k,st,sor){ return n5Is(k.id,gvKapi(k,st,sor),`<span class="gvku">${avatar(sor,22)}${avatar(YON,22)}</span>`)+gvKutular(k.id,k.dayanak,k,k.makam||'','Onay makamı'); }
/* Onay noktası: Ne zaman → Kim → Kanıt → Onay → Ne */
function gvKapi(k,st,sor){
  const ok=st.d==='gecildi', g=(k.girdi||[]).map(x=>MOTOR.ART[x]||x);
  const once=gvDug(`<span class="gvi ${st.d==='kapali'?'kilit':'ok'}">${ic(st.d==='kapali'?'lock':'file')}</span>`,'Ne zaman',g.length?esc(g.join(', ')):esc(ADIM[k.sonra]?ADIM[k.sonra].ad:k.sonra)+' biter');
  const kim=gvDug(`<span class="gva">${avatar(sor,40)}</span>`,'Kim',`${esc(sor.rol)}<span class="gvs">${esc(sor.ad)}</span>`);
  const kan=gvDug(`<span class="gvk"><span class="gvp ${st.kanit?'on':''}" title="${esc(k.kanit)}">${kagit(evrakCtx({id:k.id}),.1)}<i>${ic(st.kanit?'check':'upload')}</i></span></span>`,'Kanıt',esc(k.kanit));
  const onay=gvDug(`<span class="gva">${avatar(YON,40)}<i class="gvbi st">${ic('stamp')}</i></span>`,'Onay',`${esc(YON.rol)}<span class="gvs">${esc(YON.ad)}</span>`);
  const ne=gvDug(`<span class="gvi buyuk ${ok?'ok':''}" style="--hc:${gvRenk(k.hat)}">${ic('gate')}${ok?`<i class="gvc">${ic('check')}</i>`:''}</span>`,'Ne',esc(k.ad),'gv-ne');
  return `<div class="gvf">${[once,kim,kan,onay,ne].join(gvOk)}</div>`
    +(ok&&st.t?`<div class="gvz">${ic('cal')}<em class="ok">${ic('check')}${tarih(st.t)}</em></div>`:''); }
/* Neden / Nerede: başlıkta ikon ve küçük önizleme (kurum ikonları), içi varsayılan kapalı */
function gvKutular(id,dayanak,n,muhatap,lab2){
  const L=/[:·→;]/.test(muhatap)?[muhatap]:muhatap.split(',').map(x=>x.trim()).filter(Boolean);
  const onz=`<span class="gvku">${L.slice(0,4).map(x=>`<i title="${esc(x)}">${ic(kurumIk(x))}</i>`).join('')}${L.length>4?`<b>+${L.length-4}</b>`:''}</span>`;
  const tur=n.teyit?`<span class="gvtur t" title="teyit bekliyor">${ic('alert')}</span>`:/^Öneri/.test(n.dayanak||'')?`<span class="gvtur o" title="öneri">${ic('bulb')}</span>`:`<span class="gvtur m" title="mevzuat">${ic('scale')}</span>`;
  return `<div class="n5x gvx">${kutu('n5-neden-'+id,'book','<span class="n5bk">Neden</span><span class="n5bl">Dayanak</span>',tur,`<p class="n5d">${esc(dayanak||'Dayanak yazılmadı.')}</p>`,false,'in n5b')}${kutu('n5-nerede-'+id,'building','<span class="n5bk">Nerede</span><span class="n5bl">'+lab2+'</span>',onz,n5Kurum(muhatap),false,'in n5b')}</div>`; }
/* Durum akışı: ikonlu daireler çizgiyle bağlı; yalnız şimdiki durumun adı yazılı */
function gvAkis(d,l){ const i=l.indexOf(d); if(i<0) return '';
  return `<div class="gvak" role="list">${l.map((x,j)=>`<span role="listitem" class="${j<i?'ok':j===i?'now':''}" title="${AD[x]}">${ic(j<i?'check':PIK[x])}${j===i?`<b>${AD[x]}</b>`:''}</span>`).join('<i></i>')}</div>`; }
/* Belgeler: kâğıt görüntüleri ızgarada; köşede durum, altında ad */
function gvBelgeler(a,st,aktif,yr){
  return `<div class="gvdocs">${a.belgeler.map((b,i)=>{ const v=st.bel[i], e=EVK.get(a.id,i);
    return `<div class="gvdoc ${v?'var':''}"><button class="pw" data-act="evrak" data-id="${a.id}" data-i="${i}" aria-label="Örnek görüntü: ${esc(b)}">${kagit(evrakCtx({id:a.id,i}),.2)}<i class="gvdc">${ic(v?'check':'upload')}</i><span class="gvdn num">${i+1}</span></button>
      <span class="gvdt">${esc(b)}</span><small>${v?`${ic('cal')}${tarih(v.t)}`:e?(e.k==='M'?`${ic('scale')}Mevzuat`:`${ic('bulb')}Öneri`):''}</small>
      ${!v&&st.d==='devam'&&aktif&&yr?`<button class="btn sm pri" data-act="bel" data-id="${a.id}" data-i="${i}">${ic('upload')}Yükle</button>`:''}</div>`; }).join('')}</div>`; }
/* Parsel muvafakati: 12 parsel kutucuğu, alınanlar dolu */
function gvParsel(){ const P=S.parsel, ok=p=>p.d!=='pazarlik'&&p.d!=='hazine', n=P.filter(ok).length;
  return `<div class="gvpr">${ic('hands')}<span class="gvpg">${P.map(p=>`<i class="${ok(p)?'on':p.d==='hazine'?'dv':''}" title="${esc(p.no)} · ${esc(PAD[p.d])}"></i>`).join('')}</span><b class="num">${n}/${P.length}</b><span class="gvs">${DEVLET()?'muvafakat':'satış vaadi'}</span><span style="flex:1"></span><button class="link" data-act="sayfa" data-id="arazi">${ic('map')}Parseller</button></div>`; }
/* Bağlantılar: önce → bu adım → sonra zinciri */
function gvZincir(a){ const on=[...a.onkosul.map(x=>ref(x)),...a.oneri.map(x=>ref(x,1))], ac=(ACAR[a.id]||[]).map(x=>ref(x));
  return `<div class="gvzn">${on.length?`<span class="gvzg">${on.join('')}</span>${gvOk}`:''}<span class="gvzb" style="--hc:${gvRenk(a.hat)}">${ic(konuIk(a.ad,'file'))}${a.id}</span>${ac.length?`${gvOk}<span class="gvzg">${ac.join('')}</span>`:''}</div>`; }

/* ---------- Yapılacaklar: listeler ---------- */
/* Satır kodu: aşama renginde, konu ikonuyla */
const gvKod=n=>{ const h=n.hat||(KAPI[n.id]&&KAPI[n.id].hat)||'A'; return `<span class="gvkd" style="--hc:${gvRenk(h)}">${ic(KAPI[n.id]?'gate':konuIk(n.ad,'file'))}<em ${KAPI[n.id]?'data-nono':''}>${KAPI[n.id]?h:n.id}</em></span>`; };
/* Eksik metnini ikon + sayıya çevirir */
function gvEksik(t){ const m=String(t).match(/^(\d+)\s+(.*)$/), n=m?m[1]:'', s=(m?m[2]:t).toLocaleLowerCase('tr');
  const ik=/belge/.test(s)?'file':/muvafakat|kullanıcı/.test(s)?'users':/vaadi|parsel/.test(s)?'grid':/işletim|modül/.test(s)?'gear':'alert';
  return `<span class="gve" title="${esc(t)}">${ic(ik)}<i>${ic('x')}</i>${n?`<b class="num">${n}</b>`:''}</span>`; }
/* Gösterge halkası */
const gvHalka=(v,m,ik,lab,cls)=>{ const p=m?Math.min(1,v/m):(m===null?1:0), r=17, c=2*Math.PI*r;
  return `<div class="gvh ${cls||''}" title="${lab}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="${r}" class="bg"/><circle cx="20" cy="20" r="${r}" class="fg" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}"/></svg><span class="gvhi">${ic(ik)}</span><div><b class="num">${v}${m!=null?`<small>/${m}</small>`:''}</b><span>${lab}</span></div></div>`; };

/* ---------- Bütün platform: ortak görsel yardımcılar ---------- */
/* Dayanak türü: terazi mevzuat, ünlem teyit, ampul öneri */
const gvTur=n=>n.teyit?`<span class="gvtur t" title="teyit bekliyor" role="img" aria-label="teyit bekliyor">${ic('alert')}</span>`:/^Öneri/.test(n.dayanak||'')?`<span class="gvtur o" title="öneri" role="img" aria-label="öneri">${ic('bulb')}</span>`:`<span class="gvtur m" title="mevzuat" role="img" aria-label="mevzuat">${ic('scale')}</span>`;
/* Kutu başlığındaki "n/m" sayısının yanına küçük doluluk halkası */
function gvOran(sag){ const m=String(sag).match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/); if(!m||+m[2]===0) return '';
  const p=Math.min(1,+m[1]/+m[2]), r=6, c=2*Math.PI*r;
  return `<svg class="gvor ${p>=1?'tam':''}" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="${r}" class="bg"/><circle cx="8" cy="8" r="${r}" class="fg" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}"/></svg>`; }
/* Açıklama paragrafı yerine ikonlu anahtar: [ikon, kısa ad, ipucu, renk] */
const gvLejant=L=>`<div class="gvlj">${L.map(x=>`<span class="${x[3]||''}" title="${esc(x[2])}">${ic(x[0])}<b>${x[1]}</b></span>`).join('')}</div>`;
/* Para özeti: giriş, çıkış, bütçe kullanımı */
function gvPara(f){ const k=f.plan?f.c/f.plan:0;
  return `<div class="gvpa"><div class="g"><span>${ic('in')}</span><div><b class="num">+${para(f.g)}</b><small>giriş</small></div></div><div class="c"><span>${ic('out')}</span><div><b class="num">−${para(f.c)}</b><small>çıkış</small></div></div>${gvHalka(0,0,'wallet','bütçe kullanımı','ay').replace(/stroke-dasharray="[^"]*"/,`stroke-dasharray="${(2*Math.PI*17*Math.min(1,k)).toFixed(1)} 200"`).replace(/<b class="num">.*?<\/b>/,`<b class="num">%${(k*100).toFixed(1).replace('.',',')}</b>`)}</div>`; }
/* Kayıt olayı: ne olduğunu gösteren ikon */
function gvOlay(t){ const s=String(t), k=/yüklendi/.test(s)?['upload','run']:/onaylandı|geçildi|tamamlandı/.test(s)?['check','ok']:/onaya gönderildi/.test(s)?['send','apr']:/başlatıldı/.test(s)?['play','run']:/açıldı|hazır/.test(s)?['unlock','acik']:/geri gönderildi/.test(s)?['undo','late']:/atlandı/.test(s)?['skip','kilit']:['dot','kilit'];
  return `<span class="gvd g-${k[1]} gvol" aria-hidden="true">${k[0]==='dot'?'<i></i>':ic(k[0])}</span>`; }
/* Nokta sırası: her adım bir nokta, biten dolu */
const gvNokta=(n,m,lab)=>`<span class="gvnks" title="${n}/${m} ${lab}">${Array.from({length:m},(_,i)=>`<i class="gvnk ${i<n?'on':''}"></i>`).join('')}</span>`;
/* Risk alanı ikonları */
const gvRiskIk=a=>({Planlama:'layout',Geliştirme:'crane',Finansal:'coin',Pazar:'mega',Mevzuat:'scale',İşletme:'gear',Çevre:'leaf',Arazi:'map'})[a]||'alert';

(function(){ const s=document.createElement('style'); s.textContent=`
.gvd{flex:none;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--sunk);color:var(--muted)}
.gvd svg.i{width:var(--ic-1);height:var(--ic-1)}
.gvd.g-ok{background:var(--ok);color:#06281a}.gvd.g-run{background:var(--run);color:#04223f}.gvd.g-apr{background:var(--apr);color:#1d0b45}
.gvd.g-acik{background:transparent;color:var(--run);box-shadow:inset 0 0 0 2px var(--run)}.gvd.g-kilit{background:var(--sunk);color:var(--faint)}
.gvt{flex:none;display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;background:var(--tey);color:#2b1d00;font-size:var(--fs-1);font-weight:800;line-height:1;margin-left:var(--s-1);vertical-align:1px}
.gvbm{flex:none;display:inline-flex;gap:3px;align-items:center;margin-right:var(--s-1)}
.box-h .gvbm{margin-left:var(--s-2)}
.gvbm i{width:9px;height:12px;border-radius:2px;box-shadow:inset 0 0 0 1.5px var(--faint);opacity:.8}
.gvbm i.on{background:var(--ok);box-shadow:none;opacity:1}
.row-h .gvra{flex:none;display:inline-flex;align-items:center;margin-right:var(--s-1);opacity:.95}
.gvf{display:flex;align-items:flex-start;gap:var(--s-1);padding:var(--s-3) var(--s-2);border-radius:var(--r);background:var(--sunk);border:1px solid var(--hair)}
.gvn{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px}
.gvn>small{font-size:var(--fs-1);color:var(--faint);text-transform:uppercase;letter-spacing:.06em;font-weight:700;margin-top:var(--s-1)}
.gvn>b{font-size:var(--fs-2);font-weight:600;line-height:var(--lh-s);color:var(--ink);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;max-width:100%}
.gvs{display:block;font-weight:400;color:var(--muted);font-size:var(--fs-1)}
.gvg{height:64px;display:flex;align-items:center;justify-content:center}
.gvo{flex:none;align-self:center;margin-top:-34px;color:var(--faint);opacity:.7}.gvo svg.i{width:var(--ic-2);height:var(--ic-2)}
.gvi{position:relative;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--surface);box-shadow:inset 0 0 0 1.5px var(--line);color:var(--muted)}
.gvi svg.i{width:var(--ic-3);height:var(--ic-3)}
.gvi.ok{color:var(--ok);box-shadow:inset 0 0 0 1.5px var(--ok)}.gvi.kilit{color:var(--faint)}
.gvi.buyuk{width:58px;height:58px;background:var(--hc);color:#fff;box-shadow:0 0 0 4px color-mix(in srgb,var(--hc) 25%,transparent)}
.gvi.buyuk svg.i{width:28px;height:28px}
.gvc{position:absolute;right:-3px;bottom:-3px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--ok);color:#06281a;border:2px solid var(--surface)}
.gvc svg.i{width:12px;height:12px;stroke-width:3}
.gva{position:relative;display:inline-flex}.gva .av{border-radius:50%;box-shadow:0 0 0 2px var(--surface),0 0 0 3.5px var(--line)}
.gvbi{position:absolute;right:-6px;bottom:-4px;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--surface);color:var(--accent);box-shadow:inset 0 0 0 1.5px var(--line)}
.gvbi.st{color:var(--apr)}.gvbi svg.i{width:13px;height:13px}
.gvk{display:inline-flex;align-items:flex-end}
.gvp{position:relative;display:inline-block;border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,.25);transform:rotate(-4deg);margin-left:-10px;opacity:.75}
.gvp:first-child{margin-left:0}.gvp:nth-child(2){transform:rotate(2deg)}.gvp:nth-child(3){transform:rotate(6deg)}.gvp.on{opacity:1}
.gvp>.pw{display:block;pointer-events:none}
.gvp>i{position:absolute;right:-5px;bottom:-5px;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--surface);color:var(--faint);box-shadow:inset 0 0 0 1.5px var(--line)}
.gvp.on>i{background:var(--ok);color:#06281a;box-shadow:none}.gvp>i svg.i{width:11px;height:11px;stroke-width:3}
.gvz{display:flex;align-items:center;gap:var(--s-1);margin-top:var(--s-2);font-size:var(--fs-1);color:var(--muted)}
.gvz em{font-style:normal;display:inline-flex;align-items:center;gap:var(--s-1);padding:2px var(--s-2);border-radius:999px;background:var(--run-soft);color:var(--run);font-weight:600}
.gvz em.ok{background:var(--ok-soft);color:var(--ok)}.gvz svg.i{width:var(--ic-1);height:var(--ic-1)}
.gvku{display:inline-flex;gap:3px;align-items:center}.gvku i{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--surface);color:var(--muted);box-shadow:inset 0 0 0 1px var(--line)}
.gvku .av{border-radius:50%;margin-left:-6px;box-shadow:0 0 0 2px var(--surface)}.gvku .av:first-child{margin-left:0}
.gvku i svg.i{width:12px;height:12px}.gvku b{font-size:var(--fs-1);color:var(--muted);margin-left:2px}
.gvtur{display:grid;place-items:center;width:22px;height:22px;border-radius:50%}.gvtur svg.i{width:13px;height:13px}
.gvtur.m{background:var(--ok-soft);color:var(--ok)}.gvtur.t{background:var(--tey-soft);color:var(--tey)}.gvtur.o{background:var(--accent-soft);color:var(--accent)}
.gvak{display:inline-flex;align-items:center;gap:0}
.gvak>span{display:inline-flex;align-items:center;gap:var(--s-1);height:26px;min-width:26px;justify-content:center;border-radius:999px;background:var(--sunk);color:var(--faint);padding:0 6px}
.gvak>span svg.i{width:var(--ic-1);height:var(--ic-1)}
.gvak>span.ok{background:var(--ok-soft);color:var(--ok)}.gvak>span.now{background:var(--ink);color:var(--bg);padding:0 var(--s-2) 0 var(--s-1)}
.gvak>span.now b{font-size:var(--fs-1);font-weight:700}
.gvak>i{width:14px;height:2px;background:var(--line)}
.gvdocs{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:var(--s-3);padding:var(--s-3)}
.gvdoc{display:flex;flex-direction:column;align-items:center;text-align:center;gap:var(--s-1)}
.gvdoc>.pw{position:relative;display:block;padding:0;border:0;background:none;cursor:pointer;border-radius:4px;box-shadow:0 3px 10px rgba(0,0,0,.28);opacity:.7}
.gvdoc.var>.pw{opacity:1}
.gvdoc>.pw>.pw{display:block}
.gvdc{position:absolute;right:-7px;bottom:-7px;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--surface);color:var(--faint);box-shadow:inset 0 0 0 1.5px var(--line)}
.gvdoc.var .gvdc{background:var(--ok);color:#06281a;box-shadow:none}.gvdc svg.i{width:14px;height:14px;stroke-width:2.6}
.gvdn{position:absolute;left:4px;top:4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:var(--fs-1);font-weight:700}
.gvdt{font-size:var(--fs-1);line-height:var(--lh-s);color:var(--ink);font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:var(--s-1)}
.gvdoc>small{display:inline-flex;align-items:center;gap:3px;font-size:var(--fs-1);color:var(--muted)}.gvdoc>small svg.i{width:12px;height:12px}
.gvpr{display:flex;align-items:center;gap:var(--s-2);padding:var(--s-2) var(--s-3);border-radius:var(--r);background:var(--sunk);border:1px solid var(--hair);color:var(--muted)}
.gvpr>svg.i{width:var(--ic-2);height:var(--ic-2);color:var(--accent)}.gvpr b{color:var(--ink);font-size:var(--fs-3)}
.gvpg{display:inline-flex;gap:3px}.gvpg i{width:14px;height:14px;border-radius:3px;box-shadow:inset 0 0 0 1.5px var(--faint)}
.gvpg i.on{background:var(--ok);box-shadow:none}.gvpg i.dv{box-shadow:inset 0 0 0 1.5px var(--run);background:var(--run-soft)}
.gvpr .link{display:inline-flex;align-items:center;gap:var(--s-1)}
.gvzn{display:flex;align-items:center;flex-wrap:wrap;gap:var(--s-2)}.gvzg{display:inline-flex;flex-wrap:wrap;gap:var(--s-1)}
.gvzn .gvo{margin-top:0}
.gvzb{display:inline-flex;align-items:center;gap:var(--s-1);padding:3px var(--s-2);border-radius:999px;background:var(--hc);color:#fff;font-weight:700;font-size:var(--fs-1)}
.gvkd{flex:none;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:40px;height:40px;border-radius:10px;background:color-mix(in srgb,var(--hc) 22%,transparent);color:var(--hc);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--hc) 45%,transparent);filter:brightness(1.35)}
.gvkd svg.i{width:var(--ic-2);height:var(--ic-2)}.gvkd em{font-style:normal;font-size:10px;font-weight:800;line-height:1;margin-top:2px}
.ar .gvm{display:inline-flex;align-items:center;gap:var(--s-1);flex:none}
.ar .gvm .av{border-radius:50%}
.gve{display:inline-flex;align-items:center;gap:2px;padding:2px var(--s-2) 2px var(--s-1);border-radius:999px;background:var(--late-soft);color:var(--late);position:relative}
.gve>svg.i{width:var(--ic-1);height:var(--ic-1)}.gve>i{display:inline-grid;margin-left:-5px;margin-top:8px}.gve>i svg.i{width:9px;height:9px;stroke-width:3.5}
.gve b{font-size:var(--fs-1);font-weight:700}
.gvlk{display:inline-flex;align-items:center;gap:var(--s-1);color:var(--faint)}.gvlk>svg.i{width:var(--ic-1);height:var(--ic-1)}
.gvlk .gvkc{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:20px;padding:0 5px;border-radius:6px;background:color-mix(in srgb,var(--hc) 22%,transparent);color:var(--hc);filter:brightness(1.35);font-size:var(--fs-1);font-weight:800}
.gvgec{display:inline-flex;align-items:center;gap:3px;padding:2px var(--s-2);border-radius:999px;background:var(--late-soft);color:var(--late);font-size:var(--fs-1);font-weight:700}.gvgec svg.i{width:12px;height:12px}
.gvh{display:flex;align-items:center;gap:var(--s-2);position:relative;padding:var(--s-1) var(--s-3)}
.gvh svg:not(.i){width:44px;height:44px;flex:none;transform:rotate(-90deg)}
.gvh circle{fill:none;stroke-width:4}.gvh circle.bg{stroke:var(--line)}.gvh circle.fg{stroke:var(--ok);stroke-linecap:round}
.gvh.ay circle.fg{stroke:var(--run)}.gvh.late circle.fg{stroke:var(--late)}.gvh.apr circle.fg{stroke:var(--apr)}
.gvhi{position:absolute;left:calc(var(--s-3) + 22px);top:50%;transform:translate(-50%,-50%);color:var(--muted);display:grid}.gvhi svg.i{width:var(--ic-1);height:var(--ic-1)}
.gvh b{font-size:var(--fs-4);color:var(--ink);line-height:1}.gvh b small{font-size:var(--fs-1);color:var(--muted);font-weight:500}
.gvh>div>span{display:block;font-size:var(--fs-1);color:var(--muted);margin-top:2px}
.gvbos{display:flex;align-items:center;gap:var(--s-2);padding:var(--s-2) var(--s-1);color:var(--muted);font-size:var(--fs-2)}
.gvbos>span{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--ok-soft);color:var(--ok)}
.gvor{width:14px;height:14px;vertical-align:-2px;margin-right:5px;transform:rotate(-90deg)}
.gvor circle{fill:none;stroke-width:2.6}.gvor .bg{stroke:var(--line)}.gvor .fg{stroke:var(--run);stroke-linecap:round}.gvor.tam .fg{stroke:var(--ok)}
.gvlj{display:flex;flex-wrap:wrap;gap:var(--s-2);margin:0 0 var(--s-3)}
.gvlj>span{display:inline-flex;align-items:center;gap:var(--s-1);padding:var(--s-1) var(--s-3) var(--s-1) var(--s-2);border-radius:999px;background:var(--sunk);color:var(--muted);font-size:var(--fs-1);cursor:help}
.gvlj>span svg.i{width:var(--ic-1);height:var(--ic-1)}.gvlj>span b{font-weight:600;color:var(--ink)}
.gvlj>span.m{color:var(--ok)}.gvlj>span.o{color:var(--accent)}.gvlj>span.ok{color:var(--ok)}
.ks{display:inline-flex;align-items:center;gap:3px}.ks svg.i{width:12px;height:12px}
.gvpa{display:flex;gap:var(--s-3);margin:0 0 var(--s-3);flex-wrap:wrap}
.gvpa>div{flex:1 1 200px;display:flex;align-items:center;gap:var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r);background:var(--sunk);border:1px solid var(--hair)}
.gvpa>div>span{display:grid;place-items:center;width:40px;height:40px;border-radius:50%}
.gvpa>div>span svg.i{width:var(--ic-3);height:var(--ic-3);stroke-width:2.4}
.gvpa .g>span{background:var(--ok-soft);color:var(--ok)}.gvpa .c>span{background:var(--late-soft);color:var(--late)}
.gvpa b{font-size:var(--fs-4);display:block;line-height:1.1}.gvpa .g b{color:var(--ok)}.gvpa .c b{color:var(--late)}
.gvpa small{font-size:var(--fs-1);color:var(--muted)}
.gvpa>.gvh{padding:var(--s-2) var(--s-3)}.gvpa>.gvh .gvhi{left:calc(var(--s-3) + 22px)}
.log .ev{grid-template-columns:118px minmax(0,1fr) auto;align-items:center}
.ev time{display:inline-flex;align-items:center}
.gvol{width:22px;height:22px;flex:none;margin-right:var(--s-2)}.gvol svg.i{width:12px;height:12px}
.gvol i{width:6px;height:6px;border-radius:50%;background:currentColor}
.gvkl{display:flex;align-items:center;flex-wrap:wrap;gap:var(--s-2);margin-top:var(--s-2)}
.gvkl .refs{margin:0}.gvkl .gvo{margin-top:0}
.gvkt{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--sunk);color:var(--muted);cursor:help}.gvkt svg.i{width:var(--ic-1);height:var(--ic-1)}
.gvyh{display:flex!important;align-items:center;gap:var(--s-2);flex-wrap:wrap}
.gvyh b{font-size:var(--fs-1);color:var(--muted);font-weight:600}
.gvnks{display:inline-flex;flex-wrap:wrap;gap:3px;max-width:260px}
.gvnk{display:inline-block;width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--faint)}
.gvnk.on{background:var(--ok);box-shadow:none}
.gvym{display:inline-flex;gap:3px;margin-left:var(--s-1)}
.gvym i{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--sunk);color:var(--faint)}
.gvym i.on{background:var(--ok);color:#06281a}.gvym i svg.i{width:11px;height:11px}
.gvyp{display:flex!important;align-items:center;gap:var(--s-1);flex-wrap:wrap}.gvyp svg.i{width:var(--ic-1);height:var(--ic-1)}.gvyp>span{opacity:.5;margin:0 var(--s-1)}
.pill svg.i{flex:none}
`; document.head.appendChild(s); })();
