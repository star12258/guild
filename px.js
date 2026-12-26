/* 像素畫室：橢圓、多邊形、線條都會自動上明暗，零件會自動描邊 */
const Px=(()=>{
const hx=c=>{if(c.length===4)c="#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]},th=a=>"#"+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const mix=(a,b,t)=>{a=hx(a);b=hx(b);return th(a.map((v,i)=>v+(b[i]-v)*t))};
const R={};const ramp=c=>R[c]||(R[c]=[mix(c,"#fff6dc",.5),mix(c,"#fff0d0",.16),mix(c,"#3a2358",.24),mix(c,"#2a1a48",.46),mix(c,"#1c1230",.68)]);
const GOLD="#f2b632",STEEL="#aebcc9",WOOD="#9a6236",LEATHER="#8a5532",WHITE="#f3efe2";

function studio(W,H,OX,OY,INK="#21182b"){
let buf,part;
let shift=0,lift=0;const at=(x,y)=>(y+OY)*W+x+OX,put=(x,y,c)=>{x=Math.round(x)+shift;y=Math.round(y)+lift;if(x>=-OX&&x<W-OX&&y>=-OY&&y<H-OY)part[at(x,y)]=c},wipe=(x,y)=>{x=Math.round(x);y=Math.round(y);if(x>=-OX&&x<W-OX&&y>=-OY&&y<H-OY)part[at(x,y)]=0};
const rc=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,c)};
/* 橢圓：光從左上來，分四階 */
const el=(cx,cy,rx,ry,c,o={})=>{const q=ramp(c);for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b>1)continue;const t=b*.75+a*.42+(o.b||0);put(x,y,q[t<-.62?0:t<.3?1:t<.78?2:3])}};
/* 多邊形：依上下（或左右）位置上色 */
const po=(P,c,o={})=>{const q=ramp(c),ys=P.map(p=>p[1]),xs=P.map(p=>p[0]),y0=Math.min(...ys),y1=Math.max(...ys),x0=Math.min(...xs),x1=Math.max(...xs);
 for(let y=Math.round(y0);y<=Math.round(y1);y++){const X=[];for(let i=0;i<P.length;i++){const[a,b]=P[i],[d,e]=P[(i+1)%P.length];const yy=Math.min(Math.max(y,y0+.01),y1-.01);if((b<=yy&&e>yy)||(e<=yy&&b>yy))X.push(a+(yy-b)/(e-b)*(d-a))}X.sort((a,b)=>a-b);
  for(let i=0;i+1<X.length;i+=2){const l=Math.round(X[i]),r=Math.round(X[i+1]);for(let x=l;x<=r;x++){const u=r>l?(x-l)/(r-l):.5,v=(y-y0)/Math.max(1,y1-y0),t=o.flat!=null?o.flat:(o.h!=null?o.h:.75)*u+(o.v!=null?o.v:.35)*v;put(x,y,q[t<.16?0:t<.56?1:t<.88?2:3])}}}};
const ln=(x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)rc(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};
/* 一個零件：畫完加描邊再疊上去；ink=0 不描邊 */
const P=(fn,ink=INK)=>{part=new Array(W*H).fill(0);fn();if(ink){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(part[i])continue;if((x&&part[i-1])||(x<W-1&&part[i+1])||(y&&part[i-W])||(y<H-1&&part[i+W]))buf[i]=ink}}for(let i=0;i<part.length;i++)if(part[i])buf[i]=part[i]};
/* 只畫在已經有東西的地方（貼在表面的花紋） */
const on=fn=>{part=new Array(W*H).fill(0);fn();for(let i=0;i<part.length;i++)if(part[i]&&buf[i]&&buf[i]!==INK)buf[i]=part[i]};


const reset=()=>{buf=new Array(W*H).fill(0);shift=lift=0};reset();
/* 積雪：每一直排最上面幾點變白；depth 可以依 x 變化 */
const snow=(d=3,lim=99,skip=0)=>{for(let x=0;x<W;x++){for(let y=0;y<H;y++){const c=buf[y*W+x];if(!c)continue;let k=0,yy=y;while(yy<H&&buf[yy*W+x]===INK){yy++;if(++k>2)break}if(k>2||yy-OY>lim)break;const n=d+((x*7)%5<2?1:0)+((x*3)%4?0:-1);for(let i=0;i<n&&yy+i<H;i++)if(buf[(yy+i)*W+x]&&buf[(yy+i)*W+x]!==INK)buf[(yy+i)*W+x]=i===n-1?"#c9dcea":"#f7fbfd";break}}};
const canvas=dir=>{const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),im=g.createImageData(W,H);for(let i=0;i<buf.length;i++)if(buf[i]){const v=hx(buf[i]),x=i%W,y=(i-x)/W,p=(y*W+(dir===-1?W-1-x:x))*4;im.data[p]=v[0];im.data[p+1]=v[1];im.data[p+2]=v[2];im.data[p+3]=255}g.putImageData(im,0,0);c.ox=dir===-1?W-1-OX:OX;c.oy=OY;return c};
return{put,rc,el,po,ln,P,on,reset,snow,canvas,has:(x,y)=>part[at(x,y)],move:(x,y)=>{shift=x;lift=y},INK}}
return{studio,ramp,mix,hx,GOLD,STEEL,WOOD,LEATHER,WHITE}})();
