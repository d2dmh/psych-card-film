// 人物：原点在脚底中心，身高约 1000 单位
function ik(ax,ay,bx,by,l1,l2,dir){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy);const m=(l1+l2)*.999;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}d=Math.max(d,Math.abs(l1-l2)+1);const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));return[ax+dx/d*a-dy/d*h*dir,ay+dy/d*a+dx/d*h*dir,bx,by]}
const HER={hair:'#1c1720',hs:'bob',coat:'#f3ede2',pants:'#c8452f',skirt:1,skin:'#f2c6a6',shoe:'#2a1d22',stain:1};
const TALK={hair:'#4a2c22',hs:'long',coat:'#2f7a78',pants:'#28323f',skin:'#eab996',shoe:'#e4dccb'};
const SOCK={hair:'#26221f',hs:'short',coat:'#c98a2d',pants:'#3a4252',skin:'#e8b48c',shoe:'#3a2620'};
const WAIT={hair:'#17181f',hs:'bun',coat:'#7d4b78',pants:'#2b2a3c',skin:'#f3ccb0',shoe:'#d8c9b2'};
const FRNG={hair:'#241c1a',hs:'chop',coat:'#55698f',pants:'#2c2d35',skin:'#edbd98',shoe:'#c9c2b4'};
const CAST=[TALK,SOCK,WAIT,FRNG,
 {hair:'#8f8a86',hs:'old',coat:'#6b5a49',pants:'#33302e',skin:'#dba988',shoe:'#1e1a18'},
 {hair:'#3a1f1a',hs:'beanie',hat:'#b7483a',coat:'#3f5a4a',pants:'#2f3440',skin:'#e9b791',shoe:'#e8dfd0'},
 {hair:'#5b3a22',hs:'bob',coat:'#d8a7a0',pants:'#4a4058',skirt:1,skin:'#f1c8a9',shoe:'#fff3e0'},
 {hair:'#15161b',hs:'short',coat:'#384a78',pants:'#22242c',skin:'#c98f6b',shoe:'#d9d4c8'}];
function hairB(c,o){const h=o.hs,k=o.hair;c.fillStyle=k;if(h=='bob')blob(c,[[-60,-172],[0,-196],[60,-172],[88,-110],[90,-40],[78,2],[40,8],[-40,8],[-78,2],[-90,-40],[-88,-110]],k);
 else if(h=='long')blob(c,[[-58,-172],[0,-194],[58,-172],[84,-110],[86,0],[96,120],[60,150],[-60,150],[-96,120],[-86,0],[-84,-110]],k);
 else if(h=='bun'){el(c,o.lk*-14,-200,40,36,k);el(c,0,-106,72,78,k)}else if(h!='old')el(c,0,-110,72,74,k);else{el(c,-60,-86,16,34,k);el(c,60,-86,16,34,k)}}
function hairF(c,o){const h=o.hs,k=o.hair,s=o.lk*10;c.fillStyle=k;c.beginPath();
 if(h=='bob'||h=='long'||h=='bun'){c.moveTo(-72,-72);c.bezierCurveTo(-86,-196,-20,-190,0,-188);c.bezierCurveTo(30,-190,86,-190,72,-72);c.bezierCurveTo(66,-104,54,-122,34+s,-132);if(h=='bob'){c.bezierCurveTo(20+s,-108,-30+s,-104,-50,-112)}else{c.bezierCurveTo(10+s,-120,-24+s,-128,-34+s,-142)}c.bezierCurveTo(-62,-120,-68,-98,-72,-72);c.fill()}
 else if(h=='short'){c.moveTo(-70,-88);c.bezierCurveTo(-92,-176,-40,-206,6,-196);c.bezierCurveTo(60,-204,88,-160,70,-88);c.bezierCurveTo(66,-112,60,-126,44+s,-134);c.bezierCurveTo(20+s,-126,-20+s,-150,-36+s,-128);c.bezierCurveTo(-58,-122,-66,-108,-70,-88);c.fill()}
 else if(h=='chop'){c.moveTo(-70,-84);c.bezierCurveTo(-88,-180,-36,-200,2,-194);c.bezierCurveTo(56,-200,86,-160,70,-84);c.lineTo(62,-112);[[46,-142],[34,-124],[24,-152],[8,-150],[-4,-128],[-16,-154],[-34,-148],[-44,-122],[-60,-118]].forEach(p=>c.lineTo(p[0]+s,p[1]));c.closePath();c.fill()}
 else if(h=='beanie'){c.fillStyle=o.hat;c.moveTo(-76,-112);c.bezierCurveTo(-80,-216,80,-216,76,-112);c.quadraticCurveTo(0,-134,-76,-112);c.fill();ln(c,[[-74,-116],[-30,-128],[30,-128],[74,-116]],24,shade(o.hat,-.2));el(c,0,-206,20,18,shade(o.hat,.15))}}
// 头：脖子根为原点
function head(c,o){const lk=o.lk=o.lk||0,ly=o.ly||0;c.save();c.rotate(o.tilt||0);hairB(c,o);const sk=o.skin;ln(c,[[0,14],[0,-50]],44,shade(sk,-.22));
 if(o.back){el(c,0,-104,74,84,o.hair);c.restore();return}
 el(c,-66+lk*8,-88,12,17,shade(sk,-.12));el(c,66+lk*8,-88,12,17,shade(sk,-.12));
 c.beginPath();c.moveTo(-64,-110);c.bezierCurveTo(-68,-50,-34,-18,lk*6,-18);c.bezierCurveTo(34,-18,68,-50,64,-110);c.bezierCurveTo(60,-190,-60,-190,-64,-110);c.fillStyle=sk;c.fill();
 c.save();c.clip();glow(c,56,-46,70,shade2(sk),.55,80);el(c,0,-150+ly*4,80,46,rgba('#4a2030',.13));c.restore();
 const x=lk*24,y=-82+ly*15,op=o.eye==null?1:o.eye,e=23*(1-.12*Math.abs(lk));
 for(const s of[-1,1]){const ex=x+s*e+(s*lk<0?-lk*2:0);if(op<.15)ln(c,[[ex-9,y+1],[ex,y+4],[ex+9,y+1]],3.6,'#33202a');else{el(c,ex+lk*2,y,5.6,7.8*op,'#2a1a24');el(c,ex+lk*2+1.6,y-2.8*op,1.8,1.8,'#fff')}
  const w=o.worry||0;ln(c,[[ex-s*8,y-19-w*6-(o.up||0)*4],[ex+s*10,y-19+w*3-(o.up||0)*4]],3.4,shade(o.hs=='old'?'#6b6460':o.hair,-.05));el(c,ex+s*8,y+18,10,6,rgba('#e0604a',.2+.25*(o.blush||0)))}
 ln(c,[[x*1.25,y+8],[x*1.25+3*(lk<0?-1:1),y+17]],3,shade(sk,-.28));
 const m=o.mouth||0,mx=x*1.12,my=y+33;c.beginPath();c.moveTo(mx-10,my-m*3);c.quadraticCurveTo(mx,my+m*8,mx+10,my-m*3);c.lineWidth=3.4;c.strokeStyle='#9a3f3a';c.lineCap='round';c.stroke();if(o.gasp)el(c,mx,my,6,8*o.gasp,'#7a2a2c');
 if(o.tear){el(c,x-e-2,y+12+o.tear*22,3.4,5,'#e8f4ff')}
 hairF(c,o);c.beginPath();c.arc(-6,-104,70,3.9,5.2);c.lineWidth=5;c.strokeStyle='rgba(255,240,214,.28)';c.stroke();c.restore()}
const _s2={};function shade2(h){return _s2[h]||(_s2[h]='#'+hex(h).map((v,i)=>Math.round(v*[.72,.56,.56][i]).toString(16).padStart(2,'0')).join(''))}
function shoe(c,x,y,dir,col,sock){if(sock){rr(c,x-26+dir*8,y-34,54,34,[18,22,8,8],sock);return}c.beginPath();c.moveTo(x-24,y);c.lineTo(x-24,y-26);c.quadraticCurveTo(x,y-44,x+20,y-28);c.quadraticCurveTo(x+34+dir*14,y-18,x+30+dir*14,y);c.closePath();c.fillStyle=col;c.fill();ln(c,[[x-23,y-2],[x+28+dir*14,y-2]],5,shade(col,-.35))}
// o: x y s flip walk(相位) sit crouch hands[[x,y],[x,y]] side(侧走) + 头部参数
function person(c,o){c.save();c.translate(o.x,o.y);c.scale((o.flip?-1:1)*o.s,o.s);if(o.rot)c.rotate(o.rot);
 const coat=o.coat,pk=o.pants,sk=o.skin;let hipY=-430,dy=0,feet=[[-44,0],[44,0]],bend=[1,-1];
 if(o.walk!=null){const a=o.walk*6.2832,A1=o.stride||1;feet=[0,Math.PI].map(q=>[Math.cos(a+q)*105*A1,-Math.max(0,Math.sin(a+q))*62*A1]);dy=-Math.abs(Math.sin(a))*12+8;bend=[-1,-1]}
 if(o.feet)feet=o.feet;const ww=o.walk!=null?16:42;
 if(o.crouch!=null){ // 抱膝坐在地上
  const b=Math.sin((o.t||0)*1.6)*4;blob(c,[[-150,0],[-160,-150],[-120,-290+b],[-60,-330+b],[60,-330+b],[120,-290+b],[160,-150],[150,0]],lin(c,0,-330,0,0,shade(coat,.12),shade(coat,-.35)));
  if(o.skirt){for(const s of[-1,1]){ln(c,[[s*40,-30],[s*42,-120]],44,s<0?shade(sk,-.12):sk);shoe(c,s*44-4,0,s*.4,o.shoe)}blob(c,[[-122,-60],[-128,-150],[-104,-236],[-50,-258],[50,-258],[104,-236],[128,-150],[122,-60],[60,-46],[-60,-46]],lin(c,0,-258,0,-46,shade(pk,.08),shade(pk,-.32)));for(const q of[-60,0,58])ln(c,[[q*.7,-225],[q*1.4,-62]],4,'rgba(60,10,20,.2)')}
  else for(const s of[-1,1]){blob(c,[[s*4,-20],[s*2,-170],[s*14,-236],[s*56,-262],[s*98,-232],[s*110,-160],[s*92,-20]],lin(c,0,-262,0,0,shade(pk,.12),shade(pk,-.35)));shoe(c,s*54-6,0,s*.4,o.shoe)}
  c.save();c.translate(0,-318+b+o.crouch*34);head(c,{...o});c.restore();
  ln(c,[[-142,-230+b],[-128,-130],[-20,-118]],56,shade(coat,-.08));el(c,-4,-118,26,22,sk);if(o.reach){ln(c,[[120,-236+b],[mix(150,190,o.reach),mix(-126,-168,o.reach)],[mix(14,232,o.reach),mix(-112,-206,o.reach)]],54,shade(coat,-.06));el(c,mix(24,252,o.reach),mix(-112,-214,o.reach),26,23,sk)}else{ln(c,[[142,-230+b],[128,-126],[14,-112]],56,shade(coat,.04));el(c,24,-112,26,22,sk)}c.restore();return}
 if(o.sit){hipY=-250;feet=o.feet||[[-56,0],[56,0]]}
 const drawLeg=i=>{const hx=(i?1:-1)*ww,f=feet[i];let k;if(o.sit)k=[f[0]+(i?6:-6),-236,f[0],f[1]];else k=ik(hx,hipY+dy,f[0],f[1]-26,205,205,bend[i]);
  if(o.sit){ln(c,[[hx*1.1,-262],[k[0],-240]],76,shade(pk,.06));ln(c,[[k[0],-236],[f[0],f[1]-24]],54,i?pk:shade(pk,-.15))}else ln(c,[[hx,hipY+dy],[k[0],k[1]],[k[2],k[3]]],o.skirt?34:56,o.skirt?sk:(i?pk:shade(pk,-.18)));shoe(c,f[0]-4,f[1],o.walk!=null?1:(i?.5:-.5),o.shoe,o.sock&&i?o.sock:null)};
 drawLeg(0);drawLeg(1);c.save();c.translate(0,o.sit?172:dy);if(o.lean)c.rotate(o.lean);
 const hem=o.sit?-400:(o.skirt?-470:-370),sh=o.walk!=null?96:112;
 if(o.skirt&&!o.sit){const w=o.swing||0;c.beginPath();c.moveTo(-88,-520);c.bezierCurveTo(-110,-420,-140+w*.6,-300,-134+w,-215);c.quadraticCurveTo(w,-190,134+w,-215);c.bezierCurveTo(140+w*.6,-300,110,-420,88,-520);c.closePath();c.fillStyle=lin(c,0,-520,0,-200,shade(pk,.05),shade(pk,-.3));c.fill();for(const q of[-.5,-.1,.35])ln(c,[[q*120,-470],[q*200+w*.8,-222]],4,rgba('#3a0a10',.22))}
 const arm=i=>{const s=i?1:-1,hnd=(o.hands&&o.hands[i])||(o.walk!=null?[s*20+Math.cos(o.walk*6.2832+(i?0:Math.PI))*80,-470]:[s*138,-452]);const e=ik(s*(sh-22),-748,hnd[0],hnd[1],165,160,o.walk!=null?1:(o.bend?o.bend[i]:s));el(c,e[2],e[3],23,25,sk);const col=i?shade(coat,-.05):shade(coat,-.14);ln(c,[[s*(sh-22),-746],[e[0],e[1]],[mix(e[0],e[2],.86),mix(e[1],e[3],.86)]],54,col);return e};
 if(!(o.front&&o.front[0]))arm(0);if(o.walk!=null&&!(o.front&&o.front[1])&&o.hands==null){}
 c.beginPath();c.moveTo(-34,-812);c.bezierCurveTo(-90,-800,-sh,-780,-sh-4,-720);c.bezierCurveTo(-sh+10,-600,-sh-8,-480,-sh-16,hem);c.quadraticCurveTo(0,hem+22,sh+16,hem);c.bezierCurveTo(sh+8,-480,sh-10,-600,sh+4,-720);c.bezierCurveTo(sh,-780,90,-800,34,-812);c.quadraticCurveTo(0,-790,-34,-812);c.closePath();
 c.fillStyle=lin(c,0,-812,0,hem,shade(coat,.1),coat,shade(coat,-.3));c.fill();c.save();c.clip();
 if(!o.back){ln(c,[[0,-795],[2,hem+30]],4,shade(coat,-.28));for(let i=0;i<4;i++)el(c,12,-740+i*88,5,5,shade(coat,-.4));if(o.stain){blob(c,splat(38,-640,46,5,.22),'#8a5230');blob(c,splat(42,-634,34,9,.25),'#6e3d22');ln(c,[[52,-600],[56,-520]],9,'#7a4628')}}
 glow(c,sh+20,-560,120,'#20122c',.4,320);c.restore();ln(c,[[-40,-806],[0,-772],[40,-806]],15,shade(coat,-.12));
 ln(c,[[-sh+2,-752],[-80,-794],[-46,-806]],5,'rgba(255,244,220,.45)');ln(c,[[sh-2,-752],[80,-794],[46,-806]],5,'rgba(255,244,220,.45)');
 if(o.sit){c.beginPath();c.roundRect(-sh-14,-450,2*sh+28,64,30);c.fillStyle=shade(coat,-.25);c.fill()}
 c.save();c.translate(0,-806);head(c,o);c.restore();if(o.front&&o.front[0])arm(0);arm(1);if(o.prop)o.prop(c);c.restore();c.restore()}
// 俯视的行人
function topman(c,x,y,ang,ph,o,s=1){c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);const k=Math.sin(ph);if(o.skirt)el(c,-8,0,54,70,lin(c,-60,0,46,0,shade(o.pants,-.25),o.pants));el(c,22+k*24,-15,24,11,o.shoe);el(c,22-k*24,15,24,11,o.shoe);el(c,k*-16+8,-50,26,14,shade(o.coat,-.15));el(c,k*16+8,50,26,14,shade(o.coat,-.15));el(c,0,0,31,60,lin(c,-30,0,30,0,shade(o.coat,-.25),shade(o.coat,.08)));if(o.stain)el(c,24,14,8,12,'#7a4628');el(c,4,0,33,31,o.hs=='beanie'?o.hat:o.hair);if(o.hs=='bob'||o.hs=='long')el(c,-6,0,32,37,o.hair);if(o.hs=='bun')el(c,-20,0,17,17,shade(o.hair,.1));if(o.hs=='old')el(c,6,0,22,20,o.skin);c.beginPath();c.arc(2,0,24,3.6,5);c.lineWidth=5;c.strokeStyle='rgba(255,240,214,.22)';c.stroke();c.restore()}
// 黑暗里的一只/一双眼
function eye(x,y,w,op,lx,ly,a=1){if(op<.03)return;A.save();A.globalCompositeOperation='source-over';A.translate(x,y);A.globalAlpha=a;const h=w*.42*op;A.beginPath();A.moveTo(-w,0);A.quadraticCurveTo(0,-h*2.1,w,0);A.quadraticCurveTo(0,h*1.7,-w,0);A.closePath();A.fillStyle='#b9c4de';A.fill();A.clip();el(A,lx*w*.36,ly*h*.5,w*.42,w*.42,'#1a2238');el(A,lx*w*.36,ly*h*.5,w*.2,w*.2,'#000');el(A,lx*w*.36+w*.12,ly*h*.5-w*.14,w*.07,w*.07,'#ffe9c4');A.restore();A.globalAlpha=1}
