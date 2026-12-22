// 每场一个函数 FN.s_xx=(b 本场小节, T 全片秒数)。先定机位 shot(x,y,缩放)，再按远近 layer(深度,画法)。范例见 skill 的 example/scenes.js
// 灯：pend、globe 会自己照亮场景，别的光源用 light(x,y,颜色,强度)；每场第一句可写 look({dof:5,shadow:.3}) 调效果，见 ref/drawing.md 的“灯光合成”
// 转场写在 TR：[交界小节, 提前, 延后, 画法(进度, 前一场, 后一场)]，做法见 ref/drawing.md
TR.push([8,.02,.08,dissolve],[11,.04,.06,dissolve]);
FN.s_hook=(b,T)=>{shot(540,key(b,[0,1000],[2,940]),key(b,[0,1.1],[2,1]));
 layer(.7,()=>{lay('wall',()=>{g.translate(-200,-200);g.scale(1.38,1.22);paper('#1b3d44','#35595a','#1a2434','rgba(238,190,120,.2)')})});
 layer(1,()=>globe(560,540,190,.4*spring(b,.8)));
 layer(1.2,()=>at(330,1030+Math.sin(T*1.9)*4,1.6,0,()=>her({ly:key(b,[.4,2],[.8,-3]),wo:key(b,[.8,.1],[1.1,1]),sm:key(b,[.7,.6],[.9,0]),tilt:key(b,[.5,.06],[.9,-.18]),bl:blink(b,.5,1.4),sw:Math.sin(T*2)*.1})));
 shade_(1280);motes(T,'#ffcf86',26,3)};
FN.s_todo=FN.s_hook;
for(const k in FN){const f=FN[k];if(k!='s_ident')FN[k]=(b,T)=>{FT=T;f(b,T)}} // 让 foil.js 的金光跟着时间走，放在所有场景后面
function cover(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.save();FN.s_hook(1.6,3);g.restore();g.fillStyle=lin(0,1250,0,H,'rgba(8,6,18,0)','rgba(8,6,18,.95)','rgba(8,6,18,1)');g.fillRect(0,1250,W,700);txt('片名',540,1540,214,'#fff4e0');txt('一句副标题',540,1650,64,'#ffc04e')}
