"""Generate the source archive and a self-contained offline game."""
import base64
import hashlib
import json
import re
import zipfile
from pathlib import Path

out = Path('dist')
app = (out/'app.js').read_text()
css = (out/'styles.css').read_text()
# A downloaded source archive already has cache keys on these two links.
# Strip only our own keys before inlining or calculating their replacement.
page = re.sub(r'("(?:styles\.css|app\.js))\?v=[0-9a-f]{12}"',r'\1"',(out/'index.html').read_text())
formats = {'.png':'image/png','.bin':'application/octet-stream','.webp':'image/webp','.jpg':'image/jpeg',
           '.webm':'audio/webm','.m4a':'audio/mp4','.woff2':'font/woff2','.txt':'text/plain;charset=utf-8',
           '.webmanifest':'application/manifest+json'}
# Only ship clips that can be selected by the current dialogue table.
# This also keeps unused takes out of the phone's startup decode.
dialogue = json.loads(Path('src/dialogue.json').read_text())
voices = sorted({line['id'] for group in dialogue.values() for line in group})
tracks = json.loads((out/'music/tracks.json').read_text())['tracks']
def recordings(folder, names):
    for name in names:
        if not name or Path(name).name != name:
            raise ValueError('Invalid recording name')
        for ext in ('.m4a','.webm'):
            yield folder/(name+ext)

speech = list(recordings(Path('assets/voice'),voices))
music = [out/'music/tracks.json', *recordings(out/'music',[t['file'] for t in tracks])]
assets = sorted(p for p in Path('assets').iterdir() if p.is_file() and not p.is_symlink()
                and not p.name.startswith('.') and p.suffix in formats)
entries = []
for p in [*assets,Path('CREDITS.txt')]:
    if p.name.endswith('-LICENSE.txt') or p.name=='bright.bin':
        continue
    encoded = base64.b64encode(p.read_bytes()).decode('ascii')
    entries.append([p.name,formats[p.suffix],encoded])
# TARS lines as m4a only (every browser decodes it, and the offline build asks for m4a first), keyed the way asset('voice/<id>.<ext>') looks them up.
for p in speech:
    if p.suffix=='.m4a':
        entries.append(['voice/'+p.name,formats[p.suffix],base64.b64encode(p.read_bytes()).decode('ascii')])
for p in music:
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
sheet = '<link rel="stylesheet" href="styles.css">'
script = '<script src="app.js"></script>'
if page.count(sheet)!=1 or page.count(script)!=1:
    raise ValueError('The offline build needs exactly one game script and one stylesheet')
html=page.replace(sheet,'').replace(script, '<script>'+bootstrap+'\n'+app.replace('</script','<\\/script')+'</script>')
(out/'Gargantua.html').write_text(html)
# Store each resource once alongside the compiled game and source.
with zipfile.ZipFile(out/'Gargantua.zip','w',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
    z.write(out/'app.js','Gargantua/app.js')
    z.write(out/'version.json','Gargantua/version.json')
    z.write(out/'Gargantua.html','Gargantua/Gargantua.html')
    version = hashlib.sha256((app + css).encode()).hexdigest()[:12]
    for name in ('app.js', 'styles.css'):
        page = page.replace(f'"{name}"', f'"{name}?v={version}"')
    z.writestr('Gargantua/index.html', page)
    for p in [*assets,*speech]:
        z.write(p,'Gargantua/'+str(p))
    for p in sorted(Path('src').rglob('*')):
        if p.suffix in {'.js','.json','.glsl','.wgsl'} and p.is_file() and not p.is_symlink() and not any(part.startswith('.') for part in p.parts):
            z.write(p,'Gargantua/'+str(p))
    for p in music:
        z.write(p,'Gargantua/music/'+p.name)
    for f in ['archive.py','styles.css','CREDITS.txt','build.js',
              'README.md','package.json','package-lock.json']:
        z.write(f,'Gargantua/'+f)
