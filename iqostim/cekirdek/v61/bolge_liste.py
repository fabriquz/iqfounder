# Mevcut bölgeler listesi: iqostim/kaynaklar/ulkeler/<ülke>/bolgeler.json -> mevcut-bolge-veri.js
# Çalıştır: python3 bolge_liste.py  (sonra python3 build.py)
import json, pathlib
KAY = pathlib.Path('/mnt/project-files/iqostim/kaynaklar/ulkeler')
out = {}
for f in sorted(KAY.glob('*/bolgeler.json')):
    try:
        p = json.loads(f.read_text(encoding='utf-8'))
    except Exception as e:
        print('HATA', f, e); continue
    pid = p.get('pid') or ''
    if pid not in ('UZD', 'TRD') and pid.endswith('D'):
        pid = pid[:-1]
    B = []
    for i, b in enumerate(p.get('bolgeler', [])):
        k = b.get('kurulus') or {}
        B.append({x: v for x, v in {
            'id': f"{pid}-{i+1}", 'ad': b.get('ad'), 'ady': b.get('ad_yerel'), 'tur': b.get('tur'), 'il': b.get('il'),
            'ha': b.get('alan_ha'), 'kb': k.get('belge'), 'kt': k.get('tarih'), 'ku': k.get('url'),
            'du': b.get('durum'), 'te': 1 if b.get('teyit') else 0, 'kn': b.get('kaynak'), 'not': b.get('not')}.items() if v not in (None, '', [])})
    out[pid] = {'ulke': p.get('ulke'), 'guncel': p.get('guncel'), 'klasor': f.parent.name,
                'turler': [{x: t.get(x) for x in ('kod', 'ad', 'ad_yerel') if t.get(x)} for t in p.get('turler', [])],
                'sayim': [{x: s.get(x) for x in ('tur', 'sayi', 'tarih', 'kaynak') if s.get(x) is not None} for s in p.get('sayim', [])],
                'bolgeler': B}
js = ('/* Mevcut bölgeler (üretildi: bolge_liste.py; kaynak: iqostim/kaynaklar/ulkeler/<ülke>/bolgeler.json).\n'
      '   Her satırın kaynağı var; kuruluş belgesi okunmamış satır te:1 (teyit bekliyor). */\n'
      'const MEVCUT_BOLGE=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
(pathlib.Path(__file__).parent / 'mevcut-bolge-veri.js').write_text(js, encoding='utf-8')
print({k: len(v['bolgeler']) for k, v in out.items()}, len(js))
