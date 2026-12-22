// 新画风试稿：侧脸剪影 + 轮廓光 + 一盏会被遮住的圆灯
const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;let g=cv.getContext('2d');
const rnd=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
const lin=(x,y,X,Y,...c)=>{const q=g.createLinearGradient(x,y,X,Y);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
const rad=(x,y,r,...c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);c.forEach(([p,k])=>q.addColorStop(p,k));return q};
const al=(h,a)=>{if(typeof h!='string')return h;const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const fill=(s,c)=>{g.fillStyle=c;g.fill(new Path2D(s))},line=(s,c,w,a=1)=>{g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(s));g.restore()};
const at=(x,y,s,r,fn,f=1)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s*f,s);fn();g.restore()};
const glow=(x,y,r,c,a)=>{g.save();g.globalCompositeOperation='screen';g.fillStyle=rad(x,y,r,[0,al(c,a)],[.35,al(c,a*.42)],[1,al(c,0)]);g.fillRect(x-r,y-r,2*r,2*r);g.restore()};
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const box=(x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};

// ---------- 灯：v 被遮住多少（0 满月，1 全食） ----------
// 灯的登记口：light.js 会接上
let lampOn=()=>{};
function globe(x,y,r,v,o={}){lampOn(x,y,'#ffc98a',1.25*(1-v),{ray:1});const c=o.c||'#ffc56b';glow(x,y,r*4.4,c,.5*(1-v)+.1);glow(x,y,r*2.1,'#ffe2a6',.55*(1-v)+.1);
 if(o.cord!==0){line(`M${x} -20 L${x} ${y-r-34}`,'#c98d4c',5,.8);box(x-34,y-r-38,68,46,lin(x-34,0,x+34,0,'#5b3522','#f0b868','#5b3522'),8);line(`M${x-34} ${y-r-20} L${x+34} ${y-r-20}`,'#fff0c0',2.5,.7)}
 g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=rad(x-r*.2,y-r*.2,r*1.3,[0,'#fffbe6'],[.55,'#ffe7a8'],[1,'#ffb850']);g.fill();g.clip();if(v>0){const d=2.15*r*(1-v);g.beginPath();g.arc(x+d*.86,y-d*.5,r*1.03,0,7);g.fillStyle=lin(x-r,y+r,x+r,y-r,'#2a1a30','#120f22');g.fill();g.lineWidth=5;g.strokeStyle='rgba(255,170,90,.55)';g.stroke()}g.restore();
 g.beginPath();g.arc(x,y,r,0,7);g.lineWidth=3.5;g.strokeStyle='rgba(255,236,190,.75)';g.stroke()}
function paper(c1,c2,c3,mot){g.fillStyle=lin(0,0,0,H,c1,c2,c3);g.fillRect(0,0,W,H);for(let j=-1;j<13;j++)for(let i=-1;i<7;i++){const x=i*180+(j&1)*90,y=j*156;line(`M${x} ${y+78} C${x-46} ${y+40} ${x-46} ${y-10} ${x} ${y-52} C${x+46} ${y-10} ${x+46} ${y+40} ${x} ${y+78} M${x} ${y+78} L${x} ${y-10} M${x} ${y+40} L${x-22} ${y+14} M${x} ${y+40} L${x+22} ${y+14}`,mot,2.6)}}
function city(y0,c,lit,seed,mn=120,mx=460){for(let i=0;i<11;i++){const w=90+rnd(i,seed)*60,x=i*104-40,h=mn+rnd(i,seed+3)*(mx-mn);box(x,y0-h,w,h+900,c);for(let k=0;k<40;k++)if(rnd(i*50+k,seed+7)>.68)box(x+14+(k%4)*24,y0-h+22+Math.floor(k/4)*36,11,17,lit,2)}}

// 灯里有人：in_ 画灯里的内容，v 是被遮住多少
function orb(x,y,r,v,in_,o={}){if(r>90)lampOn(x,y,'#ffc98a',.9*(1-v)*Math.min(1,r/200));const c=o.c||'#ffc060';if(o.cord)line(`M${x} ${o.top??-1200} L${x} ${y-r-10}`,'#c98d4c',Math.max(1.5,r*.03),.8);glow(x,y,r*2.4,c,(o.g??.7)*(1-.8*v));if(o.cord)box(x-r*.17,y-r-r*.2,r*.34,r*.24,'#d9a05a',4);g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=rad(x,y-r*.2,r*1.25,[0,'#fff4cc'],[.5,'#ffcf78'],[1,'#d9773a']);g.fill();g.clip();if(in_){g.save();g.translate(x,y);g.scale(r/206,r/206);in_();g.restore()}
 if(v>0){const d=2.15*r*(1-v),X=x+d*.86,Y=y-d*.5;g.beginPath();g.arc(X,Y,r*1.05,0,7);g.fillStyle='rgba(20,12,32,.95)';g.fill();g.lineWidth=r*.024;g.strokeStyle='rgba(255,170,90,.6)';g.stroke()}g.restore();g.beginPath();g.arc(x,y,r,0,7);g.lineWidth=Math.max(1.6,r*.024);g.strokeStyle=al('#ffeec2',1-.45*v);g.stroke();line(`M${x-r*.78} ${y-r*.44} Q${x-r*.58} ${y-r*.8} ${x-r*.22} ${y-r*.89}`,'#fff',r*.042,.7*(1-.6*v))}
