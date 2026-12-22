// 光照合成：场景照旧用 layer() 画，这里把每一层（和每个 litho 人物）当成单独的一片交给显卡，
// 按场景里真正的灯算明暗、轮廓光、投影、景深、辉光、光束，最后调色。放在 props.js 后面、scenes.js 前面。
// 灯不用手写：pend、desk、globe、lamp_ 会自己登记；手机屏幕、窗光之类用 light(x,y,颜色,强度,{z,ray}) 补。
// 每场可在开头写 look({...}) 改参数，写一次只管这一场。
const LOOK={amb:.8,key:1,norm:1,rim:1,shadow:.5,dof:9,focus:1,bloom:.5,ray:.5,env:.12,sat:1.06,cool:'#1b2350',warm:'#fff0dc',grain:1,fog:0};
let LUX_={...LOOK};const look=o=>Object.assign(LUX_,o);
const LX=(()=>{
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x._c=0;x._s=[];x._d=0;const{save,restore,clip}=x;
  x.save=function(){this._s.push(this._c);save.call(this)};x.restore=function(){if(this._s.length)this._c=this._s.pop();restore.call(this)};x.clip=function(...a){this._c=1;clip.apply(this,a)};
  for(const k of['fill','stroke','fillRect','drawImage','fillText']){const f=x[k];x[k]=function(...a){this._d=1;return f.apply(this,a)}}return x};
 const root=mk(),lay_=mk(),out=document.createElement('canvas');out.width=W;out.height=H;
 const gl=out.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
 const V=`#version 300 es
 out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`,HD=`#version 300 es
 precision highp float;in vec2 uv;out vec4 o;const vec2 R=vec2(1080.,1920.);float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
 `;
 const prog=s=>{const p=gl.createProgram();for(const[t,c]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,HD+s]]){const h=gl.createShader(t);gl.shaderSource(h,c);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h)+c);gl.attachShader(p,h)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k.replace('[0]','')]=gl.getUniformLocation(p,k)}return{p,u}};
 const P={
  // 剪影遮罩：半透明的光晕不算物体
  mask:prog(`uniform sampler2D a;void main(){float m=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)m+=smoothstep(.55,.95,texture(a,uv+vec2(i,j)*1.33/R).a);o=vec4(m/9.);}`),
  blur:prog(`uniform sampler2D a;uniform vec2 d;void main(){vec4 s=vec4(0);float w=0.;for(int i=-8;i<=8;i++){float k=exp(-float(i*i)/24.);s+=texture(a,uv+d*float(i))*k;w+=k;}o=s/w;}`),
  copy:prog(`uniform sampler2D a;void main(){o=texture(a,uv);}`),
  comp:prog(`uniform sampler2D C,S,G,U;uniform vec4 L[6];uniform vec3 K[6];uniform int n;uniform float lit,first,rad,gap,amb,norm,rim,shd,env,fog;uniform vec3 cool;
   vec4 dof(float r){if(r<.7)return texture(C,uv);vec4 s=vec4(0);float w=0.,lod=max(0.,log2(r*.3));for(int i=0;i<44;i++){float f=float(i),q=sqrt((f+.5)/44.)*r,a=f*2.39996;vec4 t=textureLod(C,uv+vec2(cos(a),sin(a))*q/R,lod);float k=1.+7.*pow(lum(t.rgb),4.);s+=t*k;w+=k;}return s/w;}
   void main(){vec2 p=uv*R;vec4 c=dof(rad);vec3 u=texture(U,uv).rgb;float sil=texture(S,uv).r;
    if(lit<.5){o=vec4(u*(1.-c.a)+c.rgb,1);return;}
    // 投影：这一片挡住灯，影子落在后面，离灯越远越散
    if(first<.5){float s=0.,ws=0.;for(int i=0;i<n;i++){vec2 q=L[i].xy+(p-L[i].xy)*(1.-gap);float m=texture(G,q/R).r*.6+texture(S,q/R).r*.4;float w=L[i].w/(1.+dot(p-L[i].xy,p-L[i].xy)/9e5);s+=m*w;ws+=w;}
     s=ws>0.?s/ws*min(1.,ws*2.):0.;s=max(s,texture(G,uv).r*.55);u*=mix(vec3(1),mix(cool*.6,vec3(.25),.35),clamp(s*shd,0.,.92)*(1.-.75*smoothstep(.72,.93,lum(u))));}
    vec3 A=c.rgb/max(c.a,.004);float in_=smoothstep(.0,.2,c.a);
    vec2 e=vec2(4.)/R,f=vec2(18.)/R;
    vec2 gs=vec2(texture(S,uv+vec2(e.x,0)).r-texture(S,uv-vec2(e.x,0)).r,texture(S,uv+vec2(0,e.y)).r-texture(S,uv-vec2(0,e.y)).r)/8.;
    vec2 gg=vec2(texture(G,uv+vec2(f.x,0)).r-texture(G,uv-vec2(f.x,0)).r,texture(G,uv+vec2(0,f.y)).r-texture(G,uv-vec2(0,f.y)).r)/36.;
    vec2 sl=-(gs*13.+gg*95.)*norm;if(first>.5)sl=vec2(0);vec3 N=normalize(vec3(sl,1.));
    float ed=first>.5?0.:(1.-smoothstep(.5,.93,sil));vec2 ns=normalize(-gs-gg*.3+1e-6);
    vec3 E=vec3(0),RM=vec3(0);
    for(int i=0;i<n;i++){vec3 v=vec3(L[i].xy-p,L[i].z);float d2=dot(v.xy,v.xy),at=L[i].w/(1.25+d2/6.5e5);vec3 l=normalize(v);float df=max(0.,(dot(N,l)+.45)/1.45);E+=K[i]*at*df;
     float r=max(0.,dot(ns,normalize(v.xy+1e-4)));RM+=K[i]*at*pow(r,1.6)*ed;}
    vec3 ev=textureLod(U,uv,7.).rgb;ev=ev/max(.08,lum(ev));if(first>.5)ev=vec3(1);
    vec3 am=amb*mix(vec3(1),clamp(ev,.6,1.45),env);
    float la=lum(A);float hi=smoothstep(.55,.88,la);vec3 k=am+E*.5*(1.-.6*smoothstep(.45,.95,la));
    k=mix(k,max(k,vec3(max(1.,lum(k)))),hi); // 画里本来就亮的（字、纸、灯、月亮）不许变暗、不许染色
    vec3 X=A*k+RM*rim*(A*.5+.13);X=mix(A,X,smoothstep(.3,.85,c.a)); // 光晕不受光
    // 环境光从边缘漫进来，人不像贴上去的
    if(first<.5)X=mix(X,X+textureLod(U,uv,5.5).rgb*.5,min(1.,ed*4.*env));
    X=mix(X,cool*1.1,fog);
    o=vec4(u*(1.-c.a)+X*c.a,1);}`),
  bright:prog(`uniform sampler2D a;void main(){vec3 c=texture(a,uv).rgb;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.8,1.3,l),1);}`),
  down:prog(`uniform sampler2D a;uniform vec2 t;void main(){vec4 s=texture(a,uv)*4.;for(int i=0;i<4;i++){vec2 q=vec2(i&1,i>>1)*2.-1.;s+=texture(a,uv+q*t);}o=s/8.;}`),
  up:prog(`uniform sampler2D a,b;uniform vec2 t;uniform float k;void main(){vec4 s=vec4(0);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(a,uv+vec2(i,j)*t)*float((2-abs(i))*(2-abs(j)));o=s/16.*k+texture(b,uv);}`),
  rays:prog(`uniform sampler2D a;uniform vec4 L;uniform vec3 K;void main(){vec2 c=L.xy/R,d=(uv-c)*.78/56.;vec2 q=uv;float dk=1.;vec3 s=vec3(0);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);q-=d*j;for(int i=0;i<56;i++){vec2 m=(q-c)*R;float near=exp(-dot(m,m)/26000.);vec3 w=textureLod(a,q,3.).rgb;s+=w*smoothstep(.75,1.35,lum(w))*near*dk;dk*=.985;q-=d;}o=vec4(s/56.*K*L.w,1);}`),
  fin:prog(`uniform sampler2D a,B,Y;uniform float bl,ry,sat;uniform vec3 cool,warm;void main(){vec2 q=vec2(uv.x,1.-uv.y);vec3 c=texture(a,q).rgb+texture(B,q).rgb*bl+texture(Y,q).rgb*ry;
   float l=lum(c);c=mix(vec3(l),c,sat);c=mix(c+cool*.10*(1.-smoothstep(0.,.45,l)),c*warm,smoothstep(.45,1.,l)*.15);
   // 压亮部时三个通道一起压，颜色不跑偏；溢出很多才泛一点白
   float m=max(c.r,max(c.g,c.b)),t=m<.84?m:.84+.16*(1.-exp(-(m-.84)/.16));c*=t/max(m,1e-4);c=mix(c,vec3(t),clamp((m-1.05)*.45,0.,.45));o=vec4(c,1);}`)};
 const tx=(w,h,f,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,mip?9:1,f,w,h);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
 const fb=(w,h,f,mip)=>{const t=tx(w,h,f,mip),b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,b,w,h}};
 const HF=gl.RGBA16F,U=[0,1].map(()=>fb(W,H,HF,1)),M=fb(540,960,gl.R16F),S=[0,1].map(()=>fb(540,960,gl.R16F)),G=[0,1].map(()=>fb(270,480,gl.R16F)),BL=[2,4,8,16,32,64].map(k=>[0,1].map(()=>fb(W/k|0,H/k|0,HF))),RY=[0,1].map(()=>fb(540,960,HF));
 gl.bindVertexArray(gl.createVertexArray());
 const run=(p,dst,tex_,un={})=>{gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.b:null);gl.viewport(0,0,dst?dst.w:W,dst?dst.h:H);let i=0;for(const k in tex_){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex_[k]);gl.uniform1i(p.u[k],i++)}for(const k in un){const v=un[k],l=p.u[k];if(l==null)continue;if(k=='n')gl.uniform1i(l,v);else if(typeof v=='number')gl.uniform1f(l,v);else if(k=='L')gl.uniform4fv(l,v);else if(k=='K'||v.length==3)gl.uniform3fv(l,v);else gl.uniform2fv(l,v)}gl.drawArrays(gl.TRIANGLES,0,3)};
 const pool=[];let pc=[],ls=[],act=0,cur=0;
 const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const push=(canvas,o)=>{const i=pc.length,t=pool[i]||(pool[i]=tx(W,H,gl.RGBA8,1));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,canvas);gl.generateMipmap(gl.TEXTURE_2D);pc.push({t,...o})};
 const wipe=x=>{const m=x.getTransform(),a=x.globalAlpha,q=x.globalCompositeOperation,c=CanvasRenderingContext2D.prototype;c.setTransform.call(x,1,0,0,1,0,0);x.clearRect(0,0,W,H);x.setTransform(m);x._d=0};
 const flush=(x,o)=>{if(x._d){push(x.canvas,o);wipe(x)}};
 const free=x=>!x._c&&x.globalAlpha>.995&&x.globalCompositeOperation=='source-over';
 function compose(){
  let a=0;gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,U[0].b);gl.viewport(0,0,W,H);gl.clearColor(.027,.027,.078,1);gl.clear(gl.COLOR_BUFFER_BIT);
  if(!ls.length)ls.push({x:330,y:260,z:900,c:hex('#ffe6c4'),p:.75,ray:0});
  ls.sort((x,y)=>y.p-x.p);ls.length=Math.min(6,ls.length);const L=new Float32Array(24),K=new Float32Array(18);ls.forEach((l,i)=>{L.set([l.x,l.y,l.z,l.p*LUX_.key],i*4);K.set(l.c,i*3)});
  pc.forEach((q,i)=>{const first=i==0?1:0;
   if(q.lit){run(P.mask,M,{a:q.t});run(P.blur,S[1],{a:M.t},{d:[1.1/540,0]});run(P.blur,S[0],{a:S[1].t},{d:[0,1.1/960]});run(P.blur,G[1],{a:M.t},{d:[2.6/270,0]});run(P.blur,G[0],{a:G[1].t},{d:[0,2.6/480]})}
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,U[a].t);gl.generateMipmap(gl.TEXTURE_2D);
   run(P.comp,U[1-a],{C:q.t,S:S[0].t,G:G[0].t,U:U[a].t},{L,K,n:ls.length,lit:q.lit?1:0,first,rad:q.lit?Math.max(0,Math.abs(q.d-LUX_.focus)-(q.d>LUX_.focus?.22:.12))*LUX_.dof*2.6:0,gap:.05,amb:LUX_.amb,norm:LUX_.norm,rim:LUX_.rim,shd:q.lit?LUX_.shadow*1.5:0,env:LUX_.env,fog:q.lit?cl(1-q.d)*LUX_.fog:0,cool:hex(LUX_.cool)});a=1-a});
  const T=U[a].t;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T);gl.generateMipmap(gl.TEXTURE_2D);run(P.bright,BL[0][0],{a:T});for(let i=1;i<6;i++)run(P.down,BL[i][0],{a:BL[i-1][0].t},{t:[1/BL[i-1][0].w,1/BL[i-1][0].h]});let hi=BL[5][0];for(let i=4;i>=0;i--){run(P.up,BL[i][1],{a:hi.t,b:BL[i][0].t},{t:[1/hi.w,1/hi.h],k:.85});hi=BL[i][1]}
  // 光束：从最亮的、标了 ray 的灯往外拉
  gl.bindFramebuffer(gl.FRAMEBUFFER,RY[0].b);gl.viewport(0,0,540,960);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);const r=ls.find(l=>l.ray);if(r&&LUX_.ray)run(P.rays,RY[0],{a:T},{L:new Float32Array([r.x,r.y,0,r.ray*Math.min(1,r.p)]),K:r.c});if(r&&LUX_.ray){run(P.blur,RY[1],{a:RY[0].t},{d:[1.5/540,0]});run(P.blur,RY[0],{a:RY[1].t},{d:[0,1.5/960]})}
  run(P.fin,null,{a:T,B:BL[0][1].t,Y:RY[0].t},{bl:LUX_.bloom*.3,ry:LUX_.ray*3,sat:LUX_.sat,cool:hex(LUX_.cool),warm:hex(LUX_.warm)})}
 return{root,gl,out,get on(){return act},
  // 整场录下来，合成后贴回当前画布
  shoot(fn){if(act||window.NOLUX)return fn();const p=g;act=1;pc=[];ls=[];cur=0;LUX_={...LOOK};for(const x of[root,lay_]){x._s.length=0;x._c=0;x.reset?.();x._c=0;x._d=0;wipe(x)}g=root;try{root.save();fn();root.restore();flush(root,{d:1,lit:pc.length==0});compose()}finally{g=p;act=0}g.drawImage(out,0,0)},
  layer(d,fn,o={}){if(!act||g!==root||!free(root))return 0;flush(root,{d:.5,lit:pc.length==0});cur={d,lit:o.lit!==0};lay_.reset();lay_._s.length=0;lay_._c=0;lay_._d=0;lay_.setTransform(root.getTransform());g=lay_;fn();flush(lay_,cur);g=root;cur=0;return 1},
  // 一个单独受光的实物：自己有轮廓、投影
  body(canvas,o={}){if(!act||g!==lay_||!cur||!free(lay_))return 0;flush(lay_,cur);push(canvas,{...cur,...o});return 1},
  cut(o){if(!act||g!==lay_||!cur||!free(lay_))return 0;flush(lay_,cur);if(o)cur={...cur,...o};return 1},
  light(x,y,c,p=1,o={}){if(!act||p<=.01||(g!==root&&g!==lay_&&g!==FB[0].getContext('2d')))return;const m=g.getTransform(),s=Math.hypot(m.a,m.b);ls.push({x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f,z:(o.z??300)*Math.min(3,s),c:hex(c),p,ray:o.ray??0})}}})();
const light=(...a)=>LX.light(...a),cut=o=>LX.cut(o);
{const L0=layer,S0=scene;layer=(d,fn,o)=>{const go=()=>L0(d,fn);if(!LX.on||!LX.layer(d,go,o))go()};scene=(i,b)=>LX.shoot(()=>S0(i,b))}
lampOn=(x,y,c,p,o)=>LX.light(x,y,c,p,o);
// 人物：刻线照旧，明暗交给灯
{const l0=litho;litho=function(fn,o={}){if(!LX.on)return l0(fn,o);const p=g,M=g.getTransform(),x=FB[0].getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.save();x.setTransform(M);g=x;fn();x.restore();x.globalCompositeOperation='source-atop';g=x;hat((o.h??.09)*.7);const q=x.createRadialGradient(o.x??540,o.y??500,100,o.x??540,o.y??500,o.r??1200);q.addColorStop(.35,'rgba(8,5,22,0)');q.addColorStop(1,`rgba(8,5,22,${(o.d??.75)*.5})`);x.fillStyle=q;x.fillRect(0,0,W,H);g=p;x.globalCompositeOperation='source-over';if(!LX.body(FB[0]))l0(fn,o)}}
