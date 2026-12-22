// 角色试看页：画场景之前，先把这一期的角色放大看过。用法见 ref/drawing.md 的“角色必须精细”。
// 第 0、2、4、6 小节各一页：主角近景、配角、动物、侧脸和手。把里面的角色换成这一期自己的。
const PAGE=[
 // 主角近景：脸要占画面一半，眼睛、头发、衣料都看得清
 T=>at(540,760,3,0,()=>gp({st:'lob',hair:HC.ink,wear:'knit',coat:['#8ae0c8','#2a8a7c','#0e3238'],sm:.7,blush:.5,clip:'#e84a56',lx:3,tn:.25,bl:blink(T/BAR,.6)})),
 // 配角：同一套脸，靠发型、衣服、年龄、神态分开
 T=>[[290,420,{st:'bun',wear:'shirt',hair:HC.brown,coat:['#f8b0a0','#d0605a','#5a1c34'],sm:.9}],[790,420,{m:1,st:'part',wear:'coat',hair:HC.black,gl:1,sm:.2,wo:-.6}],[290,1130,{m:1,st:'crop',wear:'vneck',hair:HC.gray,age:1,skin:SKN.o,sm:.6}],[790,1130,{st:'pony',wear:'tee',hair:HC.honey,coat:['#ffd98a','#d8923a','#5a2c18'],say:.7,wo:1}]].forEach(([x,y,o],i)=>{g.save();g.beginPath();g.rect(i%2*540,i>1?760:0,540,i>1?700:760);g.clip();at(x,y,1.45,0,()=>gp({...o,ph:i}));g.restore()}),
 // 动物
 T=>{at(320,700,1.5,0,()=>rs(T,{}));at(800,640,1.1,0,()=>rs(T,{c:BR,tail:0,sc:0,joy:1,bl:1}));at(350,980,1.2,0,()=>rp(T,{}));at(800,1130,1.5,0,()=>cob(T,{}));at(350,1400,1.2,0,()=>boar(T))},
 // 侧脸人物、孩子、道具
 T=>{at(280,400,1.1,0,()=>ofc({mono:1}));at(810,430,1,0,()=>catw({sm:.6}),-1);at(560,1130,1,0,()=>kidf(T,{sm:1}));cent(180,1300,80,0);at(920,1330,.6,0,()=>scis(.8,1))}];
FN.s_todo=(b,T)=>{shot(540,960,1);layer(.6,()=>{g.fillStyle=lin(0,0,0,H,'#2a3a6a','#5a3a6a');g.fillRect(-200,-200,1500,2400)});layer(1,()=>{light(160,240,'#ffd9a0',1,{z:380});litho(()=>PAGE[Math.floor(T/BAR/2)%4](T))})};
for(const s of STORY.shots)if(!FN[s.fn])FN[s.fn]=FN.s_todo;
for(const k in FN){const f=FN[k];if(k!='s_ident')FN[k]=(b,T)=>{FT=T;f(b,T)}}
function cover(){}
