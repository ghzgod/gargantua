"""Generate the private source archive and a self-contained offline game."""
import base64
import hashlib
import json
import zipfile
from pathlib import Path

out = Path('dist')
app = (out/'app.js').read_text()
css = (out/'styles.css').read_text()
html = (out/'index.html').read_text()
formats = {'.png':'image/png','.bin':'application/octet-stream','.webp':'image/webp','.jpg':'image/jpeg',
           '.webm':'audio/webm','.m4a':'audio/mp4','.woff2':'font/woff2','.txt':'text/plain;charset=utf-8',
           '.webmanifest':'application/manifest+json'}
entries = []
for p in sorted([*Path('assets').glob('*'),Path('CREDITS.txt')]):
    if p.is_dir() or p.name.endswith('-LICENSE.txt') or p.name=='bright.bin':
        continue
    encoded = base64.b64encode(p.read_bytes()).decode('ascii')
    entries.append([p.name,formats[p.suffix],encoded])
# TARS lines as m4a only (every browser decodes it, and the offline build asks for m4a first), keyed the way asset('voice/<id>.<ext>') looks them up.
for p in sorted(Path('assets/voice').glob('*.m4a')):
    entries.append(['voice/'+p.name,formats[p.suffix],base64.b64encode(p.read_bytes()).decode('ascii')])
for p in sorted((out/'music').glob('*')):
    entries.append(['music/'+p.name,'application/json' if p.suffix=='.json' else formats[p.suffix],base64.b64encode(p.read_bytes()).decode('ascii')])
bootstrap = """
const files = globalThis.gargantuaFiles = {}
for (const [file, type, data] of ENTRIES) {
 const decoded = Uint8Array.fromBase64 ? Uint8Array.fromBase64(data) :
    Uint8Array.from(atob(data), letter => letter.charCodeAt(0))
 files[file] = URL.createObjectURL(new Blob([decoded], {type}))
}
const style = document.createElement('style')
style.textContent = STYLE.replace(/url\\(assets\\/([^)]+)\\)/g, (_, key) => 'url(' + files[key] + ')')
document.head.appendChild(style);
""".replace('STYLE',json.dumps(css)).replace('ENTRIES',json.dumps(entries))
html=html.replace('<link rel="stylesheet" href="styles.css">','')
html=html.replace('<script src="app.js"></script>', '<script>'+bootstrap+'\n'+app.replace('</script','<\\/script')+'</script>')
(out/'Gargantua.html').write_text(html)
# Store each resource once alongside the compiled game and source.
with zipfile.ZipFile(out/'Gargantua.zip','w',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
    z.write(out/'app.js','Gargantua/app.js')
    z.write(out/'version.json','Gargantua/version.json')
    z.write(out/'Gargantua.html','Gargantua/Gargantua.html')
    version = hashlib.sha256((app + css).encode()).hexdigest()[:12]
    page = Path('index.html').read_text().replace('<html lang=', '<html data-local lang=')
    for name in ('app.js', 'styles.css'):
        page = page.replace(f'"{name}"', f'"{name}?v={version}"')
    z.writestr('Gargantua/index.html', page)
    for root in ['assets','src']:
        for p in sorted(Path(root).rglob('*')):
            if p.is_file() and p.name not in ['Gargantua.zip','Gargantua.html']:
                z.write(p,'Gargantua/'+str(p))
    for p in sorted((out/'music').glob('*')):
        z.write(p,'Gargantua/music/'+p.name)
    for f in ['archive.py','styles.css','CREDITS.txt','build.js',
              'README.md','package.json','package-lock.json']:
        z.write(f,'Gargantua/'+f)
