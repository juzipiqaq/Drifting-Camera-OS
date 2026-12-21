import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read=p=>readFileSync(p,'utf8')
const html=read('public/index.html'),client=read('src/client.js'),accounts=read('src/accounts.js')
assert(!html.includes('更新记录'))
assert(!client.includes("el('updates')"))
assert.match(html,/id=work>.*id="homeExit62">退出登录/)
assert(client.includes("el('homeExit62').onclick=logout")&&accounts.includes("$('signout').onclick=logout"))
for(const id of ['activity59','cloud56','importFile','trash','blank']){
 const card=html.split('id="'+id+'"')[1].split('</button>')[0]
 assert(card.includes('<svg')&&card.includes('<small>'))
}
for(const id of ['versions','online61']){
 const body=html.split('<dialog id="'+id+'"')[1].split('</dialog>')[0]
 assert.equal(body.split('aria-label="关闭"').length,2)
}
const releases=read('workspace/CHANGELOG.md').split(/^## /m)
for(const v of ['0.5.6','0.5.7','0.5.8','0.5.9','0.6.0','0.6.1','0.6.2']){
 const entries=releases.filter(x=>x.startsWith('V'+v+' '))
 assert.equal(entries.length,1)
 assert(entries[0].split('\n- ').length>=5)
}
const node=()=>({children:[],setAttribute(){},replaceChildren(...children){this.children=children},append(...x){this.children.push(...x)}})
const nodes={},$=id=>nodes[id]??=node()
const user=(id,ms,photo='')=>({id,name:id,role:'admin',section:2,photo,at:{toMillis:()=>Date.now()-ms,toDate:()=>new Date(Date.now()-ms)}})
const online=[user('早',90000),user('过期',180000),user('新',2000,'https://lh3.googleusercontent.com/avatar')]
vm.runInNewContext(accounts.slice(accounts.indexOf('const draw=()=>'),accounts.indexOf('const beat=()=>'))+';draw()',{online,document:{createElement:node},u:{uid:'新'},$})
const [first,second]=$('list61').children
assert.equal($('list61').children.length,2)
assert.equal(first.children[1].children[0].textContent,'新（我）')
assert.equal(second.children[0].textContent,'早')
const img=first.children[0].children[0]
assert.equal(img.src,online[2].photo)
img.onerror()
assert.equal(first.children[0].textContent,'新')
console.log('OK: 062 account exits, release history, recovery controls, presence order, expiry and photo fallback')
