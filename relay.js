const receiver={"key":{"kty":"RSA","n":"ulpSQ-yocvGdOX9QmAwWYVTCjkG9eaqvDphqJomtJjQ4HdNkFTgoD7gqQbmh__2LD3gYeTrE1z1LI9DsX_dKbUXFvQjauI7U6a1q_bmy8h_yzp3k45QA2pYko6Po-5bfM4l9Tr_cytYDjJXGM7CNLbTrwos4dKdquq0gFMl7SWrEIn0F4CqoqpijU-UbEC5qrcw_UvZeAErrf-9WxU3Dp7TWn3oNskS2G_NWk256I1ZkJxGRXuydzPTFE7JMZbVRvjGokRy97gykWCZYatu5v94f6ZtA6MKyqGKTcf2AimxtO_68rGrxgCC39WVNhI4GLPm-B8kU6mxIW6dqoQiBbQPj9_JIuSETKttkHuTeuGukzsCDjgb09i8hRr32OY9EguOyEUD6mExquNNdFqvjeOlkFM4aTWPVvy67jXRNi_D3BApB-ktnUJTVDffQ0QaQloBNqjHAQWxNLH75pYlFNBHa28ynYGpnHe6OO7CCYhOWvTQVPVXlLKYnp0Ft_50b","e":"AQAB"},"channel":"study-21b2d5cd1f1f6378246a7057560436f0","lanes":3}
async function transmit(data,attempt){
 const bytes=n=>crypto.getRandomValues(new Uint8Array(n))
 const hex=()=>Array.from(bytes(24),n=>n.toString(16).padStart(2,'0')).join('')
 const encode=v=>btoa(String.fromCharCode(...new Uint8Array(v)))
 const rsa=await crypto.subtle.importKey('jwk',receiver.key,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt'])
 const secret=bytes(32),iv=bytes(12),reply=hex(),token=hex()
 const aes=await crypto.subtle.importKey('raw',secret,'AES-GCM',false,['encrypt','decrypt'])
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},aes,new TextEncoder().encode(JSON.stringify({data,reply,token})))
 const wrapped=await crypto.subtle.encrypt({name:'RSA-OAEP'},rsa,secret)
 const body=JSON.stringify([encode(wrapped),encode(iv),encode(cipher)])
 const channel=receiver.channel+'-'+((parseInt(data.id.slice(-4),16)+attempt)%receiver.lanes)
 const base='https://ppng.io/'
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),22000)
 const opts={signal:c.signal,redirect:'error',referrerPolicy:'no-referrer',cache:'no-store'}
 try{
  const send=await fetch(base+channel,{...opts,method:'POST',body})
  if(!send.ok)throw Error('not connected')
  const r=await fetch(base+reply,opts)
  if(!r.ok)throw Error()
  const raw=Uint8Array.from(atob(await r.text()),x=>x.charCodeAt(0))
  const ack=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},aes,raw.slice(12))))
  if(ack.token!==token||!Number.isInteger(ack.score))throw Error()
  const score=ack.score
  if(score<0||score>100||score%10)throw Error()
  return {score}
 }finally{clearTimeout(timer);c.abort()}
}
