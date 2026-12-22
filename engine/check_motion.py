"""python check_motion.py 视频…：逐帧比较，列出画面几乎不动的时段（分段并行，约十几秒）。"""
import sys,subprocess as sp,numpy as np
from concurrent.futures import ThreadPoolExecutor
def one(p):
    b=sp.run(['ffmpeg','-v','error','-threads','2','-i',p,'-vf','scale=180:320:flags=area,format=gray','-f','rawvideo','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.uint8).reshape(-1,320,180).astype(np.int16)
with ThreadPoolExecutor(4) as ex:v=np.concatenate(list(ex.map(one,sys.argv[1:])))
d=np.abs(v[6:]-v[:-6]).mean((1,2));print(len(v),'帧；每 0.1 秒平均变化 中位数',round(float(np.median(d)),2))
low=d<.25;i=0
while i<len(low):
    if low[i]:
        j=i
        while j<len(low) and low[j]:j+=1
        if j-i>=20:print(f'近乎静止 {i/60:.2f}-{j/60:.2f}s')
        i=j
    i+=1
c=np.abs(np.diff(v,axis=0)).mean((1,2));g=[]
for k in np.where(c>9)[0]+1:
    if g and k-g[-1][1]<=2:g[-1][1]=int(k)
    else:g.append([int(k),int(k)])
print('变化剧烈的帧段（帧，小节）',[(a,b,round(a/60/1.8193,2)) for a,b in g])
