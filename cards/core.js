// 画布与光照：C=物体本色，L=落在物体上的光，A=空气里的光（叠加），T=字幕。最后由着色器合成。
const W=1080,H=1920,BAR=STORY.bar,BEAT=BAR/4;
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cv=[mk(),mk(),mk(),mk()],[C,L,A,T]=cv.map(c=>c.getContext('2d'));
let AMB=[.1,.12,.2],GR=1,JIT=1,BLOOM=.55,VIG=.55,FADE=1,CA=0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const eo=(a,b,x,n=3)=>1-Math.pow(1-cl((x-a)/(b-a)),n),ei=(a,b,x,n=3)=>Math.pow(cl((x-a)/(b-a)),n);
const back=(a,b,x)=>{x=cl((x-a)/(b-a))-1;return 1+2.2*x*x*x+1.2*x*x};
const R=(i,j=0)=>{const s=Math.sin(i*127.1+j*311.7+7.3)*43758.5453;return s-Math.floor(s)};
const N=(x,s=0)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return mix(R(i,s),R(i+1,s),u)*2-1};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const shade=(h,k)=>{const c=hex(h).map(v=>Math.round(cl(k<0?v*(1+k):v+(255-v)*k,0,255)));return`rgb(${c})`};
const rgba=(h,a)=>`rgba(${hex(h)},${a})`;
const WARM='#ffe3bd',AIR='#ffc98c',COLD='#9fb8ff';
// 贴图：光锥 / 光斑 / 柔光
const spr={};
function sprite(kind,col){const k=kind+col;if(spr[k])return spr[k];const w=256,h=kind[0]=='c'?512:256,c=mk(w,h),x=c.getContext('2d'),d=x.createImageData(w,h),q=hex(col);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=Math.abs((i+.5)/w*2-1),v=(j+.5)/h;let a;
  if(kind=='cl'){const g=mix(.1,1,v);a=ss(g,g*.86,u)*(.8+.2*v)}
  else if(kind=='ca'){const g=mix(.1,1,v);a=Math.pow(ss(g,g*.35,u),1.15)*mix(1,.2,Math.pow(v,.55))}
  else{const r=Math.hypot(u,v*2-1);a=kind=='pool'?ss(1,.86,r)*(1-.28*r*r):Math.pow(cl(1-r),2.2)}
  const o=(j*w+i)*4;d.data[o]=q[0];d.data[o+1]=q[1];d.data[o+2]=q[2];d.data[o+3]=255*a}
 x.putImageData(d,0,0);return spr[k]=c}
function put(c,s,x,y,w,h,a){if(a<=.003)return;c.globalAlpha=Math.min(1,a);c.drawImage(s,x,y,w,h);c.globalAlpha=1}
const glow=(c,x,y,r,col,a,ry=r)=>put(c,sprite('glow',col),x-r,y-ry,2*r,2*ry,a);
const pool=(c,x,y,rx,ry,col,a)=>put(c,sprite('pool',col),x-rx,y-ry,2*rx,2*ry,a);
// 一盏聚光灯：灯在 topY，照到以 (x,y) 为心、rx×ry 的圆
function spot(x,topY,y,rx,ry,a=1,air=.42,col=WARM){const ac=col==WARM?AIR:col;pool(L,x,y,rx,ry,col,a);put(L,sprite('cl',col),x-rx,topY,2*rx,y-topY,a*.9);put(A,sprite('ca',ac),x-rx,topY,2*rx,y-topY,a*air);pool(A,x,y,rx,ry,ac,a*air*.2)}
// 不透明的前景：先挡住身后的光，再接受自己的光
const O=mk().getContext('2d');function solid(fn){O.setTransform(1,0,0,1,0,0);O.globalCompositeOperation='source-over';O.globalAlpha=1;O.clearRect(0,0,W,H);O.setTransform(C.getTransform());fn(O);C.save();C.setTransform(1,0,0,1,0,0);C.drawImage(O.canvas,0,0);C.restore();O.setTransform(1,0,0,1,0,0);O.globalCompositeOperation='source-in';O.fillStyle='#000';O.fillRect(0,0,W,H);for(const c of[L,A]){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(O.canvas,0,0);c.restore()}}
function dust(x,topY,y,rx,n,t,a=.6){for(let i=0;i<n;i++){const v=(R(i,1)+t*(.012+.02*R(i,2)))%1,u=(R(i,3)*2-1)+.15*Math.sin(t*(.3+R(i,4))+i),yy=mix(topY,y,v),w=rx*mix(.1,1,v)*.85;const tw=.5+.5*Math.sin(t*1.7*R(i,5)+i*3);glow(A,x+u*w,yy,2+5*R(i,6)*R(i,7)+1.5,'#fff0d2',a*tw*Math.sin(v*Math.PI))}}
function cam(cx,cy,z=1,r=0){for(const c of[C,L,A]){c.setTransform(1,0,0,1,W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-cx,-cy)}}
function bg(col){C.save();C.setTransform(1,0,0,1,0,0);C.fillStyle=col;C.fillRect(0,0,W,H);C.restore()}
function lin(c,x0,y0,x1,y1,...st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(st.length-1),s));return g}
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}}
function el(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,7);if(f){c.fillStyle=f;c.fill()}}
function ln(c,pts,w,col){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.stroke()}
// 平滑闭合曲线
function blob(c,p,f){const n=p.length;c.beginPath();for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?c.quadraticCurveTo(a[0],a[1],...m):c.moveTo(...m)}c.quadraticCurveTo(p[0][0],p[0][1],(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2);c.closePath();if(f){c.fillStyle=f;c.fill()}}
const splat=(x,y,r,seed,k=.25,n=22,ry=r)=>Array.from({length:n},(_,i)=>{const a=i/n*6.2832,q=1+k*(R(i,seed)*2-1)+k*.6*Math.sin(a*3+seed);return[x+Math.cos(a)*r*q,y+Math.sin(a)*ry*q]});
// WebGL 合成
const out=mk();document.body.append(out);out.style.height='100vh';
const gl=out.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});
const VS=`#version 300 es
in vec2 p;uniform float fy;out vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p.x,p.y*fy,0,1);}`;
const HD=`#version 300 es
precision highp float;in vec2 u;out vec4 o;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`;
const LIT=HD+`uniform sampler2D C,L,A;uniform vec3 amb;uniform float sd,gr,ca;
vec3 lit(vec2 p){vec2 px=vec2(1./1080.,1./1920.),g=floor(p*vec2(1080.,1920.)/1.5);
 float a=h(g+sd)*6.283,r=pow(h(g+sd+71.),1.5)*16.*gr;vec3 l=texture(L,p+vec2(cos(a),sin(a))*r*px).rgb;vec3 l0=texture(L,p).rgb;l=mix(l0,l,.75);
 vec3 c=texture(C,p).rgb;return c*(amb+l*1.0)+texture(A,p).rgb;}
void main(){vec2 d=(u-.5)*ca;o=vec4(ca>0.?vec3(lit(u-d).r,lit(u).g,lit(u+d).b):lit(u),1);}`;
const BLUR=HD+`uniform sampler2D S;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0);float w=0.;for(int i=-12;i<=12;i++){float g=exp(-float(i*i)/50.);vec3 c=textureLod(S,u+dir*float(i),0.).rgb;s+=max(c-th,0.)*g;w+=g;}o=vec4(s/w,1);}`;
const FIN=HD+`uniform sampler2D S,B1,B2,T;uniform float sd,bl,vg,fd,gr;void main(){vec3 c=texture(S,u).rgb;c+=(texture(B1,u).rgb*.8+texture(B2,u).rgb*vec3(1.1,.85,.7))*bl;
 vec2 q=(u-.5)*vec2(.95,1.);c*=1.-vg*smoothstep(.28,.78,length(q));
 c=c/(1.+max(max(c.r,max(c.g,c.b))-.82,0.)*.75);
 float l=dot(c,vec3(.3,.6,.1));float n=h(floor(u*vec2(1080.,1920.)/1.4)+sd)-.5;c+=n*(.014+.04*l*(1.-l)*2.)*gr;
 c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.93);c*=fd;vec4 t=texture(T,u);c=c*(1.-t.a)+t.rgb;o=vec4(c,1);}`;
const prog=f=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,f]]){const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(q);gl.attachShader(p,q)}gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);return p};
const P={lit:prog(LIT),blur:prog(BLUR),fin:prog(FIN)};
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
const up=cv.map(tex);
const fbo=(w,h)=>{const t=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
const F0=fbo(W,H),a1=fbo(270,480),b1=fbo(270,480),a2=fbo(90,160),b2=fbo(90,160);
function pass(p,dst,ts,un){un={...un,fy:dst?-1:1};gl.useProgram(p);gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:W,dst?dst.h:H);Object.entries(ts).forEach(([k,t],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(gl.getUniformLocation(p,k),i)});for(const[k,v]of Object.entries(un)){const l=gl.getUniformLocation(p,k);Array.isArray(v)?gl['uniform'+v.length+'fv'](l,v):gl.uniform1f(l,v)}gl.drawArrays(gl.TRIANGLES,0,3)}
// 写进帧缓冲时翻转 y（fy=-1），这样所有贴图都是上端在前
function compose(f){const sd=Math.floor(f/5)%97*13.7;cv.forEach((c,i)=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,up[i]);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)});
 pass(P.lit,F0,{C:up[0],L:up[1],A:up[2]},{amb:AMB,sd,gr:JIT,ca:CA});
 pass(P.blur,a1,{S:F0.t},{dir:[2/W,0],th:.5});pass(P.blur,b1,{S:a1.t},{dir:[0,1.6/480],th:0});
 pass(P.blur,a2,{S:b1.t},{dir:[1.5/270,0],th:0});pass(P.blur,b2,{S:a2.t},{dir:[0,1.3/160],th:0});
 pass(P.fin,null,{S:F0.t,B1:b1.t,B2:b2.t,T:up[3]},{sd,bl:BLOOM,vg:VIG,fd:FADE,gr:GR})}
