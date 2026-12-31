# Ülke profilleri: kaynaklar/ulkeler/<ülke>/profil.json -> ulke-profil-veri.js (ULKE_PROFIL_VERI)
# Profil verisi ülkenin resmî mevzuatından toplanır; bulunamayan madde "teyit bekliyor" kalır (uydurma yok).
import json, pathlib, sys
KAY = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/iqostim/kaynaklar/ulkeler/')
ULKELER = ['kazakistan', 'kirgizistan', 'azerbaycan', 'mogolistan', 'endonezya', 'turkiye', 'acara', 'arnavutluk', 'tunus', 'misir', 'irak', 'suudi-arabistan', 'katar', 'ruanda', 'nijerya', 'gana', 'fildisi-sahili']
# Türkiye kamu OSB profili TRD (eski özel OSB profili TR kodda referans olarak kalır)
PID_SABIT = {'TRD': 'TRD'}
# Ajan raporunda yazılı ama profil.json'a koşul olarak girmemiş yol ayrımları
KOSUL_EK = {'ID': {'C3': 'sez', 'C10': 'sez', 'C12': 'ipark'}}
ALAN = ['ad', 'birim', 'muhatap', 'belgeler', 'dayanak', 'teyit', 'kosul', 'sure', 'ucret', 'not']
out = {}
for u in ULKELER:
    f = KAY / u / 'profil.json'
    if not f.exists():
        continue
    p = json.loads(f.read_text(encoding='utf-8'))
    pid = PID_SABIT.get(p['pid']) or (p['pid'][:-1] if p['pid'].endswith('D') else p['pid'])
    ad = {k: {x: v[x] for x in ALAN if v.get(x) not in (None, '')} for k, v in p['adimlar'].items()}
    for k, v in KOSUL_EK.get(pid, {}).items():
        if k in ad and not ad[k].get('kosul'):
            ad[k]['kosul'] = v
    out[pid] = {
        'ulke': p['ulke'], 'tur': p['tur'], 'klasor': u,
        'kaynaklar': [{x: s.get(x) for x in ('kod', 'ad_orijinal', 'ad_tr', 'no', 'tarih', 'url') if s.get(x)} for s in p.get('kaynaklar', [])],
        'adimlar': ad,
        'kapilar': {k: {x: v[x] for x in ('ad', 'makam', 'kanit', 'dayanak', 'teyit') if v.get(x) not in (None, '')} for k, v in p['kapilar'].items()},
        'kapali': p.get('kapali', []),
        'ek_adim': p.get('ek_adim', []),
    }
js = ('/* Ülke profilleri verisi (üretildi: ulke_profil.py; kaynak: iqostim/kaynaklar/ulkeler/<ülke>/profil.json ve README.md).\n'
      '   Her adımın dayanağı o ülkenin resmî metninden; okunamayan "teyit:true". Elle düzenleme: profil.json üzerinde. */\n'
      'const ULKE_PROFIL_VERI=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
(pathlib.Path(__file__).parent / 'ulke-profil-veri.js').write_text(js, encoding='utf-8')
print({k: len(v['adimlar']) for k, v in out.items()}, len(js))
