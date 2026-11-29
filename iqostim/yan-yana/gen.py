import html,json
# (id, kurucu adım, kurucu gönderir, dir, [aktörler], devlet işi, süre, çıktı, dayanak, teyit)
H,M,B,C,K,D,Y='H','M','B','C','K','D','Y'  # Hokimlik, Bakanlık(MIIT), Bakanlar Kurulu, Cumhurbaşkanı, Kadastro/Tescil, Diğer kurum, Yönetim şirketi
P=[
('Kurucu yapı','building',[
('A1','Kurucu heyet veya şirket kararı','Heyet kararı, rol dağılımı','',[H,M],'Heyete temsilci verir','','Kurucu heyet','Öneri',1),
('A2','Yönetim şirketini kurar (AŞ veya LŞ)','Tüzük, kuruluş belgeleri','⇄',[D],'Devlet tescil makamı tescil eder','','Tescil belgesi','m.25; usul',1),
('A3','Vergi, banka, sermaye','Vergi levhası, sermaye dekontu','',[],'','','','Öneri',0),
('A4','Yetkililer','İmza sirküleri, vekaletname','',[],'','','','Öneri',0),
('A5','Proje kararı ve bütçe','Proje kararı','',[],'','','','Öneri',0)]),
('Ön talep ve tahsis ilkeleri','list',[
('D0','Tahsis ve fiyat ilkeleri taslağı','İlke taslağı','',[],'','','','Öneri',0),
('D1','Ön talep formu ve ön tahsis','Ön talep formları','',[],'','','','Öneri',0),
('D2','Tür ve büyüklük','Tür ve alan kararı','',[],'','','','Öneri',0),
('D3','Ön fizibilite','Fizibilite raporu','',[],'','','','Öneri',0)]),
('Aday alan ve ön proje','cube',[
('B1','Aday alan ve ön değerlendirme','Paftalar, değerlendirme notu','',[],'','','','Öneri',0),
('B2','Arazi ve kullanıcı tespiti','Tespit isteği','→',[K],'Kadastro kayıt örneği ve arazi kullanıcı listesini verir','','Kadastro kaydı','m.21',0),
('D4','Halihazır harita','Harita isteği','→',[K],'Kadastro halihazır haritayı verir','','Harita ve pafta','Öneri',0),
('D5','Altyapı ihtiyacı ve ön görüşler','İhtiyaç raporu','→',[D],'Dağıtım şirketleri ön görüş yazar','','Görüş yazıları','Öneri',0),
('D6','Konsept proje','Kaba yerleşim','',[],'','','','Öneri',0),
('D7','Fizibilite ve finansal model','Nakit akışı','',[],'','','','Öneri',0)]),
('Sermaye','wallet',[
('E1','Maliyet ve kaynak planı','Kaynak planı','',[],'','','','Öneri',0),
('E2','Ortak sermaye ve katkılar','Artırım kararı, dekont','',[],'','','','Öneri',0)]),
('Arazi hakkı','key',[
('B7','Arazi kullanıcı muvafakati','Yazılı muvafakatler','⇄',[H,K],'Devlet arazisini gösterir, kadastro planını verir','','Kadastro planı','m.7, m.21',0)]),
('Bölge kuruluş kararı','shield',[
('C1','Teklif dosyasını hazırlar (m.21 paketi)','Karar taslağı, iş planı, sınırlar, muvafakatler','→',[H],'Teklif sahibi olarak dosyayı alır','','Teklif dosyası','m.20, m.21',0),
('C2','Hokimlik önericiliği','Özel kurucu doğrudan veremez','→',[H],'Öneri yazısıyla teklifi verir','süre teyit','Öneri yazısı','m.20',1),
('C3','Bakanlar Kurulu incelemesi','Eksik istenirse tamamlar','→',[B],'İnceler, uygunsa Cumhurbaşkanlığı İdaresi’ne iletir','30 gün','Uygun görüş, iletim yazısı','m.20',0),
('C6','Jeolojik etüt','Etüt raporu','',[],'Değerlendiren kurum teyit bekliyor','','','teyit',1),
('C7','ÇED','ÇED dosyası','→',[D],'Çevre il müdürlüğü karar verir','süre teyit','ÇED kararı','teyit',1),
('C10','Kuruluş kararını bekler','—','←',[C,B],'Cumhurbaşkanı kararı verir (en çok 30 yıl), Bakanlar Kurulu işletme kararı alır','kanunda yok','Cumhurbaşkanı kararı','m.20–22',0)]),
('Sınır','map',[
('B6','Sınır ve kadastro kaydı','Sınır paftaları','⇄',[K],'Sınırı kadastroya işler','','Kadastro kaydı','m.21',0)]),
('Yönetim şirketi statüsü','gate',[
('A6','Yatırım anlaşması hazırlama','Anlaşma taslağı, kira şartları','→',[M],'Taslağı alır, şartları görüşür','','Anlaşma taslağı','teyit',1),
('A7','Anlaşma imzası','İmza','⇄',[M],'Anlaşmayı imzalar','','İmzalı anlaşma','teyit',1),
('A8','Yönetim şirketi statüsü','Statü başvurusu','←',[M,B],'Hükümet kararı ve statü yazısı verir','usul teyit','Statü yazısı','m.14, m.25',1),
('A9','Şirket organları ve bölge müdürü','Kurul kararı, müdür ataması bildirimi','→',[M],'Bildirimi alır, yönetim şirketini koordine ve denetler','sürekli','','m.25',0)]),
('İmar ve projeler','layout',[
('D8','Master plan ve genel plan','Nazım plan, şartname','',[],'','','','m.1, m.7',0),
('D9','Plan için kurum görüşleri','Görüş talepleri','→',[D],'İlgili kurumlar görüş yazar','','Görüş yazıları','Öneri',0),
('D10','Genel plan onayı','Genel plan dosyası','⇄',[H],'Vilayet hokimi onaylar (yönetim şirketiyle uyumlu)','','Onay yazısı','m.1',0),
('D11','Parselasyon planı','Parselasyon dosyası','→',[M],'Onaylayan makam teyit bekliyor','','Parselasyon onayı','teyit',1),
('D12','Altyapı uygulama projeleri','Projeler','',[],'','','','Öneri',0),
('D13','Proje onayları','Proje dosyaları','→',[M,D],'Bakanlık ve dağıtım şirketi onayı; kim onaylar teyit bekliyor','','Proje onayları','teyit',1),
('D14','Bağlantı anlaşmaları','Bağlantı talepleri','⇄',[D],'Dağıtım şirketi ve su idaresi anlaşma imzalar','','Bağlantı anlaşmaları','Öneri',0)]),
('Kredi','bank',[
('E3','Banka kredisi başvurusu','Başvuru dosyası','',[],'Banka özel taraf, devlet adımı yok','','','Öneri',0),
('E4','Kredi sözleşmesi ve teminat','Sözleşme','',[],'','','','Öneri',0),
('E5','Bakanlık kredi ve teşvik uygunluğu','Uygunluk başvurusu','⇄',[M],'Uygunluk yazısı verir','teyit','Uygunluk yazısı','teyit',1)]),
('Yapım','helmet',[
('F1','İhale ve sözleşme','İhale dokümanı','',[],'','','','Öneri',0),
('F2','Yer teslimi','Tutanak','',[],'','','','Öneri',0),
('F3','Kontrollük','Kontrol sözleşmesi','',[],'','','','Öneri',0),
('F4','Yapım ve hakediş','Hakediş raporu','',[],'','','','Öneri',0),
('F5','Bölge müdürlüğü binası','Ruhsat başvurusu','→',[D],'Ruhsatı veren kurum teyit bekliyor','','Yapı ruhsatı','teyit',1),
('F6','Geçici kabul','Kabul talebi','→',[D],'m.7 devlet kabul komisyonu özel sanayi zonuna uygulanmaz; kabulü kimin yaptığı teyit bekliyor','','Kabul tutanağı','m.7; teyit',1),
('F7','Enerji, su, gaz devreye alma','Bağlantı talebi','⇄',[D],'Dağıtım şirketleri devreye alır','','Bağlantı tutanakları','teyit',1)]),
('Satış ve devir','truck',[
('G1','Parsel tahsis ilkeleri','İlke kararı (e-açık artırma, kira)','→',[M],'Yetkili organ koordine eder ve denetler','sürekli','','m.25',0),
('E6','Arsa satış geliri takibi','Mali tablolar','→',[M],'Yıllık bağımsız denetimli tablolar yetkili organa sunulur','yılda 1','Denetim raporu','m.25',0),
('G2','Parsel envanteri','Parsel listesi','⇄',[K],'Kadastro parselleri kaydeder','','Parsel kaydı','Öneri',0),
('G3','Parsel bazında altyapı doğrulama','Parsel tutanakları','',[],'','','','Öneri',0),
('G4','Kesin kabul','Kabul talebi','',[],'','','','Öneri',0),
('G5','Hazır kararı','Karar','→',[M],'Yetkili organa bildirim alınır; onay şartı teyit bekliyor','','','teyit',1),
('G6','Devir, katılımcı kaydı','Yatırım başvurusu, anlaşma','⇄',[D],'Katılımcı sicili 2 iş günü, anlaşma açık artırmadan 3 iş günü sonra','2 + 3 iş günü','Katılımcı sicil kaydı','m.28, 29, 34',0)])]
LAB={H:('Hokimlik','h'),M:('Bakanlık','m'),B:('Bakanlar Kurulu','m'),C:('Cumhurbaşkanı','m'),K:('Kadastro','o'),D:('Diğer kurum','o')}
ICON={'building':'M3 21V5l8-3v19M11 9h8v12M7 8h1M7 12h1M7 16h1M15 13h1M15 17h1','list':'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01','cube':'M12 2l9 5v10l-9 5-9-5V7zM12 12l9-5M12 12v10M12 12L3 7','wallet':'M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 7l2-3h12M16 14h2','key':'M14 10a4 4 0 11-3 3l-7 7v-3h3v-3h3z','shield':'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z','map':'M9 3l6 2 6-2v16l-6 2-6-2-6 2V5zM9 3v16M15 5v16','gate':'M4 21V9l8-6 8 6v12M9 21v-7h6v7','layout':'M3 4h18v16H3zM3 10h18M9 10v10','bank':'M3 10l9-6 9 6M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18','helmet':'M4 16a8 8 0 0116 0M2 16h20v3H2M12 8v8','truck':'M2 6h12v10H2zM14 10h5l3 3v3h-8M6 19a2 2 0 100-4M17 19a2 2 0 100-4'}
def ic(n,s=16): return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{ICON[n]}"/></svg>'
e=html.escape
FD=json.load(open('fdocs.json'))
SDX={'A9':['Bildirimin kabul yazısı'],'G1':['Koordinasyon ve denetim yazısı'],'G5':['Bildirim kabul yazısı'],'C6':['Değerlendirme yazısı'],'A1':['Temsilci görevlendirme yazısı'],'A2':['Tescil belgesi'],'C1':['Teklif dosyası kabulü'],'D10':['Genel plan onay yazısı'],'D5':['Ön görüş yazıları']}
NG={'A3':'Vergi ve banka işi özel. Devlet adımı yok.','A4':'Şirket içi yetki. Devlet işlem yapmaz.','A5':'Şirket içi karar. Teklifte iş planı olarak girer (C1).',
'D0':'Kurucunun iç ilkesi. Devlet onaylamaz.','D1':'Yatırımcı talebini kurucu toplar.','D2':'Karar teklifte görülür (C1). Ayrı devlet adımı yok.','D3':'Kurucunun iç değerlendirmesi.','B1':'Kurucunun iç çalışması.',
'D6':'İç çalışma. Plan D10’da onaya girer.','D7':'İç model. İş planı olarak C1’e girer.','E1':'Ortaklar arası iş. Devlet işlemi yok.','E2':'Ortaklar arası iş. Devlet işlemi yok.',
'D8':'Planı kurucu hazırlar. Onay D10’da.','D12':'Projeleri kurucu hazırlar. Onay D13’te.','E3':'Banka özel taraf. Devlet adımı yok.','E4':'Banka özel taraf. Devlet adımı yok.',
'F1':'Yükleniciyle özel sözleşme. Devlet katılmaz.','F2':'Yükleniciyle iş. Devlet katılmaz.','F3':'Kontrol firmasıyla iş. Devlet katılmaz.','F4':'Yükleniciyle iş. Devlet katılmaz.','G3':'Yönetim şirketinin iç kontrolü.','G4':'Yönetim şirketinin iç kontrolü.'}
FN={'C10':'Kurucu karar çıkana kadar bekler. Eksik istenirse C1 dosyasını tamamlar.','C3':None}
def chips(l,cls=''): return '<div class="dc">'+''.join(f'<span class="d {cls}">{e(x)}</span>' for x in l)+'</div>'
rows=[];tot=dev=tey=fdn=sdn=0;nok=0
for ph,ik,items in P:
    rows.append(f'<tr class="ph"><td colspan="5"><span class="phi">{ic(ik)}</span>{e(ph)}<span class="phn">{len(items)} adım</span></td></tr>')
    for (i,ad,gon,dr,ak,ds,sure,cik,day,t) in items:
        tot+=1; has=bool(ds); dev+=has; tey+=bool(t)
        fd=FD[i]; fdn+=len(fd)
        if i in FN and FN[i]:
            fcell=f'<div class="nok"><b>Gerek yok</b>{e(FN[i])}</div>'
        else:
            fcell=f'<b>{e(ad)}</b><span>{e(gon)}</span>'+chips(fd)
        arrow=dr
        if has:
            sd=SDX.get(i) or [x.strip() for x in cik.split(',') if x.strip()]
            sdn+=len(sd)
            pills=''.join(f'<span class="pl {LAB[a][1]}">{LAB[a][0]}</span>' for a in ak)
            tb='<span class="tb">teyit bekliyor</span>' if t else ''
            st=f'<div class="who">{pills}{tb}</div><div class="what">{e(ds)}</div>'+chips(sd,'s')
        else:
            nok+=1
            st=f'<div class="nok"><b>Gerek yok</b>{e(NG.get(i,ds or "Devlet adımı yok."))}</div>'
        cls=('has' if has else 'none')+(' tey' if t else '')
        rows.append(f'<tr class="{cls}"><td class="id">{i}</td><td class="fo">{fcell}</td><td class="ar">{arrow}</td><td class="st">{st}</td><td class="su">{e(sure)}<small>{e(day)}</small></td></tr>')
page=open('tpl.html').read().replace('%ROWS%','\n'.join(rows))
for k,v in {'%TOT%':tot,'%DEV%':dev,'%TEY%':tey,'%NONE%':tot-dev,'%FD%':fdn,'%SD%':sdn}.items(): page=page.replace(k,str(v))
open('uz-yan-yana.html','w').write(page)
print(tot,dev,tey,fdn,sdn)
