function tracker(flow,read){
 const key='metrics-'+flow.id
 const m=JSON.parse(sessionStorage.getItem(key)||'null')||{
  started:Date.now(),seq:0,seconds:{},hidden:0,switches:0,reloads:0,changes:0,
  pauses:0,rewinds:0,blocks:0,play:0,ranges:[],phase:'',partial:flow.page>0||flow.stage!=='test'||Object.keys(flow.answers).length>0
 }
 let last=performance.now(),hidden=document.hidden,playing=false,timer,video,closed=false
 if(performance.getEntriesByType('navigation')[0]?.type==='reload')m.reloads++
 function tick(){
  const now=performance.now(),dt=(now-last)/1000
  if(m.phase)m.seconds[m.phase]=(m.seconds[m.phase]||0)+dt
  if(hidden)m.hidden+=dt
  if(playing)m.play+=dt
  last=now
  if(video){
   const ranges=m.ranges.slice()
   for(let i=0;i<video.played.length;i++)ranges.push([video.played.start(i),video.played.end(i)])
   m.ranges=[]
   for(const [a,b] of ranges.sort((x,y)=>x[0]-y[0])){
    const prev=m.ranges.at(-1)
    if(prev&&a<=prev[1]+.01)prev[1]=Math.max(prev[1],b)
    else m.ranges.push([a,b])
   }
  }
 }
 function snapshot(){
  tick()
  m.seq++
  m.updated=Date.now()
  sessionStorage.setItem(key,JSON.stringify(m))
  return m
 }
 function sync(){
  clearTimeout(timer)
  if(closed)return
  const metrics=snapshot()
  if(!Object.keys(flow.answers).length)return
  fetch('https://learning-style-study-8x27.janissebruna847.chatgpt.site/progress',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({id:flow.id,answers:flow.answers,metrics,...read()})}).catch(()=>{})
 }
 function change(phase){
  tick()
  m.phase=phase
  clearTimeout(timer)
  timer=setTimeout(sync,350)
 }
 function watch(v){
  video=v
  let pos=0,restoring=true
  v.addEventListener('loadedmetadata',()=>{m.duration=v.duration})
  v.addEventListener('timeupdate',()=>{if(!v.seeking)pos=v.currentTime})
  v.addEventListener('seeking',()=>{
   tick();playing=false
   if(!restoring&&v.currentTime<pos-.5)m.rewinds++
  })
  v.addEventListener('seeked',()=>{pos=v.currentTime;restoring=false})
  v.addEventListener('playing',()=>{tick();playing=true;restoring=false})
  for(const event of ['pause','waiting','ended'])v.addEventListener(event,()=>{
   tick();playing=false
   if(event==='pause'&&!v.ended&&!v.seeking)m.pauses++
   if(event==='ended')m.ended=true
   sync()
  })
 }
 document.addEventListener('visibilitychange',()=>{
  tick();hidden=document.hidden
  if(hidden&&!closed)m.switches++
  sync()
 })
 window.addEventListener('pagehide',sync)
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 const interval=setInterval(sync,10000)
 return {m,watch,change,snapshot,sync,leave(){sync();closed=true;clearInterval(interval)},stop(){closed=true;clearInterval(interval);clearTimeout(timer);sessionStorage.removeItem(key)}}
}
