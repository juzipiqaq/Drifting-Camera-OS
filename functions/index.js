import {onCall,HttpsError} from 'firebase-functions/v2/https'
import {initializeApp} from 'firebase-admin/app'
import {getFirestore,FieldValue} from 'firebase-admin/firestore'
import {getAuth} from 'firebase-admin/auth'
import {remove} from './remove.js'
initializeApp()
export const removeTeamAccount=onCall({region:'asia-east2',maxInstances:2},async req=>{
 const token=req.rawRequest.headers.authorization?.match(/^Bearer (.+)$/i)?.[1]
 const auth=getAuth()
 let verified
 try{verified=await auth.verifyIdToken(token,true)}catch{
  throw new HttpsError('unauthenticated','请重新登录')
 }
 if(!req.auth||verified.uid!==req.auth.uid||!(verified.auth_time>Date.now()/1000-1800))
  throw new HttpsError('unauthenticated','请在登录后 30 分钟内操作')
 return remove(getFirestore(),auth,verified.uid,req.data?.uid,FieldValue.serverTimestamp(),code=>{throw new HttpsError(code,'无法删除此账号')})
})
