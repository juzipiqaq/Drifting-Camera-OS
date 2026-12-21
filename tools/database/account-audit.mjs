// Trusted operator tool: audit only. Never served to web clients.
import {initializeApp} from 'firebase-admin/app'
import {getAuth} from 'firebase-admin/auth'
import {getFirestore} from 'firebase-admin/firestore'
import assert from 'node:assert/strict'
assert(!process.env.FIRESTORE_EMULATOR_HOST&&!process.env.FIREBASE_AUTH_EMULATOR_HOST,'不可混用模拟器')
const app=initializeApp({projectId:'drifting-camera-os'}),db=getFirestore(app)
try{
 const staff=await db.collection('roles').get()
 let missing=0
 for(const row of staff.docs){
  try{await getAuth(app).getUser(row.id)}
  catch(e){if(e.code!=='auth/user-not-found')throw e
   missing++;console.log('Authentication 缺失，待核对：',row.data().role,row.data().name,'UID 末六位',row.id.slice(-6))
  }
 }
 console.log('共',staff.size,'个角色，其中',missing,'个找不到登录账号。未修改数据。')
}finally{await db.terminate()}
