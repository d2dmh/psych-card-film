"""python music_map.py 歌曲 --bar 1.8193 --drop 91.475 --at 17：列出每小节响度，用来安排故事的起伏。"""
import argparse,subprocess as sp,numpy as np
p=argparse.ArgumentParser();p.add_argument('song');p.add_argument('--bar',type=float,required=True,help='一小节的秒数 = 240 / BPM');p.add_argument('--drop',type=float,required=True,help='高潮在歌里的秒数');p.add_argument('--at',type=int,default=17);p.add_argument('--bars',type=int,default=41);a=p.parse_args()
x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',a.song,'-ac','1','-ar','8000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32);s=a.drop-a.at*a.bar
print(f'歌长 {len(x)/8000:.1f}s，成片从 {s:.2f}s 开始'+('（早于歌曲开头，减小 --at）' if s<0 else ''))
for k in range(a.bars):
    y=x[max(0,int((s+k*a.bar)*8000)):max(0,int((s+(k+1)*a.bar)*8000))]
    if len(y):d=20*np.log10(np.sqrt((y**2).mean())+1e-9);print(f'{k:3d} {d:6.1f} '+'█'*max(0,int(d+36)))
