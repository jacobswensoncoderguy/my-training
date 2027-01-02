// keeps the app on the phone, so it opens with no signal. The page itself is asked for fresh first, so updates arrive.
// Pictures stay in a box of their own from one version to the next. A picture that changes gets a new name.
const C="x-b0830d6b6b",P="pics-2",F=["./","app.js","style.css","app.webmanifest","icon-180.png","icon-192.png","favicon-32.png"],pic=p=>/\.(webp|png)$/.test(p)&&!/icon-|icon\.png/.test(p);
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(async f=>{const r=await fetch(f,{cache:"no-cache"});if(!r.ok)throw Error(f);await c.put(f,r)}))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!=C&&k!=P).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||u.pathname.endsWith("/version.json"))return;
 const keep=n=>r=>{if(r.ok){const x=r.clone();caches.open(n).then(c=>c.put(e.request,x))}return r},old=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=="navigate"?caches.match("./"):Response.error()));
 e.respondWith(pic(u.pathname)?caches.match(e.request).then(r=>r||fetch(e.request).then(keep(P))):fetch(e.request.mode=="navigate"?u.href:e.request,{cache:"no-cache"}).then(keep(C)).catch(old))});
// a reminder (site/95-remind.js, server/remind.ts): always shown, and a tap opens the app
self.addEventListener("push",e=>{let x={};try{x=e.data.json()}catch{}const g=x.g=="rest"?"rest":"xtrain";/* the one before goes first, or a phone may show the new one without a sound */e.waitUntil((g=="rest"?self.registration.getNotifications({tag:g}).then(l=>l.forEach(n=>n.close())).catch(()=>{}):Promise.resolve()).then(()=>self.registration.showNotification(String(x.t||"xTrain").slice(0,80),{body:String(x.b||"").slice(0,120),icon:"icon-192.png",tag:g})))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l[0]?l[0].focus():self.clients.openWindow("./")))});
