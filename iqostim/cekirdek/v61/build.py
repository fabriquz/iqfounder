# v54: app.html + sablon.js + ornek.js -> index.html (yayınlanan tek dosya)
import pathlib, sys
sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import olcu  # ölçü standardı: serbest px değerleri --fs/--ic/--s/--r değişkenlerine
d = pathlib.Path(__file__).parent
h = olcu.sayfa((d/'app.html').read_text(encoding='utf-8'))
h = h.replace('/*SABLON*/', (d/'sablon.js').read_text(encoding='utf-8')).replace('/*ORNEK*/', (d/'ornek.js').read_text(encoding='utf-8')).replace('/*SIMV*/', (d/'simveri.js').read_text(encoding='utf-8')).replace('/*SIM*/', (d/'sim.js').read_text(encoding='utf-8')).replace('/*ULKELER*/', (d/'ulkeler-veri.js').read_text(encoding='utf-8')).replace('/*ANIM*/', (d/'anim-veri.js').read_text(encoding='utf-8')+(d/'anim.js').read_text(encoding='utf-8')).replace('/*UYARLAMA*/', (d/'uyarlama.js').read_text(encoding='utf-8')).replace('/*BAKANLIK*/', (d/'bakanlik-veri.js').read_text(encoding='utf-8')+(d/'bakanlik.js').read_text(encoding='utf-8')).replace('/*ISLETIM*/', (d/'isletim.js').read_text(encoding='utf-8')).replace('/*RISK*/', (d/'risk.js').read_text(encoding='utf-8')).replace('/*DOSYA*/', olcu.dosya_js((d/'dosya.js').read_text(encoding='utf-8'))).replace('/*IQSTATE*/', (d/'iqstate.js').read_text(encoding='utf-8')).replace('/*AKIS*/', (d/'akis.js').read_text(encoding='utf-8')).replace('/*GORUNUM*/', (d/'gorunum.js').read_text(encoding='utf-8')).replace('/*ANA*/', (d/'ana.js').read_text(encoding='utf-8')).replace('/*SIRA*/', (d/'sira.js').read_text(encoding='utf-8')).replace("/*GORSEL*/", (d/"gorsel.js").read_text(encoding="utf-8")).replace('/*IP*/', (d/'ip.js').read_text(encoding='utf-8')).replace('/*KURUCU*/', (d/'kurucu.js').read_text(encoding='utf-8')).replace('/*EVRAK*/', (d/'evrak-kaynak.js').read_text(encoding='utf-8')).replace('/*DIL*/', (d/'dil.js').read_text(encoding='utf-8'))
(d/'index.html').write_text(h, encoding='utf-8')
print(len(h))
