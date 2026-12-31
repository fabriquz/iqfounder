# Ölçü standardı (2026-12-31): bütün platform aynı birkaç ölçüyü kullanır.
# Değişkenler app.html :root içinde (--fs-*, --ic-*, --s-*, --r-*, --lh*).
# Bu araç CSS'teki serbest px değerlerini en yakın standart değişkene çevirir.
# build.py her derlemede çalıştırır; sonradan eklenen serbest değerler de standarda oturur.
# Kâğıt belgeler (.paper, pt/mm birimli kurallar) ve 11px altı belge küçük resim yazıları dokunulmaz.
import re

def _fs(v):
    if v < 11: return None
    if v <= 12.5: return 'var(--fs-1)'
    if v <= 13.5: return 'var(--fs-2)'
    if v <= 15: return 'var(--fs-3)'
    if v <= 17: return 'var(--fs-4)'
    if v <= 19: return 'var(--fs-5)'
    if v <= 24: return 'var(--fs-6)'
    if v <= 30: return 'var(--fs-7)'
    return None

def _ic(v):
    if v < 10 or v > 24: return None
    if v <= 15: return 'var(--ic-1)'
    if v <= 18: return 'var(--ic-2)'
    return 'var(--ic-3)'

def _sp(v):
    a = abs(v)
    if a < 4 or a > 36: return None
    for lim, n in ((5, 1), (10, 2), (14, 3), (18, 4), (22, 5), (28, 6), (36, 7)):
        if a <= lim:
            return ('calc(-1 * var(--s-%d))' if v < 0 else 'var(--s-%d)') % n

def _r(v):
    if v < 6: return None
    if v <= 10: return 'var(--r-s)'
    if v <= 18: return 'var(--r)'
    return None

def _lh(v):
    if 1.1 <= v < 1.33: return 'var(--lh-s)'
    if 1.33 <= v <= 1.6: return 'var(--lh)'
    return None

PX = re.compile(r'(?<![\w.#-])(-?\d+(?:\.\d+)?)px\b')

def _pxsub(val, f, ilk=False):
    n = [0]
    def r(m):
        if ilk and n[0]: return m.group(0)
        n[0] += 1
        x = f(float(m.group(1)))
        return x or m.group(0)
    return PX.sub(r, val)

DECL = re.compile(r'(?<![\w-])(font-size|font|line-height|padding(?:-(?:top|right|bottom|left|inline|block))?|margin(?:-(?:top|right|bottom|left|inline|block))?|gap|row-gap|column-gap|border-radius|width|height)(\s*:\s*)([^;{}]+)')

def _decls(sel, d):
    icon = all('svg' in p for p in sel.split(',')) and 'svg.i' in sel
    def r(m):
        p, s, v = m.group(1), m.group(2), m.group(3)
        if p == 'font-size':
            c = re.fullmatch(r'\s*clamp\(\s*([\d.]+)px\s*,\s*([\d.]+)vw\s*,\s*([\d.]+)px\s*\)\s*(!important)?\s*', v)
            if c:  # akışkan boy yerine masaüstü (1440px) değerine en yakın sabit ölçü
                a, w, b = float(c.group(1)), float(c.group(2)), float(c.group(3))
                x = _fs(min(b, max(a, w * 14.4)))
                return (p + s + x + (c.group(4) or '')) if x else m.group(0)
            v = _pxsub(v, _fs)
        elif p == 'font': v = _pxsub(v, _fs, ilk=True)
        elif p == 'line-height':
            t = v.strip().replace('!important', '')
            if re.fullmatch(r'\d+(\.\d+)?', t):
                x = _lh(float(t))
                if x: v = v.replace(t, x, 1)
        elif p.startswith(('padding', 'margin')) or p.endswith('gap'):
            if 'calc(' in v: return m.group(0)
            v = _pxsub(v, _sp)
        elif p == 'border-radius': v = _pxsub(v, _r)
        elif p in ('width', 'height'):
            if not icon: return m.group(0)
            v = _pxsub(v, _ic)
        return p + s + v
    return DECL.sub(r, d)

RULE = re.compile(r'([^{}]*)\{([^{}]*)\}')

def css(t):
    def r(m):
        sel, d = m.group(1), m.group(2)
        if '.paper' in sel or re.search(r'\d(pt|mm)\b', d) or sel.strip().startswith(':root'):
            return m.group(0)
        return sel + '{' + _decls(sel, d) + '}'
    return RULE.sub(r, t)

def satir_ici(t):
    """HTML/JS içindeki style="..." yazı boyları."""
    return re.sub(r'font-size:\s*(\d+(?:\.\d+)?)px', lambda m: ('font-size:' + _fs(float(m.group(1)))) if _fs(float(m.group(1))) else m.group(0), t)

def sayfa(h):
    """app.html: <style> blokları CSS kuralı olarak, geri kalanı satır içi."""
    out, i = [], 0
    for m in re.finditer(r'(<style[^>]*>)(.*?)(</style>)', h, re.S):
        out.append(satir_ici(h[i:m.start()]))
        out.append(m.group(1) + css(m.group(2)) + m.group(3))
        i = m.end()
    out.append(satir_ici(h[i:]))
    return ''.join(out)

def dosya_js(t):
    """dosya.js: DS_CSS ve ekran CSS'i (template string içinde) kural olarak."""
    a = t.find('const DS_CSS=`'); b = t.find('${DS_YAZ}</style>`);')
    if a < 0 or b < 0: return t
    return t[:a] + css(t[a:b]) + t[b:]

if __name__ == '__main__':
    import pathlib, sys
    d = pathlib.Path(__file__).parent
    for ad, f in (('app.html', sayfa), ('dosya.js', dosya_js)):
        p = d / ad; s = p.read_text(encoding='utf-8'); y = f(s)
        if y != s: p.write_text(y, encoding='utf-8'); print(ad, 'güncellendi')
