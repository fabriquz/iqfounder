# Birleştirir: app.html + sablon.js -> ../index.html
import os
d=os.path.dirname(os.path.abspath(__file__))
a=open(os.path.join(d,'app.html'),encoding='utf8').read()
s=open(os.path.join(d,'sablon.js'),encoding='utf8').read()
i=open(os.path.join(d,'icerik.js'),encoding='utf8').read()
open(os.path.join(d,'..','index.html'),'w',encoding='utf8').write(a.replace('/*SABLON*/',s+i,1))
