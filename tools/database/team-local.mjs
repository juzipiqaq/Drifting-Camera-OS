import {initializeApp,deleteApp} from 'firebase-admin/app'
import {getFirestore,FieldValue} from 'firebase-admin/firestore'
import {getAuth} from 'firebase-admin/auth'
import {createInterface} from 'node:readline/promises'
import {remove} from './remove.js'
import assert from 'node:assert/strict'
const projectId='drifting-camera-os'
const [actor,uid,mode]=process.argv.slice(2)
assert([actor,uid].every(x=>x&&/^[-_a-zA-Z0-9]{6,128}$/.test(x))&&actor!==uid,'参数：超管UID 目标UID [--delete]')
assert(!process.env.FIRESTORE_EMULATOR_HOST&&!process.env.FIREBASE_AUTH_EMULATOR_HOST,'禁止混用模拟器')
const app=initializeApp({projectId}),db=getFirestore(app),auth=getAuth(app)
try{
 const owner=await auth.getUser(actor)
 const role=(await db.doc('roles/'+actor).get()).data()
 assert(!owner.disabled&&role?.active&&role.role==='owner','请核对超管 UID')
 const target=(await db.doc('roles/'+uid).get()).data()
 assert(['viewer','admin'].includes(target?.role),'不是可删除的团队账号')
 const u=await auth.getUser(uid).catch(e=>{if(e.code!=='auth/user-not-found')throw e})
 console.log(projectId,uid,target.name,target.role,u?(u.email||'未设置邮箱'):'Auth 已缺失，仅清理残留')
 if(mode==='--delete'){
  assert(process.stdin.isTTY,'仅允许交互确认')
  const io=createInterface({input:process.stdin,output:process.stdout})
  try{
   assert(await io.question('不可撤销。输入 DELETE 加空格和完整目标 UID 确认：')==='DELETE '+uid,'已取消')
  }finally{io.close()}
  await remove(db,auth,actor,uid,FieldValue.serverTimestamp(),code=>{throw Error(code)})
  console.log('账号清理完成，保留项目和相机。')
 }else console.log('仅预检，未写入。')
}finally{await deleteApp(app)}
