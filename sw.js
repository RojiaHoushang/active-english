const V='ae-7d072b358b',A='ae-audio-1',F='ae-fonts',SHELL=["./", "manifest.webmanifest", "logo.png", "icon-192.png", "audio.js", "ch10.js", "ch11.js", "ch12.js", "ch13.js", "ch14.js", "ch15.js", "ch16.js", "ch17.js", "ch18.js", "ch19.js", "ch2.js", "ch20.js", "ch21.js", "ch22.js", "ch23.js", "ch24.js", "ch25.js", "ch26.js", "ch3.js", "ch4.js", "ch5.js", "ch6.js", "ch7.js", "ch8.js", "ch9.js", "common.js", "data.js", "hooks.js", "props.js", "serial.js"];

self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ae-')&&![V,A,F].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// a recording may be asked for in parts, so cut the part out of the saved file
const part=async(r,q)=>{const m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!m)return r;const b=await r.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;if(a>=b.size)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+b.size}});return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':z-a+1}})};
const keep=async(n,q,u)=>{const c=await caches.open(n),h=await c.match(u);if(h)return h;const r=await fetch(q);if(r.status===200||r.type==='opaque')await c.put(u,r.clone()).catch(()=>{});return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(keep(F,q,q.url));
 if(u.origin!==location.origin)return;
 if(u.pathname.endsWith('.mp3'))return e.respondWith(keep(A,new Request(u.href),u.href).then(r=>r.ok?part(r,q):r));
 e.respondWith(caches.open(V).then(c=>c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
