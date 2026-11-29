# Araştırma md dosyalarından ülke profili JSON'ları üretir
import re,json,os,sys
D='/mnt/project-files/iqostim/kaynaklar/ulke-profilleri/'
OUT=sys.argv[1]
KOD={"ÖZBEKİSTAN":"UZ","KIRGIZİSTAN":"KG","KAZAKİSTAN":"KZ","MOĞOLİSTAN":"MN","BELARUS":"BY","ENDONEZYA":"ID","MALEZYA":"MY","BANGLADEŞ":"BD","PAKİSTAN":"PK","GABON":"GA","NİJERYA":"NG","FİLDİŞİ":"CI","RUANDA":"RW","SUDAN":"SD","MISIR":"EG","UMMAN":"OM","SURİYE":"SY","İRAN":"IR"}
ALAN=[("Yasal çerçeve","hukuk"),("Yetkili kurumlar","kamu"),("Kurulum süreci","sureler"),("Arazi rejimi","arazi"),("Teşvikler","tesvik"),("Finansman modeli","finansman"),("İşletim modeli","yonetim"),("Riskler","yerel"),("uyarlama notları","uyarlama"),("Özet","ozet"),("Başarı","dersler"),("Bölge rejimleri","rejimler"),("Öne çıkan bölgeler","bolgeler"),("Türk","ortaklar"),("Kaynaklar","kaynaklar")]
def blocks():
    for f in sorted(os.listdir(D)):
        if not re.match(r'0[1-5]',f): continue
        s=open(D+f,encoding='utf8').read()
        if f.startswith('01'): yield 'UZ',s,f; continue
        parts=re.split(r'\n(?=#{1,2} \d+\. [A-ZÇĞİÖŞÜ])',s)
        for p in parts:
            m=re.match(r'#{1,2} \d+\. ([A-ZÇĞİÖŞÜ]+)',p)
            if m and m.group(1) in KOD: yield KOD[m.group(1)],p,f
res={}
for kod,txt,f in blocks():
    lines=txt.split('\n');heads=[(i,len(re.match(r'#+',l).group(0)),l) for i,l in enumerate(lines) if re.match(r'#{2,4} ',l)]
    out={"kaynakDosya":f}
    for n,(i,lv,h) in enumerate(heads):
        j=next((i2 for i2,lv2,_ in heads[n+1:] if lv2<=lv),len(lines))
        body='\n'.join(lines[i+1:j]).strip()
        body=re.sub(r'(\n---\s*)+$','',body).strip()
        for key,k in ALAN:
            if key.lower() in h.lower() and k not in out:
                out[k]=body; break
    res[kod]=out
for k,v in res.items():
    json.dump(v,open(os.path.join(OUT,k+'.json'),'w'),ensure_ascii=False)
    print(k,{a:len(b) for a,b in v.items() if a!='kaynakDosya'})
