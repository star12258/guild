/* 有網路就拿最新的；斷線或太慢時用上次存的，任務板照樣打得開。班級紀錄不在這裡 */
const C="guild-files",F=["./","index.html","manifest.webmanifest","icon-180.png","app.js","art.js","gear.js","px.js","props.js","zoo.js","world.js","local.js","cubic11.woff2"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const net=fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x});
  const old=()=>caches.match(r,{ignoreSearch:true});net.catch(()=>{});
  e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).catch(async()=>await old()||net))});
