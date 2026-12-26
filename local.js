/* 學校平板版：不登入、不連雲端，紀錄存在這台裝置的瀏覽器裡。
   同時寫進 localStorage 和 IndexedDB，開啟時每一筆取比較新的那份。
   介面和雲端版的 db 相同：doc(p).set/delete/onSnapshot、collection(c).limit().onSnapshot */
window.GuildStore=(()=>{
  const PRE="guild-rec:",M={},L=[];let ls=null,idb=null;
  const snap=(id,v)=>({id,exists:v!=null,data:()=>v,metadata:{fromCache:false}});
  const val=p=>M[p]&&M[p].v,fire=()=>L.forEach(f=>f());
  const take=(p,r)=>{if(r&&typeof r.t==="number"&&(!M[p]||r.t>M[p].t))M[p]=r};
  const openIdb=()=>new Promise(ok=>{let done=0;const end=v=>{if(!done){done=1;ok(v)}};setTimeout(()=>end(null),3000);try{const q=indexedDB.open("guild-records",1);q.onupgradeneeded=()=>q.result.createObjectStore("r");q.onsuccess=()=>end(q.result);q.onerror=q.onblocked=()=>end(null)}catch(e){end(null)}});
  const readIdb=()=>new Promise(ok=>{try{const s=idb.transaction("r").objectStore("r"),k=s.getAllKeys(),v=s.getAll();v.onsuccess=()=>{k.result.forEach((p,i)=>take(p,v.result[i]));ok()};v.onerror=()=>ok()}catch(e){ok()}});
  const putIdb=(p,r)=>new Promise(ok=>{if(!idb)return ok(false);try{const x=idb.transaction("r","readwrite");x.objectStore("r").put(r,p);x.oncomplete=()=>ok(true);x.onerror=x.onabort=()=>ok(false)}catch(e){ok(false)}});
  const readLs=()=>{for(let i=0;i<ls.length;i++){const k=ls.key(i);if(k&&k.startsWith(PRE))try{take(k.slice(PRE.length),JSON.parse(ls.getItem(k)))}catch(e){}}};
  async function put(p,v){const r={t:Math.max(Date.now(),(M[p]?M[p].t:0)+1),v:v==null?null:JSON.parse(JSON.stringify(v))};let a=false;if(ls)try{ls.setItem(PRE+p,JSON.stringify(r));a=true}catch(e){}
    const b=await putIdb(p,r);if(!a&&!b)throw new Error("storage");M[p]=r;fire()}
  const db={doc:p=>({set:v=>put(p,v),delete:()=>put(p,null),onSnapshot(f){const g=()=>f(snap(p.split("/").pop(),val(p)));L.push(g);g()}}),
    collection:c=>({limit:()=>({onSnapshot(f){const g=()=>f({docs:Object.keys(M).filter(k=>k.startsWith(c+"/")&&val(k)!=null).map(k=>snap(k.split("/").pop(),val(k))),metadata:{fromCache:false}});L.push(g);g()}})})};
  return{async open(){try{const s=window.localStorage;s.setItem("guild-test","1");s.removeItem("guild-test");ls=s}catch(e){ls=null}
      idb=await openIdb();if(!ls&&!idb)return null;if(ls)readLs();if(idb)await readIdb();try{navigator.storage?.persist?.()?.catch?.(()=>{})}catch(e){}
      addEventListener("storage",e=>{if(e.key&&e.key.startsWith(PRE)){try{take(e.key.slice(PRE.length),JSON.parse(e.newValue))}catch(x){}fire()}});return db},
    stamp(n){const k="guild-backup";try{if(n)localStorage.setItem(k,n);return localStorage.getItem(k)||""}catch(e){return""}}}
})();
