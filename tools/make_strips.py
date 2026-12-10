"""Une los cuadros en una tira WebP por ejercicio (720×480 por cuadro) y actualiza js/f3d.js.
Uso: python tools/make_strips.py <carpeta_renders>"""
import sys, os, json, re
from PIL import Image
src = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FW, FH = 720, 480
fj = os.path.join(root, 'js', 'f3d.js')
meta = json.loads(re.search(r'=(\{.*\});', open(fj, encoding='utf-8').read()).group(1))
m = json.load(open(os.path.join(src, 'meta_h.json')))
total = 0
for pid, info in m.items():
    n = info['n']
    strip = Image.new('RGBA', (FW * n, FH), (0, 0, 0, 0))
    for i in range(n):
        im = Image.open(os.path.join(src, f'{pid}_h_{i}.png')).convert('RGBA').resize((FW, FH), Image.LANCZOS)
        strip.paste(im, (FW * i, 0))
    f = os.path.join(root, 'figs', f'{pid}_h.webp')
    strip.save(f, 'WEBP', quality=84, method=6)
    total += os.path.getsize(f)
    meta[pid] = {'h': {'n': n, 'p': info['pelvis'] or [[0.5, 0.5]] * n, 'g': 1 if info['pelvis'] else 0}}
open(fj, 'w', encoding='utf-8').write('var F3D=' + json.dumps(meta, separators=(',', ':')) + ';\n')
print('ok', len(m), 'tiras', round(total / 1024), 'KB')
