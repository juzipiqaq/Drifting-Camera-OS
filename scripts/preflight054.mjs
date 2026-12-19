// Local-only compatibility check. No network or plaintext output.
import {readFileSync} from 'node:fs'
import {webcrypto} from 'node:crypto'
import {isDeepStrictEqual} from 'node:util'
import {plan,split,join} from '../src/records.js'
const {subtle}=webcrypto
try{
 const o=JSON.parse(readFileSync(process.argv[2],'utf8'))
 if(o.version!==1)throw Error()
 const pass=readFileSync(0)
 const raw=await subtle.importKey('raw',pass,'PBKDF2',false,['deriveKey'])
 pass.fill(0)
 const key=await subtle.deriveKey({name:'PBKDF2',salt:Buffer.from(o.salt,'base64'),iterations:600000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['decrypt'])
 const bytes=await subtle.decrypt({name:'AES-GCM',iv:Buffer.from(o.iv,'base64')},key,Buffer.from(o.data,'base64'))
 const a=JSON.parse(new TextDecoder().decode(bytes))
 const rows=split(a)
 if(!isDeepStrictEqual(join(rows),a))throw Error()
 console.log('项目',a.p.length,'成员（含已删除）',a.m.length,'相机',a.c.length,'拆分记录',rows.length)
 try{plan(a);console.log('结构往返一致，预计可单批，未上传。')}catch{console.log('结构往返一致，需另行分批评估，未上传。')}
}catch{console.error('未通过：请核对密码、文件版本或关联记录。未上传。');process.exitCode=1}
