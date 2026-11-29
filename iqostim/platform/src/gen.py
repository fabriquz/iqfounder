import json,re
d=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'yh.json')))
start={1:0,2:6,3:18,4:18,5:22,6:24,7:42,8:20,9:66,10:84}
def months(s):
    m=re.search(r'(\d+)(?:[–-](\d+))?\s*(ay|hafta|yıl|gün)',s)
    if not m: return None
    v=int(m.group(2) or m.group(1)); u=m.group(3)
    return {"ay":v,"hafta":max(1,round(v/4)),"yıl":v*12,"gün":max(0.5,round(v/30,1))}[u]
def split(x):
    out=[];depth=0;cur=""
    for ch in x or "":
        if ch=="(":depth+=1
        if ch==")":depth-=1
        if ch in ",;" and depth==0: out.append(cur);cur=""
        else: cur+=ch
    out.append(cur)
    res=[]
    for o in out:
        o=o.strip().rstrip(".").strip()
        o=re.sub(r'^(ve|veya|sonra|gerekirse)\s+','',o)
        if 3<len(o)<140: res.append({"i":"İ","ı":"I"}.get(o[0],o[0].upper())+o[1:])
    return res
GATE={1:"K1",2:"K2",3:"K3",6:"K4",7:"K5"}
GATEAD={"K1":"Projeye devam kararı","K2":"Git kararı (yer kesinleşti)","K3":"Tüzel kişilik ve sözleşmeler tamam","K4":"Arazi, ÇED ve onaylı plan tamam","K5":"Asgari altyapı kabulü"}
GATEKAPSAM={"K1":[1],"K2":[2],"K3":[3],"K4":[5,6],"K5":[7]}
GEREK={2:"K1",3:"K2",4:"K2",5:"K3",6:"K3",7:"K4",8:"K2",9:"K4",10:"K5"}
for st in d:
    t=start[st["no"]]; prev=t
    st["bas"]=t
    if st["no"] in GATE: st["kapi"]=GATE[st["no"]]
    if st["no"] in GEREK: st["gerek"]=GEREK[st["no"]]
    st["paralel"]= st["no"] in (4,8)
    for a in st["adimlar"]:
        m=months(a["sure"]); par="paralel" in a["sure"].lower()
        if m is None:
            m={"8.1":60,"8.2":12,"10.1":36,"10.2":24,"10.3":36,"10.4":36,"5.4":18}.get(a["id"],12)
            par=True if a["id"]!="8.2" else par
        if a["id"] in("10.1","10.2","10.3","10.4"): par=True
        s0 = prev if par else t
        if par and a is st["adimlar"][0]: s0=t
        a["pb"]=s0; a["pa"]=m
        if not par: prev=t; t=t+m
        else: t=max(t,s0+m) if a["id"] not in ("8.1","10.4") else t
        a["belgeler"]=[("G",x) for x in split(a.get("girdi"))]+[("Ç",x) for x in split(a.get("cikti"))]
    st["bit"]=max(a["pb"]+a["pa"] for a in st["adimlar"])
uz={a["id"]:a.pop("uz") for st in d for a in st["adimlar"] if a.get("uz")}
json.dump(uz,open('/dev/null','w'),ensure_ascii=False)
for st in d: print(st["no"],st["bas"],st["bit"],[ (a["id"],a["pb"],a["pa"],len(a["belgeler"])) for a in st["adimlar"]])
js="const SABLON="+json.dumps(d,ensure_ascii=False)+";\nconst KAPI_AD="+json.dumps(GATEAD,ensure_ascii=False)+";\nconst KAPI_KAPSAM="+json.dumps(GATEKAPSAM)+";\n"
open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'sablon.js'),'w').write(js)
print(len(js))
P={"1.1":(0,3),"1.2":(1,1),"1.3":(2,4),"1.4":(3,6),"2.1":(9,3),"2.2":(12,4),"2.3":(14,3),"2.4":(17,9),
"3.1":(26,3),"3.2":(28,4),"3.3":(32,1),"3.4":(26,6),"4.1":(26,6),"4.2":(30,12),"5.1":(32,2),"5.2":(33,6),"5.3":(34,20),"5.4":(34,18),
"6.1":(33,6),"6.2":(36,10),"6.3":(40,18),"7.1":(58,6),"7.2":(64,3),"7.3":(67,24),"7.4":(70,6),"7.5":(70,18),"7.6":(76,15),
"8.1":(26,60),"8.2":(28,12),"8.3":(58,2),"8.4":(60,1),"9.1":(62,3),"9.2":(64,4),"9.3":(68,3),"9.4":(71,15),"9.5":(86,2),"9.6":(86,4),"9.7":(90,1),"9.8":(91,1),"9.9":(92,6),
"10.1":(91,24),"10.2":(96,24),"10.3":(91,24),"10.4":(40,60)}
for st in d:
    for a in st["adimlar"]: a["pb"],a["pa"]=P[a["id"]]
    st["bas"]=min(a["pb"] for a in st["adimlar"]); st["bit"]=max(a["pb"]+a["pa"] for a in st["adimlar"])

# Araştırma bulguları (2026-10-27): yabancı ülke uyarlamaları
for st in d:
    for a in st["adimlar"]:
        if a["id"]=="4.1": a["paydas"]+=" Yurt dışında: kalkınma finansmanı kuruluşları (AfDB, İsDB, IFC, ADB), Türk Eximbank, TİKA."; a["belgeler"].append(["Ç","Kalkınma finansmanı / ihracat kredisi başvurusu"])
        if a["id"]=="8.3": a["amac"]+=" Tahsis yöntemi ülkeye göre seçilir: puanlama, kura, ihale, elektronik açık artırma veya KOBİ'ler için hazır atölye + kredi paketi."
        if a["id"]=="8.3": a["amac"]+=" Tahsis kuralları: dijital ilan, depozito, KOBİ parsel kotası, üretime geçmeden devir yasağı, kira hakkı rehni."
        if a["id"]=="10.1": a["amac"]+=" Firma derneği, sanayi öncülüğünde eğitim merkezi ve süreli karar taahhütleri (ör. 10 iş günü) kurulur."
        if a["id"]=="1.3": a["gecis"]+=" Öneri: hedef alanın en az %40'ı için imzalı ön talep (K1 şartı)."
        if a["id"]=="7.4": a["gecis"]+=" Yurt dışında dağıtım şirketinden yazılı bağlantı tarihi alınmalı (K5 şartı)."
js="const SABLON="+json.dumps(d,ensure_ascii=False)+";\nconst KAPI_AD="+json.dumps(GATEAD,ensure_ascii=False)+";\nconst KAPI_KAPSAM="+json.dumps(GATEKAPSAM)+";\n"
open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'sablon.js'),'w').write(js)
print([(s["no"],s["bas"],s["bit"]) for s in d])
