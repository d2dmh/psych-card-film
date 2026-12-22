// 《我太了解你了》：一幅十年前的画像，挡在两个人中间。每场 FN.s_xx=(b 本场小节, T 全片秒数)
// ---------- 人物 ----------
const TEAL=['#4fb3a0','#235a60','#0f1c30'],YEL=['#e0932e','#7c3a2a','#1d1328'],GREY=['#141226','#2c2742','#5a5270','#8f88a4'];
const WINE=['#8c3a44','#401a30','#120b1c'],WLAP=['#a84a50','#481c30'],BRN=['#6a3c2a','#2e1a22','#130c16'],HSK=['#0f0c1e','#33192c','#86443c','#e08a5c'];
const old=o=>her({coat:YEL,...o}),now=o=>her({bun:1,noclip:1,hair:['#3c2446','#160f28','#0c0a18'],coat:TEAL,...o}),he=o=>him({glasses:1,hair:BRN,coat:WINE,lapel:WLAP,skin:HSK,...o}),mate=o=>CAST[1](o);
// ---------- 画框：外 480×600，里 400×520，中心为原点 ----------
const gildArt=()=>{g.translate(-200,-200);g.scale(3,3);g.translate(260,320);const G=lin(-240,-300,240,300,'#7a4a1e','#ffe0a0','#b87a34','#fff2c8','#9a6428','#f0c878','#6a3e1a');
 const ring=(a,b,c)=>{g.beginPath();g.roundRect(-240+a,-300+a,480-2*a,600-2*a,14);g.rect(-240+b,-300+b,480-2*b,600-2*b);g.fillStyle=c;g.fill('evenodd')};ring(0,40,G);ring(5,10,'rgba(60,24,10,.45)');ring(13,27,lin(240,-300,-240,300,'#5a3216','#c88a40','#5a3216','#d89a4c'));ring(33,40,lin(240,300,-240,-300,'#fff0c4','#8a5624','#ffe6ac'));
 for(let i=0;i<44;i++)for(const s of[-1,1]){if(i<34)dot(-198+i*12,s*280,3.4,i%2?'#ffe9b4':'#a86e30');dot(s*220,-258+i*12,3.4,i%2?'#ffe9b4':'#a86e30')}
 for(const x of[-1,1])for(const y of[-1,1])at(x*216,y*276,1,0,()=>{g.scale(x,y);for(let i=0;i<5;i++)at(0,0,1,Math.PI*(.98+i*.13),()=>{fill('M0 0 C14 -14 34 -12 46 0 C34 12 14 14 0 0Z',i%2?'#ffe6ac':'#c88a40');line('M0 0 L42 0','#6a3e1a',1.6,.7)});dot(0,0,12,'#ffe6ac');dot(0,0,7,'#a83c34')});
 fill('M-46 -290 C-40 -324 -16 -316 0 -336 C16 -316 40 -324 46 -290Z',G);dot(0,-304,8,'#a83c34')};
const picBg=()=>{g.fillStyle=rad(40,-60,420,[0,'#ffcf86'],[.45,'#d9804a'],[1,'#7a3438']);g.fillRect(-210,-270,420,540)};
const picArt=()=>{g.translate(-200,-200);g.scale(3,3);g.translate(210,270);picBg();for(let i=0;i<90;i++)line(`M${rnd(i,1)*420-210} ${rnd(i,2)*540-270} q${20+rnd(i,3)*40} ${-14+rnd(i,4)*28} ${50+rnd(i,3)*60} 0`,i%2?'#ffe2a6':'#8a3c38',5+rnd(i,5)*9,.13);
 at(-10,-10,.78,0,()=>old({sm:1,wo:0,ly:0,tilt:-.03,rim:'#fff0c8'}));for(let i=0;i<70;i++)line(`M${rnd(i,6)*420-210} ${rnd(i,7)*540-270} l${8-rnd(i,8)*16} ${20+rnd(i,9)*30}`,'#5a2420',.7,.2)};
const gild=()=>g.drawImage(plate('gild',gildArt,1560,1920),-260,-320,520,640),pic=()=>g.drawImage(plate('pic',picArt,1260,1620),-210,-270,420,540);
// 挂在 (x,y) 的画框；in_ 画框里的内容，默认旧画像；w 横向压扁用来转身
function framed(x,y,s,o={}){g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(s*(o.w??1),s);if(o.wire){line(`M-150 -296 L0 -400 L150 -296`,'#c98d4c',3,.7);dot(0,-400,7,'#ffe0a0')}if(!o.flat){g.save();g.shadowColor='rgba(5,3,12,.75)';g.shadowBlur=60*s;g.shadowOffsetY=24*s;box(-236,-296,472,592,'#1a0f18',12);g.restore()}
 clipTo(()=>g.rect(-202,-262,404,524),o.in_||pic);if(o.dim)box(-240,-300,480,600,al('#0a0a20',o.dim));gild();if(o.dim)box(-250,-330,500,640,al('#0a0a20',o.dim*.7));g.restore()}
// ---------- 花：她说的话。open 开多少，w 枯多少 ----------
const FC=[['#ff8a6a','#c83a4a'],['#ffd070','#e8843a'],['#ffb0b8','#d85a80'],['#fff0d0','#e8b078'],['#a8d8c0','#3f8f8a']];
function flower(x,y,r,open,w,ci,a=0){if(open<=0)return;const[c1,c2]=FC[ci%5].map(c=>lerpc(c,'#4a4558',w));g.save();g.translate(x,y);g.rotate(a);g.scale(r*open/100,r*open/100);for(const[n,R,wd,c,o]of[[9,100,34,c2,0],[8,74,28,c1,.3]])for(let i=0;i<n;i++){g.save();g.rotate(o+i/n*6.2832);const d=1-.35*w;fill(`M0 0 C${wd} ${-R*.3*d} ${wd} ${-R*.86*d} 0 ${-R*d} C${-wd} ${-R*.86*d} ${-wd} ${-R*.3*d} 0 0Z`,c);line(`M0 ${-R*.25} L0 ${-R*.8*d}`,'#fff0d0',2.4,.4*(1-w));g.restore()}dot(0,0,24,lerpc('#4a2034','#2a2436',w));for(let i=0;i<9;i++)dot(Math.cos(i*.698)*17,Math.sin(i*.698)*17,4,lerpc('#ffd070','#6a6478',w));g.restore()}
// 一束：从嘴边 (x,y) 长出来；L=[[dx,dy,半径,色]…]，k 长出多少，w 枯多少（枯了往下掉）
function bouquet(x,y,L,k,w,T,f=1){L.forEach(([dx,dy,r,c],i)=>{const q=cl(k*1.7-i*.7/L.length);if(q<=0)return;const e=out(q,0,.7),fall=w*w*(520+i*70),X=x+f*dx*e+w*Math.sin(i*2+w*5)*30,Y=y+dy*e+fall+Math.sin(T*1.6+i)*5,A=1-E(w,.75,1);g.save();g.globalAlpha=A;line(`M${x} ${y} C${x+f*dx*.4*e} ${y+20} ${X} ${mix(y,Y,.4)+40} ${X} ${Y}`,lerpc('#5fae84','#4a4558',w),Math.max(3,r*.07),.85*(1-E(w,0,.35)));if(q>.4)at(mix(x,X,.6),mix(y,Y,.55)+14,r/90,f*(.4+i),()=>fill('M0 0 C20 -26 56 -26 74 0 C52 18 20 18 0 0Z',lerpc('#4c9a78','#3e3a50',w)));flower(X,Y,r,E(q,.3,1),w,c,Math.sin(T+i)*.08+w*i);g.restore()})}
const BQ=[[90,-120,62,0],[190,-40,54,1],[170,-220,74,2],[60,-270,50,3],[270,-150,58,4],[300,-300,64,0],[150,-370,56,1]];

// ---------- 钩子 ----------
const P1=[400,920];
FN.s_hook=(b,T)=>{const z=inn(b,1.45,1.95),q=E(z,0,.5);shot(mix(key(b,[0,430],[1.1,540]),P1[0],q),mix(key(b,[0,960],[1.1,930]),P1[1],q),mix(key(b,[0,1.75],[1.1,1.0],[1.45,1.02]),3.4,z));
 layer(.6,()=>{lay('hw',()=>{g.translate(-200,-200);g.scale(1.38,1.22);paper('#16323a','#2c4a4e','#12182c','rgba(238,190,120,.16)')});glow(400,700,900,'#ff9a50',.4)});
 const r=E(b,.55,1.15);layer(.92,()=>{box(mix(440,400,r)-395,1500,720,1400,'#0b1024');at(mix(440,400,r),mix(560,392,r)+Math.sin(T*1.5)*4,1.3,0,()=>now({skin:lerps(['#0c0f22','#1a1c38','#343660','#6468a0'],['#141430','#2a2a54','#565a90','#a0a4d0'],r),coat:['#2c4c66','#1a2a48','#0b1024'],rim:'#8fa8dc',wo:.9,sm:0,ly:key(b,[1,0],[1.25,3]),tilt:.08,bl:blink(b,1.0,1.35),sw:Math.sin(T*2)*.08}))});
 layer(1,()=>{glow(...P1,620,'#ffb050',.6);framed(...P1,1.15)});
 layer(1.14,()=>at(1020-40*r,860+Math.sin(T*1.3)*5,2.15,0,()=>he({sm:key(b,[0,.4],[.6,1]),ly:-1,tilt:key(b,[0,.02],[1.2,.08])+Math.sin(T*.9)*.008,bl:blink(b,.7,1.3),under:'#ffb060',ua:.7,rim:'#ffcd8a'}),-1));
 g.save();g.globalAlpha=1-q;shade_(1330);g.restore();motes(T,'#ffb866',30,8,1-z)};

// ---------- 刚认识 ----------
const FR=[540,400,.72];
const oldLine=['M42 -92 C34 -46 8 -16 -24 6 C-40 34 -44 72 -30 104 C-22 148 -34 190 -78 194','M100 -78 C92 -166 -26 -204 -98 -152 C-172 -98 -172 20 -156 104 C-148 156 -120 192 -78 194','M92 -82 C98 -60 95 -45 91 -33 C97 -16 108 0 117 14 C121 22 112 28 99 28 C97 32 97 35 99 38 C109 40 111 48 101 53 C108 57 106 67 96 69 C91 75 97 82 93 92 C86 110 54 110 26 98','M56 -17 Q74 -36 91 -22','M44 198 C98 226 152 286 176 350','M-66 196 C-150 216 -232 262 -262 372'];
FN.s_first=(b,T)=>{const p=E(b,0,.62);shot(mix(268.6,540,p),mix(898.6,960,p),mix(2.103,1,p)*(1+.05*E(b,.7,2)));
 layer(.7,()=>lay('cafe0',()=>{g.fillStyle=lin(0,-200,0,H,'#3a2c4c','#a8504a','#e88a50','#3a1c2c');g.fillRect(-200,-200,1500,2400);for(let i=0;i<2;i++){const x=-60+i*620;clipTo(()=>g.roundRect(x,90,570,1080,[285,285,0,0]),()=>{g.fillStyle=lin(0,90,0,1170,'#5a4a86','#e07a62','#ffd08a');g.fillRect(x,80,600,1100);city(1170,'#8a4458','rgba(255,232,170,.85)',i+60,120,400)});line(`M${x} 1170 L${x} 375 A285 285 0 0 1 ${x+570} 375 L${x+570} 1170`,'#ffd595',6)}}));
 layer(.8,()=>glow(540,560,1000,'#ffbf70',.45));
 layer(1,()=>{const d=E(b,.85,1.5),s=E(b,1.5,1.72);if(d>0){g.save();g.translate(FR[0],FR[1]);g.scale(FR[2],FR[2]);if(s<1){g.lineCap='round';box(-200,-260,400,520,`rgba(60,20,40,${.4*d})`);g.save();g.lineDashOffset=1840*(1-cl(d*1.6));g.setLineDash([1840]);g.strokeStyle='#ffe9b4';g.lineWidth=6;g.strokeRect(-200,-260,400,520);g.restore();clipTo(()=>g.rect(-200,-260,400,520),()=>at(-10,-10,.78,0,()=>oldLine.forEach((q,i)=>{const k=cl(d*2.2-i*.24);if(k>0){g.save();g.setLineDash([1000]);g.lineDashOffset=1000*(1-k);g.strokeStyle='#ffe9b4';g.lineWidth=6;g.stroke(new Path2D(q));g.restore()}})))}g.restore();if(s>0){g.save();g.globalAlpha=s;framed(...FR,{flat:1});g.restore();glow(FR[0],FR[1],460,'#ffe0a0',.8*Math.sin(s*3.14))}}});
 layer(1,()=>{at(850,870+Math.sin(T*1.4)*4,1.5,0,()=>he({sm:key(b,[.4,.3],[.9,.9]),ly:key(b,[.9,0],[1.2,-3]),wo:0,tilt:key(b,[.2,.02],[.7,.09],[1.3,-.04])+Math.sin(T*4.2)*.018*E(b,.5,.7),bl:blink(b,.6,1.45),under:'#ff9a50',ua:.5,rim:'#ffe0a4',skin:['#1b1226','#4a2438','#a8584a','#f8b078']}),-1);
  at(250,880+Math.sin(T*1.9)*4*E(b,0,.3),1.45,0,()=>old({sm:key(b,[0,1],[.6,.6],[1.3,1]),ly:key(b,[0,0],[1.2,-1]),tilt:-.03*(1-E(b,0,.4))+Math.sin(T*5)*.02*E(b,.2,.5),bl:blink(b,.35,1.1),sw:Math.sin(T*2.6)*.14,rim:'#fff0c8',skin:['#2a1836','#6a3044','#c86a50','#ffc088']}))});
 shade_(1330);motes(T,'#ffdca0',30,21)};

// ---------- 十年后的饭桌（第 4 小节和第 33 小节共用） ----------
const cup=(x,y,s,R)=>at(x,y,s,0,()=>{fill('M-74 -30 L74 -30 Q66 40 26 46 L-26 46 Q-66 40 -74 -30Z',lin(-74,0,74,0,'#e8dcc8','#a08a8a'));g.save();g.scale(1,.26);dot(0,-115,74,'#fff4dc');dot(0,-112,62,'#c88a58');g.restore();line('M-74 -30 Q-66 40 -26 46',R,3)});
function dining(T,L,warm,o={}){layer(.8,()=>{lay('din',()=>{g.translate(-200,-200);g.scale(1.38,1.22);paper('#132a3a','#24464e','#0e1428','rgba(220,190,130,.13)')});if(warm>0){g.save();g.globalAlpha=warm;lay('dinw',()=>{g.translate(-200,-200);g.scale(1.38,1.22);paper('#5a3440','#a85a48','#3a1c2c','rgba(255,220,150,.2)')});g.restore()}glow(540,300,900,'#ffb060',.3+.35*warm)});
 layer(1,()=>{const k=lerpc('#6a80a8','#ffd595',warm);framed(...FR,{in_:o.in_,dim:o.in_?0:.12});glow(FR[0],FR[1]-250,260,'#ffd890',.5)})}
function table(T,warm){box(-600,1262,2300,1400,lin(0,1262,0,1640,lerpc('#4a4058','#a8583e',warm),'#0c0a18'));line('M-600 1264 L1700 1264',lerpc('#8a9cc8','#ffd595',warm),5);const R=lerpc('#8a9cc8','#fff0c4',warm);cup(150,1300,.95,R);cup(515,1322,1.05,R);for(let i=0;i<3;i++)line(`M${485+i*30} 1270 q${18*Math.sin(T*2+i)} -40 0 -90`,'#fff0dc',6,.2)}
const phoneFlat=(x,y,on)=>{if(on>0)glow(x,y-20,430,'#7fd0ff',.7*on);fill(`M${x-92} ${y-14} L${x+62} ${y-14} L${x+92} ${y+26} L${x-88} ${y+26}Z`,lerpc('#1a1830','#c8f0ff',on));line(`M${x-92} ${y-14} L${x+62} ${y-14} L${x+92} ${y+26} L${x-88} ${y+26}Z`,'#0a0a18',7)};
const HE3=[868,888],Z3=1.72;
FN.s_ten=(b,T)=>{const c=E(b,.98,1.3);shot(mix(key(b,[0,540],[.95,440]),700,c),mix(key(b,[0,960],[.95,900]),1025,c),mix(key(b,[0,1],[.95,1.24]),Z3,c));dining(T,1,0);
 const w=E(b,1.2,1.85);layer(1,()=>{at(HE3[0],HE3[1]+Math.sin(T*1.3)*3,1.08,0,()=>he({sm:key(b,[1.12,0],[1.3,.45],[1.6,.1]),ly:4,wo:0,tilt:.2+Math.sin(T*.9)*.006,bl:blink(b,.5,1.55),under:'#7fd0ff',ua:1,rim:'#a8dcff',skin:['#0c0e20','#1e2440','#4a5478','#9ab0d0']}),-1);
  const k=E(b,.3,.95);at(208,930+Math.sin(T*1.8)*4,1.08,0,()=>now({ly:key(b,[0,3],[.3,0]),sm:key(b,[.2,0],[.6,.9],[1.15,.9],[1.4,0]),wo:key(b,[1.15,0],[1.4,1.2]),tilt:key(b,[0,.1],[.35,-.06],[1.2,-.04],[1.6,.16]),bl:blink(b,.25,.9,1.4),sw:Math.sin(T*2.4)*.1,rim:'#ffd595'}));
  bouquet(330,975,BQ.map(q=>[q[0]*.82,q[1]*.72,q[2]*.8,q[3]]),k,w,T);table(T,0);phoneFlat(730,1292,1)});
 shade_(1360);motes(T,'#a8c8f0',18,3)};

// ---------- 同一天，办公室 ----------
FN.s_mate=(b,T)=>{const z=inn(b,1.6,1.99),q=E(z,0,.16),FX=[470,560],p=E(b,.1,.8);const up=E(b,.8,1.0);shot(mix(mix(700,560,p),FX[0],q),mix(mix(1025,945,p),FX[1],q),mix(mix(Z3,1.12,p)*(1+.05*E(b,.8,1.7)),66,z));
 layer(.7,()=>lay('office',()=>{g.fillStyle=lin(0,-200,0,H,'#3a7a90','#8ac0b8','#f0d8a0','#4a4a5a');g.fillRect(-900,-900,2900,3600);for(let i=0;i<4;i++){const x=-90+i*320;g.fillStyle=lin(0,60,0,1150,'#6ab0c8','#c8e4d0','#ffe9b0');g.fillRect(x,40,296,1110);city(1150,'rgba(74,122,140,.55)','rgba(255,250,220,.7)',i+80,200,520);line(`M${x} 40 L${x} 1150`,'#28485a',14)}line('M-200 1150 L1300 1150','#28485a',20);line('M-200 420 L1300 420','#28485a',8)}));
 layer(.85,()=>{glow(300,300,1000,'#fff2c0',.5)});
 layer(1,()=>{const L=up;at(HE3[0],HE3[1]+Math.sin(T*1.3)*3,1.08,0,()=>he({sm:key(b,[.85,.1],[1.1,1]),ly:key(b,[0,4],[.78,4],[.92,-1]),wo:-.3*L,tilt:key(b,[0,.2],[.78,.2],[1.0,-.09],[1.5,-.02]),bl:blink(b,.8,1.4),under:'#7fd0ff',ua:1-L,rim:lerpc('#c8ecff','#fff2c8',L),skin:lerps(['#1c2238','#3c4460','#8a7078','#d8b0a0'],['#241628','#6a3444','#d07a5a','#ffc894'],L)}),-1);
  at(mix(-240,215,out(b,.12,.6)),900+Math.sin(T*1.9)*4,1.1,0,()=>mate({sm:key(b,[.4,.4],[1.1,1]),ly:0,tilt:Math.sin(T*5)*.025-.03,bl:blink(b,.5,1.3),rim:'#fff2c8',skin:['#1c1228','#4a2436','#a85a44','#f0a870']}));
  bouquet(350,945,BQ.map(q=>[q[0]*.95,q[1]*1.02,q[2]*1.15,q[3]]),E(b,.9,1.45),0,T);{const f=E(b,.88,1.12);if(f>0)line(`M350 945 C400 900 ${mix(350,480,f)} ${mix(945,760,f)} ${mix(350,FX[0],f)} ${mix(945,FX[1],f)}`,'#5fae84',11)}flower(...FX,150,spring(b,1.05,6,10),0,0,T*.12);
  box(-600,1262,2300,1400,lin(0,1262,0,1640,'#d8b088','#4a3040'));line('M-600 1264 L1700 1264','#fff0d0',5);phoneFlat(730,1292,1-up)});
 g.save();g.globalAlpha=1-q;shade_(1360);g.restore();motes(T,'#fff4d0',22,13,1-z)};

// ---------- 24 对夫妻 ----------
const PAIRS=[[0,1],[2,3],[4,5],[6,7],[2,1],[4,3],[0,7],[6,5]];
const pair=(k,o={},q={})=>{g.fillStyle=lin(0,-120,0,120,...[['#e8a050','#8a3c38'],['#5aa090','#24404e'],['#c86a5a','#5a2440'],['#8a80c0','#3a2c5a']][k%4]);g.fillRect(-160,-130,320,260);const[a,c]=PAIRS[k%8];at(-74,-6,.42,0,()=>CAST[a]({sm:.8,rim:'#fff0c8',...o}));at(78,-14,.42,0,()=>CAST[c]({sm:.8,rim:'#fff0c8',...q}),-1)};
const landArt=k=>{g.translate(-200,-200);g.scale(2,2);g.translate(180,150);box(-150,-122,300,244,lin(-150,-122,150,122,'#7a4a1e','#ffe0a0','#a86e30','#fff0c4','#7a4a1e'),8);box(-138,-110,276,220,'#4a2814',4);clipTo(()=>g.rect(-132,-104,264,208),()=>pair(k))};
const land=(k,x,y,s)=>g.drawImage(plate('ld'+k%8,()=>landArt(k%8),720,600),x-180*s,y-150*s,360*s,300*s);
const WX=i=>144+(i%4)*264,WY=i=>560+Math.floor(i/4)*0+Math.floor(i/4)*158;
const wallbg=()=>lay('wallbg',()=>{g.translate(-200,-200);g.scale(1.38,1.22);paper('#3a1826','#7a2f38','#1c0f20','rgba(255,200,130,.15)')});
FN.s_wall=(b,T)=>{const p=E(b,-.05,.7),z=inn(b,1.6,1.97),c=9,s0=9;shot(mix(mix(WX(c),540,p),WX(c),E(z,0,.6)),mix(mix(WY(c),960,p),WY(c)+25,E(z,0,.6)),mix(mix(6.2,1,Math.pow(p,.6)),5.33,z));
 layer(.8,()=>{wallbg();glow(540,860,1000,'#ff9a50',.35)});
 layer(1,()=>{for(let i=0;i<24;i++){const d=Math.abs(i%4-1)+Math.abs(Math.floor(i/4)-2),a=i==c?1:spring(b,.2+d*.09,8,14);if(a<=0)continue;const yy=WY(i);land(i,WX(i)+Math.sin(T+i)*1.5,yy,.64*a)}
  const n=Math.round(24*E(b,.2,.75));g.save();g.globalAlpha=E(b,.25,.45)*(1-E(b,1.6,1.8));glow(540,280,480,'#ffb050',.35);const y14=E(b,1.05,1.15);txt(y14>.5?'14.4 年':n+' 对',540,360,190,lin(0,210,0,370,'#fff0c0','#ffb84a'));txt(y14>.5?'平均婚龄':'2011 年发表，都是真实夫妻',540,440,42,'#fff0d8',1,'600',PF);g.restore()});
 g.save();g.globalAlpha=1-z;shade_(1420);g.restore();motes(T,'#ffcf86',20,5,1-z)};

// ---------- 背对背猜意思 ----------
const MEAN=['嫌你回来晚','关心你','起了疑心','猜你有惊喜'];
FN.s_guess=(b,T)=>{const tn=E(b,.02,.34),f=Math.cos(tn*Math.PI),pb=E(b,.98,1.35);shot(540,mix(960,940,pb),mix(mix(1.12,1,E(b,0,.5)),.82,pb));
 layer(.7,()=>{lay('gbg',()=>{g.fillStyle=lin(0,-200,0,H,'#1c3a50','#2c5a66','#4a3a58','#120e20');g.fillRect(-900,-900,2900,3600)});g.fillStyle=lin(0,-200,0,H,'#24405a','#30606a','#4a3a58','#120e20');g.fillRect(-900,-900,2900,3600);dial(540,760,560,T*.06,'#e8c080',.35);glow(540,640,900,'#ffb860',.35)});
 layer(1,()=>{const ap=E(b,.05,.35),hx=mix(315,322,ap),sx=mix(778,766,ap);
  for(const[x,k,q]of[[-10,6,-1],[1096,5,1]])if(pb>0)at(x+(x<540?-300:300)*(1-pb),930+Math.sin(T*1.5+x)*4,.98,0,()=>CAST[k]({wo:key(b,[1.4,0],[1.6,1]),sm:.1,ly:-2,tilt:-.04,bl:blink(b,1.5),rim:'#c8e0f0'}),q);
  const w=Math.abs(f)<.06?.06:f;g.save();g.translate(sx,mix(798,845,ap)+Math.sin(T*1.7)*4*ap);g.scale(-w,1);at(0,0,1.28,0,()=>CAST[3]({ly:key(b,[.4,0],[.6,-3],[.8,2],[1.2,-1]),wo:key(b,[.5,.6],[1.2,0]),sm:key(b,[.4,.1],[1.1,.1],[1.35,1]),tilt:key(b,[.4,0],[.7,-.08],[1.2,.02]),bl:blink(b,.6,1.3),rim:'#ffe0a4'}));g.restore();
  g.save();g.translate(hx,mix(822,830,ap)+Math.sin(T*1.5)*4*ap);g.scale(w,1);at(0,0,1.28,0,()=>CAST[2]({ly:-1,sm:key(b,[.4,.2],[1.3,1]),tilt:Math.sin(T*5)*.02*(1-pb),bl:blink(b,.45,1.2),rim:'#ffe0a4'}));g.restore();
  // 他说的话
  const s=spring(b,.36,8,13);if(s>0)at(330,430,s,-.03,()=>{fill('M-250 -90 Q-250 -116 -222 -116 L222 -116 Q250 -116 250 -90 L250 40 Q250 66 222 66 L-60 66 L-104 124 L-116 66 L-222 66 Q-250 66 -250 40Z','#fff2d8');txt('你干嘛去了？',0,-2,72,'#4a1c2c')});
  // 四种意思
  MEAN.forEach((m,i)=>{const a=E(b,.5+i*.07,.62+i*.07),fl=(1-pb)*(Math.floor((b-.55)*BAR*5)%4==i&&b>.75?1:0);if(a>0)at(i%2?800:280,1190+Math.floor(i/2)*146,a,(i%2?.02:-.02),()=>{g.save();g.globalAlpha=1-.0*pb;box(-236,-60,472,120,fl?'#ffc24a':'#243a54',20);g.beginPath();g.roundRect(-236,-60,472,120,20);g.lineWidth=4;g.strokeStyle='#ffd595';g.stroke();txt(m,0,20,54,fl?'#3a1420':'#fff0d8');g.restore()})});
  // 信心：连向伴侣的线又粗又亮
  if(pb>0){const y=560,k=E(b,1.25,1.6);at(766,500,spring(b,1.3,7,12),0,()=>{glow(0,0,220,'#ffb050',.7);fill('M0 60 C-90 0 -70 -70 -24 -62 C-8 -60 0 -44 0 -36 C0 -44 8 -60 24 -62 C70 -70 90 0 0 60Z',lin(0,-60,0,60,'#ffb080','#e0483e'))});for(const x of[-10,1096])txt('？',x+(x<540?40:-40),610,110,'#a8c8d8',k*.8)}});
 shade_(1440);motes(T,'#ffdca0',18,6)};

// ---------- 天平 ----------
FN.s_scale=(b,T)=>{const a=.24*E(b,-.02,.12)*(1-spring(b,.42,3.2,9))+Math.sin(T*1.2)*.006*(1-E(b,1.6,1.8)),z=inn(b,1.66,1.99),PV=[540,420],AR=300,px=[PV[0]-Math.cos(a)*AR,PV[1]+Math.sin(a)*AR+470],q=E(z,0,.6);shot(mix(540,px[0],q),mix(key(b,[0,930],[2,960]),px[1],q),mix(key(b,[0,1.05],[1,1]),4.4,z));
 layer(.7,()=>{lay('sbg',()=>{g.fillStyle=lin(0,-200,0,H,'#1a1638','#4a2a58','#8a4450','#1a0f22');g.fillRect(-200,-200,1500,2400)});dial(540,420,520,T*.05,'#e8b56a',.3);rays(540,420,200,18,T*.04,'#ffd28a',.06)});
 layer(1,()=>{glow(540,420,700,'#ffb050',.35);line('M540 420 L540 1330',lin(520,0,560,0,'#6a3e1a','#ffe0a0','#6a3e1a'),24);fill('M340 1370 Q360 1310 540 1300 Q720 1310 740 1370Z',lin(340,0,740,0,'#6a3e1a','#ffe0a0','#6a3e1a'));
  at(540,420,1,-a,()=>{fill('M-320 -8 Q-150 -40 0 -44 Q150 -40 320 -8 L320 8 Q150 4 0 24 Q-150 4 -320 8Z',lin(-320,0,320,0,'#8a5624','#ffe6ac','#b87a34','#ffe6ac','#8a5624'))});dot(540,410,34,'#ffe0a0');dot(540,410,20,'#a83c34');
  for(const s of[-1,1]){const x=PV[0]+s*Math.cos(a)*AR,y=PV[1]-s*Math.sin(a)*AR,sw=Math.sin(T*1.3+s)*.012*(1-q);g.save();g.translate(x,y);g.rotate(sw);line('M0 0 L-120 176 M0 0 L120 176','#ffd595',4,.8);framed(0,470,.92,{in_:()=>{g.fillStyle=rad(0,-40,360,[0,s<0?'#ffd48a':'#a8c8d0'],[1,s<0?'#a84a3e':'#2c4a62']);g.fillRect(-210,-270,420,540);at(-10*-s,-10,.8,0,()=>s<0?CAST[3]({sm:key(b,[.4,1],[.9,.2]),wo:key(b,[.4,0],[.9,.8]),bl:blink(b,.7,1.4),rim:'#fff0c8'}):CAST[6]({sm:key(b,[.4,0],[.9,.4]),bl:blink(b,.6,1.2),rim:'#e8f4ff'}),s<0?1:-1)}});txt(s<0?'伴侣':'陌生人',0,850,60,s<0?'#ffd27a':'#c8e4f0',1-E(z,0,.12));g.restore()}
  const t2=E(b,.45,.6),A=1-E(z,0,.12);txt('以为谁更懂我',540,240,84,'#ffb84a',A*(1-t2));txt('实际谁猜得准',540,240,84,'#fff0d8',A*t2);txt('24 对夫妻的小实验，测的是听懂一句话，不是轻视本身',540,318,30,'rgba(255,236,210,.75)',A*E(b,.7,.9),'500',PF)});
 g.save();g.globalAlpha=1-z;shade_(1400);g.restore();motes(T,'#ffcf86',22,5,1-z)};

// ---------- 万家灯火：每扇窗里，都有人望着一幅旧画像 ----------
const WC=[['#ffd48a','#a84a3e'],['#f0a060','#7a3040'],['#e8c080','#6a4a48'],['#ffb878','#8a3c50']];
const winArt=(k,l,q=1)=>{g.translate(-200,-200);g.scale(q,q);g.translate(210,270);const c=WC[k%4];g.fillStyle=rad(0,-40,400,[0,lerpc(c[0],'#3a3a68',l)],[1,lerpc(c[1],'#181838',l)]);g.fillRect(-210,-270,420,540);const m=k%2?PAIRS[k%8]:[...PAIRS[k%8]].reverse();framed(66,-120,.36,{flat:1,in_:()=>{picBg();at(-10,-10,.78,0,()=>CAST[m[0]]({glasses:0,sm:1,coat:YEL,lapel:YEL,rim:'#fff0c8'}))}});at(-66,60,.52,0,()=>CAST[m[1]]({sm:.35,tilt:0,ly:-2,rim:'#ffe0a4'}));at(122,150,.42,0,()=>CAST[m[0]]({sm:0,wo:1,tilt:.12,ly:3,rim:'#8fa8dc',skin:GREY}),-1);if(l)veil('#101034',.5);g.strokeStyle='#e8b870';g.lineWidth=16;g.strokeRect(-202,-262,404,524)};
FN.s_windows=(b,T)=>{const e=out(b,.02,2.2)*E(b,.02,.3),z=6.23*Math.pow(.0403,e),px=-59.6*(1-e),py=66.4*(1-e),hd=z>1.1;shot(540,960+e*120,1);lay('citybg',()=>{g.fillStyle=lin(0,-200,0,H,'#0a1034','#24245c','#6a3460','#e07a54','#2a1530');g.fillRect(-200,-200,1500,2400);for(let i=0;i<120;i++)dot(rnd(i,1)*1400-160,rnd(i,2)*900-160,.8+rnd(i,3)*2.2,'rgba(255,240,210,.7)')});glow(540,1300,1000,'#ff9a50',.35);
 const wv=(b*BAR-.9)*4.2;g.save();g.translate(540,mix(960,860,e));g.scale(z,z);g.translate(-px,-py);
 for(let t=-3;t<=3;t++){const x0=t*2520,top=t==0?-7:[-3,-9,-5,-10,-4,-8][(t+6)%6],w=2210;if(Math.abs(x0*z)>540+w*z)continue;box(x0-w/2,top*660-420,w,30000,lin(0,top*660,0,9000,['#2a2450','#1c1c44'][t&1],'#3a1c38'),30);g.lineWidth=14;g.strokeStyle='rgba(255,200,140,.45)';g.strokeRect(x0-w/2,top*660-420,w,30000);
  for(let i=-2;i<=2;i++)for(let j=top;j<15;j++){const x=x0+i*430,y=j*660,X=540+(x-px)*z,Y=mix(960,860,e)+(y-py)*z;if(X<-300*z||X>W+300*z||Y<-400*z||Y>H+400*z)continue;const r=Math.hypot(x/430,y/660),k=t==0&&i==0&&j==0?1:(i*3+j*5+t*7+800)%8,l=cl((wv-r*.9)/1.2)*(rnd(i+t*9,j)>.24?1:0);g.drawImage(hd?plate('wh'+k,()=>winArt(k,0,4),1680,2160):plate('wn'+k,()=>winArt(k,0),420,540),x-210,y-270,420,540);if(l>0){g.globalAlpha=l;g.drawImage(plate('wd'+k,()=>winArt(k,1),420,540),x-210,y-270);g.globalAlpha=1}}}
 g.restore();shade_(1330);motes(T,'#ffcf86',34,15)};

// ---------- 四句话，四个框 ----------
const LBG=[['#2f6f70','#102a3a'],['#a8563a','#421a28'],['#5a3f8c','#1e1438'],['#7a2436','#1c0a1a']],LAB=[[200,350,.66,-.07,'老样子'],[872,440,.84,.06,'想太多'],[232,1010,.98,.05,'不懂']];
const tinted=c=>()=>{pic();g.save();g.globalCompositeOperation='multiply';g.fillStyle=c;g.fillRect(-210,-270,420,540);g.restore()};
const plaque=(s,y=322,w=250)=>{box(-w/2,y-34,w,68,lin(-w/2,0,w/2,0,'#a86e30','#ffe6ac','#a86e30'),8);txt(s,0,y+17,48,'#3a1418')};
FN.s_labels=(b,T)=>{const l=b-Math.floor(b),hit=Math.exp(-l*9)*(b<4?1:0),D=E(b,2.98,3.2),oldk=E(b,3.4,3.75);shot(540+Math.sin(T*80)*9*hit,960+Math.cos(T*70)*7*hit,1+.03*E(l,.05,1)*(1-D));
 layer(.7,()=>{for(let k=0;k<4;k++){const r=k?2400*out(b,k,k+.4):2400;if(r<=0)continue;g.beginPath();g.arc(540,760,r,0,7);g.fillStyle=rad(540,760,1500,[0,LBG[k][0]],[1,LBG[k][1]]);g.fill()}});
 const s=[1.42,1.3,1.16].reduce((v,q,i)=>i?mix(v,q,E(b,i,i+.25)):q,1.42),hs=mix(s,1.365,D);const me=()=>at(mix(540,522.5,D),mix(key(b,[0,860],[1,880],[2.2,900]),782.5,D)+Math.sin(T*1.7)*4*(1-D),hs,0,()=>now({ly:key(b,[0,0],[.15,-3],[1,-1],[1.15,0],[2.05,3],[3,4]),wo:key(b,[0,.4],[1.1,1.1],[2.2,1.3]),sm:0,tilt:key(b,[0,0],[.12,-.1],[1.1,.02],[2.15,.14],[3.1,.1])+.05*hit,bl:Math.max(blink(b,.08,1.08,2.1,2.6),E(b,3.15,3.3)),sw:.25*Math.sin(T*10)*Math.exp(-l*5),rim:'#ffd595',skin:lerps(WARMS,GREY,E(b,1,3.2)),coat:lerps(TEAL,['#4a5268','#2a2c44','#101222'],E(b,1,3.2))}));
 const small3=()=>LAB.forEach(([x,y,sc,r,t],i)=>{const a=cl((b-i)/.09);if(a>0)at(x,y,sc*mix(1.9,1,a*a),r+Math.sin(T*2+i)*.01,()=>{g.globalAlpha*=a;framed(0,0,1,{in_:tinted(['#c8e8e0','#ffd8b0','#c8b8f0'][i])});plaque(t)})});
 layer(1,()=>{if(D<=0){if(b<2){small3();me()}else{me();small3()}}else{small3();veil('#0c0614',.55*D);const fs=mix(5.2,1.75,D);framed(540,800,fs,{flat:D<.75,in_:()=>{g.save();g.globalAlpha=E(D,.05,.75);picBg();g.globalAlpha*=.75;box(-210,-270,420,540,'#2a1c38');g.restore();g.save();g.scale(1/fs,1/fs);g.translate(-540,-800);me();g.restore();if(oldk>0){g.save();g.globalAlpha=oldk;pic();g.restore()}}});g.save();g.globalAlpha=E(b,3.1,3.25)*(1-E(b,3.8,4));at(540,800,1.75,0,()=>plaque('一直这样',318,290));g.restore()}});
 shade_(1420);motes(T,'#ffcf86',18,41)};

// ---------- 画像不变，她在变 ----------
const AGES=[['#e8907a','#6a2c48'],['#5aa88c','#1c4250'],['#e0954a','#6a2c30'],['#7a98c8','#262a5a']];
FN.s_years=(b,T)=>{const p=E(b,.06,.5),e=E(b,1.68,2.0),i=b<.98?0:b<1.22?1:b<1.46?2:3,t0=[0,.98,1.22,1.46][i],r=i?out(b,t0,t0+.2):1;shot(540,960,1);
 layer(.7,()=>{for(const[k,q]of[[Math.max(0,i-1),1],[i,r]]){g.beginPath();g.arc(840,900,2300*q,0,7);g.fillStyle=rad(840,820,1500,[0,AGES[k][0]],[1,AGES[k][1]]);g.fill()}veil('#1c0a1a',1-p*.95);
  for(let n=0;n<34;n++){const y=((rnd(n,3)+T*(.10+.1*rnd(n,4)))%1)*1900-60,x=rnd(n,5)*1100+Math.sin(T+n)*40;at(x,y,.5+rnd(n,6)*.6,T+n,()=>i==3?dot(0,0,8,'rgba(255,255,255,.7)'):fill('M0 0 C14 -16 36 -14 44 0 C32 10 12 12 0 0Z',al(['#ffd0d0','#c8f0c0','#ffd070'][i],.65*p)))}});
 const V=[{f:old},{f:o=>her({noclip:1,glasses:1,hair:['#7a3a2c','#3a1a20','#1c0e16'],coat:['#5a9ac8','#244a78','#0f1a34'],...o})},{f:o=>now({glasses:1,coat:['#c85a5a','#5a2440','#180e20'],...o})},{f:now}][i];
 layer(1,()=>{glow(850,860,620,'#ffe0b0',.4*p);at(mix(1500,842,out(b,.1,.55)),940+Math.sin(T*1.8)*4,1.62*(1+.05*Math.exp(-(b-t0)*12)*(i>0)),0,()=>V.f({ly:key(b,[.4,0],[.8,-1]),sm:key(b,[.4,.2],[1.2,.8],[1.7,.8],[1.95,0]),wo:key(b,[1.7,0],[1.95,.7]),tilt:-.03+Math.sin(T*1.6)*.015,bl:blink(b,.6,1.0,1.24,1.48),sw:Math.sin(T*2.4)*.14,rim:'#fff0c8'}),-1);
  const wd=Math.max(.07,Math.cos(e*Math.PI/2));framed(mix(mix(540,268,p),540,E(b,1.6,1.98)),mix(mix(800,640,p),760,e),mix(mix(1.75,1.02,p),1.6,e),{w:wd,r:Math.sin(T*1.1)*.006});
  if(p>0&&e<1)at(268,1010,.8,0,()=>{g.globalAlpha*=p*(1-E(b,1.55,1.7));plaque('十年前',0,230)})});
 shade_(1420);motes(T,'#fff0d0',14,9)};

// ---------- 侧面：画像成了一堵墙 ----------
FN.s_behind=(b,T)=>{const w=E(b,1.75,3.6),z=mix(key(b,[0,1],[1.7,1.08]),.62,w);shot(540,mix(960,870,w),z);const h=mix(480,1700,w);
 layer(1,()=>{g.fillStyle=lin(-600,0,540,0,'#5a2030','#b04c3c','#ffb060');g.fillRect(-900,-900,1440,3800);g.fillStyle=lin(540,0,1700,0,'#070a20','#142052','#0c1234');g.fillRect(540,-900,1500,3800);
  for(let i=0;i<9;i++){g.beginPath();g.arc(540,760,240+i*150+((T*40)%150),Math.PI/2,Math.PI*1.5);g.lineWidth=3;g.strokeStyle=`rgba(255,232,170,${.26*(1-i/9)})`;g.stroke()}
  g.save();g.beginPath();g.rect(-900,-900,1440,3800);g.clip();glow(540,760,900,'#ffd890',.75);g.restore();
  for(let i=0;i<40;i++)dot(600+rnd(i,2)*900,-300+rnd(i,3)*1300,1+rnd(i,4)*2.4,`rgba(190,210,255,${.25+.3*Math.sin(T*1.5+i)**2})`);
  at(196,840+Math.sin(T*1.3)*4,1.34,0,()=>he({sm:key(b,[0,.6],[1.2,1]),ly:key(b,[0,-1],[1.5,-3]),tilt:key(b,[0,0],[2,-.06]),bl:blink(b,.6,1.7,2.9),under:'#ffb060',ua:.6,rim:'#fff0c0',skin:['#2a1428','#6a3040','#c86a4c','#ffbe86']}));
  const sp=Math.max(0,Math.sin(T*4.4))*(1-E(b,1.9,2.4));at(884,870+Math.sin(T*1.7)*4,1.3,0,()=>now({ly:key(b,[0,0],[2,0],[2.5,4]),wo:key(b,[0,.7],[2,1.3]),sm:0,tilt:key(b,[0,-.03],[1.8,-.06],[2.6,.2])+sp*.03,bl:Math.max(blink(b,.4,1.3),.0),sw:Math.sin(T*2)*.08,rim:'#9cb4f0',skin:['#0a0c22','#1c2048','#3c4680','#8494cc'],coat:['#2a6078','#1a2c54','#0a0e24']}),-1);
  // 她说的话：花飞过去，撞在画布背面，掉下来
  for(let i=0;i<12;i++){const t0=.06+i*.19,u=(b-t0)*BAR;if(u<0||t0>2.2)continue;const fl=.55,y0=930-(i%4)*46,x=u<fl?mix(742,592+(i%3)*8,u/fl):592+(i%3)*8+Math.min(60,(u-fl)*46),y=u<fl?y0-Math.sin(u/fl*3.14)*70:Math.min(1330+(i%4)*18,y0+(u-fl)**2*620);flower(x,y,30+(i%3)*8,E(u,0,.3),cl((u-fl)/.7),i,u*2)}
  // 画布的侧面
  g.save();g.shadowColor='rgba(2,2,12,.9)';g.shadowBlur=50;g.shadowOffsetX=30;box(519,760-h,42,2*h,'#1a0f18');g.restore();box(519,760-h,16,2*h,lin(519,0,535,0,'#fff0c4','#d89a4c'));box(535,760-h,26,2*h,lin(535,0,561,0,'#6a4430','#241626'));for(let i=0;i<40;i++){const y=760-h+30+i*90;if(y<760+h-10)dot(548,y,4.5,'#a8784a')}if(w<.3){for(const y of[760-h-10,760+h-20])box(513,y,54,30,lin(513,0,567,0,'#fff0c4','#c88a40','#5a3216'),6)}
  g.fillStyle=lin(0,1290,0,1800,'rgba(8,6,18,0)','rgba(8,6,18,.92)','rgba(8,6,18,1)');g.fillRect(-900,1290,2900,2400)});
 FADE=E(b,3.78,3.97)};

// ---------- 夜里，他一个人看那幅画 ----------
const BR=[540,790,2.0],NP=[640,560,.86];
FN.s_night=(b,T)=>{const up=E(b,0,.25),z=inn(b,.62,1.075),q=E(z,0,.6),zz=BR[2]/NP[2];shot(mix(540,NP[0],q),mix(key(b,[0,930],[.7,960]),NP[1]+(960-BR[1])/zz,q),mix(key(b,[0,1.04],[.7,1]),zz,z));
 layer(1,()=>{lay('nroom',()=>{g.fillStyle=lin(0,-200,0,H,'#0e1838','#1c2c58','#241c40','#0c0a18');g.fillRect(-900,-900,2900,3600);for(let i=0;i<9;i++)line(`M${-160+i*170} -200 L${-160+i*170} 1330`,'#0a1230',4,.5);box(-200,1330,1500,900,'#0e0c20');line('M-200 1330 L1300 1330','#5a74b0',4,.6)});
  g.save();g.globalCompositeOperation='screen';for(const x of[0,190]){g.fillStyle=lin(x+380,220,x+520,1000,'rgba(150,190,255,.32)','rgba(120,160,255,.05)');g.beginPath();g.moveTo(x+350,190);g.lineTo(x+520,150);g.lineTo(x+620,1000);g.lineTo(x+450,1040);g.fill()}g.restore();
  glow(NP[0],NP[1],560,'#a8c4ff',.4);framed(...NP,{dim:.3*(1-E(b,.75,1.05)),wire:1});
  at(196,1010+Math.sin(T*1.4)*3,.86,0,()=>he({sm:0,wo:key(b,[.2,0],[.6,.9]),ly:-3,tilt:key(b,[0,.08],[.4,-.14]),bl:blink(b,.2,.5),rim:'#a8c4ff',skin:['#0a0e24','#1a2248','#3e4c80','#90a8dc'],coat:['#4a3450','#241a38','#0c0a1c']}));
  g.fillStyle=lin(0,1290,0,1640,'rgba(8,6,18,0)','rgba(8,6,18,.95)');g.fillRect(-900,1290,2900,900)});motes(T,'#bcd0ff',20,21,1-z);veil('#04040c',1-up)};

// ---------- 刷白旧画像 ----------
const STK=[...Array(7)].map((_,i)=>-228+i*78),bristle=(x,y,r)=>at(x,y,1,r,()=>{line('M0 -90 L0 -520',lin(-20,0,20,0,'#7a3020','#e88a50','#7a3020'),34);box(-36,-130,72,60,lin(-36,0,36,0,'#8a7060','#fff0d0','#8a7060'),6);fill('M-40 -74 L40 -74 C50 -30 34 6 0 26 C-34 6 -50 -30 -40 -74Z',lin(0,-74,0,26,'#4a2a24','#fff2d8'))});
const inBrush=(b,T)=>{pic();const p=cl((b-.16)/.92)*7;g.save();g.lineCap='round';let tip=null;STK.forEach((y,i)=>{const k=cl(p-i);if(k<=0)return;const a=i%2?190:-190,x=mix(a,-a,k);g.strokeStyle=i%2?'#f6e4c2':'#fbecd0';g.lineWidth=92;g.beginPath();g.moveTo(a*1.1,y+8);g.quadraticCurveTo(mix(a,x,.5),y-10,x,y+4);g.stroke();for(let j=0;j<6;j++)line(`M${a*1.1} ${y-30+j*12} L${x} ${y-32+j*12}`,'#d8b88a',1.6,.35);if(k<1)tip=[x,y]});g.restore();
 const ch='你说说看',n=(b-1.42)/.2;[...ch].forEach((c,i)=>{const a=cl(n-i);if(a>0){const X=-141+i*94;clipTo(()=>g.rect(X-48,-90,96,180*a),()=>txt(c,X,34,92,'#a8302c',1,'600','"Kaiti SC","STKaiti","Songti SC"'));if(a<1)tip=[X+20*Math.sin(a*14),-50+90*a]}});return tip};
FN.s_brush=(b,T)=>{shot(540,960,key(b,[0,1],[1.3,1.05],[2.9,1.0]));const w=E(b,.2,1.1);layer(.8,()=>{lay('nroom2',()=>{g.fillStyle='#1a2650';g.fillRect(-900,-900,2900,3600)});g.save();g.globalAlpha=w;wallbg();g.restore();glow(540,760,1100,lerpc('#a8c4ff','#ffc070',w),.5)});
 layer(1,()=>{let t=null;framed(...BR,{in_:()=>{t=inBrush(b,T)}});if(t){const s=b>1.3?.8:1.25;at(BR[0]+t[0]*BR[2],BR[1]+t[1]*BR[2],s,.5+Math.sin(T*18)*.05,()=>bristle(0,0,0))}});shade_(1440);motes(T,'#ffdca0',20,31)};

// ---------- 又一顿晚饭 ----------
const cream=()=>{g.fillStyle='#f8e8ca';g.fillRect(-210,-270,420,540);txt('你说说看',0,34,92,'#a8302c',1,'600','"Kaiti SC","STKaiti","Songti SC"')};
FN.s_dinner=(b,T)=>{const wm=E(b,.55,.95),c1=E(b,.15,.55),c2=E(b,1.55,2.0),z=inn(b,2.66,2.99),q=E(z,0,.2);shot(mix(mix(mix(540,800,c1),330,c2),NB[0],q),mix(mix(mix(960,960,c1),850,c2),NB[1],q),mix(mix(mix(1,1.5,c1),1.3,c2),14,z));
 dining(T,1,wm,{in_:cream});
 layer(1,()=>{const up=E(b,.68,.95);at(HE3[0],HE3[1]+Math.sin(T*1.3)*3,1.08,0,()=>he({sm:key(b,[.9,0],[1.4,.8]),ly:key(b,[0,4],[.66,4],[.85,0]),wo:key(b,[.4,0],[1,.1]),tilt:key(b,[0,.2],[.66,.2],[.95,-.03],[1.5,.05]),bl:blink(b,.7,1.3,2.2),under:up<.5?'#7fd0ff':'#ff9a50',ua:up<.5?1-up*2:up*.6,rim:lerpc('#a8dcff','#ffe0a4',up),skin:lerps(['#0c0e20','#1e2440','#4a5478','#9ab0d0'],['#1b1226','#4a2438','#a8584a','#f8b078'],up)}),-1);
  bouquet(330,975,BQ.map(q=>[q[0]*1.1,q[1]*1.25,q[2]*1.05,q[3]]),E(b,1.95,2.7),0,T);
  at(208,930+Math.sin(T*1.8)*4,1.08,0,()=>now({ly:key(b,[0,4],[1.5,4],[1.8,0],[2.5,0],[2.75,3]),sm:key(b,[1.8,0],[2.3,1]),wo:key(b,[0,.8],[1.7,.8],[1.85,-.5],[2.3,0]),tilt:key(b,[0,.14],[1.5,.14],[1.85,-.07],[2.7,.06]),bl:blink(b,1.62,1.75,2.3),sw:Math.sin(T*2.4)*.12,rim:'#ffe0a4',skin:lerps(GREY,WARMS,E(b,1.2,1.9))}));
  table(T,wm);const pf=E(b,.5,.66);g.save();g.translate(730,1300);g.scale(1,Math.max(.12,Math.abs(Math.cos(pf*Math.PI))));g.translate(-730,-1292);phoneFlat(730,1292,1-E(pf,.3,.55));g.restore();
  // 本子推到桌上
  const k=out(b,2.45,2.72);if(k>0)at(NB[0],NB[1]+260*(1-k),1,0,()=>{box(-65,-78,130,156,'#1c5450',6);box(-58,-78,123,156,lin(-58,0,65,0,'#256a64','#3a9a90'),5);line('M-50 -78 L-50 78','#ffd595',1.6);flower(0,0,29.7,1,0,1)})});
 g.save();g.globalAlpha=1-q;shade_(1380);g.restore();motes(T,'#ffdca0',24,27,1-z)};
const NB=[325,1366];

// ---------- 写了三年的本子 ----------
const KT='"Kaiti SC","STKaiti","Songti SC"';
const pageBase=()=>{box(0,-560,470,1120,lin(0,0,470,0,'#d8b888','#fff4da','#f4e0b8'),6);for(let i=0;i<9;i++)line(`M40 ${-380+i*104} L430 ${-380+i*104}`,'#b08a64',2,.3)};
const PG=[()=>{pageBase();txt('第一年',236,-440,64,'#a8302c',1,'600',KT);txt('想开一家花店',236,-330,52,'#3a2438',1,'600',KT);flower(236,-80,150,1,0,0,.2);line('M236 60 C230 200 250 300 236 400','#4c9a78',14);fill('M236 260 C290 190 380 200 400 250 C350 300 280 300 236 260Z','#4c9a78');txt('先学养花',236,500,46,'#3a2438',1,'600',KT)},
()=>{pageBase();txt('第二年',236,-440,64,'#a8302c',1,'600',KT);['玫瑰  三天换水','绣球  要喝很多水','向日葵  怕闷'].forEach((s,i)=>{txt(s,120,-300+i*190,40,'#3a2438',1,'600',KT,'left');flower(68,-314+i*190,48,1,0,[0,4,1][i])});txt('存款  ✓ ✓ ✓ ✓',236,330,48,'#3a2438',1,'600',KT);txt('周末去花市帮忙',236,450,44,'#3a2438',1,'600',KT)},
()=>{pageBase();txt('第三年',236,-440,64,'#a8302c',1,'600',KT);line('M70 330 L70 -170 L402 -170 L402 330Z M190 330 L190 60 L282 60 L282 330','#3a2438',7);fill('M50 -170 L422 -170 L440 -70 L32 -70Z','#e0604a');for(let i=0;i<4;i++)fill(`M${50+i*96} -170 L${98+i*96} -170 L${92+i*100} -70 L${40+i*100} -70Z`,'#fff0d0');txt('花店',236,-210,60,'#a8302c',1,'600',KT);[[110,280,46,0],[150,230,40,2],[330,270,50,1],[368,220,38,3],[116,190,34,4]].forEach(([x,y,r,c])=>flower(x,y,r,1,0,c));txt('就差开口了',236,470,52,'#3a2438',1,'600',KT)}];
const pageN=i=>g.drawImage(plate('pg'+i,()=>{g.translate(-200,-200);g.scale(2,2);g.translate(20,580);PG[i]()},1020,2320),-20,-580,510,1160);
FN.s_book=(b,T)=>{const op=E(b,.3,.7),pl=E(b,0,.34);shot(mix(562,540,pl),mix(740,key(b,[.3,960],[2.3,930]),pl),mix(3.2,key(b,[.3,1],[2.3,1.07]),pl));layer(.9,()=>{lay('desk2',()=>{g.fillStyle=lin(-200,-200,1300,2100,'#b0603e','#7a3830','#2a1626');g.fillRect(-200,-200,1500,2400);for(let i=0;i<9;i++)line(`M${-160+i*180} -200 L${-160+i*180} 2200`,'#4a2028',5,.5)});glow(200,300,1300,'#ffd080',.55)});
 layer(1,()=>at(540,830,1,-.02,()=>{const xo=mix(-250,0,op);g.translate(xo,0);g.save();g.shadowColor='rgba(20,6,12,.7)';g.shadowBlur=70;g.shadowOffsetY=30;box(-16,-590,510,1180,'#2c7a74',16);g.restore();
  const F=[[1.02,1.3],[1.42,1.7]],fl=F.map(([a,c])=>E(b,a,c));const cur=fl[1]>0?2:fl[0]>0?1:0;
  if(op>=1){box(-494,-590,490,1180,'#2c7a74',16);g.save();g.scale(-1,1);pageBase();g.restore();if(cur>0&&fl[0]>=.5||cur==2){g.save();g.globalAlpha=.9;flower(-236,-160,120,1,0,cur==2?1:0,.3);flower(-300,140,84,1,0,2);flower(-160,260,96,1,0,4);g.restore()}}
  pageN(cur);fl.forEach((f,i)=>{if(f>0&&f<1){const c=Math.cos(f*Math.PI);g.save();g.scale(c,1);g.transform(1,-.12*Math.sin(f*3.14)*Math.sign(c),0,1,0,0);if(c>0)pageN(i);else pageBase();box(0,-560,470,1120,`rgba(60,20,20,${.35*Math.sin(f*3.14)})`);g.restore()}});
  const cc=Math.cos(op*Math.PI);if(op<1){g.save();g.scale(cc,1);g.transform(1,-.1*Math.sin(op*3.14)*Math.sign(cc),0,1,0,0);box(0,-590,494,1180,lin(0,0,494,0,'#1c5450','#3a9a90'),16);if(cc>0){line('M44 -590 L44 590','#ffd595',6);flower(270,-90,130,1,0,1);g.beginPath();g.roundRect(80,-540,380,1080,10);g.lineWidth=4;g.strokeStyle='#ffd595';g.stroke()}else pageBase();g.restore()}}));
 // 本子里的花长出来，盖满画面
 const gr=inn(b,1.86,2.3);if(gr>0)for(let i=0;i<16;i++)flower(540+(rnd(i,81)-.5)*1100,860+(rnd(i,82)-.5)*1700,520*gr*(.7+.5*rnd(i,83)),1,0,i,i+gr);
 shade_(1440);motes(T,'#ffdca0',20,33)};

// ---------- 她从画框里出来 ----------
const RING=[...Array(22)].map((_,i)=>{const a=i/22*6.2832;return[Math.cos(a)*(420+60*rnd(i,1)),Math.sin(a)*(560+70*rnd(i,2)),62+rnd(i,3)*62,i,i*1.7]});
FN.s_end=(b,T)=>{const op=E(b,-.02,.42),hi=E(b,.75,1.0),fz=mix(1.55,4.1,E(b,.45,1.15));shot(540,mix(940,1000,hi),key(b,[0,1.12],[.6,1.02],[3,1]));
 layer(.7,()=>{lay('sun',()=>{g.fillStyle=rad(540,690,1500,[0,'#ffe0a0'],[.35,'#f4a468'],[.75,'#c85a50'],[1,'#5a2440']);g.fillRect(-200,-200,1500,2400)});rays(540,720,300,22,T*.06,'#fff2c8',.2);glow(540,720,1000,'#ffe6b0',.6)});
 layer(1,()=>{RING.forEach(([x,y,r,c,a],i)=>{const k=mix(1,1.12,E(b,.45,1.15));flower(540+x*k+Math.sin(T*1.2+i)*6,740+y*k,r*(1.05+.05*Math.sin(T*2+i)),1,0,c,a+Math.sin(T*.8+i)*.12)});
  framed(540,740,fz,{flat:1,in_:()=>{g.fillStyle='rgba(255,236,190,.25)';g.fillRect(-210,-270,420,540)}});
  at(470,880+Math.sin(T*1.8)*4,mix(1.7,1.95,E(b,.45,1.15)),0,()=>now({ly:key(b,[.2,0],[.7,-2],[1.8,0]),sm:1,wo:-.2,tilt:key(b,[0,.05],[.6,-.09],[1.6,-.03])+Math.sin(T*1.4)*.01,bl:blink(b,.3,1.5,2.3),sw:.13*Math.sin(T*2.2),rim:'#fff6d4',skin:['#4a1f38','#a8544a','#f09a68','#ffd8a8'],coat:['#5fc8b0','#2c7a7a','#143040']}))});
 if(op<1)for(let i=0;i<16;i++){const s=1-op,x=540+(rnd(i,81)-.5)*1100,y=860+(rnd(i,82)-.5)*1700;const an=Math.atan2(y-860,x-540);flower(x+Math.cos(an)*1900*op,y+Math.sin(an)*2300*op,520*(.7+.5*rnd(i,83)),1,0,i,i+1+op)}
 shade_(1420,'40,14,24');motes(T,'#fff4d0',46,12);
 const a=E(b,.72,.92),st=out(b,1.42,1.6),n=spring(b,1.65,7,13);if(a>0){g.save();g.globalAlpha=a;g.fillStyle=lin(0,1020,0,H,'rgba(50,14,26,0)','rgba(44,12,24,.92)','rgba(30,8,20,.97)');g.fillRect(-100,1020,1300,1100);const y=mix(1440,1290,cl(n)),q=mix(1,.6,cl(n));g.save();g.translate(540,y);g.scale(q,q);txt('我太了解你了',0,0,150,'#fff4e0',mix(1,.6,cl(n)));if(st>0)line(`M-470 -46 L${-470+940*st} -60`,'#ff4a30',17);g.restore();if(n>0){g.save();g.translate(540,1510);const s=mix(.7,1,n);g.scale(s,s);g.shadowColor='rgba(255,170,60,.8)';g.shadowBlur=40;txt('你说说看',0,0,196,lin(0,-150,0,10,'#fff2c0','#ffb838'),cl(n*1.4));g.restore()}txt('你有多久，没认真问过他了？',540,1640,50,'#fff0d8',E(b,1.0,1.25));g.restore()}FADE=E(b,2.42,2.67)};

// ---------- 转场 ----------
TR.push([2,.05,.03,dissolve],
 [4,.08,.34,(p,prev,next)=>{prev();const r=1500*E(p,.1,1)**1.4;clipTo(()=>g.arc(540,400,r,0,7),next);g.beginPath();g.arc(540,400,r,0,7);g.lineWidth=10*(1-p);g.strokeStyle='#ffe6ac';g.stroke()}], // 画像不动，屋子换成十年后
 [6,.05,.16,(p,prev,next)=>{prev();const x=mix(-400,1500,E(p,0,1));clipTo(()=>{g.moveTo(-10,-10);g.lineTo(x+200,-10);g.lineTo(x-200,1930);g.lineTo(-10,1930)},next);line(`M${x+200} -10 L${x-200} 1930`,'#fff2c0',12*(1-p)+2,.8)}], // 他不动，夜里换成白天
 [8,.02,.08,dissolve],[11,.12,.06,(p,prev,next)=>{prev();const k=p*p,w=mix(40,760,k),h=mix(60,1300,k),x=540-w,y=960-h;clipTo(()=>g.rect(x,y,2*w,2*h),next);g.lineWidth=mix(6,34,k);g.strokeStyle=lin(x,y,x+2*w,y+2*h,'#8a5624','#ffe6ac','#b87a34','#fff0c4');g.strokeRect(x,y,2*w,2*h)}],[13,.03,.08,dissolve],[15,.13,.09,(p,prev,next)=>{prev();const k=mix(1,34,p*p*p),H_='M0 60 C-90 0 -70 -70 -24 -62 C-8 -60 0 -44 0 -36 C0 -44 8 -60 24 -62 C70 -70 90 0 0 60Z',X=mix(725,540,p*p),Y=mix(599,900,p*p),M=new DOMMatrix([k*.82,0,0,k*.82,X,Y]),P=new Path2D();P.addPath(new Path2D(H_),M);g.save();g.clip(P);next();g.restore();g.setTransform(1,0,0,1,0,0);g.fillStyle=al('#f0705a',1-E(p,.25,.7));g.fill(P);g.lineWidth=5+k*.5;g.strokeStyle='#ffd0a0';g.stroke(P)}],[17,.01,.03,dissolve],[19,.2,.08,viaGrow(540,860,30)],[23,.02,.05,dissolve],[25,.03,.17,(p,prev,next)=>{prev();const w=1100*E(p,0,1)**1.3;clipTo(()=>g.rect(540-w,0,2*w,H),next)}],[30.1,.02,.05,dissolve],
 [33,.08,.26,(p,prev,next)=>{prev();g.setTransform(1,0,0,1,0,0);if(p<.24){box(140,270,800,1040,al('#f8e8ca',E(p,0,.22)));return}const k=E(p,.24,1),x=mix(140,-60,k),y=mix(270,-120,k);clipTo(()=>g.rect(mix(140,-60,k),mix(270,-120,k),mix(800,1200,k),mix(1040,2160,k)),()=>{next();g.setTransform(1,0,0,1,0,0);veil('#f8e8ca',1-E(p,.24,.6))})}], // 刷白的画布变成一扇窗
 [36,.02,.08,dissolve],[38.3,.01,.01,dissolve]);

function cover(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.save();FN.s_behind(1.25,30);g.restore();FADE=0;g.setTransform(1,0,0,1,0,0);g.fillStyle=lin(0,1180,0,H,'rgba(8,6,18,0)','rgba(8,6,18,.94)','rgba(8,6,18,1)');g.fillRect(0,1180,W,740);g.save();g.shadowColor='rgba(4,4,12,1)';g.shadowBlur=40;for(let i=0;i<2;i++){txt('我太了解你了',540,1500,164,'#fff4e0');txt('为什么越亲近的人，越容易看轻你',540,1616,62,'#ffc04e')}g.restore()}
