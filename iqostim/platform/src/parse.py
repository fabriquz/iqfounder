import re,html,json,sys
s=open('/mnt/project-files/iqostim/osb-kurulum-yol-haritasi.html',encoding='utf8').read()
def clean(x):
    x=re.sub(r'<span class="tag[^"]*"[^>]*>(.*?)</span>',r'(\1)',x)
    x=html.unescape(re.sub(r'<[^>]+>','',x)).strip()
    return x
def neutral(x):
    for a,b in [("OSTİM GLOBAL","işletmeci kuruluş"),("OSTİM Teknik Üniversitesi ve kümeler","Teknik üniversite ve kümeler"),("OSTİM kümeleri","kümeler"),("(OSTİM şablonu)","(örnek şablon)"),("OSTİM ekosistem şablonu","Ekosistem şablonu"),("OSTİM modelini bir OSB'den fazlası yapmak","Bölgeyi bir parsel alanından fazlası yapmak"),("OSTİM modelinin farkı burada başlar","Modelin farkı burada başlar"),("OSTİM modeli için","bu model için"),("OSTİM'in rolünü","İşletmecinin rolünü"),("OSTİM'in yeri","İşletmecinin yeri"),("OSTİM'in master plan","işletmecinin master plan"),("OSTİM'e Özbek-Türk Sanayi Bölgesi görevi de","Taşkent'teki Özbek-Türk Sanayi Bölgesi görevi de"),("OSTİM işletim sözleşmesinde","işletim sözleşmesinde"),("OSTİM için","İşletmeci için"),("OSTİM Ohangaron'da","Ohangaron'da danışman"),("danışman (OSTİM)","danışman"),("OSB, kamu kurumları, OSTİM","OSB, kamu kurumları, işletmeci"),("OSTİM hizmet ve işletim sözleşmesi","İşletmeci hizmet ve işletim sözleşmesi"),("; işletmeci kuruluş.","; işletmeci kuruluş.")]:
        x=x.replace(a,b)
    return x
phases=re.findall(r'<div class="phase" id="a(\d+)">(.*?)(?=<div class="phase" id="a|\Z)',s,re.S)
out=[]
for no,body in phases:
    h=re.search(r'<h3>(.*?)</h3><div class="meta"><span>(.*?)</span><span>(.*?)</span>',body)
    st={"no":int(no),"ad":clean(h.group(1)),"etiket":clean(h.group(2)),"sure":clean(h.group(3)),"adimlar":[]}
    for d in re.findall(r'<details class="step">(.*?)</details>',body,re.S):
        sid=clean(re.search(r'class="sid">(.*?)<',d).group(1))
        a={"id":sid,"ad":neutral(clean(re.search(r'class="stitle">(.*?)</span>',d).group(1))),"sure":clean(re.search(r'class="ssure">(.*?)</span>',d).group(1))}
        for k,v in re.findall(r'<div class="f[^"]*"><h4>(.*?)</h4><p>(.*?)</p></div>',d,re.S):
            k=clean(k); v=neutral(clean(v))
            key={"Amaç":"amac","Sorumlu ve paydaşlar":"paydas","Girdi belgeler":"girdi","Çıktı ve onay":"cikti","Yasal dayanak":"dayanak","Tipik riskler":"risk","Sonraki adıma geçiş şartı":"gecis"}.get(k)
            if k.startswith("Ülkeye göre"): key="uz"
            a[key]=v
        st["adimlar"].append(a)
    out.append(st)
print(sum(len(p["adimlar"]) for p in out), file=sys.stderr)
txt=json.dumps(out,ensure_ascii=False)
print("OSTİM left:",txt.count("OSTİM"),file=sys.stderr)
for m in re.finditer(r'.{60}OSTİM.{60}',txt): print(m.group(0),file=sys.stderr)
json.dump(out,open('yh.json','w'),ensure_ascii=False)
