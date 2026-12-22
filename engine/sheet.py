"""python sheet.py 输出目录 名字:小节,小节,… …：每组拼成一张检查图（6 列），最多 5 组并行。小节可写 cover、cards。
另有两个整片检查：seams 每行一个转场，从前到后 6 帧；shots 每场中段一帧，看构图有没有重复。"""
import sys,json,re,subprocess as sp,tempfile,shutil
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
EP=Path(__file__).resolve().parent;S=json.loads((EP/'story.js').read_text().split('=',1)[1].rstrip().rstrip(';'))
def one(a):
    n,bs=a.split(':');fs=[b if b in('cover','cards') else str(round(float(b)*S['bar']*60)) for b in bs.split(',')];d=Path(tempfile.mkdtemp());w=1080 if len(fs)==1 else 330
    r=sp.run(['node',str(EP/'render.mjs'),'stills',str(d),str(w),*fs],capture_output=True,text=True)
    if r.returncode:return n+' 出错: '+r.stderr[:600]
    for i,f in enumerate(fs):shutil.copy(d/(f.rjust(5,'0')+'.jpg'),d/f's{i:03d}.jpg')
    c=min(6,len(fs));sp.run(['ffmpeg','-v','error','-y','-i',str(d/'s%03d.jpg'),'-vf',f'tile={c}x{-(-len(fs)//c)}','-frames:v','1','-q:v','3',str(Path(sys.argv[1])/(n+'.jpg'))],check=True);shutil.rmtree(d);return n+' ok'
def expand(a):
    if a=='shots':
        at=[s['at'] for s in S['shots']]+[S['end']];return ['shots:'+','.join(f'{x+(y-x)*.55:.3f}' for x,y in zip(at,at[1:]))]
    if a!='seams':return [a]
    tr={float(m[0]):(float(m[1]),float(m[2])) for m in re.findall(r'\[([\d.]+),\s*([\d.]+),\s*([\d.]+),\s*(?:\(|dissolve|via)',(EP/'scenes.js').read_text())}
    ks=sorted(set(tr)|{float(s['at']) for s in S['shots'] if s['at']});rows=[]
    for k in ks:
        x,y=tr.get(k,(0,0));rows.append(','.join(f'{max(0,v):.4f}' for v in(k-x-.04,k-x*.6-.005,k-x*.2-.005,k+y*.2+.005,k+y*.6+.005,k+y+.04)))
    return [f'seams{i//4+1}:'+','.join(rows[i:i+4]) for i in range(0,len(rows),4)]
with ThreadPoolExecutor(5) as ex:print(*ex.map(one,[y for x in sys.argv[2:] for y in expand(x)]),sep='\n')
