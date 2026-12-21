import assert from 'node:assert/strict'
import {initializeApp,deleteApp} from 'firebase-admin/app'
import {getFirestore,FieldValue} from 'firebase-admin/firestore'
import {getAuth} from 'firebase-admin/auth'
import {remove} from '../../functions/remove.js'
for(const host of [process.env.FIRESTORE_EMULATOR_HOST,process.env.FIREBASE_AUTH_EMULATOR_HOST]){
 assert(/^(127\.0\.0\.1|localhost):[0-9]+$/.test(host||''),'必须使用本地 Auth 和 Firestore 模拟器')
}
const app=initializeApp({projectId:'demo-drifting-camera'})
const db=getFirestore(app),auth=getAuth(app)
try{
 const uid='demoViewer',actor='demoOwner'
 await auth.createUser({uid})
 await db.doc('roles/'+actor).set({role:'owner',active:true})
 await db.doc('roles/'+uid).set({role:'viewer',active:true})
 await db.doc('profiles/'+uid).set({nickname:'demo'})
 await db.doc('cameras/'+uid).set({keep:true})
 await remove(db,auth,actor,uid,FieldValue.serverTimestamp(),code=>{throw Error(code)})
 await assert.rejects(auth.getUser(uid),{code:'auth/user-not-found'})
 for(const k of ['roles','profiles'])assert(!(await db.doc(k+'/'+uid).get()).exists)
 assert((await db.doc('cameras/'+uid).get()).exists)
 console.log('PASS: local Auth user removed; role/profile removed; camera retained')
}finally{await deleteApp(app)}
