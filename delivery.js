const delivery=(()=>{
 const key='learning-style-study:pending:1'
 const primary='https://learning-style-study-8x27.janissebruna847.chatgpt.site'
 function pending(){
  try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}
 }
 function keep(p){
  try{localStorage.setItem(key,JSON.stringify(p));return true}catch{return false}
 }
 function remove(id){
  try{if(pending()?.id===id)localStorage.removeItem(key)}catch{}
 }
 async function send(url,data){
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),15000)
  try{
   const r=await fetch(url,{method:'POST',redirect:'error',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal})
   if(!r.ok)throw Error('unconfirmed')
   const result=await r.json()
   if(!Number.isInteger(result.score)||result.score<0||result.score>100)throw Error('invalid receipt')
   return result
  }finally{clearTimeout(timer)}
 }
 let tries=0
 async function submit(data){
  const cloud=send(primary+'/course-submit',data)
  let result
  try{result=await Promise.any([cloud,transmit(data,tries++)])}
  catch{throw Error('not confirmed')}
  remove(data.id)
  return result
 }
 return {keep,pending,submit}
})()
