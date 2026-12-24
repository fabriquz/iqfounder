# v54: app.html + sablon.js + ornek.js -> index.html (yayınlanan tek dosya)
import pathlib
d = pathlib.Path(__file__).parent
h = (d/'app.html').read_text(encoding='utf-8')
h = h.replace('/*SABLON*/', (d/'sablon.js').read_text(encoding='utf-8')).replace('/*ORNEK*/', (d/'ornek.js').read_text(encoding='utf-8')).replace('/*SIMV*/', (d/'simveri.js').read_text(encoding='utf-8')).replace('/*SIM*/', (d/'sim.js').read_text(encoding='utf-8')).replace('/*ULKELER*/', (d/'ulkeler-veri.js').read_text(encoding='utf-8')).replace('/*ANIM*/', (d/'anim-veri.js').read_text(encoding='utf-8')+(d/'anim.js').read_text(encoding='utf-8')).replace('/*UYARLAMA*/', (d/'uyarlama.js').read_text(encoding='utf-8')).replace('/*BAKANLIK*/', (d/'bakanlik-veri.js').read_text(encoding='utf-8')+(d/'bakanlik.js').read_text(encoding='utf-8')).replace('/*ISLETIM*/', (d/'isletim.js').read_text(encoding='utf-8')).replace('/*RISK*/', (d/'risk.js').read_text(encoding='utf-8')).replace('/*DOSYA*/', (d/'dosya.js').read_text(encoding='utf-8')).replace('/*IQSTATE*/', (d/'iqstate.js').read_text(encoding='utf-8')).replace('/*AKIS*/', (d/'akis.js').read_text(encoding='utf-8')).replace('/*EVRAK*/', (d/'evrak-kaynak.js').read_text(encoding='utf-8')).replace('/*DIL*/', (d/'dil.js').read_text(encoding='utf-8'))
(d/'index.html').write_text(h, encoding='utf-8')
print(len(h))
