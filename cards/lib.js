// 通用工具：缓动、透视人群、舞台、字幕、出帧。镜头函数签名 (t, b)：t=镜内秒，b=镜内小节数
const ease=(x)=>ss(0,1,x);
// ---------- 透视人群 ----------
const K={x:0,y:2,z:-6,p:.1,f:1500,cy:H*.5};
function pr(X,Y,Z){const dx=X-K.x,dy=Y-K.y,dz=Z-K.z,c=Math.cos(K.p),s=Math.sin(K.p),d=dz*c-dy*s,v=dy*c+dz*s;return d<.4?null:[W/2+dx/d*K.f,K.cy-v/d*K.f,K.f/d]}
const crowd=[];for(let j=-7;j<34;j++)for(let i=-17;i<18;i++){if(!i&&!j)continue;const X=(i+(j&1)*.5)*3.3+(R(i,j)-.5)*1.1,Z=j*3+(R(j,i+50)-.5)*1.1;crowd.push({X,Z,r:Math.hypot(X,Z),k:Math.floor(R(i+9,j+77)*8),ps:Math.floor(R(i+3,j+31)*6),id:i*100+j})}
crowd.sort((a,b)=>b.Z-a.Z);
const POSE=[{hands:[[-138,-452],[138,-452]],ly:1,tilt:.08},{hands:[[-120,-470],[52,-868]],bend:[-1,1],front:[0,1],worry:1,ly:.6},{hands:[[-26,-590],[34,-590]],ly:1.2,tilt:-.05,phone:1},{hands:[[-40,-938],[138,-452]],bend:[-1,1],worry:1},{hands:[[-60,-650],[60,-620]],ly:.8,lk:.4},{crouch:.2,ly:.8}];
const phone=(x,y,r=0)=>c=>{c.save();c.translate(x,y);c.rotate(r);rr(c,-20,-34,40,68,8,'#1b1d28');c.restore()};
const pc={};function psprite(k,ps){const id=k+'_'+ps;if(pc[id])return pc[id];const m=mk(300,560),c=m.getContext('2d'),q=POSE[ps];person(c,{...CAST[k],...q,x:150,y:545,s:.52,prop:q.phone?phone(4,-604):null});return pc[id]=m}
function drawCrowd(on,opt={}){const lit=[];for(const m of crowd){const a=on(m);const g=pr(m.X,0,m.Z);if(!g)continue;const[x,y,s]=g;if(x<-260||x>W+260||y<-200||y>H+900)continue;const top=pr(m.X,7.5,m.Z),q1=pr(m.X,0,m.Z-1.05),q2=pr(m.X,0,m.Z+1.05),rx=1.05*s,ry=q1&&q2?Math.min(rx,Math.abs(q1[1]-q2[1])/2):rx*.3;lit.push([m,a,x,y,s,top,rx,ry])}
 for(const[m,a,x,y,s,top,rx,ry]of lit){const h=1.72*s,sp=psprite(m.k,m.ps);const vis=opt.flat?0:1;if(h>5&&vis){const sq=Math.max(.35,Math.cos(K.p)*1.02);if(a>.02||opt.showdark){el(C,x+rx*.05,y,h*.17,h*.05,'rgba(5,6,16,.5)');C.drawImage(sp,x-h*.268,y-h*sq*.973,h*.536,h*sq)}}
  else if(a>.02)el(C,x,y,rx*.28,rx*.28,CAST[m.k].coat);
  if(a>.01){pool(L,x,y,rx,ry,WARM,a);if(top){const hh=y-top[1];if(hh>rx*.4){put(L,sprite('cl',WARM),x-rx,top[1],2*rx,hh,a*.85);put(A,sprite('ca',AIR),x-rx,top[1],2*rx,hh,a*(opt.air||.3))}}pool(A,x,y,rx,ry,AIR,a*(opt.pg||.16))}}
 return lit}
function floorBg(c0='#8d8078'){bg('#14162a');const h=pr(0,0,300);const y=h?cl(h[1],-50,H):0;C.fillStyle=lin(C,0,y,0,H,[0,'#14162a'],[.22,shade(c0,-.45)],[1,c0]);C.fillRect(-2000,y,5000,H*2)}
const flick=(t,d=.5)=>t<0?0:t>d?1:cl(.35+.65*(t/d)+.5*Math.sin(t*70)*(1-t/d));

function stage(col,y=1500){bg('#0d0f1f');C.fillStyle=lin(C,0,y-190,0,1950,shade(col,-.55),col);C.fillRect(-500,y-190,2100,1300);AMB=[.06,.07,.14]}
// 只在矩形里画（分屏用）
function clipAll(x,y,w,h,fn){for(const c of[C,L,A]){c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}fn();for(const c of[C,L,A])c.restore()}
// 全屏蒙一层颜色：veil(A,'255,226,170',.5) 是闪白，veil(C,…) 是压暗
function veil(c,rgb,a){if(a<=0)return;c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(${rgb},${a})`;c.fillRect(0,0,W,H);c.restore()}
// 字幕来自 story.js 的 captions：[起, 止, 文字, 1=垫暗底]，*…* 是重点词
const CY=1530;
function caption(B){const c=STORY.captions.find(c=>B>=c[0]&&B<c[1]);if(!c)return;if(c[3]){const g=T.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(5,6,16,.82)');g.addColorStop(.55,'rgba(5,6,16,.6)');g.addColorStop(1,'rgba(5,6,16,0)');T.save();T.translate(540,CY-20);T.scale(640,150);T.globalAlpha=ss(c[0],c[0]+.2,B)*(1-ss(c[1]-.15,c[1],B));T.fillStyle=g;T.fillRect(-1,-1,2,2);T.restore()}const t=(B-c[0])*BAR,e=(c[1]-B)*BAR,parts=c[2].split('*');T.save();T.textBaseline='alphabetic';T.textAlign='left';let fs=Math.min(64,Math.floor(900/parts.join('').length));const font=k=>`900 ${k?fs*1.16:fs}px "Songti SC"`;const ch=[];let w=0;parts.forEach((p,i)=>{for(const x of p){T.font=font(i%2);const m=T.measureText(x).width+(i%2?5:4);ch.push([x,i%2,w,m]);w+=m}});let x0=540-w/2;
 ch.forEach(([x,k,px],i)=>{const d=t-i*.028,a=ss(0,.22,d)*ss(0,.12,e);if(a<=0)return;T.globalAlpha=a;T.font=font(k);T.shadowColor='rgba(6,7,20,.95)';T.shadowBlur=22;T.fillStyle=k?'#ffbf5e':'#fff4e0';const y=CY+(1-eo(0,.3,d))*22;T.fillText(x,x0+px,y);T.fillText(x,x0+px,y)});T.restore()}
let SHOTS;function paint(f,fps=60){SHOTS??=STORY.shots.map(s=>[s.at,(0,eval)(s.fn)]);const B=f/fps/BAR;for(const c of[C,L,A,T]){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowColor='transparent';c.shadowBlur=0;c.clearRect(0,0,W,H)}
 for(const c of[L,A]){c.fillStyle='#000';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter'}
 FADE=1;GR=1;JIT=1;BLOOM=.55;VIG=.55;let i=0;while(SHOTS[i+1]&&SHOTS[i+1][0]<=B+.6/fps/BAR){i++};const lb=Math.max(0,B-SHOTS[i][0]);SHOTS[i][1](lb*BAR,lb);if(!window.NOCAP)caption(B);compose(f)}
async function grab(f,w=1080,q=.95){paint(f);let s=out;if(w!=W){s=mk(w,Math.round(w*16/9));const x=s.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(out,0,0,s.width,s.height)}const b=await new Promise(r=>s.toBlob(r,'image/jpeg',q));const u=new Uint8Array(await b.arrayBuffer());let z='';for(let i=0;i<u.length;i+=32768)z+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(z)}
// 清空各层，封面用
function wipe(){for(const c of[C,L,A,T]){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowBlur=0;c.clearRect(0,0,W,H)}for(const c of[L,A]){c.fillStyle='#000';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter'}FADE=1;GR=1;JIT=1;BLOOM=.55;VIG=.45}
