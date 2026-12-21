import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=path=>readFileSync(path,'utf8')
const client=read('src/client.js'),html=read('public/index.html')
const fields={pw:{},submit:{},hint61:{}}
const ok=vm.runInNewContext('('+client.slice(client.indexOf('function valid61'),client.indexOf("el('pw').addEventListener"))+')',{el:k=>fields[k],registering:true,waiting61:false})
for(const [value,result] of [['aB12345',false],['12345678',false],['lowercase',false],['UPPERCASE',false],['Hello123',true],['Aa______',true]]){
 fields.pw.value=value;assert.equal(ok(),result);assert.equal(fields.submit.disabled,!result)
}
for(const id of ['hint61','feed61','probe61','remember61','online61','list61','quick60'])assert.equal(html.split('id="'+id+'"').length,2)
for(const view60 of [false,true]){
 const element=()=>({children:[],replaceChildren(){this.children=[]},append(b){this.children.push(b)},close(){}})
 const els={},$=k=>els[k]??=element()
 const db={p:[{name:'Winter'}],c:[{num:'26WI001',model:'Fuji'}],m:[{name:'Private'},{name:'Removed',deleted:true}]}
 vm.runInNewContext(read('workspace/src/js/25-search.js'),{view60,db,$,document:{createElement:element,addEventListener(){}},route:()=>['重庆'],legs:()=>[{no:'abc987'}]})
 for(const [term,n] of [['26wi',1],['重庆',1],['winter',1],['Private',+!view60],['abc987',+!view60],['Removed',0]]){
  $('#term61').value=term;$('#term61').oninput();assert.equal($('#matches61').children.length,n)
 }
}
console.log('OK: 061 password policy, dialog IDs, role-aware search')
