import json,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
# Kaynak veriler (full.json, hat.json, tr.json) v61 sablon.js'ten üretildi; gen.py yalnız adım eşleme tablosu (P) için okunur.
src=open('gen.py').read()
exec(src.split("LAB=")[0])
exec("LAB="+src.split("LAB=")[1].split("\n")[0])
exec(src[src.index("SDX="):src.index("def chips")])
F=json.load(open('full.json'));H=json.load(open('hat.json'));T=json.load(open('tr.json'))
app=open('../cekirdek/v61/app.html').read()
IC=dict(re.findall(r"(\w+):'([^']*)'",re.search(r"const IC=\{(.*?)\};",app,re.S).group(1)))
DEV={}
for ph,ik,items in P:
  for (i,ad,gon,dr,ak,ds,sure,cik,day,t) in items:
    DEV[i]={'who':[LAB[a][0] for a in ak],'is':ds,'sure':sure,'day':day,'tey':bool(t)} if ds else None
# Türkiye mevzuat özeti (kaynak: iqostim/kaynaklar/mevzuat/ notları) ve Özbekistan için öneri taslağı
TRN={
'D0':('4562 m.15: arsa satışı yönetim kurulu yetkisinde, müteşebbis heyet ilkeleriyle ve şeffaf yapılır; Bakanlığa bilgi verilir. m.18: tahsis edilen arsa amaç dışı kullanılamaz, borç bitmeden ve üretime geçmeden satılamaz (tapuya şerh). Uyg. Yön. m.23(2): tahsis ve satış ilkeleri yönetim kuruluna devredilemez.','Yönetim şirketi parsel tahsis ve kira ilkelerini yazılı belirler, yetkili organa bildirir.',0),
'D1':('Yer Seçimi Yön. Ek-2 yatırımcı ön talep formu: firma, sermaye, sektör, istenen arazi, istihdam, enerji ve su tüketimi, sabit yatırım. Bölgeye talep olduğunu gösterir. Uyg. Yön. m.54/A metni okunamadı.','Yönetim şirketi ön talep formlarını toplar; teklif dosyasındaki iş planına talep kanıtı olarak eklenir. Bakanlık dosyada arar.',1),
'D2':('4562 m.3: OSB türleri tanımlıdır (karma, ihtisas: aynı sektör grubu).','Bölge türü ve uzmanlaşma teklif dosyasında yazılır (ZRU-604 m.9, m.21); bakanlık türü teyit eder.',0),
'E1':('4562 m.12: OSB gelirleri tek tek sayılır (katılma payı, aidat, arsa satışı, altyapı katılım payı, su, elektrik, doğalgaz gelirleri, kira).','Yönetim şirketinin gelir kalemleri mevzuatta sayılır: kira, altyapı katılım payı, hizmet gelirleri.',0),
'D8':('Uyg. Yön. m.36(1): imar planı sanayi parsellerini, ortak kullanım ve hizmet alanlarını ve plan şartnamesini içerir. m.36(2): rezerv alan Bakanlık yetkisindedir. m.45 (özel OSB) okunamadı.','Genel planın zorunlu içeriği belirlenir: sanayi parselleri, ortak alanlar, hizmet alanları, plan şartnamesi.',1),
'D12':('4562 m.26 (özel OSB). Proje kapsamına dair madde metni notlarda yok.','Altyapı uygulama projelerinin kapsamı ve kimin onaylayacağı tanımlanır.',1),
'F1':('4562 m.23: Bakanlık kredisi kullanan OSB’de ihale usulünü Bakanlık belirler ve denetler. Usulün ayrıntısı okunamadı.','Devlet bütçesiyle yapılan altyapıda (ZRU-604 m.6) ihale usulünü yetkili organ belirler.',1),
}
def trbox(i):
    t=T[i]; n=TRN.get(i)
    law=not t['day'].startswith('Öneri') or bool(n)
    return {'sec':'oner' if n else 'yok','ng':NG.get(i,'Devlet adımı yok.'),'tr':{'ad':t['ad'],'muh':t['muh'],'day':t['day'],'not':n[0] if n else 'Türkiye’de bu adım mevzuatta düzenlenmemiş, uygulamayla yürür. Dayanak yok.','oner':n[1] if n else '','tey':bool(n and n[2]),'law':bool(n)}}
def prow(i):
    f=F[i]; o={'id':i,'ad':f['ad'],'alt':f['birim']+' · '+f['muhatap']+' · '+str(len(f['belgeler']))+' evrak','tey':f['teyit']}
    if i=='C10': o={'id':'C10','bos':{'sec':'yok','ng':FN['C10'],'tr':None}}
    return o
def row(i):
    d=DEV[i]
    return {'l':prow(i),'r':({'id':'','ad':d['is'],'who':d['who'],'alt':(('Süre: '+d['sure']+' · ') if d['sure'] else '')+'Dayanak: '+d['day'],'tey':d['tey']} if d else {'bos':trbox(i)})}
EX={'E':[{'l':{'bos':{'sec':'yok','ng':'Bütçeyi devlet ayırır. Özel sektör adımı yok.','tr':{'ad':'Bakanlık kredisi ve teşvik uygunluğu','muh':'Bakanlık','day':'Kanun m.14; Uyg. Yön. m.49-51 (okunamadı)','not':'4562 m.14: OSB, proje, genel idare, ilk altyapı ve kamulaştırma için Bakanlık kredisi kullanır; teminat ve tip sözleşme şarttır.','oner':'Yönetim şirketi altyapı bütçe talebini gelişim programıyla birlikte sunar.','tey':True,'law':True}}},
          'r':{'id':'','ad':'Altyapı için devlet bütçesi','who':['Bakanlık'],'alt':'Dayanak: ZRU-604 m.6 (mühendislik ve yol altyapısına kaynak)','tey':False}}],
    'G':[{'l':{'bos':{'sec':'oner','ng':'Takibi devlet yapar. Özel sektör adımı yok.','tr':{'ad':'Yatırım sürelerinin takibi','muh':'OSB yönetimi, Bakanlık','day':'Uyg. Yön. m.60 (okunamadı)','not':'Türkiye’de tahsis edilen parselde yatırım süreleri yönetmelikle belirlenir (Uyg. Yön. m.60). Madde metni okunamadı.','oner':'Yönetim şirketi ilk katılımcı kaydını ve ilk yatırımın başladığını yetkili organa bildirir (1 yıl ve 6 ay süreleri).','tey':True,'law':True}}},
          'r':{'id':'','ad':'Katılımcı ve süre takibi','who':['Bakanlık'],'alt':'Dayanak: ZRU-604 m.22 (1 yılda katılımcı, 6 ayda yatırım yoksa tasfiye riski)','tey':False}}]}
ik={'A':'building','B':'map','C':'shield','D':'layout','E':'wallet','F':'helmet','G':'key'}
M=[{'g':'','k':'','ad':'Genel bakış','ik':'home','rows':[],'info':'Adım içermez, özet ekranı.'}]
for h in H['h']:
    M.append({'g':'Kurulum','k':h['id'],'ad':h['ad'],'ik':ik[h['id']],'rows':[row(i) for i in h['s']]+EX.get(h['id'],[])})
M.append({'g':'Takip','k':'','ad':'Kapılar','ik':'gate','rows':[{'l':{'id':k['id'],'ad':k['ad'],'alt':'Kanıt: '+k['kanit'],'tey':k['tey']},'r':{'id':'','ad':'Onay makamı: '+k['makam'],'who':[],'alt':'Dayanak: '+k['day'],'tey':k['tey']}} for k in H['k']]})
for ad,i in [('Parseller','map'),('Evrak','file'),('Konsept proje 3B','cube'),('Kayıt','list')]:
    M.append({'g':'Takip','k':'','ad':ad,'ik':i,'rows':[],'info':'Adım içermez, kurulumdaki kayıtları gösteren ekran.'})
M.append({'g':'','k':'','ad':'Diğer','ik':'menu','rows':[],'info':'Simülasyon, bütçe, banka, insan kaynakları, araçlar, kullanıcılar, ülke uyarlaması. Adım içermez.'})
need={m['ik'] for m in M}
page=open('tpl3.html').read().replace('%IC%',json.dumps({k:IC[k] for k in need})).replace('%M%',json.dumps(M,ensure_ascii=False))
open('index.html','w').write(page)
# Platform içi ekranın verisi (v61 build.py bunu bakanlik.js ile birlikte gömer)
BKV=[{'k':m['k'] or 'Ö','ad':m['ad'],'rows':m['rows']} for m in M if m['rows']]
open('../cekirdek/v61/bakanlik-veri.js','w').write('/* gen3.py üretir: iqostim/yan-yana/gen3.py. Elle değiştirmeyin. */\nconst BKV='+json.dumps(BKV,ensure_ascii=False)+';\n')
R=[r for m in M if m['g']=='Kurulum' for r in m['rows']]
print(len(R),sum('bos' in r['r'] for r in R),sum('bos' in r['l'] for r in R),sum(r['r'].get('bos',{}).get('sec')=='oner' for r in R))
