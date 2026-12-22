# 本集声音。ev(小节, 音色, 音量dB, 左右-1..1, 音高)；lamp(小节) 是开灯。栏目记号的声音自动加。
# w:名字 是 sounds/ 里的采样：switch_* 开关  tick_001 滴答  pluck_* 拨弦  drop_* 水滴  scratch_001 写字  glass_002 玻璃  close_002 按下  1797 1800 1801 环境与气流  2059 消息  2079 2086 2090 余韵
# 引擎自带：tap thud tick cloth swish splash
ev(0,'bloom',3,0,.75);ev(17,'bloom',5,0,.6);ev(17,'thud',5,0,.55)
for i in range(1,8):ev(17+i*.25,'w:switch_004',4-i*.3,(-.5,.5)[i%2],.72+.05*i)
ev(39.1,'w:2090',2)
