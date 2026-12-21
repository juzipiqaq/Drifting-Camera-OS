// Firestore and Authentication are independent. Lock before deletion and
// keep a non-profile tombstone so an old token cannot recreate the account.
export async function remove(db,auth,actor,uid,now,deny){
 if(typeof uid!=='string'||!/^[-_a-zA-Z0-9]{6,128}$/.test(uid)||actor===uid)return deny('invalid-argument')
 const role=db.doc('roles/'+uid),lock=db.doc('accountRemovals/'+uid)
 await db.runTransaction(async tx=>{
  const owner=(await tx.get(db.doc('roles/'+actor))).data()
  if(!owner?.active||owner.role!=='owner')return deny('permission-denied')
  const target=(await tx.get(role)).data()
  if(!['viewer','admin'].includes(target?.role))return deny('failed-precondition')
  tx.set(lock,{state:'pending',by:actor,at:now})
  tx.update(role,{active:false,deleting:true})
 })
 try{await auth.deleteUser(uid)}catch(e){
  if(e.code!=='auth/user-not-found')throw e
 }
 await db.runTransaction(async tx=>{
  const target=(await tx.get(role)).data()
  if(target&&(!target.deleting||target.active||target.role==='owner'))return deny('failed-precondition')
  for(const path of ['roles','profiles','accessRequests','presence','viewerBoards'])tx.delete(db.doc(path+'/'+uid))
  tx.set(lock,{state:'deleted',by:actor,at:now})
 })
 return {deleted:true}
}
