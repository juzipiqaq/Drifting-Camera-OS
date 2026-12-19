from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parents[1])
s=Path('src/index.html').read_text()
for f in ['style.css','geo.js','asia.js','us.js','world.js']:
    s=s.replace('@@'+f,Path(('src/css/' if f.endswith('.css') else 'assets/data/')+f).read_text())
s=s.replace('@@app.js','\n'.join(f.read_text() for f in sorted(Path('src/js').glob('*.js'))))
import base64
s=s.replace('@@logo',base64.b64encode(Path('assets/images/logo-000.jpg').read_bytes()).decode())
import re,json
s=s.replace("@@skill",json.dumps(Path("docs/Drift-Import-V0.1.0.txt").read_text(),ensure_ascii=False))
releases=[]
for line in Path('CHANGELOG.md').read_text().splitlines():
    if line.startswith('## '):
        _,version,title=line.split(' ',2)
        releases.append([version,title,[]])
    elif line.startswith('### '):
        releases[-1][2].append([line[4:],[]])
    elif line.startswith('- '):
        releases[-1][2][-1][1].append(line[2:])
s=s.replace('@@releases',json.dumps(releases,ensure_ascii=False).replace('<',r'\u003c'))
Path('../public/workspace.html').write_text(s)
