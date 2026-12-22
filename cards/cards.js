// 主题牌：深色漆面、烫金线刻。TOPICS 每项 = [中文名, 英文名, 罗马数字, 底色, 画法]。坐标 440×720，中心为原点
const gold=(c,x0=-200,y0=-340,x1=200,y1=340)=>lin(c,x0,y0,x1,y1,'#8a6228','#f3dc9c','#bd8b3f','#fff0c2','#a87a35','#ecd08a','#80591f');
const CW=440,CH=720;
const gl_=(c,p,w)=>{ln(c,p,w,gold(c))},ge=(c,x,y,rx,ry,w,f)=>{el(c,x,y,rx,ry,f);c.lineWidth=w;c.strokeStyle=gold(c);c.stroke()};
const star=(c,x,y,r,k=.16,n=4)=>{c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r*k:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=gold(c);c.fill()};
// 闭合图形：填色 + 排线阴影 + 金边
function eng(c,path,f,w=3,ang=.8,gap=7,al=.35){c.beginPath();path(c);c.fillStyle=f;c.fill();if(gap){c.save();c.clip();c.rotate(ang);c.globalAlpha=al;for(let i=-60;i<60;i++)ln(c,[[-420,i*gap],[420,i*gap]],1,'#f0d595');c.restore()}c.beginPath();path(c);c.lineWidth=w;c.lineJoin='round';c.strokeStyle=gold(c);c.stroke()}
const poly=(...p)=>c=>{p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()};
function gEye(c,x,y,w,lx=0){c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y-w*.95,x+w,y);c.quadraticCurveTo(x,y+w*.8,x-w,y);c.fillStyle='#0c0d1e';c.fill();c.lineWidth=2;c.strokeStyle=gold(c);c.stroke();ge(c,x+lx*w*.3,y-1,w*.33,w*.33,1.6,'#e6c57c');el(c,x+lx*w*.3,y-1,w*.14,w*.14,'#0c0d1e');for(let i=-2;i<=2;i++)ln(c,[[x+i*w*.28,y-w*.62],[x+i*w*.38,y-w*.86]],1.4,gold(c))}
const sil=(c,x,y,s,f)=>{c.beginPath();c.moveTo(x-s*.2,y);c.bezierCurveTo(x-s*.24,y-s*.5,x-s*.2,y-s*.72,x-s*.06,y-s*.76);c.lineTo(x+s*.06,y-s*.76);c.bezierCurveTo(x+s*.2,y-s*.72,x+s*.24,y-s*.5,x+s*.2,y);c.closePath();c.fillStyle=f;c.fill();c.lineWidth=2;c.strokeStyle=gold(c);c.stroke();ge(c,x,y-s*.88,s*.1,s*.12,2,f)};
const waves=(c,y0,n,cols)=>{for(let j=0;j<n;j++)for(let i=-6;i<=6;i++){const x=i*50+(j&1)*25,y=y0+j*18;for(const[r,w]of[[25,2],[17,1.4],[9,1.2]]){c.beginPath();c.arc(x,y,r,Math.PI,0);if(r==25){c.fillStyle=cols[j%cols.length];c.fill()}c.lineWidth=w;c.strokeStyle=gold(c);c.stroke()}}};
const TOPICS=[
['聚光灯效应','SPOTLIGHT  EFFECT','I','#10183c',c=>{
 for(const s of[-1,1])for(const[x,y,w]of[[128,-128,19],[150,-62,15],[118,-84,12],[164,-4,17],[146,48,12]])gEye(c,s*x,y,w,-s);
 c.beginPath();c.moveTo(-17,-196);c.lineTo(17,-196);c.lineTo(118,128);c.lineTo(-118,128);c.closePath();c.fillStyle=lin(c,0,-196,0,128,'rgba(255,240,196,.95)','rgba(244,206,128,.4)','rgba(240,196,110,.16)');c.fill();
 for(let i=-6;i<=6;i++)ln(c,[[i*2.6,-190],[i*19,122]],.9,'rgba(255,236,186,.55)');
 for(let i=0;i<4;i++)ge(c,0,130,118-i*24,27-i*5.6,i?1.2:3,i?null:'#d9ac5c');
 person(c,{...HER,x:0,y:134,s:.178,hands:[[-30,-640],[66,-632]],bend:[-1,1],front:[1,1],worry:1,lk:.3,mouth:-.5});
 eng(c,poly([-24,-222],[24,-222],[34,-190],[-34,-190]),'#6d4a1d',2.5,0,5);gl_(c,[[0,-250],[0,-222]],4);ge(c,0,-228,8,8,2.5,'#c8452f')}],
['鸟笼效应','BIRDCAGE  EFFECT','II','#0d2f2c',c=>{
 const top=-150;for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(0,top);c.bezierCurveTo(i*27,top+4,i*25,-60,i*23,112);c.lineWidth=Math.abs(i)==5?4:2;c.strokeStyle=gold(c);c.stroke()}
 for(const[y,r]of[[-72,104],[20,115]])ge(c,0,y,r,12,2);ge(c,0,114,122,20,3,'#174a45');ge(c,0,124,132,22,3,null);ge(c,0,top-12,12,12,3,null);gl_(c,[[0,-250],[0,top-24]],2.5);star(c,0,-196,15);
 gl_(c,[[-58,52],[58,52]],3);c.save();c.translate(4,22);blob(c,[[-34,10],[-22,-20],[8,-30],[30,-18],[28,12],[4,28]],'#c8452f');ge(c,26,-24,15,15,1.6,'#d9583e');el(c,30,-27,2.6,2.6,'#fff0c2');eng(c,poly([40,-26],[54,-21],[40,-17]),'#e6c57c',1.2,0,0);eng(c,poly([-28,4],[-74,40],[-62,46],[-14,20]),'#8f2f26',1.8,.6,5);c.beginPath();c.moveTo(-14,-6);c.quadraticCurveTo(8,18,20,-4);c.lineWidth=2;c.strokeStyle=gold(c);c.stroke();c.restore();
 for(const s of[-1,1]){star(c,s*156,-120,12);star(c,s*166,-30,7);star(c,s*150,60,9)}}],
['旁观者效应','BYSTANDER  EFFECT','III','#2b1638',c=>{
 for(let i=0;i<30;i++){const a=i/30*6.283;gl_(c,[[Math.cos(a)*52,-128+Math.sin(a)*52],[Math.cos(a)*(i%2?74:92),-128+Math.sin(a)*(i%2?74:92)]],1.5)}gEye(c,0,-128,44);
 for(const[x,y,s]of[[-140,84,170],[140,84,170],[-92,70,160],[92,70,160],[-46,60,150],[46,60,150],[0,56,146]])sil(c,x,y,s,lin(c,0,y-s,0,y,'#7a4a86','#44265a','#1c0e2a'));
 ge(c,0,118,132,24,2.5,'#1d0f28');c.save();c.translate(0,112);c.rotate(1.5);person(c,{...HER,x:0,y:52,s:.1,eye:0});c.restore()}],
['煤气灯效应','GASLIGHTING','IV','#33200f',c=>{
 for(let i=0;i<36;i++){const a=i/36*6.283,r=i%3?104:142;gl_(c,[[Math.cos(a)*88,-70+Math.sin(a)*88],[Math.cos(a)*r,-70+Math.sin(a)*r]],i%3?1.1:2)}
 glow(c,0,-70,130,'#ffb24d',.65);eng(c,poly([-34,-10],[-52,-116],[52,-116],[34,-10]),'rgba(255,214,130,.2)',3,.8,0);gl_(c,[[-13,-10],[-20,-116]],1.6);gl_(c,[[13,-10],[20,-116]],1.6);eng(c,c=>{c.moveTo(-62,-116);c.quadraticCurveTo(0,-186,62,-116);c.closePath()},'#5d3c17',3,0,6);star(c,0,-184,20);
 blob(c,[[0,-104],[20,-58],[14,-22],[-14,-22],[-20,-58]],'#ff9a3c');blob(c,[[0,-78],[10,-46],[6,-24],[-6,-24],[-10,-46]],'#fff3c8');
 gl_(c,[[0,-6],[0,140]],9);for(const y of[4,44,110])ge(c,0,y,14,6,2.5,'#5d3c17');for(const s of[-1,1]){c.beginPath();c.moveTo(0,40);c.bezierCurveTo(s*52,40,s*52,-2,s*28,4);c.bezierCurveTo(s*14,10,s*24,26,s*32,18);c.lineWidth=3;c.strokeStyle=gold(c);c.stroke();sil(c,s*118,140,112,s<0?'#5b2c1c':'#22140a')}ge(c,0,142,46,11,3,'#5d3c17')}],
['沉没成本','SUNK  COST','V','#0b2740',c=>{
 eng(c,c=>{c.arc(84,-140,38,-1.9,1.35);c.bezierCurveTo(118,-128,112,-172,72,-176);c.closePath()},'#e6c57c',2,.8,6);for(const[x,y,r]of[[-130,-170,11],[-60,-206,7],[-150,-90,7],[150,-70,9],[10,-190,6]])star(c,x,y,r);
 c.save();c.translate(-8,44);c.rotate(-.42);eng(c,c=>{c.moveTo(-104,0);c.quadraticCurveTo(0,20,112,-14);c.quadraticCurveTo(92,54,40,62);c.lineTo(-60,58);c.closePath()},'#7a2a20',3,.2,7);gl_(c,[[0,6],[0,-172]],4.5);gl_(c,[[-54,4],[-54,-120]],3.5);for(const[x,y,w,h]of[[0,-160,66,58],[0,-96,82,76],[-54,-112,44,46],[-54,-60,52,46]])eng(c,c=>{c.moveTo(x-w*.5,y);c.lineTo(x+w*.5,y);c.quadraticCurveTo(x+w*.86,y+h*.5,x+w*.5,y+h);c.lineTo(x-w*.5,y+h);c.quadraticCurveTo(x-w*.12,y+h*.5,x-w*.5,y);c.closePath()},'#efe2c4',2,0,0);c.restore();
 waves(c,96,5,['#0f3a5c','#0c3050','#0a2843'])}],
['峰终定律','PEAK - END  RULE','VI','#3a1420',c=>{
 for(let i=0;i<28;i++){const a=Math.PI+i/27*Math.PI;gl_(c,[[Math.cos(a)*48,-126+Math.sin(a)*48],[Math.cos(a)*(i%2?68:88),-126+Math.sin(a)*(i%2?68:88)]],1.6)}ge(c,0,-126,38,38,3,'#c8452f');
 eng(c,poly([-180,140],[-96,10],[-60,50],[0,-112],[54,20],[84,-12],[180,140]),'#5a2130',3,1.1,8);eng(c,poly([0,-112],[25,-50],[10,-60],[0,-40],[-12,-62],[-22,-52]),'#f3e6c8',1.8,0,0);
 for(let i=0;i<5;i++){c.beginPath();c.moveTo(-180,112-i*4+i*12);c.bezierCurveTo(-80,60+i*16,40,150+i*4,180,88+i*12);c.lineWidth=1.6;c.strokeStyle=gold(c);c.stroke()}ge(c,146,70,15,15,2.5,'#e6c57c');gl_(c,[[0,-112],[0,-150]],2.5);eng(c,poly([0,-152],[28,-143],[0,-134]),'#e6c57c',1.4,0,0)}],
['蔡格尼克效应','ZEIGARNIK  EFFECT','VII','#1b2c1a',c=>{
 const y=-40;c.beginPath();c.arc(0,y,124,-.95,4.1);c.lineWidth=20;c.strokeStyle=gold(c);c.stroke();c.beginPath();c.arc(0,y,124,-.95,4.1);c.lineWidth=13;c.strokeStyle='#22381f';c.stroke();for(let i=0;i<44;i++){const a=-.92+i/43*4.98;gl_(c,[[Math.cos(a)*118,y+Math.sin(a)*118],[Math.cos(a+.05)*130,y+Math.sin(a+.05)*130]],1.4)}for(let i=0;i<7;i++){const a=4.24+i*.16;el(c,Math.cos(a)*124,y+Math.sin(a)*124,3.2,3.2,gold(c))}
 for(let i=0;i<60;i++){const a=i/60*6.283,r=i%5?94:86;gl_(c,[[Math.cos(a)*r,y+Math.sin(a)*r],[Math.cos(a)*99,y+Math.sin(a)*99]],i%5?1.1:2.4)}ge(c,0,y,64,64,1.5,null);for(let i=0;i<12;i++){c.save();c.translate(0,y);c.rotate(i/12*6.283);c.beginPath();c.ellipse(0,-34,9,28,0,0,7);c.lineWidth=1.3;c.strokeStyle=gold(c);c.stroke();c.restore()}
 eng(c,poly([0,y+12],[-6,y],[0,y-84],[6,y]),'#c8452f',1.6,0,0);c.save();c.translate(0,y);c.rotate(1.9);eng(c,poly([0,10],[-6,0],[0,-58],[6,0]),'#e6c57c',1.6,0,0);c.restore();ge(c,0,y,8,8,2,'#1b2c1a')}],
['登门槛效应','FOOT  IN  THE  DOOR','VIII','#171f3d',c=>{
 c.beginPath();c.moveTo(-30,96);c.lineTo(40,96);c.lineTo(150,150);c.lineTo(-90,150);c.closePath();c.fillStyle=lin(c,0,90,0,150,'#f6d68e','rgba(246,214,142,0)');c.fill();
 const ar=(w,t)=>c=>{c.moveTo(-w,96);c.lineTo(-w,t+w);c.arc(0,t+w,w,Math.PI,0);c.lineTo(w,96);c.closePath()};eng(c,ar(100,-196),'#26315c',3,0,9);c.beginPath();ar(78,-172)(c);c.fillStyle=lin(c,0,-172,0,96,'#fff4d0','#efbd63');c.fill();c.lineWidth=2.5;c.strokeStyle=gold(c);c.stroke();for(let i=0;i<15;i++){const a=Math.PI+i/14*Math.PI;gl_(c,[[Math.cos(a)*80,-94+Math.sin(a)*80],[Math.cos(a)*98,-96+Math.sin(a)*98]],1.4)}
 eng(c,poly([-78,96],[-78,-94],[-52,-146],[6,-128],[6,118]),'#5a2a22',3,1.57,8);for(const y of[-86,14])eng(c,poly([-62,y],[-8,y+8],[-8,y+76],[-62,y+66]),'#74382b',2,0,0);ge(c,-6,8,4.5,4.5,2,'#f3dc9c');
 person(c,{...HER,x:46,y:122,s:.15,back:1,walk:.1,lk:0});for(let i=0;i<3;i++)rr(c,-116-i*14,122+i*12,232+i*28,9,2,gold(c))}],
['亲密沟通偏差','CLOSENESS  BIAS','IX','#3a1a22',c=>{
 for(let i=0;i<40;i++){const a=i/40*6.283;gl_(c,[[Math.cos(a)*150,-50+Math.sin(a)*150],[Math.cos(a)*(i%2?172:196),-50+Math.sin(a)*(i%2?172:196)]],1.4)}
 sil(c,112,150,250,'#1a0e1c');
 eng(c,poly([-104,-186],[76,-186],[76,66],[-104,66]),'#7a5220',4,.8,6);ge(c,-14,-196,16,10,2.5,'#c8452f');gl_(c,[[-14,-206],[-14,-250]],2.5);
 eng(c,poly([-82,-164],[54,-164],[54,44],[-82,44]),'#7c3a2c',2.5,0,0);c.save();c.beginPath();c.rect(-82,-164,136,208);c.clip();glow(c,-14,-70,110,'#ffcf80',.5);
 c.beginPath();c.moveTo(-60,60);c.bezierCurveTo(-58,6,-34,2,-26,-8);c.lineTo(-26,-24);c.bezierCurveTo(-58,-40,-56,-116,-8,-116);c.bezierCurveTo(20,-116,28,-96,26,-78);c.lineTo(36,-58);c.lineTo(27,-54);c.lineTo(27,-36);c.bezierCurveTo(24,-24,12,-26,4,-24);c.lineTo(4,-8);c.bezierCurveTo(14,2,34,6,38,60);c.closePath();c.fillStyle='#e6c57c';c.fill();c.lineWidth=2;c.strokeStyle='#4a2018';c.stroke();
 c.beginPath();c.moveTo(-26,4);c.bezierCurveTo(-64,-10,-62,-122,-8,-122);c.bezierCurveTo(22,-122,30,-104,26,-90);c.bezierCurveTo(4,-88,-6,-70,-8,-40);c.bezierCurveTo(-10,-14,-12,0,-26,4);c.fillStyle='#3a1420';c.fill();c.restore();
 for(const[x,y]of[[-104,-186],[76,-186],[76,66],[-104,66]])ge(c,x,y,9,9,2.2,'#c8452f');sil(c,-134,160,120,'#24121c');star(c,150,-190,11);star(c,-160,-120,8)}],
['事后诸葛亮','HINDSIGHT  BIAS','X','#0e2f38',c=>{
 for(let i=0;i<48;i++){const a=i/48*6.283,r=i%4?172:190;gl_(c,[[Math.cos(a)*158,-30+Math.sin(a)*158],[Math.cos(a)*r,-30+Math.sin(a)*r]],i%4?1:2)}ge(c,0,-30,158,158,1.4,null);
 for(const i of[-4,4,-3,3,-2,2,-1,1,0]){c.save();c.translate(0,86);c.rotate(i*.235);const L=232-Math.abs(i)*9;eng(c,c=>{c.moveTo(0,-34);c.bezierCurveTo(-34,-90,-36,-L+50,-7,-L);c.quadraticCurveTo(0,-L-12,7,-L);c.bezierCurveTo(36,-L+50,34,-90,0,-34);c.closePath()},i%2?'#efe2c4':'#d9c79c',2,1.1,7,.22);gl_(c,[[0,-34],[0,-L+16]],2);el(c,0,-L+40,9,15,'#0e2f38');ge(c,0,-L+40,5,9,1.4,'#c8452f');c.restore()}
 eng(c,c=>{c.moveTo(-44,62);c.quadraticCurveTo(0,18,44,62);c.quadraticCurveTo(26,102,0,108);c.quadraticCurveTo(-26,102,-44,62);c.closePath()},'#7a2a20',3,0,6);star(c,0,68,17,.3);eng(c,poly([-8,104],[8,104],[6,158],[-6,158]),'#6d4a1d',2.5,0,0);ge(c,0,162,9,7,2.2,'#c8452f');
 for(const s of[-1,1]){star(c,s*150,116,11);c.beginPath();c.moveTo(s*4,168);c.bezierCurveTo(s*30,176,s*60,150,s*96,160);c.lineWidth=2;c.strokeStyle=gold(c);c.stroke()}}],
['曼德拉效应','MANDELA  EFFECT','XI','#4a1f3c',c=>{
 for(let i=0;i<36;i++){const a=i/36*6.283;gl_(c,[[Math.cos(a)*176,-36+Math.sin(a)*176],[Math.cos(a)*(i%3?188:204),-36+Math.sin(a)*(i%3?188:204)]],i%3?1:2.4)}
 eng(c,c=>c.roundRect(-150,-190,300,290,10),'#c98f45',3,.6,4,.2);eng(c,c=>c.roundRect(-128,-168,256,246,4),'#20305e',2,1,6,.12);
 c.save();c.beginPath();c.roundRect(-128,-168,256,246,4);c.clip();for(const[x,y]of[[-90,-130],[-40,-150],[-104,-80],[60,-140],[100,-100]])star(c,x,y,7,.35);eng(c,c=>c.arc(-34,-70,44,0,7),'#f2dfae',2.4,0,5);eng(c,c=>{c.moveTo(-140,40);c.quadraticCurveTo(-70,-30,0,30);c.quadraticCurveTo(70,-20,140,24);c.lineTo(140,90);c.lineTo(-140,90);c.closePath()},'#3f7a68',2.4,1,6,.2);
 c.beginPath();c.moveTo(20,-180);for(const p of[[52,-120],[18,-70],[60,-20],[26,30],[56,90],[140,90],[140,-180]])c.lineTo(...p);c.closePath();c.fillStyle='#efe2c4';c.fill();c.setLineDash([9,7]);c.lineWidth=2.4;c.strokeStyle='#8a5a30';c.beginPath();c.moveTo(30,24);c.quadraticCurveTo(80,-14,140,24);c.stroke();c.beginPath();c.arc(96,-96,20,0,7);c.stroke();c.setLineDash([]);c.restore();
 c.save();c.translate(36,18);c.rotate(.62);eng(c,poly([-9,-60],[9,-60],[5,-262],[-5,-262]),'#8a2f28',2.4,0,0);eng(c,c=>c.roundRect(-13,-84,26,30,3),'#e9d2a0',2.2,0,4);eng(c,c=>{c.moveTo(-13,-56);c.bezierCurveTo(-24,-30,-10,-14,0,6);c.bezierCurveTo(10,-14,24,-30,13,-56);c.closePath()},'#e0603c',2.4,.8,4,.3);c.restore();
 for(const s of[-1,1])star(c,s*150,132,10);ge(c,0,138,46,7,1.6,null);ge(c,0,138,5,5,2,'#c8452f')}],
['可爱侵犯','CUTE  AGGRESSION','XII','#5a1830',c=>{
 for(let i=0;i<40;i++){const a=i/40*6.283,r=i%2?206:190;gl_(c,[[Math.cos(a)*172,-40+Math.sin(a)*172],[Math.cos(a)*r,-40+Math.sin(a)*r]],i%2?2.2:1)}
 for(const s of[-1,1]){eng(c,poly([s*44,-128],[s*132,-226],[s*146,-92]),'#e05878',3,.6,5,.25);eng(c,poly([s*78,-134],[s*122,-186],[s*128,-110]),'#ffd0c0',2,0,0)}
 eng(c,c=>{c.moveTo(0,-96);c.bezierCurveTo(-42,-176,-164,-158,-160,-50);c.bezierCurveTo(-154,36,-66,84,0,140);c.bezierCurveTo(66,84,154,36,160,-50);c.bezierCurveTo(164,-158,42,-176,0,-96);c.closePath()},'#e0486c',3.4,1,6,.28);
 for(const s of[-1,1]){c.beginPath();c.arc(s*72,-66,24,Math.PI*1.1,Math.PI*1.9);c.lineWidth=6;c.lineCap='round';c.strokeStyle='#3a0c1e';c.stroke();for(const q of[-1,0,1]){c.beginPath();c.moveTo(s*72+q*17,-88+Math.abs(q)*5);c.lineTo(s*72+q*24,-100+Math.abs(q)*8);c.lineWidth=3.4;c.stroke()}}
 eng(c,c=>{c.moveTo(-88,-26);c.quadraticCurveTo(0,-6,88,-26);c.quadraticCurveTo(74,64,0,68);c.quadraticCurveTo(-74,64,-88,-26);c.closePath()},'#3a0c1e',2.6,0,0);
 for(let i=0;i<6;i++){const x=-60+i*24,t=i==1||i==4;eng(c,poly([x-12,-20+3*(3-Math.abs(i-2.5))],[x+12,-20+3*(3-Math.abs(i-2.5))],[x+(t?0:8),t?26:6],[x-(t?0:8),t?26:6]),'#fff2dc',1.6,0,0)}
 for(let i=0;i<4;i++){const x=-36+i*24;eng(c,poly([x-10,56],[x+10,56],[x+6,36],[x-6,36]),'#fff2dc',1.6,0,0)}
 for(const s of[-1,1])star(c,s*150,128,10);gl_(c,[[0,140],[-8,152],[8,164],[0,176]],2.4)}],
['嗅觉自检','SELF  SNIFFING','XIII','#46480f',c=>{
 for(let i=0;i<44;i++){const a=i/44*6.283,r=i%2?116:104;gl_(c,[[Math.cos(a)*94,-116+Math.sin(a)*94],[Math.cos(a)*r,-116+Math.sin(a)*r]],i%2?2:1)}
 eng(c,c=>{c.arc(0,-116,92,0,7)},'#e8c878',3.4,0,0);eng(c,c=>{c.arc(0,-116,78,0,7)},'#1c3430',2.4,.8,6,.3);
 // 镜子里的鼻子
 eng(c,c=>{c.moveTo(-10,-193);c.bezierCurveTo(-14,-130,-26,-116,-40,-98);c.bezierCurveTo(-54,-76,-30,-64,-18,-72);c.bezierCurveTo(-8,-62,8,-62,18,-72);c.bezierCurveTo(30,-64,54,-76,40,-98);c.bezierCurveTo(26,-116,14,-130,10,-193)},'#e8a070',2.8,0,0);for(const s of[-1,1])el(c,s*18,-82,7,4.4,'#5a2418');
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*30,-128);c.quadraticCurveTo(s*44,-140,s*60,-128);c.lineWidth=4;c.lineCap='round';c.strokeStyle='#f0d090';c.stroke()}
 // 气味
 for(const[x,h]of[[-96,-30],[-62,-10],[96,-30],[62,-10]]){c.beginPath();c.moveTo(x*.5,60);c.bezierCurveTo(x*1.5,40,x*.7,18,x*1.3,h);c.lineWidth=5;c.lineCap='round';c.strokeStyle=gold(c);c.stroke();ge(c,x*1.3,h-6,6,6,1.6,'#c8d058')}
 // 条纹袜子
 const sock=c=>{c.moveTo(-34,10);c.lineTo(36,10);c.bezierCurveTo(38,52,40,70,58,88);c.bezierCurveTo(96,104,122,118,112,146);c.bezierCurveTo(104,168,40,168,2,160);c.bezierCurveTo(-34,152,-42,120,-38,88);c.closePath()};eng(c,sock,'#f2e4bc',3.2,0,0);c.save();c.beginPath();sock(c);c.clip();for(let i=0;i<4;i++){c.fillStyle=i%2?'#d86a3a':'#8a9a30';c.fillRect(-60,34+i*22,140,11)}c.beginPath();c.arc(106,150,38,0,7);c.fillStyle='#d86a3a';c.fill();c.beginPath();c.arc(-34,148,34,0,7);c.fill();c.restore();c.beginPath();sock(c);c.lineWidth=3.2;c.strokeStyle=gold(c);c.stroke();eng(c,c=>c.roundRect(-40,0,82,20,7),'#d86a3a',2.6,0,0);
 for(const s of[-1,1])star(c,s*150,140,10)}],
['变色龙效应','CHAMELEON  EFFECT','XIV','#0f3a44',c=>{
 for(let i=0;i<56;i++){const a=i/56*6.283,r=i%2?196:178;gl_(c,[[Math.cos(a)*166,-34+Math.sin(a)*166],[Math.cos(a)*r,-34+Math.sin(a)*r]],i%2?2:1)}
 eng(c,c=>{c.arc(0,-34,160,0,7)},'#123048',3,.8,7,.25);
 // 两片大叶子
 for(const s of[-1,1]){eng(c,c=>{c.moveTo(s*30,120);c.bezierCurveTo(s*90,40,s*170,40,s*186,-6);c.bezierCurveTo(s*190,70,s*130,140,s*30,120);c.closePath()},s<0?'#c8506a':'#3a78c0',2.4,s*.6,6,.4);gl_(c,[[s*34,116],[s*170,14]],1.6)}
 // 树枝
 eng(c,c=>{c.moveTo(-190,74);c.quadraticCurveTo(-40,52,190,84);c.lineTo(190,104);c.quadraticCurveTo(-40,74,-190,96);c.closePath()},'#7a4a28',2.6,.1,6);
 // 卷尾巴
 c.beginPath();for(let i=0;i<=80;i++){const q=i/80,a=-1.2+q*9.4,r=52*(1-q)+7;c.lineTo(-112+Math.cos(a)*r,-8+Math.sin(a)*r)}c.lineCap='round';c.lineWidth=19;c.strokeStyle=gold(c);c.stroke();c.lineWidth=13;c.strokeStyle='#e0587a';c.stroke();
 // 身体：粉到蓝
 const bd=c=>{c.moveTo(-104,-54);c.bezierCurveTo(-90,-128,-20,-140,34,-118);c.bezierCurveTo(48,-150,76,-178,104,-182);c.bezierCurveTo(116,-150,124,-122,146,-92);c.bezierCurveTo(166,-70,164,-48,144,-40);c.bezierCurveTo(116,-26,92,-20,74,-16);c.bezierCurveTo(48,30,-30,52,-74,34);c.bezierCurveTo(-104,20,-114,-14,-104,-54);c.closePath()};
 eng(c,bd,lin(c,-110,0,160,-60,'#e8607e','#a878d8','#4a9ae0'),3.4,.7,7,.3);c.save();c.beginPath();bd(c);c.clip();for(let i=0;i<5;i++){c.beginPath();c.ellipse(-74+i*30,-40,8,60,.22,0,7);c.fillStyle='rgba(255,236,190,.28)';c.fill()}c.restore();
 for(let i=0;i<8;i++)ge(c,-84+i*17,-104-22*Math.sin(i/7*3.14),5,7,1.4,'#f3dc9c');
 gl_(c,[[158,-62],[126,-56],[96,-62]],3);
 // 腿
 for(const[x,y]of[[-50,30],[56,14]]){eng(c,c=>{c.moveTo(x-14,y-10);c.quadraticCurveTo(x-24,y+30,x-18,y+58);c.lineTo(x+16,y+58);c.quadraticCurveTo(x+6,y+30,x+16,y-12);c.closePath()},x<0?'#d868a0':'#7a90e0',2.4,0,0);ge(c,x-10,y+56,11,9,2,'#f3dc9c');ge(c,x+10,y+56,11,9,2,'#f3dc9c')}
 // 大眼睛
 ge(c,106,-96,30,30,3,'#f3dc9c');ge(c,108,-96,20,20,2,'#d8a040');el(c,113,-97,10,10,'#180c18');el(c,109,-101,3.4,3.4,'#fff');
 for(const s of[-1,1])star(c,s*150,140,10);star(c,0,150,13,.28)}],
['纯粹接触效应','MERE  EXPOSURE  EFFECT','XV','#4a1a34',c=>{
 // 一面手持镜，镜子里又是一面镜子，一层层往里；越往里越亮
 const M=(k)=>{c.save();c.scale(k,k);eng(c,poly([-13,96],[13,96],[18,196],[0,210],[-18,196]),'#8a5a2a',2.6,.6,6,.3);ge(c,0,206,13,13,2.2,'#f3dc9c');ge(c,0,-18,122,122,3,'#c98f3c');for(let i=0;i<44;i++){const a=i/44*6.2832;ge(c,Math.cos(a)*113,-18+Math.sin(a)*113,4.6,4.6,1,'#fff0c2')}ge(c,0,-18,102,102,3,'#1c3a5c');c.restore()};
 for(let i=0;i<30;i++){const a=i/30*6.2832;gl_(c,[[Math.cos(a)*136,-18+Math.sin(a)*136],[Math.cos(a)*(i%2?152:164),-18+Math.sin(a)*(i%2?152:164)]],1.6)}
 M(1);c.save();c.beginPath();c.ellipse(0,-18,100,100,0,0,7);c.clip();c.fillStyle=lin(c,-90,-110,90,80,'#7ab0d8','#2f5a94','#14244a');c.fillRect(-110,-130,220,220);
 c.save();c.translate(0,-14);M(.62);c.beginPath();c.ellipse(0,-11,62,62,0,0,7);c.clip();c.fillStyle=lin(c,-60,-70,60,50,'#c8a8f0','#7a4ab0','#2c1656');c.fillRect(-70,-80,140,140);c.translate(0,-6);M(.36);el(c,0,-6.5,36,36,'#ffe6a6');for(let i=0;i<14;i++){const a=i/14*6.2832;gl_(c,[[Math.cos(a)*14,-6.5+Math.sin(a)*14],[Math.cos(a)*33,-6.5+Math.sin(a)*33]],1.2)}star(c,0,-6.5,22,.3);c.restore();
 c.beginPath();c.moveTo(-96,10);c.lineTo(10,-124);c.lineTo(34,-124);c.lineTo(-82,40);c.closePath();c.fillStyle='rgba(255,255,255,.2)';c.fill();c.restore();
 for(const s of[-1,1]){star(c,s*146,120,11,.28);star(c,s*118,164,7,.28)}}],
['眼镜蛇效应','COBRA  EFFECT','XVI','#0a3f2c',c=>{
 // 竖起来的眼镜蛇，颈部张开，下面压着一堆赏金
 for(let i=0;i<48;i++){const a=i/48*6.283,r=i%2?198:182;gl_(c,[[Math.cos(a)*170,-60+Math.sin(a)*170],[Math.cos(a)*r,-60+Math.sin(a)*r]],i%2?2.2:1)}
 ge(c,0,-60,164,164,2,'#07281d');for(let i=0;i<16;i++){const a=i/16*6.283;star(c,Math.cos(a)*148,-60+Math.sin(a)*148,6,.3)}
 // 盘起来的身体
 for(const[y,w,h]of[[128,136,27],[98,112,25],[70,86,22]]){eng(c,c=>{c.ellipse(0,y,w,h,0,0,7)},lin(c,-w,y-h,w,y+h,'#3fae78','#157050','#08382a'),3.2,.5,6,.3);for(let i=-7;i<=7;i++){const x=i*w/8;ge(c,x,y+h*.42*Math.sqrt(1-(x/w)**2),4.6,6.5,1.2,'#d9a94c')}}
 // 颈部
 const hd=c=>{c.moveTo(-32,66);c.bezierCurveTo(-34,20,-40,0,-70,-34);c.bezierCurveTo(-128,-96,-92,-176,-40,-196);c.bezierCurveTo(-18,-206,18,-206,40,-196);c.bezierCurveTo(92,-176,128,-96,70,-34);c.bezierCurveTo(40,0,34,20,32,66);c.closePath()};
 eng(c,hd,lin(c,-100,-190,100,40,'#4cc088','#178058','#0a4634'),3.6,.8,7,.28);
 c.save();c.beginPath();hd(c);c.clip();for(let r=0;r<13;r++)for(let i=-6;i<=6;i++){if(Math.abs(i)<2&&r>2)continue;const x=i*19+(r&1)*9.5,y=-190+r*20;c.beginPath();c.moveTo(x,y-9);c.lineTo(x+8,y);c.lineTo(x,y+9);c.lineTo(x-8,y);c.closePath();c.lineWidth=1.1;c.strokeStyle='rgba(240,214,140,.7)';c.stroke()}c.restore();
 // 肚子的横纹
 eng(c,c=>{c.moveTo(-26,66);c.bezierCurveTo(-28,10,-30,-40,-24,-108);c.lineTo(24,-108);c.bezierCurveTo(30,-40,28,10,26,66);c.closePath()},'#ecd49a',2,0,0);for(let i=0;i<14;i++)gl_(c,[[-26,-96+i*12],[0,-91+i*12],[26,-96+i*12]],1.6);
 // 头
 eng(c,c=>{c.moveTo(0,-104);c.bezierCurveTo(-34,-106,-46,-140,-44,-168);c.bezierCurveTo(-40,-204,40,-204,44,-168);c.bezierCurveTo(46,-140,34,-106,0,-104);c.closePath()},lin(c,-40,-200,40,-104,'#6ad8a0','#1f8a60','#0d5038'),3.2,.8,6,.25);
 for(const s of[-1,1]){eng(c,poly([s*10,-150],[s*36,-166],[s*37,-146],[s*20,-138]),'#d83848',2,0,0);el(c,s*26,-151,3,8,'#1c0610');ge(c,s*8,-124,2.6,2,1,'#07281d')}
 c.beginPath();c.moveTo(0,-108);c.lineTo(0,-84);c.moveTo(0,-84);c.lineTo(-8,-70);c.moveTo(0,-84);c.lineTo(8,-70);c.lineWidth=4;c.lineCap='round';c.strokeStyle='#e04858';c.stroke();
 // 赏金
 for(const[x,y,r]of[[-150,150,15],[-122,160,17],[150,150,15],[122,160,17],[-92,166,14],[92,166,14]]){ge(c,x,y,r,r*.82,2.4,'#e0b050');ge(c,x,y,r*.6,r*.48,1.3,null)}star(c,0,-236,13,.28)}],
['第一夜效应','FIRST  NIGHT  EFFECT','XVII','#16265c',c=>{
 // 一轮月亮：左半边醒着，提着灯；右半边睡着，戴着睡帽
 for(let i=0;i<60;i++){const a=i/60*6.2832;gl_(c,[[Math.cos(a)*138,-20+Math.sin(a)*138],[Math.cos(a)*(i%2?150:164),-20+Math.sin(a)*(i%2?150:164)]],i%2?1:2)}
 ge(c,0,-20,126,126,3,'#0a1230');
 c.save();c.beginPath();c.ellipse(0,-20,119,119,0,0,7);c.clip();c.fillStyle=lin(c,-120,-130,0,100,'#ffe9a8','#e8a848','#a8622a');c.fillRect(-120,-140,120,240);c.fillStyle=lin(c,0,-130,120,100,'#7a9ae0','#3a4e9c','#161e52');c.fillRect(0,-140,120,240);for(let i=0;i<26;i++){ln(c,[[-120,-150+i*11],[0,-190+i*11]],.8,'rgba(120,60,20,.28)');ln(c,[[0,-190+i*11],[120,-150+i*11]],.8,'rgba(236,214,150,.28)')}c.restore();gl_(c,[[0,-138],[0,99]],3);
 ge(c,-52,-34,28,28,3,'#fff6dc');el(c,-49,-34,15,15,'#1a1022');el(c,-55,-41,5,5,'#fff');gl_(c,[[-86,-72],[-60,-84],[-28,-76]],4);
 c.beginPath();c.ellipse(52,-42,27,20,0,.25,2.9);c.lineWidth=5;c.lineCap='round';c.strokeStyle=gold(c);c.stroke();for(let i=0;i<4;i++){const a=.55+i*.68;gl_(c,[[52+Math.cos(a)*28,-42+Math.sin(a)*21],[52+Math.cos(a)*39,-42+Math.sin(a)*31]],2.6)}
 c.beginPath();c.moveTo(-34,34);c.quadraticCurveTo(-14,46,0,42);c.quadraticCurveTo(20,34,30,42);c.lineWidth=4.5;c.strokeStyle='#5a2418';c.stroke();
 // 睡帽
 eng(c,c=>{c.moveTo(6,-138);c.bezierCurveTo(60,-216,140,-196,158,-110);c.bezierCurveTo(140,-140,122,-128,112,-84);c.bezierCurveTo(92,-118,54,-136,6,-138);c.closePath()},lin(c,20,-190,150,-90,'#f08aa0','#b83a62','#5a1436'),3,.5,6,.3);ge(c,158,-104,13,13,2.4,'#fff0d0');
 // 提灯
 gl_(c,[[-112,52],[-112,84]],3);eng(c,poly([-128,88],[-96,88],[-90,140],[-134,140]),'#ffd878',2.6,.5,0,.1);ge(c,-112,84,14,6,2,'#8a5a2a');ge(c,-112,142,24,6,2,'#8a5a2a');star(c,-112,115,17,.28);
 for(const[x,y,r]of[[60,130,13],[96,150,9],[28,156,8]])star(c,x,y,r,.28)}],
['罗密欧与朱丽叶效应','ROMEO  AND  JULIET  EFFECT','XVIII','#4a1020',c=>{
 // 两枝带刺的玫瑰绕着一团火苗，外面一圈光芒
 for(let i=0;i<56;i++){const a=i/56*6.2832,r=i%2?186:172;gl_(c,[[Math.cos(a)*158,-40+Math.sin(a)*158],[Math.cos(a)*r,-40+Math.sin(a)*r]],i%2?2:1)}
 ge(c,0,-40,152,152,3,'#2a0814');glow(c,0,-20,130,'#ff9a40',.5);
 for(const s of[-1,1]){const st=[];for(let i=0;i<=30;i++){const u=i/30;st.push([s*(Math.sin(u*3.14)*104-8*Math.sin(u*6.28)),128-u*214])}c.lineCap='round';c.lineWidth=10;c.strokeStyle='#0c2a1c';c.beginPath();st.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();gl_(c,st,3.4);
  for(const k of[5,10,15,20,25]){const[x,y]=st[k];eng(c,poly([x,y+6],[x+s*15,y-7],[x,y-6]),'#e6c57c',1.4,0,0)}
  for(const[k,q]of[[8,1],[14,-1],[20,1]]){const[x,y]=st[k];c.save();c.translate(x,y);c.rotate(s*q*(q>0?.9:2.5));eng(c,c=>{c.moveTo(0,0);c.bezierCurveTo(18,-14,18,-38,0,-54);c.bezierCurveTo(-18,-38,-18,-14,0,0);c.closePath()},'#1f6a48',2,.4,5,.4);gl_(c,[[0,-4],[0,-46]],1.4);c.restore()}
  const[x,y]=[s*46,-112];c.save();c.translate(x,y);c.rotate(s*.35);for(let i=0;i<7;i++){const a=i*.8976;c.save();c.rotate(a);eng(c,c=>{c.ellipse(0,-22,17,19,0,0,7)},i%2?'#d23a50':'#a81f3a',2,.5,5,.3);c.restore()}for(const r of[17,11,5])ge(c,0,0,r,r,2,r>12?'#c42e46':'#e8586a');c.restore()}
 const fl=k=>c=>{c.moveTo(0,84);c.bezierCurveTo(-64*k,80,-62*k,14,-26*k,-22);c.bezierCurveTo(-24*k,2,-10*k,6,-6*k,-8);c.bezierCurveTo(-10*k,-34,2,-54,10*k,-70*k);c.bezierCurveTo(12*k,-34,60*k,-4,56*k,38);c.bezierCurveTo(54*k,68,34*k,84,0,84);c.closePath()};
 eng(c,fl(1),lin(c,0,-60,0,84,'#ffd070','#ff8a3a','#c8361e'),3,.3,6,.25);c.save();c.translate(0,34);c.scale(.6,.6);eng(c,fl(1),'#ffe9a0',0,0,0);c.restore();
 for(const s of[-1,1]){ge(c,s*15,44,5.5,7.5,0,'#3a1018');el(c,s*15-2,41,2,2,'#fff')}c.beginPath();c.arc(0,54,8,.3,2.84);c.lineWidth=3;c.lineCap='round';c.strokeStyle='#3a1018';c.stroke();
 for(const s of[-1,1]){star(c,s*166,-166,12);star(c,s*150,120,9);star(c,s*178,-40,6)}}],
['怀旧性记忆上涨','REMINISCENCE  BUMP','XIX','#0f3340',c=>{
 // 一盘磁带，磁带抽出来，画成一座小山
 for(let i=-9;i<=9;i++)gl_(c,[[i*18,-176],[i*18,-168+(i%3?0:-8)]],i%3?1:2);
 const m=k=>{const q=[];for(let i=0;i<=60;i++){const u=i/60,x=-176+352*u;q.push([x,-52-118*k*Math.exp(-(((u-.4)/.15)**2))-10*u])}return q};
 for(let j=9;j>0;j--){c.beginPath();const q=m(j/9);c.moveTo(-176,20);q.forEach(([x,y])=>c.lineTo(x,y+(9-j)*7));c.lineTo(176,20);c.closePath();c.fillStyle=shade('#e89a4a',-.08*(9-j)-.05);c.globalAlpha=.3;c.fill();c.globalAlpha=1}
 gl_(c,m(1),5);star(c,-35,-196,20);for(const[x,y]of[[-110,-150],[70,-160],[130,-120],[-150,-104]])star(c,x,y,7,.3);
 c.save();c.translate(0,52);eng(c,c=>{c.roundRect(-148,-72,296,166,14)},lin(c,-140,-70,140,90,'#f0705c','#c23a48','#6a1834'),4,.8,7,.25);eng(c,c=>{c.roundRect(-122,-56,244,98,8)},'#fff0d0',2.4,.5,0);c.fillStyle='#c23a48';c.fillRect(-120,-34,240,7);c.fillStyle='#e8a23a';c.fillRect(-120,-24,240,7);
 eng(c,c=>{c.roundRect(-84,-12,168,46,22)},'#1a1024',2.4,.5,0);for(const s of[-1,1]){ge(c,s*54,11,s<0?21:15,s<0?21:15,1.4,'#5a3420');ge(c,s*54,11,10,10,2,'#fff0d0');for(let i=0;i<6;i++){const a=i*1.047;gl_(c,[[s*54+Math.cos(a)*5,11+Math.sin(a)*5],[s*54+Math.cos(a)*10,11+Math.sin(a)*10]],2)}}
 eng(c,poly([-86,94],[86,94],[72,58],[-72,58]),'#8a2438',2.4,.8,6,.3);for(const x of[-46,46])ge(c,x,80,6,6,1.6,'#1a1024');c.restore();
 for(const s of[-1,1])star(c,s*170,120,10)}]];
function cardFace(k){const[n,en,no,col,d]=TOPICS[k],m=mk(CW*3,CH*3),c=m.getContext('2d');c.scale(3,3);c.translate(220,360);
 rr(c,-220,-360,440,720,26,gold(c));rr(c,-216,-356,432,712,23,'#0a0a16');rr(c,-213,-353,426,706,21,lin(c,-200,-353,200,353,shade(col,.13),col,shade(col,-.45)));
 c.save();c.beginPath();c.roundRect(-213,-353,426,706,21);c.clip();for(let i=0;i<9000;i++)el(c,(R(i,71)-.5)*430,(R(i,72)-.5)*710,.6,.6,i%2?'rgba(255,240,210,.05)':'rgba(0,0,0,.12)');// 漆面细纹
 for(let i=0;i<46;i++){c.beginPath();for(let a=0;a<=60;a++){const q=a/60*6.2832,r=205+i*5+9*Math.sin(q*12+i*.16);c.lineTo(Math.cos(q)*r,-20+Math.sin(q)*r)}c.lineWidth=.7;c.strokeStyle='rgba(232,196,120,.13)';c.stroke()}c.restore();
 // 三层边框，四角内凹
 const fr=(x,y,q)=>{c.beginPath();c.moveTo(-x+q,-y);c.lineTo(x-q,-y);c.arc(x,-y,q,Math.PI,Math.PI/2,true);c.lineTo(x,y-q);c.arc(x,y,q,-Math.PI/2,Math.PI,true);c.lineTo(-x+q,y);c.arc(-x,y,q,0,-Math.PI/2,true);c.lineTo(-x,-y+q);c.arc(-x,-y,q,Math.PI/2,0,true);c.closePath();c.strokeStyle=gold(c)};
 fr(200,340,30);c.lineWidth=3;c.stroke();fr(193,333,30);c.lineWidth=1.1;c.stroke();
 for(const x of[-1,1])for(const y of[-1,1]){c.save();c.translate(x*200,y*340);c.scale(-x,-y);for(let i=0;i<5;i++){const a=.16+i*.313;c.beginPath();c.moveTo(4,4);c.quadraticCurveTo(Math.cos(a-.15)*14,Math.sin(a-.15)*14,Math.cos(a)*23,Math.sin(a)*23);c.quadraticCurveTo(Math.cos(a+.15)*14,Math.sin(a+.15)*14,4,4);c.fillStyle=gold(c,-20,-20,30,30);c.fill()}c.restore()}
 // 编号
 ge(c,0,-306,23,23,2.5,shade(col,-.4));ge(c,0,-306,18.5,18.5,1,null);c.fillStyle=gold(c);c.textAlign='center';c.font=`700 ${no.length>4?14:18}px "Bodoni 72","Didot",serif`;c.fillText(no,0,-300);for(const s of[-1,1]){gl_(c,[[s*36,-306],[s*140,-306]],1.4);star(c,s*88,-306,8,.3);el(c,s*144,-306,3,3,gold(c))}
 // 拱窗
 const arch=(w,t,b)=>{c.beginPath();c.moveTo(-w,b);c.lineTo(-w,t+w*.62);c.bezierCurveTo(-w,t+w*.2,-w*.5,t+6,0,t);c.bezierCurveTo(w*.5,t+6,w,t+w*.2,w,t+w*.62);c.lineTo(w,b);c.closePath()};
 c.save();c.translate(0,-22);arch(180,-250,196);c.fillStyle=lin(c,0,-250,0,196,shade(col,-.5),shade(col,.1),shade(col,-.2));c.fill();c.save();c.clip();const g=c.createRadialGradient(0,-40,20,0,-40,260);g.addColorStop(0,rgba('#ffe3a6',.2));g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-200,-260,400,470);for(let i=0;i<72;i++){const a=i/72*6.283;ln(c,[[Math.cos(a)*30,-40+Math.sin(a)*30],[Math.cos(a)*420,-40+Math.sin(a)*420]],.6,'rgba(236,204,132,.2)')}for(let i=0;i<34;i++)el(c,(R(i,81+k)-.5)*350,-240+R(i,91+k)*230,.8+R(i,5)*1.3,.8+R(i,5)*1.3,'rgba(255,236,190,.75)');c.translate(0,16);d(c);c.restore();arch(180,-250,196);c.lineWidth=3.5;c.strokeStyle=gold(c);c.stroke();arch(173,-243,189);c.lineWidth=1.1;c.stroke();c.restore();
 // 题名
 gl_(c,[[-172,194],[172,194]],1.2);star(c,0,194,11,.28);c.fillStyle=gold(c,-160,210,160,280);c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=6;c.font=`900 ${n.length>8?37:n.length>6?44:n.length>5?49:n.length>4?57:62}px "Songti SC"`;c.letterSpacing='5px';c.fillText(n,2.5,261);c.shadowBlur=0;c.letterSpacing='3.5px';c.font='600 15.5px "Bodoni 72","Didot",serif';c.fillText(en,1.7,292);c.letterSpacing='0px';for(const s of[-1,1])el(c,s*160,287,2.6,2.6,gold(c));
 return m}
const cardS=TOPICS.map((_,i)=>cardFace(i));
const cardB=(()=>{const m=mk(880,1440),c=m.getContext('2d');c.scale(2,2);c.translate(220,360);rr(c,-220,-360,440,720,26,gold(c));rr(c,-214,-354,428,708,22,lin(c,0,-354,0,354,'#1a1838','#0c0b1e'));c.save();c.beginPath();c.roundRect(-198,-338,396,676,16);c.lineWidth=2.5;c.strokeStyle=gold(c);c.stroke();c.clip();for(let j=-8;j<9;j++)for(let i=-5;i<6;i++){const x=i*44+(j&1)*22,y=j*44;for(const r of[30,20,10]){c.beginPath();c.arc(x,y,r,0,7);c.lineWidth=.9;c.strokeStyle='rgba(226,186,104,.5)';c.stroke()}}c.restore();el(c,0,0,112,112,'#100f26');for(let i=0;i<40;i++){const a=i/40*6.283;gl_(c,[[Math.cos(a)*66,Math.sin(a)*66],[Math.cos(a)*(i%2?88:106),Math.sin(a)*(i%2?88:106)]],1.8)}ge(c,0,0,112,112,3,null);gEye(c,0,0,54);return m})();
// 只取金色部分，转动时用来反光
const foilS=cardS.map(s=>{const m=mk(CW,CH),c=m.getContext('2d',{willReadFrequently:true});c.drawImage(s,0,0,CW,CH);const d=c.getImageData(0,0,CW,CH),p=d.data;for(let i=0;i<p.length;i+=4){const v=ss(105,190,p[i])*ss(18,60,p[i]-p[i+2]);p[i]=255;p[i+1]=232;p[i+2]=178;p[i+3]*=v}c.putImageData(d,0,0);return m});
const FO=mk(CW,CH).getContext('2d');
function sheen(i,pos,a){FO.globalCompositeOperation='source-over';FO.clearRect(0,0,CW,CH);FO.drawImage(foilS[i],0,0);FO.globalCompositeOperation='source-in';const X=pos*CW,g=FO.createLinearGradient(X-170,0,X+170,190);g.addColorStop(0,'rgba(255,232,178,0)');g.addColorStop(.42,'rgba(255,232,178,.35)');g.addColorStop(.5,'rgba(255,248,226,1)');g.addColorStop(.58,'rgba(255,232,178,.35)');g.addColorStop(1,'rgba(255,232,178,0)');FO.fillStyle=g;FO.fillRect(0,0,CW,CH);A.globalAlpha=a;A.drawImage(FO.canvas,-220,-360,CW,CH);A.globalAlpha=1}
