# app.html + bilgi.js + şablon (SABLON, HIKAYE) -> ../index.html
import os
d=os.path.dirname(os.path.abspath(__file__));P=os.path.join(d,'..','..','platform','src')
r=lambda f:open(f,encoding='utf8').read()
veri=r(os.path.join(P,'sablon.js'))+'\n'+r(os.path.join(P,'icerik.js'))+'\n'+r(os.path.join(d,'bilgi.js'))+'\n'+r(os.path.join(d,'ekran.js'))
open(os.path.join(d,'..','index.html'),'w',encoding='utf8').write(r(os.path.join(d,'app.html')).replace('/*BILGI*/',veri,1))
