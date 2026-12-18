from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parents[1])
s=Path('src/index.html').read_text()
for f in ['style.css','geo.js','asia.js']:
    s=s.replace('@@'+f,Path(('src/css/' if f.endswith('.css') else 'assets/data/')+f).read_text())
s=s.replace('@@app.js','\n'.join(f.read_text() for f in sorted(Path('src/js').glob('*.js'))))
import base64
s=s.replace('@@logo',base64.b64encode(Path('assets/images/logo-000.jpg').read_bytes()).decode())
import re,json
releases=[]
for line in Path('CHANGELOG.md').read_text().splitlines():
    if line.startswith('## '):
        _,version,title=line.split(' ',2)
        releases.append([version,title,[]])
    elif line.startswith('- '):
        releases[-1][2].append(re.fullmatch(r'- [*][*](.+?)[*][*] (.+)',line).groups())
s=s.replace('@@releases',json.dumps(releases,ensure_ascii=False).replace('<',r'\u003c'))
Path('index.html').write_text(s)
