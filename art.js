/* 像素美術：頭像、小人、圖示、寶物、高山場景 */
const Art=(()=>{
const K="#0b2536";
const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]};
const toHex=a=>"#"+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return toHex(a.map((v,i)=>v+(b[i]-v)*t))};
const shade=(c,k)=>toHex(hex(c).map(v=>v*k));
const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const pen=g=>(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const blob=(r,x,y,R,c)=>{for(let j=-R;j<=R;j++){const w=Math.floor(Math.sqrt(R*R+R*.6-j*j));r(x-w,y+j,w*2+1,1,c)}};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---- 造型 ---- */
const OPT={hs:["short","bob","twin","pony","long","curly"],hair:["#2f2520","#5a3420","#b5652b","#d9a441","#6a4a8c","#2f7f8a","#e0803a","#5aa8d8","#d05a8a","#c9d3e6","#4f9a5a","#c8432f"],skin:["#f2d2b0","#e8bd94","#dba877","#c98f62"],
 hat:["none","band","explorer","straw","bandana","helmet","wizard","hood"],body:["#c2553f","#2f7a6a","#3d6fa5","#7a5aa0","#d98a2b","#4a5b6a","#4f9d52","#e9dfc4"],glass:[0,1]};
const NAME={hs:["短髮","鮑伯頭","雙馬尾","馬尾","長髮","捲髮"],hat:["不戴帽","織紋頭帶","探險帽","草帽","頭巾","頭盔","法師帽","斗篷帽"],glass:["不戴眼鏡","戴眼鏡"]};
/* 衣服款式與手上的東西：山上的小人看得到 */
OPT.fit=["vest","overall","stripe","cape","coat","robe","armor","weave"];NAME.fit=["背心","吊帶褲","條紋衣","披風","長外套","長袍","輕鎧甲","織紋衣"];
OPT.item=["none","stick","book","lantern","flag","camera","bag","star"];NAME.item=["空手","登山杖","課本","提燈","小旗子","相機","大背包","星星杖"];
const DEF=[["short",0,0,0,1,0],["bob",2,1,6,0,0],["pony",1,2,2,1,0],["long",5,0,0,2,0],["curly",0,3,5,4,0],["twin",0,0,0,3,0],["short",1,2,4,5,0],["bob",4,1,0,2,1],["pony",3,0,1,0,0],["long",0,1,6,3,0],["curly",2,2,3,1,0],["twin",3,0,7,4,1]]
 .map(a=>({hs:a[0],hair:OPT.hair[a[1]],skin:OPT.skin[a[2]],hat:OPT.hat[a[3]],body:OPT.body[a[4]],glass:a[5]})).map((a,i)=>Object.assign(a,{fit:OPT.fit[[3,6,0,5,2,1,6,4,3,5,0,7][i]],item:OPT.item[[4,0,1,7,5,2,6,0,4,2,3,1][i]]}));
const BG=["#f3dfa8","#cfe3dc","#d3e6ee","#f2d5cc","#dcebc8","#e3d6ea"];
function hats(r,hat,o,h,b2){
  if(hat==="band"){r(8,8,16,3,K);r(9,8,14,2,"#b23a2e");for(let k=0;k<5;k++)r(10+k*3,8+k%2,1,1,k%2?"#fff":"#f2c94c")}
  if(hat==="straw"||hat==="explorer"){const c=hat==="straw"?"#dcb35c":"#b99a62",d=hat==="straw"?"#a8322a":"#5c4530";r(10,1,12,7,K);r(11,2,10,5,c);r(11,5,10,2,d);r(3,7,26,3,K);r(4,7,24,2,c);r(12,2,4,1,mix(c,"#ffffff",.4))}
  if(hat==="helmet"){r(8,2,16,8,K);r(9,3,14,6,"#a9b8bd");r(10,3,4,3,"#dfe9ea");r(15,1,2,8,"#d43d2a");r(8,9,16,1,"#6d7f86")}
  if(hat==="bandana"){r(8,4,16,6,K);r(9,5,14,4,"#c2410c");r(11,5,1,1,"#fff");r(15,7,1,1,"#fff");r(19,5,1,1,"#fff");r(24,8,4,2,K);r(24,8,3,1,"#c2410c");r(25,10,2,3,"#c2410c")}
  if(hat==="wizard"){r(14,0,5,3,K);r(12,2,9,3,K);r(10,4,12,4,K);r(15,1,3,2,"#5b4a9a");r(13,3,7,2,"#5b4a9a");r(11,5,10,2,"#5b4a9a");r(11,7,10,1,b2);r(4,8,24,3,K);r(5,8,22,2,"#6d5bb5");r(15,3,1,1,b2);r(17,5,1,1,"#fff")}
  if(hat==="hood"){r(8,4,16,5,shade(o.body,.95));r(7,6,3,16,shade(o.body,.95));r(22,6,3,16,shade(o.body,.95));r(9,4,14,1,mix(o.body,"#ffffff",.3));r(10,9,12,1,h);r(10,10,3,1,h);r(19,10,3,1,h)}
  if(hat==="party"){for(let i=0;i<10;i++){const w=1+Math.floor(i*.55);r(15-w,-4+i,w*2+2,2,K)}for(let i=0;i<9;i++){const w=Math.floor(i*.55);r(15-w,-3+i,w*2+2,1,["#4aa3c4","#4aa3c4","#ffe08a"][i%3])}r(14,-7,4,4,K);r(15,-6,2,2,"#e4513d");r(10,6,12,1,K)}
  if(Gear.HAT[hat])Gear.HAT[hat].face(r);
}
function face(g,o,m){
  const r=pen(g),r2=m?(x,y,w,h,c)=>r(x+m.dx,y,w,h,c):r,sk=o.skin,s2=shade(sk,.86),h=o.hair,h2=mix(h,"#ffffff",.28),bg=BG[OPT.body.indexOf(o.body)]||BG[1],b2="#f6bf45",hat=o.hat==="none"?0:o.hat;
  if(m)m.back(r);else if(Gear.BG[o.bg])Gear.BG[o.bg].draw(r);else{r(0,0,32,32,bg);r(0,22,32,10,shade(bg,.92))}
  if(hat==="hood"){r(5,4,22,22,K);r(6,5,20,20,shade(o.body,.8))}
  if(o.hs==="bob"){r(7,8,18,15,K);r(8,8,16,14,h)}
  if(o.hs==="long"){r(6,10,20,15,K);r(7,10,18,14,h)}
  if(o.hs==="twin")[[3,12],[24,12]].forEach(([x,y])=>{r(x,y,5,9,K);r(x+1,y+1,3,7,h);r(x+1,y+1,3,1,b2)});
  if(o.hs==="pony"){r(23,8,6,12,K);r(24,9,4,10,h);r(23,9,2,2,"#2f9f7a")}
  if(m)m.body(r);else{
  r(6,25,20,7,K);r(7,26,18,6,o.body);r(7,26,2,6,shade(o.body,.8));r(23,26,2,6,shade(o.body,.8));r(13,22,6,5,s2);
  r(11,25,10,3,K);r(12,25,8,2,b2);r(17,27,3,4,b2);r(9,27,1,5,"#573820");}
  r(9,7,14,17,K);r(8,9,16,12,K);r(10,8,12,15,sk);r(9,10,14,10,sk);r(10,22,12,1,s2);r(7,14,2,4,K);r(23,14,2,4,K);r(8,15,1,2,s2);r(23,15,1,2,s2);
  Gear.mood(r2,o.exp||"smile",sk,s2);if(m&&m.blink&&/smile|shy|brave|tongue|wink|undefined/.test(o.exp)){r2(12,14,2,3,sk);r2(18,14,2,3,sk);r2(11,16,3,1,K);r2(18,16,3,1,K)}
  if(o.glass&&o.exp!=="cool"&&o.exp!=="star"){r2(10,13,5,5,K);r2(17,13,5,5,K);r2(11,14,3,3,"#eaf6f8");r2(18,14,3,3,"#eaf6f8");r2(15,15,2,1,K);r2(12,15,1,2,K);r2(19,15,1,2,K)}
  if(!hat||hat==="band"){r(9,5,14,2,K);r(8,7,16,2,K);r(9,6,14,4,h);r(9,10,3,2,h);r(20,10,3,2,h);r(12,6,5,1,h2);
    if(o.hs==="short"){r(13,10,2,1,h);r(17,10,3,1,h);r(16,3,2,3,h);r(18,4,2,2,h)}
    if(o.hs==="twin"||o.hs==="pony"||o.hs==="long")r(12,10,8,1,h);
    if(o.hs==="bob"){r(9,10,14,2,h);r(8,10,2,9,h);r(22,10,2,9,h)}
    if(o.hs==="curly"){[[8,4],[12,2],[16,2],[20,4],[6,8],[22,8]].forEach(([x,y])=>{r(x,y,4,4,K);r(x+1,y+1,3,3,h)});r(10,5,12,5,h);r(11,4,2,1,h2);r(17,4,2,1,h2)}}
  if(hat&&hat!=="band"){r(9,10,2,4,h);r(21,10,2,4,h)}
  hats(r,hat,o,h,b2);
  if(m)m.front(r);else if(Gear.PET[o.pet]){const p=Zoo.frame(o.pet,"idle",0,-1,.62);g.drawImage(p,34-p.ox,35-p.oy)}
}
/* ---- 山上的小人：頭跟大頭貼是同一張臉，下面接小身體 ----
   座標沿用大頭貼：下巴 y=23、腳底 y=35、中心 x=16 */
const FIT={
 vest(r,c,d,l){r(14,24,4,6,"#fff6dc");r(15,25,1,4,"#d8cba4");r(11,29,10,1,d)},
 overall(r,c,d,l){r(11,27,10,3,"#3f6d9c");r(12,24,2,3,"#3f6d9c");r(18,24,2,3,"#3f6d9c");r(12,26,1,1,"#ffd24a");r(19,26,1,1,"#ffd24a");r(14,28,4,2,"#2f5680")},
 stripe(r){r(11,25,10,1,"#fff6dc");r(11,27,10,1,"#fff6dc");r(11,29,10,1,"#fff6dc")},
 cape(r,c,d,l){r(11,28,10,1,"#6b4028");r(15,28,2,1,"#ffd24a")},
 coat(r,c,d,l){r(9,29,14,4,K);r(10,29,12,3,c);r(10,29,2,3,d);r(15,24,2,8,d);r(14,26,1,1,"#ffd24a");r(14,28,1,1,"#ffd24a");r(14,30,1,1,"#ffd24a");r(10,31,12,1,l)},
 robe(r,c,d,l){r(9,28,14,2,K);r(8,30,16,4,K);r(10,28,12,2,c);r(9,30,14,3,c);r(9,30,2,3,d);r(21,30,2,3,d);r(9,32,14,1,"#ffd24a");r(15,24,2,8,l)},
 armor(r,c,d,l){r(11,24,10,5,"#b9c7d1");r(11,24,3,3,"#eaf2f5");r(15,24,2,5,"#8c9dac");r(11,29,10,1,c);r(8,23,4,3,K);r(20,23,4,3,K);r(9,23,3,2,"#eaf2f5");r(20,23,3,2,"#b9c7d1")},
 weave(r){r(11,26,10,3,"#b8352c");for(let i=0;i<5;i++){r(11+i*2,26+(i%2)*2,1,1,"#fff");r(12+i*2,27,1,1,"#ffd24a")}}};
const ITEM={
 stick(r,y){r(24,14+y,3,21,K);r(25,15+y,1,20,"#b9814a");r(24,13+y,3,2,"#d8a868")},
 book(r,y){r(20,24+y,8,7,K);r(21,25+y,3,5,"#fff6dc");r(24,25+y,3,5,"#efe0b4");r(24,25+y,1,5,"#d43d2a")},
 lantern(r,y,t){r(23,17+y,1,10,K);r(24,17+y,4,1,K);r(25,18+y,5,6,K);r(26,19+y,3,4,t%2?"#ffe48a":"#ffd24a");r(27,20+y,1,2,"#fff8dc")},
 flag(r,y,t){r(24,11+y,1,17,K);r(25,11+y,7,6,K);r(25,12+y,6-(t%2),4,"#f2b632");r(27,13+y,2,2,"#fff")},
 star(r,y,t){r(24,17+y,2,12,K);r(25,18+y,1,11,"#c98f52");r(23,10+y,4,8,K);r(21,12+y,8,4,K);r(24,11+y,2,6,"#ffd24a");r(22,13+y,6,2,"#ffd24a");r(24,13+y,2,1,"#fff8dc")},
 camera(r){r(12,26,8,5,K);r(13,27,6,3,"#56657a");r(15,27,2,2,"#a8e0f4");r(18,27,1,1,"#d43d2a");r(12,24,1,2,K);r(19,24,1,2,K)}};
const SW=48,SH=46,SX=8,SY=12,wcache={};
/* 原版側臉小人：方圓頭、豆豆眼、深色描邊。頭寬和大頭貼一樣是 16 格，所以帽子能共用。腳底 y=30、中心 x=16 */
const WEAR={
 vest(r,c,d,l){r(15,21,3,6,"#fff6dc");r(16,23,1,1,d);r(16,25,1,1,d)},
 overall(r,c){r(11,24,10,3,"#4a78ac");r(12,21,2,3,"#4a78ac");r(18,21,2,3,"#4a78ac");r(12,23,1,1,"#ffd24a");r(19,23,1,1,"#ffd24a");r(15,25,3,1,"#335a88")},
 stripe(r){r(11,22,10,1,"#fff6dc");r(11,24,10,1,"#fff6dc");r(11,26,10,1,"#fff6dc")},
 cape(r,c){r(11,25,10,1,"#6b4028");r(15,25,2,1,"#ffd24a")},
 coat(r,c,d,l){r(9,25,14,4,K);r(10,25,12,3,c);r(10,27,12,1,l);r(16,21,1,6,d);r(14,23,1,1,"#ffd24a");r(14,25,1,1,"#ffd24a")},
 robe(r,c,d,l){r(8,26,16,4,K);r(10,24,12,2,c);r(9,26,14,3,c);r(9,28,14,1,"#ffd24a");r(15,21,2,7,l)},
 armor(r,c){r(11,21,10,4,"#b9c7d1");r(11,21,3,2,"#eef5f8");r(16,21,1,4,"#8c9dac");r(11,25,10,2,c);r(11,25,10,1,"#7a4a34")},
 weave(r){r(11,23,10,3,"#b8352c");for(let i=0;i<5;i++){r(11+i*2,23+(i%2)*2,1,1,"#fff");r(12+i*2,24,1,1,"#ffd24a")}}};
const HOLD={
 stick(r,y){r(24,13+y,3,18-y,K);r(25,14+y,1,16-y,"#c08a54")},
 book(r,y){r(21,20+y,8,7,K);r(22,21+y,3,5,"#fff6dc");r(25,21+y,3,5,"#e8d8a8");r(24,21+y,1,5,"#d43d2a")},
 lantern(r,y,t){r(22,20+y,5,1,K);r(24,21+y,6,7,K);r(25,22+y,4,5,t%2?"#ffe48a":"#ffd24a");r(26,23+y,2,2,"#fff8dc")},
 flag(r,y,t){r(23,8+y,3,20,K);r(24,9+y,1,18,"#a8743e");r(25,9+y,8,7,K);r(25,10+y,7-(t%2),5,"#f2b632");r(27,12+y,2,1,"#fff")},
 star(r0,y,t){const r=(x,b,W,H,C)=>r0(x+2,b,W,H,C);r(24,16+y,1,8,K);r(25,16+y,1,11,"#8a5a34");r(24,9+y,3,9,K);r(21,11+y,9,4,K);r(22,14+y,7,3,K);r(25,10+y,1,2,"#ffd24a");r(22,12+y,7,2,"#ffd24a");r(23,14+y,5,1,"#ffd24a");r(23,15+y,2,1,"#ffd24a");r(26,15+y,2,1,"#ffd24a");r(24,12+y,1,1,"#fff8dc")},
 camera(r){r(13,22,8,5,K);r(14,23,6,3,"#7688a0");r(16,23,2,2,"#c8f0fc");r(19,23,1,1,"#d43d2a")}};
function person(o,st,n,dir){const key=[o.hs,o.hair,o.skin,o.hat,o.body,o.glass,o.exp,o.fit,o.item,o.scarf,st,n,dir].join();if(wcache[key])return wcache[key];
  const c=cv(SW,SH),g=c.getContext("2d",{willReadFrequently:true}),w=st==="w",p=w?n/8*Math.PI*2:0,bob=w?(n%4===1||n%4===2?-1:0):st==="i"&&n?1:0,cl=o.body||"#2f7a6a",d=shade(cl,.78),l=mix(cl,"#ffffff",.3),sc=o.scarf||["#f6bf45","#d99a22"],fit=o.fit||"vest",item=o.item||"none",sk=o.skin,s2=shade(sk,.88),h=o.hair,h2=mix(h,"#ffffff",.3),hd=shade(h,.78),hat=o.hat==="none"?0:o.hat,ex=o.exp||"smile",blink=st==="b";
  g.translate(SX,SY+bob);const r=pen(g),low=(x,y,W,H,C)=>r(x,y-bob,W,H,C),a1=w?Math.round(Math.sin(p)*1.3):0;
  if(hat==="hood"){r(6,4,20,19,K);r(7,5,18,17,shade(o.body,.85))}
  /* 背後：背包、披風、長頭髮 */
  if(fit==="cape"){const f=w?n%2:0;r(5-f,20,17+f,9,K);r(6-f,21,15+f,7,"#d8402f");r(6-f,26,15+f,2,"#a82a30")}
  else if(item==="bag"){r(2,16,10,12,K);r(3,17,8,10,"#d08040");r(3,17,8,3,"#eba45e");r(4,22,4,3,"#a85a2a");r(3,14,8,3,K);r(4,15,6,1,"#6cbf7a")}
  else{r(6,20,6,7,K);r(7,21,4,5,"#a8743e");r(7,21,4,1,"#c98f52")}
  if(o.hs==="long"){r(6,9,8,16,K);r(7,10,6,14,h);r(7,20,2,4,hd)}
  if(o.hs==="pony"){const f=w?n%4>1?1:0:0;r(3,9+f,6,11,K);r(4,10+f,4,9,h);r(4,11+f,1,4,h2);r(7,9,2,3,"#ff8a7a")}
  if(o.hs==="twin")[[3,12],[22,12]].forEach(([x,y])=>{r(x,y,6,9,K);r(x+1,y+1,4,7,h);r(x+1,y+1,1,3,h2);r(x+(x<9?4:0),y,2,2,"#f6bf45")});
  /* 腳 */
  [[11,0],[17,Math.PI]].forEach(([x,q])=>{const s=w?Math.sin(p+q):0,u=w&&Math.cos(p+q)>.3?1:0,X=x+Math.round(s*2);low(X,26,4,5-u,K);low(X+1,28-u,3,2,o.shoe||["#a8683a","#d9604a","#4c86c6","#e8c04a"][OPT.body.indexOf(o.body)&3])});
  /* 身體 */
  r(10,20,12,8,K);r(11,20,10,7,cl);r(11,21,2,6,d);if(WEAR[fit])WEAR[fit](r,cl,d,l);
  /* 頭 */
  if(o.hs==="bob"){r(7,8,18,12,K);r(8,9,16,10,h)}
  if(o.hs==="curly"){const CU=!hat||hat==="band"?[[6,5],[5,10],[7,14],[10,2],[15,1],[19,3],[21,7]]:[[5,9],[6,13],[21,8]];CU.forEach(([x,y])=>{r(x+1,y,4,6,K);r(x,y+1,6,4,K)});CU.forEach(([x,y])=>r(x+1,y+1,4,4,h))}
  r(9,6,14,15,K);r(8,7,16,13,K);r(9,7,14,13,sk);r(9,19,14,1,s2);
  if(hat!=="hood"){const L={short:6,bob:10,twin:5,pony:5,long:11,curly:7}[o.hs]||6;
    const cap=!hat||/band|flower|crown|party|astro/.test(hat)&&hat!=="bandana";if(cap){r(10,3,12,2,K);r(9,4,14,4,K);r(8,5,16,3,K);r(10,4,12,5,h)}r(9,cap?5:7,14,cap?4:2,h);r(9,9,4,L-1,h);r(13,9,2,o.hs==="bob"||o.hs==="long"?2:1,h);r(9,7+L,2,1,hd);if(cap){r(12,5,6,1,h2);r(11,6,2,1,h2)}
    if(o.hs==="short"){if(cap){r(14,2,3,2,K);r(15,3,2,2,h)}r(21,9,2,1,h)}else if(o.hs==="curly"){r(16,9,2,1,h);r(20,9,3,1,h)}else if(o.hs==="twin"){r(20,9,3,3,h)}else if(o.hs==="bob"){r(15,9,8,1,h);r(22,10,1,4,h)}else r(19,9,4,1,h)}
  /* 臉 */
  r(21,17,2,2,mix(sk,"#ff6f6a",ex==="shy"?.75:.45));r(13,17,2,2,mix(sk,"#ff6f6a",ex==="shy"?.75:.3));
  const mouth=(W=2,C="#9a4a3a",H=1)=>r(18-(W>>1),17,W,H,C),E=(x,k)=>{if(k==="arc"){r(x,13,2,1,K);r(x-1,14,1,1,K);r(x+2,14,1,1,K)}else if(k==="line")r(x-1,15,3,1,K);else if(k==="star"){r(x,12,2,4,"#f6a91e");r(x-1,13,4,2,"#f6a91e");r(x,13,1,1,"#fff8dc")}else r(x,13,2,3,K)};
  if(blink&&!/laugh|sleepy|cool|star/.test(ex)){E(15,"line");E(20,"line")}else if(ex==="laugh"){E(15,"arc");E(20,"arc")}else if(ex==="wink"){E(15);E(20,"line")}else if(ex==="star"){E(15,"star");E(20,"star")}else if(ex==="sleepy"){E(15,"line");E(20,"line")}else{E(15);E(20)}
  if(ex==="laugh"||ex==="star"){mouth(4,"#9a3a3a",2);r(17,18,2,1,"#ff9a8a")}else if(ex==="tongue"){mouth(3);r(18,18,2,1,"#ff8a8a")}else if(ex==="wow")mouth(2,"#9a3a3a",2);else if(ex!=="smile")mouth(2);
  if(ex==="brave"){r(14,11,3,1,K);r(20,11,3,1,K)}if(ex==="cool"){r(9,12,14,1,K);r(14,13,4,3,K);r(19,13,4,3,K);r(15,13,1,1,"#8fb4d0");r(20,13,1,1,"#8fb4d0")}
  if(o.glass&&ex!=="cool"&&ex!=="star"){const u=blink||/laugh|sleepy/.test(ex);const G="#4a5f86";[[13,0],[19,ex==="wink"]].forEach(([x,z])=>{r(x,12,4,5,G);r(x+1,13,2,3,"#f6faf4");if(u||z)r(x+1,14,2,1,K);else r(x+2,13,1,3,K)});r(17,13,2,1,G);r(9,13,4,1,G)}
  if(hat==="hood"){const q=shade(o.body,.95);r(8,4,16,5,q);r(7,6,3,16,q);r(22,6,2,14,q);r(9,4,14,1,mix(o.body,"#ffffff",.35));r(10,9,12,1,h);r(10,10,4,1,h)}
  else if(hat)hats(r,hat,o,h,"#f6bf45");
  /* 圍巾和手 */
  if(!Gear.HAT[hat]||!/bearhat|dino|astro|pumpkin|skull|ninja/.test(hat)){r(11,20,10,2,K);r(12,20,8,2,sc[0]);r(12,21,8,1,sc[1]);r(12,22,2,2,sc[0]);r(12,24,2,1,sc[1])}
  const H=HOLD[item],sl=fit==="armor"?"#b9c7d1":cl;if(H&&item!=="book")H(r,item==="camera"?0:a1,n);
  if(st==="h"){r(21,14-(n?1:0),4,9,K);r(22,18,2,4,sl);r(22,15-(n?1:0),2,3,sk)}else if(H&&item!=="camera"){r(19,22+a1,7,4,K);r(20,23+a1,3,2,sl);r(23,23+a1,2,2,sk);if(item==="book")H(r,a1,n)}else if(item!=="camera"){r(18,21,4,6,K);r(19,22+a1,2,3,sl);r(19,25+a1,2,1,sk)}
  const D=g.getImageData(SX+11,0,10,SH).data;let y=0;for(;y<SH;y++){let m=0;for(let x=0;x<10;x++)if(D[(y*10+x)*4+3])m++;if(m>2)break}
  let e=c;if(dir<0){e=cv(SW,SH);const z=e.getContext("2d");z.translate(SW,0);z.scale(-1,1);z.drawImage(c,0,0)}
  e.ox=dir<0?SW-SX-16:SX+16;e.oy=SY+30;e.top=e.oy-y;return wcache[key]=e}
const doll=(o,w=96)=>img(src("d"+JSON.stringify(o),48,g=>g.drawImage(person(o,"i",0,1),1,0)),"doll",w);
/* ---- 任務圖示 ---- */
const ICON={
 book(r){r(1,3,14,11,K);r(2,4,6,9,"#fff8e0");r(8,4,6,9,"#f0e2b4");r(7,3,2,11,"#d43d2a");[6,8,10].forEach(y=>{r(3,y,3,1,"#7f9a97");r(10,y,3,1,"#7f9a97")})},
 abacus(r){r(1,2,14,12,K);r(2,3,12,10,"#a8743e");r(3,4,10,8,"#fff0bd");[4,7,10].forEach((x,i)=>{r(x+1,4,1,8,"#573820");r(x,5+i,3,2,"#d43d2a");r(x,9,3,2,"#1c6180")});r(3,7,10,1,"#573820")},
 globe(r){blob(r,7,7,6,K);blob(r,7,7,5,"#4aa3c4");r(5,3,4,3,"#59a869");r(3,6,3,4,"#59a869");r(9,8,3,3,"#59a869");r(5,14,6,1,"#573820")},
 leaf(r){r(6,2,7,8,K);r(3,5,9,7,K);r(7,3,5,6,"#59a869");r(4,6,7,5,"#59a869");r(5,9,2,2,"#bfe3a9");r(7,7,2,2,"#bfe3a9");r(9,5,2,2,"#bfe3a9");r(2,11,3,3,"#573820")},
 abc(r){r(1,2,14,12,K);r(2,3,12,10,"#3d6fa5");r(4,5,2,6,"#fff");r(6,5,2,1,"#fff");r(6,8,2,1,"#fff");r(8,5,1,6,"#fff");r(10,5,1,6,"#f6bf45");r(11,5,2,1,"#f6bf45");r(11,8,2,1,"#f6bf45");r(11,10,2,1,"#f6bf45")},
 quill(r){r(2,9,9,6,K);r(3,10,7,4,"#3d6fa5");r(9,1,5,4,K);r(7,3,5,5,K);r(10,2,3,2,"#fff");r(8,4,3,3,"#e9f1f1");r(6,7,2,4,"#573820")},
 scroll(r){r(2,2,12,12,K);r(3,3,10,10,"#f6e6b4");r(1,2,3,3,"#c89b4c");r(12,11,3,3,"#c89b4c");r(5,6,6,1,"#8a6a3a");r(5,8,6,1,"#8a6a3a");r(5,10,4,1,"#8a6a3a")},
 stamp(r){r(6,1,5,5,K);r(7,2,3,4,"#a8743e");r(4,6,9,4,K);r(5,7,7,2,"#d43d2a");r(3,12,11,2,"#d43d2a")},
 brain(r){blob(r,7,7,6,K);blob(r,7,7,5,"#f6bf45");r(5,5,2,2,K);r(9,5,2,2,K);r(5,9,6,1,K);r(6,10,4,1,K)},
 bell(r){r(5,1,6,2,K);r(4,3,8,8,K);r(2,10,12,3,K);r(5,3,6,8,"#f6bf45");r(3,11,10,1,"#f6bf45");r(6,4,2,4,"#fff0bd");r(7,13,2,2,"#d43d2a")}
};
const iconFor=t=>/^[※＊*]/.test(t)?"bell":/成語|背|默/.test(t)?"brain":/日記|作文|小記|寫作|心得/.test(t)?"quill":/數/.test(t)?"abacus":/社/.test(t)?"globe":/自然|自習/.test(t)?"leaf":/英/.test(t)?"abc":/簽/.test(t)?"stamp":/國|閱讀|讀|書|課文/.test(t)?"book":"scroll";
/* ---- 金幣與獎勵圖示 ---- */
const COIN=r=>{r(5,1,6,14,K);r(3,2,10,12,K);r(1,5,14,6,K);r(2,4,12,8,K);r(5,2,6,12,"#f6bf45");r(3,4,10,8,"#f6bf45");r(2,6,12,4,"#f6bf45");r(5,3,4,1,"#fff3b0");r(3,5,1,4,"#fff3b0");r(10,12,2,1,"#c98618");r(12,9,1,2,"#c98618");for(let i=0;i<5;i++)r(8-i,6+i,i*2,1,"#a86a10")};
const GIFT={movie(r){r(1,4,14,11,K);r(2,8,12,6,"#fff8e0");r(1,2,14,5,K);for(let i=0;i<4;i++)r(2+i*3+(i%2),3,2,3,"#fff");r(6,9,1,4,"#d43d2a");r(7,10,2,2,"#d43d2a")},
 song(r){r(5,1,9,3,K);r(5,1,2,11,K);r(12,1,2,9,K);r(2,10,5,5,K);r(9,8,5,5,K);r(3,11,3,3,"#d43d2a");r(10,9,3,3,"#1c6180")},
 free(r){r(2,1,11,14,K);r(3,2,9,12,"#fff8e0");r(4,4,6,1,"#9fb4a8");r(4,6,6,1,"#9fb4a8");r(7,8,8,7,K);r(8,9,6,5,"#59a869");r(9,11,1,2,"#fff");r(10,12,1,1,"#fff");r(11,11,1,1,"#fff");r(12,10,1,1,"#fff")},
dice(r){r(1,5,10,10,K);r(2,6,8,8,"#fff8e0");r(3,7,2,2,"#d43d2a");r(7,11,2,2,"#d43d2a");r(5,9,2,2,"#d43d2a");r(8,1,7,7,K);r(9,2,5,5,"#f6bf45");r(11,4,1,1,K)},
 seat(r){r(3,1,2,14,K);r(4,2,8,6,K);r(5,3,6,4,"#c98f52");r(3,8,11,3,K);r(4,9,9,1,"#e0a660");r(12,10,2,5,K);r(4,11,2,4,K)},
 star(r){r(7,1,2,3,K);r(6,3,4,3,K);r(1,5,14,4,K);r(3,8,10,3,K);r(2,10,5,4,K);r(9,10,5,4,K);r(7,3,2,8,"#f6bf45");r(3,6,10,2,"#f6bf45");r(4,8,8,2,"#f6bf45");r(3,11,3,2,"#f6bf45");r(10,11,3,2,"#f6bf45")},
 gift(r){r(1,5,14,10,K);r(2,6,12,8,"#d43d2a");r(7,5,2,10,"#f6bf45");r(1,5,14,3,K);r(2,6,12,1,"#e4513d");r(4,1,4,4,K);r(8,1,4,4,K);r(5,2,2,2,"#f6bf45");r(9,2,2,2,"#f6bf45")}};
const cache={};
const src=(key,w,fn)=>{if(!cache[key]){const c=cv(w,w);fn(c.getContext("2d"));cache[key]=c.toDataURL()}return cache[key]};
const img=(s,cls,w)=>`<img class="spr ${cls||""}" src="${s}" alt="" width="${w}" height="${w}">`;
const avatar=(o,w=80)=>img(src("f"+JSON.stringify(o),32,g=>face(g,o)),"",w);
const icon=(t,w=32)=>{const k=iconFor(t);return img(src("i"+k,16,g=>ICON[k](pen(g))),"",w)};
const coin=(w=32)=>img(src("coin",16,g=>COIN(pen(g))),"",w);
const gift=(t,w=64)=>{const k=/電影|影片/.test(t)?"movie":/歌|音樂/.test(t)?"song":/自己出|題目|出題/.test(t)?"quill":/免/.test(t)?"free":/座位|坐/.test(t)?"seat":/桌遊|遊戲/.test(t)?"dice":/故事|書|閱讀/.test(t)?"book":/戶外|草地|散步/.test(t)?"leaf":/老師|小老師|挑戰/.test(t)?"star":"gift";return img(src("g"+k,16,g=>(GIFT[k]||ICON[k])(pen(g))),"",w)};
const zoo=(k,w=80)=>img(src("z"+k,96,g=>g.drawImage(Zoo.frame(k,"idle",0,1,1),0,0)),"",w);
const flag=()=>img(src("flag",16,g=>{const r=pen(g);r(4,1,2,14,"#573820");r(6,2,9,7,K);r(6,2,8,6,"#d43d2a");r(8,4,3,2,"#fff");r(1,14,9,2,"#2b7a58")}),"",40);
function crest(c){const g=c.getContext("2d"),r=pen(g);r(1,1,18,14,"#f5edd2");r(3,15,14,2,"#f5edd2");r(6,17,8,2,"#f5edd2");r(2,2,16,12,"#85a196");blob(r,14,5,2,"#f6bf45");for(let i=0;i<8;i++)r(9-i,6+i,i*2+1,1,i<2?"#f5edd2":"#1c6180");r(2,14,16,1,"#113a53");r(4,15,12,1,"#113a53");r(7,16,6,2,"#113a53");r(9,2,1,4,K);r(10,2,4,2,"#d43d2a")}

/* ---- 高山（配色取自雲海山巒照片） ---- */
const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],di=(x,y)=>(B[y&3][x&3]+.5)/16;
function ridge(W,y,amp,seed,rough=1){const R=rng(seed),n=[];for(let k=1;k<9;k++)n.push([k*(.6+R()*.7),R()*6.28,1/Math.pow(k,1.05)]);
  const j=rng(seed+9),o=[];let w=0;for(let x=0;x<W;x++){let v=0;n.forEach(([f,p,a])=>v+=a*Math.sin(f*x/420*6.28*1.6+p));if(x%3===0)w=(j()-.5)*2.4*rough;o.push(Math.round(y-v*amp+w))}return o}
/* 樹叢感的邊界：兩組斜向波疊起來 */
const tex=(x,y)=>Math.sin(x*.62+Math.floor(y/3)*1.7)*.26+Math.sin(x*.19-y*.33)*.24;
function fill(g,W,H,top,c1,c2,dep,lv=6){const im=g.getImageData(0,0,W,H),d=im.data,ramp=[];for(let i=0;i<=lv;i++)ramp.push(hex(mix(c1,c2,i/lv)));
  for(let x=0;x<W;x++)for(let y=Math.max(0,top[x]);y<H;y++){const v=Math.min(1,(y-top[x])/dep)*lv,i=Math.floor(v),c=ramp[Math.max(0,Math.min(lv,Math.floor(v+.5+tex(x,y))))],p=(y*W+x)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255}g.putImageData(im,0,0)}
function sky(W,H,p){const c=cv(W,H),g=c.getContext("2d"),n=8,a=mix("#6fa9c6","#5b9ed2",p),b=mix("#d3e9de","#ffe2ad",p);g.fillStyle=a;g.fillRect(0,0,W,H);
  for(let i=1;i<=n;i++){const y=H*.62*i/n,T=ridge(W,y,3+i*.5,60+i,.25);g.fillStyle=mix(a,b,Math.pow(i/n,.85));for(let x=0;x<W;x++)g.fillRect(x,T[x],1,H-T[x])}return c}
function clouds(W,H,seed,h){const c=cv(W,H),g=c.getContext("2d"),r=pen(g),R=rng(seed),P=[];for(let i=0;i<W/7;i++)P.push([R()*W,h+R()*10,3+Math.floor(R()*7)]);
  const each=(dy,dr,col)=>P.forEach(([x,y,s])=>[-W,0,W].forEach(o=>{if(s+dr>0)blob(r,x+o,y+dy,s+dr,col)}));
  each(0,1,"#d5cba0");each(0,0,"#efe4bb");each(-1,-2,"#fff8dc");
  const im=g.getImageData(0,0,W,H),d=im.data,m=hex("#d9d2ab");for(let y=h+4;y<H;y++)for(let x=0;x<W;x++){const t=(y-h-4)/(H-h-4),q=(y*W+x)*4;if(d[q+3]||y<h+14){if(1-t>di(x,y)){if(!d[q+3]){d[q]=m[0];d[q+1]=m[1];d[q+2]=m[2];d[q+3]=255}}else d[q+3]=0}}g.putImageData(im,0,0);return c}
function pine(r,x,y,s,c){for(let i=0;i<s;i++)r(x-Math.floor(i%4*.7+i/4),y-s+i-2,Math.floor(i%4*.7+i/4)*2+1,1,c);r(x,y-2,1,2,K)}
function backdrop(){const W=480,H=300,c=cv(W,H),g=c.getContext("2d");g.drawImage(sky(W,H,0),0,0);
  [[96,7,"#4f8791","#7fa9a4",3],[124,10,"#357888","#6fa0a0",17],[154,13,"#22677f","#4c8b93",29],[190,16,"#195672","#2f7484",41],[232,18,"#134763","#1f6076",57]].forEach(([y,a,c1,c2,s],i)=>{fill(g,W,H,ridge(W,y,a,s),c1,c2,46);if(i<3)g.drawImage(clouds(W,34,s+5,12),i%2?120:-90,y+2)});
  g.fillStyle="rgba(11,37,54,.35)";g.fillRect(0,0,W,H);return c.toDataURL()}

const D3=[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,2,2,2],[7,5,7,5,7],[7,5,7,1,7]];
/* ---- 掛在樹上的小東西（約 5px） ---- */
const HANG={
 apple(r,x,y){r(x,y,3,3,"#d43d2a");r(x,y,1,1,"#ff9a86")},
 peach(r,x,y){r(x,y,3,3,"#f5a58c");r(x+1,y+1,2,2,"#e8745f")},
 persimmon(r,x,y){r(x,y,3,3,"#ee8a2c");r(x+1,y,1,1,"#4d7a3a")},
 blossom(r,x,y){r(x,y+1,3,1,"#fff");r(x+1,y,1,3,"#fff");r(x+1,y+1,1,1,"#f6bf45")},
 star(r,x,y){r(x-1,y+1,5,1,"#ffe08a");r(x+1,y-1,1,5,"#ffe08a");r(x,y,3,3,"#f6bf45")},
 lantern(r,x,y){r(x+1,y-1,1,1,"#f6bf45");r(x-1,y,5,4,"#d43d2a");r(x,y,1,4,"#f08a76");r(x,y+4,3,1,"#f6bf45")},
 balloon(r,x,y,i){r(x-1,y-1,4,4,["#d43d2a","#f6bf45","#4aa3c4","#8a6ac0"][i%4]);r(x,y-1,1,1,"#fff");r(x+1,y+3,1,3,"#f5edd2")},
 carnation(r,x,y){r(x-1,y,5,3,"#f08aa0");r(x,y-1,3,1,"#f9b8c6");r(x+1,y+1,1,1,"#d43d5a")},
 zongzi(r,x,y){r(x+1,y-1,1,1,"#8fae4c");r(x,y,3,2,"#6f9440");r(x-1,y+2,5,2,"#557a30");r(x-1,y+1,5,1,"#f5edd2")},
 pencil(r,x,y){r(x,y-1,2,5,"#f6bf45");r(x,y-2,2,1,"#f08a76");r(x,y+4,2,1,K)},
 pomelo(r,x,y){r(x,y-1,3,1,"#a9c24c");r(x-1,y,5,4,"#c6d65c");r(x,y,1,1,"#f3f7c0")},
 heart(r,x,y){r(x-1,y,2,2,"#e4513d");r(x+2,y,2,2,"#e4513d");r(x-1,y+1,5,1,"#e4513d");r(x,y+2,3,1,"#e4513d");r(x+1,y+3,1,1,"#e4513d")},
 pumpkin(r,x,y){r(x-1,y,5,4,"#ee8a2c");r(x+1,y-1,1,1,"#4d7a3a");r(x,y+1,1,1,K);r(x+2,y+1,1,1,K);r(x,y+3,3,1,K)},
 tangyuan(r,x,y,i){r(x-1,y,4,3,i%2?"#fff":"#f5a5a0");r(x,y-1,2,5,i%2?"#fff":"#f5a5a0")},
 bulb(r,x,y,i,t){const c=["#ffd84a","#ff6a5a","#7fd0f0","#fff"][(i+t)%4];r(x,y,2,2,c)}
};
const TONE={spring:["#2c7c66","#123f56","#9ed08a","#5fa877"],summer:["#1f6a66","#123f56","#63a57c","#4d9170"],autumn:["#4d6b50","#1d4350","#d9a24a","#b9783a"],winter:["#3a7480","#143f58","#f1f5ea","#b9d3d2"]};
class Scene{
  constructor(c,hero){this.c=c;this.sch=null;this.g=c.getContext("2d");this.hero=hero;this.H=200;this.vt=0;this.W=0;this.m={};this.t=0;this.p=0;this.pt=0;this.sk="";this.fx=[];this.steps=0;this.nb=8;this.wt=14;this.wild=null;this.th=null;this.still=matchMedia("(prefers-reduced-motion:reduce)").matches;
    new ResizeObserver(()=>this.fit()).observe(hero);let last=0;const loop=n=>{requestAnimationFrame(loop);if(document.hidden||n-last<30||hero.getBoundingClientRect().bottom<0)return;const dt=Math.min(.2,(n-last)/1000);last=n;this.tick(dt)};requestAnimationFrame(loop)}
  /* 一個畫素＝整數個螢幕點，角色的細節才不會糊 */
  fit(){const w=this.hero.clientWidth;if(!w||!this.th)return;const big=document.body.classList.contains("big"),h=big?this.hero.clientHeight:w<620?330:Math.max(330,Math.min(innerHeight*.58,580)),dpr=window.devicePixelRatio||1,n0=Math.max(1,Math.floor((w<620?1:w<900?1.5:w<2200?2:3)*dpr+.25)),k=big&&h/(n0/dpr)<124?Math.max(1,h/130):n0/dpr,W=Math.ceil(w/k),H=Math.max(84,Math.ceil(h/k));
    if(W===this.W&&H===this.H)return;this.W=W;this.H=H;this.vt=200-H;this.c.width=W;this.c.height=H;this.c.style.width=W*k+"px";this.c.style.height=H*k+"px";this.bg();this.build();this.place(1);this.draw()}
  bg(){const W=this.W,H=200,mk=()=>cv(W,H);this.sk="";this.fs=Math.max(-30,Math.min(64,this.vt+18));this.ms=Math.round(this.fs*.55);
    this.far=mk();let g=this.far.getContext("2d");fill(g,W,H,ridge(W,60,6,3),"#7fb0ae","#b5cfbe",22,4);fill(g,W,H,ridge(W,76,8,17),"#5a9a9c","#9cc4b0",28,5);
    this.mid=mk();g=this.mid.getContext("2d");fill(g,W,H,ridge(W,102,10,29),"#3f838c","#86b3a2",34,5);fill(g,W,H,ridge(W,124,10,41),"#2c6c7c","#64a094",40,5);
    this.ca=clouds(W,54,5,14);this.cb=clouds(W,60,11,16)}
  /* 主峰＝梯田：每交一份作業爬一格，最後一格是山頂 */
  build(){const W=this.W,H=200,th=this.th,T=TONE[th.season],N=this.N=Math.max(1,this.steps||6),xs=this.xs=Math.round(W*(W<450?.34:W<700?.325:.28)),sw=N>1?(W-xs-Math.max(W*.16,72))/(N-1):0,B=174,topY=Math.round(Math.min(B-N*4,Math.max(this.vt+68,106)));
    this.main=cv(W,H);const g=this.main.getContext("2d"),r=pen(g),R=rng(77),put=(s,x,y)=>g.drawImage(s,Math.round(x)-s.ox,Math.round(y)-s.oy);
    this.X=[0];this.Y=[189];for(let i=1;i<=N;i++){this.X.push(Math.round(xs+(i-1)*sw));this.Y.push(Math.round(B-(B-topY)*i/N))}this.X.push(W);const X=this.X,Y=this.Y,rise=(B-topY)/N;this.sw=sw;
    const top=[];let lv=0;for(let x=0;x<W;x++){while(lv<N&&x>=X[lv+1])lv++;top.push(lv?Y[lv]:164+Math.round(Math.sin(x*.07)*2))}
    /* 漸層照整座山的斜坡走，看起來才是同一座山 */
    {const im=g.getImageData(0,0,W,H),d=im.data,ramp=[];for(let i=0;i<=6;i++)ramp.push(hex(mix(mix(T[0],T[3],.4),T[1],i/6)));for(let x=0;x<W;x++){const sl=x<xs?158:B-(B-topY)*Math.min(1,(x-xs)/(W-xs-30)+.12)+Math.sin(x*.05)*4+Math.sin(x*.021+2)*6;for(let y=top[x];y<H;y++){const v=(y-sl)/Math.max(46,B-topY+22)*6,c=ramp[Math.max(0,Math.min(6,Math.floor(v+.5+tex(x,y))))],p=(y*W+x)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255}}g.putImageData(im,0,0)}
    /* 往山裡延伸的茶園 */
    const wt=th.season==="winter",bush=(x,y,f)=>{const c1=wt?mix("#24585e",T[1],f):mix(T[1],T[3],f),c2=wt?mix("#4a8a80",T[0],f):mix(T[0],T[3],f+.15),c3=wt?mix("#dfeaea",T[0],f*.6):mix(T[3],T[2],f+.1);r(x+1,y-4,7,1,c3);r(x,y-3,9,2,c2);r(x+1,y-3,4,1,c3);r(x,y-1,9,2,c1)};
    for(let i=1;i<N;i++){let k=0;for(let x=X[i+1]+10;x<W-6;x+=11,k++){const y=Y[i]+3;if(y>B-7)break;if(R()<.84)bush(x,y+(k%2),.34+R()*.18)}}
    if(rise<30)for(let y=Y[1]-2;y>topY+24;y-=16)for(let x=xs+30+(y%3)*4;x<W-8;x+=13)if(top[x]<y-16&&R()<.4)bush(x,y,.3);
    /* 每一格：石頭駁坎、步道、草皮、石階 */
    const stone=(x,y,w,h,c)=>{r(x,y,w,h,shade(c,.45));r(x+1,y,w-2,h-1,c);r(x+1,y,Math.max(1,w-3),1,mix(c,"#ffffff",.35));r(x+1,y+h-2,w-2,1,shade(c,.76))};
    for(let i=1;i<=N;i++){const a=X[i],b=X[i+1],y=Y[i],fh=Math.max(5,Math.min(9,Math.round(rise)));for(let x=a;x<b;){const w=6+Math.floor(R()*5),c=mix(["#a99e90","#9a938c","#b5a894"][Math.floor(R()*3)],T[0],.12);stone(x,y+3,Math.min(w,b-x),fh,c);x+=w}
      r(a,y-1,b-a,4,"#21182b");r(a,y-1,b-a,3,"#e8d29a");r(a,y-1,b-a,1,"#fff0c4");r(a,y+1,b-a,1,"#c9a862");for(let x=a+3;x<b-3;x+=7+Math.floor(R()*9))r(x,y+(R()<.5?0:1),3,1,"#b8934f");
      for(let x=a;x<b;x+=1){const n=(x*13+i*7)%11;if(n<3)r(x,y+2,1,1+n%3,T[2]);if(n===5)r(x,y+2,1,3,T[3])}for(let x=a+7;x<b-6;x+=17+Math.floor(R()*22)){r(x,y-3,1,2,T[3]);r(x+1,y-4,1,3,T[2]);r(x+2,y-3,1,2,T[3])}
      const y0=i===1?B+6:Y[i-1],h=y0-y,n=Math.max(2,Math.round(h/5));for(let k=n-1;k>=0;k--){const yy=y+Math.round(h*k/n);stone(a-4-k*4,yy-1,6,Math.max(3,Math.ceil(h/n)+2),k%2?"#c9bda6":"#ddd2ba");if(yy+Math.ceil(h/n)<y0)r(a-3-k*4,yy+Math.ceil(h/n),4,y0-yy-Math.ceil(h/n),"#8a8078")}}
    /* 遠一點的針葉樹 */
    for(let i=0;i<W/22;i++){const x=Math.floor(R()*W);if(x<xs+20)continue;let l=1;while(l<N&&x>=X[l+1])l++;const y=Y[l]+20+Math.floor(R()*40);if(y>B-12)continue;const c=th.season==="winter"?"#6f9c9a":R()<.5?"#1c5650":"#2a6a5a";for(let j=0;j<13;j++){const w=Math.floor(j%5*.7+j*.24);r(x-w-1,y-14+j,w*2+3,1,shade(c,.5));r(x-w,y-14+j,w*2+1,1,j%5===4?shade(c,.72):c);r(x-w,y-14+j,Math.max(1,w),1,th.season==="winter"&&j%5<2?"#f1f6f4":mix(c,"#ffffff",.16))}r(x,y-1,1,3,"#3a2420")}
    /* 地面與操場（學校把綠色操場當成湖泊） */
    const gc={spring:"#5aa86a",summer:"#3f9560",autumn:"#a08a4a",winter:"#7fa8a0"}[th.season];/* 左邊是校園，右邊是山腳的草地，小人和動物都在這裡走 */const gt=x=>x<xs-3?170:B+1;[[0,xs-3,170],[xs-3,W-xs+3,B+1]].forEach(([x,w,y])=>{r(x,y,w,200-y,gc);r(x,y,w,1,mix(gc,"#ffffff",.45));r(x,y+1,w,1,mix(gc,"#ffffff",.2));r(x,y-1,w,1,"#21182b")});r(xs-4,170,1,B-169,"#21182b");
    for(let i=0;i<W*.55;i++){const x=Math.floor(R()*W),y=173+Math.floor(R()*26);if(y<gt(x)+3)continue;const c=R()<.5?mix(gc,"#ffffff",.22):shade(gc,.8);r(x,y,1,2,c);r(x+1,y-1,1,2,c);r(x+2,y,1,2,c)}
    if(th.season==="winter")for(let i=0;i<W/16;i++){const x=R()*W,y=173+Math.floor(R()*25),w=6+Math.floor(R()*12);if(y<gt(x)+3||y<gt(x+w)+3)continue;r(x,y,w,2,"#f1f6f7");r(x+1,y+2,w-2,1,"#c5d9e2")}
    if(th.season==="spring"||th.season==="summer")for(let i=0;i<W/26;i++){const x=Math.floor(R()*W),y=175+Math.floor(R()*22),c=["#fff","#ffd24a","#f58ab0"][i%3];if(y<gt(x)+3)continue;r(x,y-1,1,3,c);r(x-1,y,3,1,c);r(x,y,1,1,"#f2a932")}
    for(let j=0;j<22;j++){const k=Math.sqrt(1-Math.pow((j-10.5)/11.2,2)),m=xs*.5-2,w=Math.round(xs*.465*k);r(m-w-1,175+j,w*2+3,1,"#21182b");r(m-w,175+j,w*2+1,1,j<2||j>19?"#efe2c0":"#35a98c");if(j>=2&&j<=19){r(m-w,175+j,2,1,"#efe2c0");r(m+w-1,175+j,2,1,"#cfc09a");r(m-w+3,175+j,Math.max(0,w*2-6),1,j<8?"#4cc0a0":j<14?"#3bb092":"#2d9a80")}}
    for(let i=0;i<xs/9;i++){const y=179+Math.floor(R()*13),x=xs*.12+R()*xs*.66;r(x,y,4+Math.floor(R()*7),1,"#a5ead2")}
    this.campus(g,put);
    /* 山當教室：格子夠寬才放 */
    for(let i=1;i<N;i++)if(sw>=54)put(Props.room(i-1),X[i]+sw*.58,Y[i]);
    /* 號碼牌 */
    this.sign=[];for(let i=1;i<N&&this.steps;i++){const x=X[i]+9,y=Y[i];r(x-1,y-8,3,8,"#21182b");r(x,y-8,1,8,"#a8703c");r(x-7,y-20,15,13,"#21182b");r(x-6,y-19,13,11,"#e0a660");r(x-6,y-19,13,1,"#ffe0a8");r(x-6,y-9,13,1,"#a8703c");this.num(r,i,x,y-17,"#3a2018")}
    this.sk=""}
  /* 校舍，旁邊種幾棵樹；節日時中間那棵換成節日擺設 */
  campus(g,put){const xs=this.xs,s=this.sch||{},th=this.th,ro=s.roof||"#b23121",wa=s.wall||"#f1e6c8",B=173,left=xs>=176,cx=(left?30:1)+58,ri=cx+59,wn=th.season==="winter",T=[];
    if(left)T.push(14);const n=Math.min(4,Math.floor((xs-ri-2)/25)),sp=n?(xs-ri-2)/n:0;for(let i=0;i<n;i++)T.push(Math.round(ri+sp*(i+.5)));
    this.trees=T;T.forEach((x,i)=>{const pr=th.prop&&i%3===1;g.fillStyle="rgba(20,30,50,.25)";g.fillRect(x-11,B,23,2);put(pr?Props.prop(th.prop,th.prop==="year"?th.year:""):Props.tree(th.season,th.tree,i),x,B+1)});
    put(Props.school(ro,wa,wn,th.trim),cx,B);if(!n&&xs-ri>8)put(Props.lamp(wn),ri+8,B+2);
    this.hut=[cx-58,B-76,116,76];this.fl=[cx,B-94];const r=pen(g);r(cx-1,B-95,3,21,"#21182b");r(cx,B-94,1,20,"#d8b070")}
  zone(l){const X=this.X,a=l?X[l]+9:20,b=l>=this.N?this.W-26:l?X[l+1]-8:this.xs-16;return b-a<8?[(a+b)/2-4,(a+b)/2+4]:[a,b]}
  lv(x){if(x<this.X[1]-1)return 0;let l=1;while(l<this.N&&x>=this.X[l+1]-1)l++;return l}
  /* 站的高度：還沒出發的人整個山腳都能走；要上山的人先沿著山腳走到自己那一格下面再跳上去 */
  gy(m){const l=m.l,v=l?this.lv(m.x):0;if(v&&v<=l)m.gnd=0;return this.Y[!l||m.gnd&&v>l?0:v]}
  /* 排隊：山腳的人散開站，分三排前後錯開；梯田上盡量一字排開，站不下才分排 */
  place(jump){const G={};for(const k in this.m){const m=this.m[k];m.l=Math.max(0,Math.min(this.N,m.n||0));(G[m.l]=G[m.l]||[]).push(m)}
    for(const k in G){const l=+k,L=G[k].sort((a,b)=>a.seat-b.seat),[a,b]=l?this.zone(l):[16,this.W-30],fit=Math.max(1,Math.floor((b-a)/17)+1),rows=l?Math.min(3,Math.ceil(L.length/fit)):1,cols=Math.ceil(L.length/rows),sp=cols>1?Math.min(l?34:1e4,(b-a)/(cols-1+(rows>1?.5:0))):0;
      L.forEach((m,i)=>{const c=i%cols,ro=Math.floor(i/cols);m.home=cols>1||rows>1?a+sp*(c+(ro%2?.5:0)):l?(a+b)/2-(b-a)*.2:this.xs*.5;m.home=Math.max(a,Math.min(b,m.home));m.dy=l?ro*6:[0,8,4][i%3];
        /* 走動範圍：山腳是左右一大段，梯田是自己那一格 */
        const g=l?Math.max((b-a)/Math.max(1.5,cols),Math.min(22,Math.max(4,sp*.45))):Math.max(this.W*.26,60);m.lo=Math.max(a,m.home-g);m.hi=Math.min(b,m.home+g);
        if(!l||m.pl===0)m.gnd=1;
        if(jump||m.x==null||this.still){m.x=m.to=m.home;m.gnd=l?0:1;m.y=this.gy(m)+m.dy;m.pl=l}else if(m.pl!==l||m.to<m.lo||m.to>m.hi){m.to=m.home;m.run=m.pl!==l?1:0;m.pl=l}
        if(m.w==null)m.w=1+Math.random()*7})}}
  tick(dt){this.t+=dt;const th=this.th;if(!th)return;
    if(!this.still){for(const k in this.m){const m=this.m[k],d=m.to-m.x;
        if(Math.abs(d)>1){const v=(m.run?Math.max(60,Math.abs(d)*1.5):Math.min(m.l?15:20,6+Math.abs(d)))*dt;m.x+=Math.sign(d)*Math.min(Math.abs(d),v);m.dir=Math.sign(d);m.go=(m.go||0)+dt*(m.run?16:9);m.wave=0}
        else{m.go=0;m.run=0;m.w-=dt;if(m.wave>0)m.wave-=dt;if(m.w<0&&!this.calm){m.w=(m.l?5:2.5)+Math.random()*(m.l?12:8);const q=Math.random();if(q<.22)m.dir=-(m.dir||1);else if(q<.42)m.wave=2.2;else{/* 挑一個旁邊沒人的位置；都有人就留在原地 */for(let t=0;t<10;t++){const x=m.lo+Math.random()*(m.hi-m.lo);let ok=1;for(const j in this.m){const o=this.m[j];if(o!==m&&o.l===m.l&&Math.abs(o.to-x)<17)ok=0}if(ok){m.to=x;break}}}}}
        const y=this.gy(m)+m.dy;if(y<m.y-1.5)m.hop=1;m.y+=(y-m.y)*Math.min(1,dt*(y<m.y?13:9));if(m.hop){m.hop-=dt*4;if(m.hop<0)m.hop=0}}
      this.pt+=(this.p-this.pt)*Math.min(1,dt*1.5);this.roam(dt);if(th.boom&&(this.nb-=dt)<0){this.nb=9+Math.random()*9;this.boom(0)}}
    this.fx=this.fx.filter(f=>(f.a+=dt)<f.l);const nt=this.fx.some(f=>f.k==="fw")?1:0;this.dk=(this.dk||0)+(nt-(this.dk||0))*Math.min(1,dt*(nt?5:2));this.draw()}
  /* 高山動物：從一邊走（飛）到另一邊，到中間跳一下 */
  call(k){const Z=Object.keys(Gear.ZOO).filter(z=>z!==this.lastW);k=k||Z[Math.floor(Math.random()*Z.length)];this.lastW=k;const d=Math.random()<.5?1:-1,f=Gear.FLY[k]||0;this.wild={k,f,dir:d,x:d>0?-46:this.W+46,y:198,st:0,t:0,v:f?44:34,dist:0,age:0,j:0}}
  roam(dt){const w=this.wild;if(!w){if(!this.calm&&(this.wt-=dt)<0){this.wt=38+Math.random()*35;if(this.xs)this.call()}return}
    w.age+=dt;const W=this.W,vt=this.vt,H=this.H,mid=(W/2-w.x)*w.dir<=0;
    if(!w.st&&mid){w.st=1;w.t=0;this.onWild&&this.onWild(w.k)}
    if(w.st===1){w.t+=dt;if(w.f){w.j=Math.sin(Math.min(1,w.t/1.3)*Math.PI)*(H<180?8:15);if(w.t>=1.3){w.st=2;w.j=0}}else{/* 停下來跳兩下，看一看再走 */w.j=w.t>.35&&w.t<1.55?Math.abs(Math.sin((w.t-.35)/.6*Math.PI))*13:0;if(w.t>2.8){w.st=2;w.j=0}}}
    const top=w.f?44:34,go=w.f||w.st!==1;w.v+=((go?top:0)-w.v)*Math.min(1,dt*7);const v=w.v*dt;w.dist+=v;w.x+=w.dir*v;
    if(w.f){const q=w.dir>0?(w.x+46)/(W+92):(W+46-w.x)/(W+92);w.y=w.f===2?vt+Math.max(70+12*q,H*(.36+.26*q))+Math.sin(w.age*1.7)*2:vt+Math.max(76,H*.36)+Math.sin(w.age*.9)*3}
    if(w.dir>0?w.x>W+46:w.x<-46)this.wild=null}
  coins(){for(const id in this.m)this.fx.push({k:"coin",id,a:-Math.random()*.3,l:1.2})}
  boom(d){this.fx.push({k:"boom",x:this.W*(.3+Math.random()*.5),y:this.vt+16+Math.random()*Math.min(60,this.H*.3),a:-d,l:1.3,c:["#f6bf45","#f0523a","#fff8dc","#7fe0d0"][Math.floor(Math.random()*4)]})}
  /* 煙火：先升空，再炸開 */
  party(n=9){const C=["#ffd24a","#ff5a45","#7ff0dc","#ff9ad5","#8fd0ff","#c2f58a"],o=Math.floor(Math.random()*6),X=[.5,.13,.87,.31,.7];for(let i=0;i<n;i++)this.fx.push({k:"fw",x:this.W*(X[(i+1)%5]+Math.random()*.07-.035),y:this.vt+26+Math.random()*Math.min(40,this.H*.2),a:-.15-i*.32,l:2.4,z:.8+Math.random()*.4,s:i%3,c:C[(o+i)%6],e:C[(o+i+2)%6]})}
  drop(x){this.fx.push({k:"apple",x,y:156,a:0,l:.9})}
  spark(id){if(this.m[id])this.fx.push({k:"up",id,a:0,l:1})}
  frac(x,y){return{x:x/this.W,y:(y-this.vt)/this.H}}
  /* 節日：沒戴帽子的人換上節日帽，其他人圍節日圍巾，看得出是誰 */
  look(m){const L=m.look,own=L.hat&&L.hat!=="none",h=this.th.hat,o={...L};if(m.bday)o.hat="party";else if(h&&!own)o.hat=h;if(h)o.scarf=["#e2453a","#fff6ea"];return o}
  headY(m){return person(this.look(m),"i",0,1).top}
  pos(id){const m=this.m[id];return m&&this.frac(m.x,m.y-this.headY(m)-2)}
  hit(fx,fy){const x=fx*this.W,y=fy*this.H+this.vt,z=this.wild;if(z&&Math.abs(z.x-x)<22&&y<z.y+3&&y>z.y-44)return{wild:z.k,...this.frac(z.x,z.y-46)};
    const L=Object.keys(this.m).sort((a,b)=>this.m[b].y-this.m[a].y);for(const k of L){const m=this.m[k];if(Math.abs(m.x-x)<11&&y<m.y+4&&y>m.y-38)return{adv:k,...this.frac(m.x,m.y-this.headY(m)-2)}}
    const t=this.trees.find(v=>Math.abs(v-x)<14);if(t&&y>140&&y<178)return{tree:t};const h=this.hut;if(x>h[0]&&x<h[0]+h[2]&&y>h[1]&&y<h[1]+h[3])return{hut:1};return null}
  set(crew,total,prog,jump,th,sch){const N=this.steps,k=(this.th||{}).key+JSON.stringify(this.sch||0);this.steps=total;this.p=prog;this.th=th;this.sch=sch;this.year=th.year;if(jump||this.still)this.pt=prog;const seen={};crew.forEach(a=>{const m=this.m[a.id]||(this.m[a.id]={dir:Math.random()<.4?-1:1});Object.assign(m,a);seen[a.id]=1});for(const i in this.m)if(!seen[i])delete this.m[i];
    if(!this.W)this.fit();else if(N!==total||k!==th.key+JSON.stringify(sch||0)){this.build();jump=jump||N!==total}if(!this.W)return;this.place(jump);this.draw()}
  draw(){const g=this.g,W=this.W,H=this.H,vt=this.vt,r=pen(g),th=this.th;if(!W||!this.main)return;const q=Math.round(this.pt*8);if(q!==this.sk){this.sk=q;this.skc=sky(W,H,q/8)}
    g.setTransform(1,0,0,1,0,-vt);g.drawImage(this.skc,0,vt);const mv=!this.still,hz=60+this.fs;
    const sx=Math.round(W*.83),sy=Math.round(Math.max(vt+17,hz+10-this.pt*50));
    if(th.moon){const my=Math.max(vt+22,hz-46);blob(r,sx,my,19,"#f6e7b0");blob(r,sx,my,17,"#fff8dc");blob(r,sx-6,my-4,3,"#efdfa8");blob(r,sx+5,my+4,4,"#efdfa8");blob(r,sx+4,my-8,2,"#efdfa8")}
    else{g.globalAlpha=.25*this.pt;blob(r,sx,sy,26,"#fff0b0");blob(r,sx,sy,19,"#fff0b0");g.globalAlpha=1;blob(r,sx,sy,12,"#ffcf5a");blob(r,sx-1,sy-1,10,"#ffe48f");blob(r,sx-3,sy-3,5,"#fff8d8")}
    const dr=(c,y,v)=>{const o=mv?Math.floor(this.t*v)%W:0;g.drawImage(c,-o,y);g.drawImage(c,W-o,y)};
    [[.08,.5,54],[.52,.3,76],[.8,.62,44]].forEach(([x,f,w],i)=>{const o=Math.floor((x*W+(mv?this.t*(1.4+i*.5):0))%(W+100))-80,y=Math.round(vt+8+(hz-vt-14)*f);r(o,y,w,3,"#f3fbf6");r(o+8,y-3,w-26,3,"#ffffff");r(o+16,y-5,w-46,2,"#ffffff");r(o-9,y+3,w+4,2,"#d5e9e6")});
    g.drawImage(this.far,0,this.fs);dr(this.ca,72+this.fs,1.5);g.drawImage(this.mid,0,this.ms);dr(this.cb,114+this.ms,3);
    if(this.pt>.02){g.fillStyle=`rgba(255,186,94,${(.12*this.pt).toFixed(3)})`;g.fillRect(0,vt,W,H)}
    if(th.sky==="lantern")for(let i=0;i<7;i++){const a=((mv?this.t*.018:.3)+i*.143)%1,x=W*(.1+.8*((i*.37)%1))+Math.sin(a*9+i)*5,y=170-a*(H*.85);r(x-5,y,10,11,K);r(x-4,y+1,8,9,"#ee8a2c");r(x-3,y+2,5,7,"#ffd873");r(x-2,y+11,4,2,"#d43d2a")}
    g.drawImage(this.main,0,0);const w=mv?Math.floor(this.t*3)%2:0;
    {const[x,y]=this.fl;r(x+1,y,14,9,K);r(x+1,y+1,13,7,"#f6bf45");r(x+1,y+1,13,1,"#ffe48a");r(x+13,y+1+w,4,7,K);r(x+13,y+2+w,3,5,"#e0a02c")}
    /* 放煙火時天色先暗下來，放完再亮 */
    const dk=this.dk||0;if(dk>.01){g.fillStyle=`rgba(9,16,46,${(dk*.74).toFixed(3)})`;g.fillRect(0,vt,W,H);g.globalAlpha=dk;for(let i=0;i<26;i++)r((i*137.5)%W,vt+5+(i*61)%Math.round(H*.42),i%5?1:2,i%5?1:2,"#fff8dc");g.globalAlpha=1}
    /* 樹上掛的東西：全班進度越高越多 */
    const P=[[-9,-18],[4,-25],[-3,-13],[7,-17],[-4,-24],[1,-19]],X6=[[-2,-28],[3,-21],[-5,-18],[5,-11],[-8,-9],[0,-14]],n=th.fest?2+Math.round(this.pt*4):Math.round(this.pt*6),xm=th.tree==="xmas";
    this.trees.forEach((x,i)=>{if(th.prop&&i%3===1)return;for(let k=0;k<n;k++){const o=(xm?X6:P)[k];HANG[th.hang](r,x+o[0],174+o[1],i+k,mv?Math.floor(this.t*1.5):0)}});
    /* 動物：腳步跟著走的距離換，停下來會呼吸、眨眼、搖尾巴；不管走的飛的，都畫在小人和號碼前面 */
    const zoo=()=>{const z=this.wild,x=Math.round(z.x),y=Math.round(z.y),j=Math.round(z.j),go=z.f||z.st!==1,s=Zoo.frame(z.k,go?"walk":"idle",z.f?z.age*(z.f===2?.7:.95):go?z.dist/(Zoo.STRIDE*.8):z.age/2.6,z.dir,.8);if(!z.f){const w=Math.round(12-j*.35);g.fillStyle="rgba(20,24,44,.28)";g.fillRect(x-w,y-1,w*2,3);g.fillRect(x-w+3,y+2,w*2-6,1)}g.drawImage(s,x-s.ox,y-j-s.oy)};
    /* 山頂旗 */
    {const x=W-11,ty=this.Y[this.N],up=this.p>=1&&this.steps,ph=Math.min(56,ty-vt-4),fy=up?ty-ph:ty-20;r(x-1,ty-ph-1,4,ph+1,K);r(x,ty-ph,1,ph,"#e8c48a");r(x+1,ty-ph,1,ph,"#a8703c");r(x-22,fy+w,22,14,K);r(x-21,fy+1+w,20,12,"#e0483a");r(x-21,fy+1+w,20,2,"#ff8a70");r(x-21,fy+11+w,20,2,"#a82c34");for(let i=0;i<4;i++)r(x-12-i,fy+4+i+w,i*2+2,1,"#fff")}
    const list=Object.values(this.m).sort((p,q)=>p.y-q.y||p.seat-q.seat),tags=[];
    list.forEach(m=>{const x=Math.round(m.x),go=m.go>0,up=this.p>=1&&this.steps,j=m.hop?Math.round(Math.sin(m.hop*3.14)*9):!go&&up&&mv?Math.round(Math.abs(Math.sin(this.t*5+m.seat))*5):0,by=Math.round(m.y),d=m.dir||1,fr=go?2+Math.floor(m.go)%2:mv&&Math.floor(this.t*1.6+m.seat*.37)%2?1:0;
      g.fillStyle="rgba(24,18,40,.3)";g.fillRect(x-8,by-1,16,3);g.fillRect(x-6,by+2,12,1);
      if(Gear.PET[m.look.pet]){const p=Zoo.frame(m.look.pet,go?"walk":"idle",go?m.go/8:this.t/2.6+m.seat*.31,d,.55);g.drawImage(p,x-d*20-p.ox,by-p.oy)}
      const beat=this.t*1.3+m.seat*.37,ph=beat%6,st=go?"w":m.wave>0||up&&(m.seat+Math.floor(this.t/2))%3===0?"h":ph>5.85?"b":"i",s=person(this.look(m),st,go?Math.floor(m.go)%8:st==="h"?Math.floor(this.t*4)%2:Math.floor(beat)%2,d);g.drawImage(s,x-s.ox,by-j-s.oy);if(!m.hush)tags.push([x,by-j-this.headY(m)-10,m.seat])});
    const put=[];tags.sort((p,q)=>q[1]-p[1]||p[2]-q[2]).forEach(([x,y,n])=>{const w=n>9?13:8;let c=0;while(put.some(p=>Math.abs(p[0]-x)<(p[2]+w)/2&&Math.abs(p[1]-y)<9)&&c++<40)y-=1;y=Math.max(vt+1,y);put.push([x,y,w]);r(x-(w>>1),y,w,9,K);this.num(r,n,x,y+1,"#fff3c0")});
    if(this.wild)zoo();
    if(th.fall&&mv){const n=Math.round(W/36),C={petal:["#fbd3dc","#fff"],leaf:["#efa132","#d8552f"],snow:["#fff","#eef6fa"]}[th.fall];for(let i=0;i<n;i++){const v=th.fall==="snow"?10:14,y=vt+(this.t*(v+i%5*2)+i*47)%(H+5),x=((i*97.3+Math.sin(this.t*.7+i)*9-this.t*(3+i%3))%W+W)%W;if(th.fall==="snow"){const z=1+i%2;r(x,y,z,z,C[i%2])}else{r(x,y,3,1,C[i%2]);r(x+1,y+1,2,1,shade(C[i%2],.85))}}}
    this.fx.forEach(f=>{if(f.a<0)return;if(f.k==="fw"){const up=.6,b=f.a-up;
      if(b<0){const q=1-(1-f.a/up)**2,y0=this.vt+this.H*.8,y=y0+(f.y-y0)*q;for(let i=0;i<5;i++)r(f.x+(i%2),y+4+i*4,2,3,i<2?"#fff3c0":f.c);r(f.x-1,y,4,4,"#fff")}
      else{const R=46*f.z,rad=v=>R*(1-(1-Math.max(0,Math.min(1,v/1)))**3),dim=b>1.2;if(b<.12){r(f.x-8,f.y-3,17,7,"#fff");r(f.x-3,f.y-8,7,17,"#fff")}
        /* 每一束光拖著尾巴；三種花樣：雙圈、柳樹、滿天星 */
        for(const[n,m,z,c]of f.s===1?[[22,1,3,f.c]]:f.s===2?[[16,1,4,f.c],[16,.72,3,f.e],[12,.45,3,"#fff3c0"],[6,.2,3,f.c]]:[[24,1,4,f.c],[14,.55,3,f.e]])for(let i=0;i<n;i++){if(dim&&(i*7+Math.floor(b*14))%3)continue;const t=i/n*6.283+m*2,G=f.s===1?26:11;
          for(let k=f.s===1?7:4;k>=0;k--){const v=b-k*.055;if(v<0)continue;const Q=rad(v)*m,w=k?k>2?1:2:z;r(f.x+Math.cos(t)*Q,f.y+Math.sin(t)*Q+v*v*G,w,w,k?c:b>.8&&(i+Math.floor(b*10))%4===0?"#fff":b<.35?"#fff8dc":c)}}}}
      if(f.k==="boom"){const R=f.a*30;for(let i=0;i<18;i++){const q=i/18*6.283;r(f.x+Math.cos(q)*R,f.y+Math.sin(q)*R+f.a*f.a*10,3,3,f.a>1&&i%2?"#fff":f.c);if(f.a>.25)r(f.x+Math.cos(q)*R*.6,f.y+Math.sin(q)*R*.6+f.a*f.a*7,2,2,"#fff3c0")}}
      if(f.k==="apple")HANG[th.hang](r,Math.round(f.x),Math.round(f.y+Math.min(17,f.a*f.a*60)),1,0);
      if(f.k==="coin"){const m=this.m[f.id];if(!m)return;const y=m.y-48-f.a*26,w=[9,6,2,6][Math.floor(f.a*9)%4];r(m.x-w/2-1,y-1,w+2,11,K);r(m.x-w/2,y,w,9,"#f2b632");r(m.x-w/2,y,Math.max(1,w/3|0),8,"#ffe99a")}
      if(f.k==="up"){const m=this.m[f.id];if(!m)return;for(let i=0;i<6;i++){const x=m.x-14+i*6,y=m.y-28-f.a*24-(i%2)*7;r(x,y-1,1,3,i%2?"#ffd24a":"#fff");r(x-1,y,3,1,i%2?"#ffd24a":"#fff")}}})}
  num(r,n,x,y,c){const s=String(n);let o=Math.round(x)-(s.length>1?5:2);for(const ch of s){Props.Digits[+ch].forEach((b,j)=>{for(let i=0;i<4;i++)if(b>>(3-i)&1)r(o+i,y+j,1,1,c)});o+=5}}
}
/* ---- 三種記號：紅叉、綠勾、藍圈 ---- */
const MARK=[(r)=>{r(2,2,12,12,"#a8976a");r(3,3,10,10,"#fffbe9")},
 r=>{for(let i=0;i<5;i++)r(1+i,7+i,4,4,"#1c5a34");for(let i=0;i<10;i++)r(5+i,11-i,4,4,"#1c5a34");for(let i=0;i<5;i++)r(2+i,8+i,2,2,"#37a85c");for(let i=0;i<9;i++)r(6+i,12-i,2,2,"#37a85c")},
 r=>{const o=(R0,R1,c)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-7.5);if(d<=R1&&d>=R0)r(x,y,1,1,c)}};o(3.6,7.9,"#17457e");o(4.7,6.8,"#3f8fe0")}];
const mark=(n,w=32)=>img(src("mark"+n,16,g=>MARK[n](pen(g))),"mark",w);
/* 名冊頁的校舍預覽 */
const school=(c,sch)=>{const g=c.getContext("2d"),r=pen(g),s=Props.school(sch.roof,sch.wall,false,null);r(0,0,150,92,"#a9d3dc");r(0,82,150,10,"#4f9a6a");r(0,82,150,1,"#8fcf8a");g.drawImage(s,75-s.ox,86-s.oy)};
OPT.exp=Object.keys(Gear.FACE);NAME.exp=Object.values(Gear.FACE);
return{OPT,NAME,DEF,avatar,doll,person,mark,icon,coin,gift,zoo,flag,crest,backdrop,school,Scene}
})();
