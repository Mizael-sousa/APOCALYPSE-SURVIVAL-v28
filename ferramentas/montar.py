#!/usr/bin/env python3
"""Gera as duas versões do jogo a partir de fonte/: ApocalypseSurvival-vNN.wgt (TV) e -celular.html.
Uso: python3 ferramentas/montar.py   (o número vem de VERSAO, em fonte/js/nucleo85.js)"""
import base64, json, re, zipfile
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
F = RAIZ / 'fonte'
ver = re.search(r"VERSAO='(v\d+)'", (F / 'js/nucleo85.js').read_text('utf8')).group(1)
js = re.findall(r'src="(js/[^"]+)"', (F / 'index.html').read_text('utf8'))
spr = {p.relative_to(F).as_posix(): 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode()
       for p in sorted([*F.glob('sprites/**/*.png'), F / 'pix_qr.png'])}
troca = "(function(){var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{get:d.get,set:function(v){d.set.call(this,SPR[v]||v)},configurable:true})})();"
blocos = ['<script>var SPR=' + json.dumps(spr, separators=(',', ':')) + ';' + troca + '</script>']
for f in js:
    t = (F / f).read_text('utf8')
    assert '</script' not in t, f
    blocos.append('<script>\n' + t + '\n</script>')
html = (RAIZ / 'ferramentas/celular.html').read_text('utf8').replace('<!--JOGO-->', '\n'.join(blocos))
(RAIZ / f'ApocalypseSurvival-{ver}-celular.html').write_text(html, 'utf8')
with zipfile.ZipFile(RAIZ / f'ApocalypseSurvival-{ver}.wgt', 'w', zipfile.ZIP_DEFLATED) as z:
    for p in sorted(F.rglob('*')):
        if p.is_file():
            z.write(p, p.relative_to(F).as_posix())
print(ver, len(js), 'módulos,', len(spr), 'imagens')
