const cacheKey='hoops-3v3-app-1'
const home=new URL('./',self.location.href).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheKey)
 const result=await fetch(home,{cache:'reload',credentials:'omit'})
 if(!result.ok || !(await result.clone().text()).includes('3V3 篮球评分'))throw new Error('无法缓存记分台')
 await cache.put(home,result)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('hoops-3v3-app-')&&k!==cacheKey)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,addr=new URL(req.url)
 if(req.method==='GET'&&req.mode==='navigate'&&[home,home+'index.html'].includes(addr.origin+addr.pathname)){
  event.respondWith((async()=>{const copy=await (await caches.open(cacheKey)).match(home);return copy||fetch(req)})())
 }
})
