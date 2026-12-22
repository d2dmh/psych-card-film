// 舞台：一条连续时间轴。每场是一个函数 s_xx(b,T)：b=本场过了几小节，T=全片秒数。颜色直接画，不另外打光。
const BAR=STORY.bar,BEAT=BAR/4,cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,E=(x,a,b)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},out=(x,a,b)=>1-(1-cl((x-a)/(b-a)))**3,inn=(x,a,b)=>cl((x-a)/(b-a))**3;
// 关键帧：key(b,[时刻,值],…)；spring：有弹性地到位；blink：在这些时刻眨眼
const key=(b,...p)=>{if(b<p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(b<p[i][0])return mix(p[i-1][1],p[i][1],E(b,p[i-1][0],p[i][0]));return p[p.length-1][1]};
const spring=(b,a,k=9,w=17)=>b<a?0:1-Math.exp(-k*(b-a))*Math.cos(w*(b-a)),blink=(b,...at)=>Math.max(0,...at.map(a=>1-Math.abs(b-a)/.06));
// 背景板：静态的部分只画一次。四周多留 200 像素给镜头移动
const plates={},plate=(n,fn,w=W+400,h=H+400)=>{if(!plates[n]){const c=document.createElement('canvas');c.width=w;c.height=h;const o=g;g=c.getContext('2d');g.translate(200,200);fn();g=o;plates[n]=c}return plates[n]},lay=(n,fn,x=0,y=0,w,h)=>g.drawImage(plate(n,fn,w,h),x-200,y-200);
// 镜头：layer(深度, 画法)。深度 1 跟镜头同速，小于 1 是远景，大于 1 是近景
let cam={x:540,y:960,z:1};const shot=(x,y,z)=>{cam={x,y,z}};let layer=(d,fn)=>{const z=1+(cam.z-1)*d,x=540+(cam.x-540)*d,y=960+(cam.y-960)*d;g.save();g.translate(540,960);g.scale(z,z);g.translate(-x,-y);fn();g.restore()};
const lerpc=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(mix(v,B[i],cl(t))).toString(16).padStart(2,'0')).join('')},lerps=(a,b,t)=>a.map((c,i)=>lerpc(c,b[i],t));
const veil=(c,a)=>{if(a>0){g.fillStyle=al(c,a);g.fillRect(-1500,-1500,4100,5000)}};
// 天色：整体压向某个颜色（正片叠底），k=0 不变
const mood=(c,k)=>{if(k<=0)return;g.save();g.globalCompositeOperation='multiply';g.fillStyle=lerpc('#ffffff',c,k);g.fillRect(-1500,-1500,4100,5000);g.restore()};
const motes=(T,c,n,s,a=1)=>{for(let i=0;i<n;i++){const x=(rnd(i,s)*W+Math.sin(T*.7+i)*22+T*9+W)%W,y=(rnd(i,s+1)*1700-T*(9+14*rnd(i,s+2))+3400)%1700;glow(x,y,5+rnd(i,s+3)*9,c,a*(.35+.35*Math.sin(T*1.6+i)))}};
const clipTo=(s,fn)=>{g.save();if(typeof s=='function'){g.beginPath();s();g.clip()}else g.clip(new Path2D(s));fn();g.restore()};
const star=(x,y,r,c,a=1)=>{g.save();g.globalAlpha*=a;g.translate(x,y);g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.2:r,w=i*Math.PI/4;g.lineTo(Math.cos(w)*q,Math.sin(w)*q)}g.fill();g.restore()};
const dial=(x,y,r,a,c,al_=.4)=>{g.save();g.globalAlpha*=al_;g.translate(x,y);g.rotate(a);g.strokeStyle=c;g.lineWidth=2;for(const q of[1,.94]){g.beginPath();g.arc(0,0,r*q,0,7);g.stroke()}for(let i=0;i<72;i++){const w=i/72*6.2832,q=i%6?.915:.87;g.lineWidth=i%6?1.6:3.4;g.beginPath();g.moveTo(Math.cos(w)*r*.94,Math.sin(w)*r*.94);g.lineTo(Math.cos(w)*r*q,Math.sin(w)*r*q);g.stroke()}g.restore()};
const rays=(x,y,r,n,a,c,al_)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=al(c,al_);for(let i=0;i<n;i++){const p=i/n*6.2832;g.beginPath();g.moveTo(Math.cos(p)*r,Math.sin(p)*r);g.lineTo(Math.cos(p)*2400,Math.sin(p)*2400);g.lineTo(Math.cos(p+3/n)*2400,Math.sin(p+3/n)*2400);g.lineTo(Math.cos(p+3/n)*r,Math.sin(p+3/n)*r);g.fill()}g.restore()};
const shade_=(y0,c='8,7,20')=>{g.fillStyle=lin(0,y0,0,H,`rgba(${c},0)`,`rgba(${c},.7)`,`rgba(${c},.88)`);g.fillRect(-300,y0,1700,H-y0+400)};
const txt=(s,x,y,z,c,a=1,f='900',fam='"Songti SC"',al_='center')=>{g.save();g.globalAlpha*=a;g.font=`${f} ${z}px ${fam}`;g.textAlign=al_;g.fillStyle=c;g.fillText(s,x,y);g.restore()};
const PF='"PingFang SC"';
// 字幕：逐字亮起，*星号* 里的字用金色
const CY=1560;function captions(b){for(const[a,z,s]of STORY.captions){if(b<a||b>=z)continue;let k=0;const q=[];s.split('*').forEach((p,i)=>{for(const c of p)q.push([c,i%2])});g.save();g.font='900 66px "Songti SC"';g.textAlign='left';const w=q.map(([c])=>g.measureText(c).width),tw=w.reduce((m,v)=>m+v,0),sc=Math.min(1,1000/tw);g.translate(540,CY);g.scale(sc,sc);let x=-tw/2;g.globalAlpha=1-E(b,z-.07,z);
 const bg_=E(b,a,a+.1);g.save();g.globalAlpha*=.5*bg_;g.scale(1,.16);g.fillStyle=rad(0,-130,tw*.62+80,[0,'rgba(5,4,16,.95)'],[.6,'rgba(5,4,16,.6)'],[1,'rgba(5,4,16,0)']);g.fillRect(-900,-1100,1800,2000);g.restore();
 q.forEach(([c,m],i)=>{const p=out(b,a+i*.022,a+i*.022+.13);if(p>0){g.save();g.globalAlpha*=p;g.shadowColor='rgba(6,4,16,.95)';g.shadowBlur=22;g.fillStyle=m?'#ffc44d':'#fff3dc';for(let j=0;j<2;j++)g.fillText(c,x,22*(1-p));g.restore()}x+=w[i]});g.restore()}}
const noise=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),d=x.createImageData(512,512);let s=7;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=s/2147483647*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=17}x.putImageData(d,0,0);return c})();
let VIG=.55,FADE=0;
const TR=[],bufs=[0,1].map(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c});
// 把一场画到另一张画布上，用来整体变形或叠化；proj：某一层上的点现在落在屏幕哪里
const snap=(fn,k)=>{const o=g;g=bufs[k].getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#070714';g.fillRect(0,0,W,H);fn();g=o;return bufs[k]},proj=(d,x,y)=>{const z=1+(cam.z-1)*d;return[540+(x-540-(cam.x-540)*d)*z,960+(y-960-(cam.y-960)*d)*z,z]};
const dissolve=(p,prev,next)=>{next();const c=snap(prev,0);g.save();g.globalAlpha=1-E(p,0,1);g.drawImage(c,0,0);g.restore()};
// 通用转场，写进 TR 用。viaDisc：上一场里的圆（深度 d，场内坐标 x,y,半径 r）变成窗口，机位要在上一场推到圆占满画面
const viaDisc=(d,x,y,r)=>(p,prev,next)=>{prev();const[X,Y,z]=proj(d,x,y);clipTo(()=>g.arc(X,Y,r*z,0,7),next);g.beginPath();g.arc(X,Y,r*z,0,7);g.lineWidth=5*z;g.strokeStyle='#ffeec2';g.stroke()};
// viaGrow：屏幕上 (x,y) 处一个半径 r 的小圆，越长越快，铺满成下一场
const viaGrow=(x,y,r,y2=900)=>(p,prev,next)=>{prev();const R=mix(r,1500,p*p*p),Y=mix(y,y2,p);clipTo(()=>g.arc(x,Y,R,0,7),next);g.beginPath();g.arc(x,Y,R,0,7);g.lineWidth=5+R*.02;g.strokeStyle='#ffe2a6';g.stroke()};
// viaPower：像老电视关机，压成一条线、缩成一个点，再亮成下一场
const viaPower=(p,prev,next)=>{g.fillStyle='#05050c';g.fillRect(0,0,W,H);if(p<.5){const c=snap(prev,0),h=mix(1,.005,out(p,0,.3)),w=mix(1,.01,inn(p,.3,.5));g.drawImage(c,540-540*w,960-960*h,W*w,H*h);g.fillStyle=`rgba(255,240,226,${E(p,.05,.28)})`;g.fillRect(540-540*w,960-960*h-3,W*w,H*h+6);glow(540,960,500*w+90,'#ffd0a0',E(p,.1,.3))}else{const r=1300*inn(p,.5,1)+8;clipTo(()=>g.arc(540,960,r,0,7),next);glow(540,960,r*1.3+90,'#ffd6a0',1-E(p,.5,.95));g.beginPath();g.arc(540,960,r,0,7);g.lineWidth=10;g.strokeStyle='#ffeec2';g.stroke()}};
let scene=(i,b)=>{const s=STORY.shots[i];g.save();FN[s.fn](b-s.at,b*BAR);g.restore()};
function draw(b){const S=STORY.shots;let i=S.length-1;while(i&&b<S[i].at-1e-6)i--;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#070714';g.fillRect(0,0,W,H);VIG=.55;FADE=0;
 const t=TR.find(([a,x,y])=>b>=a-x&&b<a+y);if(t){const[a,x,y,fn]=t,n=S.findIndex(s=>s.at==a);if(n<0)fn((b-a+x)/(x+y),()=>scene(i,Math.min(b,a-1e-3)),()=>scene(i,Math.max(b,a)));else{fn((b-a+x)/(x+y),()=>scene(n-1,b),()=>scene(n,b))}g.setTransform(1,0,0,1,0,0);g.globalAlpha=1}else scene(i,b);
 g.fillStyle=rad(540,900,1300,[0,'rgba(5,4,14,0)'],[.62,'rgba(5,4,14,0)'],[1,`rgba(5,4,14,${VIG})`]);g.fillRect(0,0,W,H);captions(b);
 g.save();g.globalCompositeOperation='overlay';const gt=Math.floor(b*BAR*20+1e-6),gx=Math.floor(rnd(gt,91)*512),gy=Math.floor(rnd(gt,92)*512);g.translate(-gx,-gy);g.fillStyle=g.createPattern(noise,'repeat');g.fillRect(0,0,W+512,H+512);g.restore();veil('#04040c',FADE)}
// 快门：转场里和镜头冲得快时，一帧里多画 4 个瞬间取平均，动得快的地方自然拖影；慢镜头只画一次
let last=null;const acc=document.createElement('canvas');acc.width=W;acc.height=H;const SHUT={n:5,open:.55,min:14};
function shutter(f){const u=1/60/BAR,b=f*u;if(!(last&&last.f==f-1)){draw(Math.max(0,b-u));last={f:f-1,c:{...cam}}}draw(b);const c={...cam},p=last.c,v=Math.abs(c.x-p.x)*c.z+Math.abs(c.y-p.y)*c.z+Math.abs(c.z/p.z-1)*900;last={f,c};
 const cut=STORY.shots.some(s=>s.at>b-u&&s.at<=b+u*SHUT.open),tr=TR.some(([a,x,y])=>b>=a-x&&b+u*SHUT.open<a+y);if(!tr&&(cut||v<SHUT.min||v>900))return;
 const a=acc.getContext('2d');a.globalAlpha=1;a.drawImage(cv,0,0);for(let k=1;k<SHUT.n;k++){draw(b+u*SHUT.open*k/(SHUT.n-1));a.globalAlpha=1/(k+1);a.drawImage(cv,0,0)}g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(acc,0,0)}
const shrink=document.createElement('canvas'),CARDS=CARD_SRC.map(s=>{const i=new Image();i.src=s;return i});window.FN={};
Promise.all(CARDS.map(i=>i.decode())).then(()=>{window.grab=(f,w=W,q=.94)=>{if(f=='cover')typeof LX=='undefined'?cover():LX.shoot(cover);else shutter(f);let c=cv;if(w!=W){shrink.width=w;shrink.height=Math.round(w*16/9);const x=shrink.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(cv,0,0,shrink.width,shrink.height);c=shrink}return c.toDataURL('image/jpeg',q).split(',')[1]}});
// 前一场缩成后一场里的一张照片：src 取前一场哪一块，dst 屏幕位置（可以是函数）；rev=1 反过来，画面里的屏幕放大成下一场
const shrinkTo=(src,dst,ang=0,rev=0)=>(p,prev,next)=>{const q=rev?1-E(p,0,1):E(p,0,1);(rev?prev:next)();const c=snap(rev?next:prev,0),D=typeof dst=='function'?dst():dst,s=[0,0,W,H].map((v,i)=>mix(v,src[i],q)),d=[0,0,W,H].map((v,i)=>mix(v,D[i],q));g.save();g.translate(d[0]+d[2]/2,d[1]+d[3]/2);g.rotate(ang*q);g.globalAlpha=1-E(q,.93,1);g.shadowColor='rgba(6,4,14,.7)';g.shadowBlur=60;g.drawImage(c,...s,-d[2]/2,-d[3]/2,d[2],d[3]);g.restore()};
// 像翻牌一样翻面
const viaFlip=(p,prev,next)=>{const f=p<.5?prev:next,c=snap(f,0),k=Math.cos(p*3.1416),s=1-.16*Math.sin(p*3.1416);g.fillStyle='#0a0818';g.fillRect(0,0,W,H);glow(540,900,1000,'#ffc880',.4);g.save();g.translate(540,960);g.transform(Math.abs(k)*s,.1*Math.sin(p*3.1416)*(p<.5?1:-1),0,s,0,0);g.shadowColor='#000';g.shadowBlur=60;g.drawImage(c,-540,-960);g.restore()};
