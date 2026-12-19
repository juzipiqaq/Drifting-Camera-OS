from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import threading
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw): super().__init__(*a,directory=str(root/'public'),**kw)
    def end_headers(self):
        if self.path=='/workspace.html':
            self.send_header('Content-Security-Policy',"sandbox allow-scripts allow-downloads allow-modals; default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'; base-uri 'none'; frame-ancestors 'self'")
        super().end_headers()
http=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=http.serve_forever,daemon=True).start()
# Mock the Firebase transport only. UI logic is the actual client source.
mock="""
const fakeAuth={currentUser:null}; let authCb,snapCb,errCb;
const initializeApp=x=>x,initializeAuth=()=>fakeAuth,browserSessionPersistence={},browserPopupRedirectResolver={},GoogleAuthProvider=class {};
const getFirestore=()=>({}),doc=()=>({}),serverTimestamp=()=>null,setDoc=async()=>{};
const onAuthStateChanged=(a,cb)=>{authCb=cb;cb(null)},onSnapshot=(d,o,cb,err)=>{snapCb=cb;errCb=err;return ()=>{}};
const signInWithEmailAndPassword=async()=>{fakeAuth.currentUser={uid:'dummy'};authCb(fakeAuth.currentUser)},signInWithPopup=signInWithEmailAndPassword;
const signOut=async()=>{fakeAuth.currentUser=null;authCb(null)};
window.simAllow=()=>snapCb({metadata:{fromCache:false,hasPendingWrites:false},exists:()=>false});
window.simDeny=()=>errCb({code:'permission-denied'});
"""
src=mock+'\n'+'\n'.join(x for x in (root/'src/client.js').read_text().splitlines() if not x.startswith('import '))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    t=b.new_page(viewport={'width':1400,'height':900});t.set_default_timeout(5000)
    errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.on('dialog',lambda d:d.accept())
    t.route('**/__/firebase/init.json',lambda r:r.fulfill(json={'projectId':'drifting-camera-os','apiKey':'mock'}))
    t.route('**/app.js',lambda r:r.fulfill(body=src,content_type='application/javascript'))
    t.goto(f'http://127.0.0.1:{http.server_port}/')
    t.fill('#email','test@example.org');t.fill('#pw','mock-password');t.click('#submit')
    assert t.locator('#enter').is_disabled()
    t.evaluate('simAllow()');t.click('#enter')
    f=t.frame_locator('#workspaceFrame')
    f.locator('nav button').first.wait_for()
    assert 'V0.5.1' in f.locator('aside').inner_text()
    assert '临时测试工作区' in f.locator('#info').inner_text()
    f.locator('main header button').first.click()
    f.locator('dialog .primary').click()
    assert '临时测试工作区' in f.locator('#info').inner_text()
    # Switch away and back without losing data; sign-out removes it.
    t.click('#diagnose');t.click('#enter')
    assert '修改计数 1' in f.locator('#info').inner_text()
    t.click('#exitWorkspace')
    t.locator('#login').wait_for()
    t.fill('#email','test@example.org');t.fill('#pw','mock-password');t.click('#submit')
    t.evaluate('simAllow()');t.click('#enter')
    assert '修改计数 0' in f.locator('#info').inner_text()
    t.evaluate('simDeny()');assert t.locator('#enter').is_disabled()
    assert t.locator('#workspaceShell').is_hidden()
    assert not errors,errors
    print('PASS: login gate, allowlist, session data, diagnostic toggle, logout reset, permission denial')
    b.close()
http.shutdown()
