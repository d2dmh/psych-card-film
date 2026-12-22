"""python build.py [mix | s01 s07 …]：排拍、混音、渲染、检查。mix 只出音轨；写镜头号就只重渲这些镜头，其余用 .cache/seg 里的。
时间轴和字幕在 story.js，声音在 sound.py，画面在 scenes.js。beat-story 引擎负责排拍、混音、响度。"""
import sys,os,re,csv,json,shutil,subprocess as sp
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import numpy as np
sys.dont_write_bytecode=True
EP=Path(__file__).resolve().parent;ENG=EP.parents[1]/'.claude/skills/beat-story/engine';sys.path[:0]=[str(ENG),str(ENG.parent/'scripts')]
import audio,check
from film import load
S=json.loads((EP/'story.js').read_text().split('=',1)[1].rstrip().rstrip(';'));BAR=S['bar'];MUSIC=(EP/S['music']).resolve();base=audio.foley;cache={}
def splash(rng,sr):
    t=np.arange(int(.9*sr))/sr;n=rng.standard_normal(len(t));k=np.exp(-np.arange(400)/40);y=np.convolve(n,k/k.sum(),'same')*np.exp(-t*9)*3
    for _ in range(26):
        a=rng.uniform(0,.5);q=t-a;f=rng.uniform(380,1500);y+=np.where(q>0,np.sin(6.283*(f*q+f*1.6*q*q))*np.exp(-np.maximum(q,0)*rng.uniform(35,80)),0)*.35
    return y
def synth(name,rng,sr):
    """按画面里的东西合成：veil 灯被遮住（嗡声往下沉）、bloom 灯亮起来（玻璃泛音往上开）、sweep 镜头推过、iris 光圈收放、floor 楼层上移。"""
    L=dict(veil=.9,bloom=1.8,sweep=.55,iris=.5,floor=.42)[name];t=np.arange(int(L*sr))/sr;u=t/L;n=rng.standard_normal(len(t))
    def band(f,q=.18):  # 噪声过一个随时间移动的共振
        y=np.zeros(len(t));a=b=0.
        for i in range(len(t)):
            w=2*np.sin(np.pi*min(f[i],7000)/sr);a+=w*b;h=n[i]-a-q*b;b+=w*h;y[i]=b
        return y
    if name=='veil':ph=np.cumsum(330*2**(-1.2*u))/sr*6.2832;return (np.sin(ph)+.5*np.sin(2.01*ph)+.25*np.sin(3.02*ph))*np.sin(np.pi*u**.35)**1.4*np.exp(-2.2*u)+.02*band(900*2**(-2*u))*np.exp(-4*u)
    if name=='bloom':return sum(np.sin(6.2832*f*t+i)*np.exp(-t*(1.6+.5*i))*np.minimum(1,t/(.012+.02*i))/(1+.7*i) for i,f in enumerate([523.3,784,1046.5,1568,2349,3136]))
    if name=='floor':return band(500+700*np.sin(np.pi*u))*np.sin(np.pi*u)**1.5
    if name=='iris':return band(2600*2**(-2.2*u))*np.sin(np.pi*u)**.8
    return band(350*2**(3*u**1.5))*np.sin(np.pi*u**1.6)**1.3
SYN=('veil','bloom','sweep','iris','floor')
def foley(name,pitch,rng):
    if name in SYN:
        if name not in cache:cache[name]=synth(name,rng,audio.SR)
        x=cache[name];y=np.interp(np.arange(0,len(x)-1,pitch),np.arange(len(x)),x)
    elif name=='splash':y=splash(rng,audio.SR)
    elif name.startswith('w:'):
        if name not in cache:cache[name]=audio.decode(EP/'sounds'/(name[2:]+'.wav')).mean(1)
        x=cache[name];y=np.interp(np.arange(0,len(x)-1,pitch),np.arange(len(x)),x)
    else:return base(name,pitch,rng)
    return y/max(1e-6,abs(y).max())
audio.foley=foley
def ss(a,b,x):x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)
E=[]
def ev(b,s,db=2,pan=0,p=1):E.append((b,s,db,pan,p))
def lamp(b,db=3,pan=0,p=1):ev(b,'w:switch_004',db,pan,p*.72);ev(b,'thud',db-4,pan,p*.8)
def ident(i):
    """栏目记号的声音：每过一张牌响一下，越来越慢；停、灭、亮灯、推进。和 ident.js 的 spinN 对应。"""
    ev(i,'w:1801',2)
    for k in range(12,-1,-1):ev(i+.04+1.46*(1-(k/12.6)**(1/2.6)),'w:tick_001' if k else 'w:switch_001',4 if k else 7,(-.25,.25)[k%2] if k else 0,1.0-.02*(12-k) if k else .8)
    ev(i+1.56,'w:1800',1,0,.6);ev(i+2,'w:switch_004',6,0,.62);ev(i+2,'thud',5,0,.6);ev(i+2.02,'w:2079',2);ev(i+2.62,'w:1801',5,0,.8)
def film_json():
    A=S['anchor'];st=A['song']-A['at']*BAR;ident_at=next((s['at'] for s in S['shots'] if s['fn']=='s_ident'),None)
    q=[(s['at'],s['id'],s['note']) for s in S['shots']]+[tuple(c) for c in S['cues']]
    if ident_at is not None:q+=[(ident_at+1.5,'pause','停住，灯灭，顿一下'),(ident_at+2,'topic','灯亮，牌面揭晓')];ident(ident_at)
    q.sort(key=lambda c:c[0]);end=S['end'];q.append((end-.05,'black','淡出'));cs=[dict(id=i,at=round(st+b*BAR,4),role='cut',action=a,min=.05) for b,i,a in q];cs[0]={'id':q[0][1],'frame':0,'role':'cut','action':q[0][2]}
    json.dump({'title':S['title'],'note':S['note'],'fps':60,'music':{'seconds':round(end*BAR,3),'start':round(st,4),'anchor':{'cue':A['cue'],'at':A['song']},'end_cue':'black','tail':.6},'cues':cs,'shots':[{'id':s['id'],'from':s['id'],'set':'plain'} for s in S['shots']],'captions':[],'caption_mode':'off'},open(EP/'film.json','w'),ensure_ascii=False,indent=1)
def film_():
    film_json();exec((EP/'sound.py').read_text(),globals());f=load(EP,render_check=False,subtitles=False)
    f.events=[dict(frame=min(f.N-1,round(b*BAR*60)),sound=s,db=db,pan=pan,pitch=p,level=None,seconds=.42,cue=max((c for c in f.cues if c['frame_']<=b*BAR*60+1),key=lambda c:c['frame_'])['id']) for b,s,db,pan,p in E];return f
def main():
    os.chdir(EP);F=film_();music=str(MUSIC)
    n=max([int(p.name[1:]) for p in (EP/'runs').glob('v[0-9]*')]+[0])+1
    if 'mix' in sys.argv:
        m=audio.mix(F,music,EP/'mix-test.wav');print(F.N,F.anchor_frame,{c['id']:c['frame_'] for c in F.cues});print([(r['sound'],r['frame'],r['peak_db'],r['music_db']) for r in m['rows'] if not r['audible']],m['warnings'],m['limiter_db'],m['gain']);return
    R=EP/f'runs/v{n:02d}';K=R/'.work';K.mkdir(parents=True);G=EP/'.cache/seg';G.mkdir(parents=True,exist_ok=True);want=sys.argv[1:]
    st=[(x.id,x.f0,x.f1) for x in F.shots];st[-1]=(st[-1][0],st[-1][1],F.N);jobs=[]
    for i,a,b in st:
        if want and i not in want and (G/f'{i}.mp4').exists():continue
        for k,x in enumerate(range(a,b,240)):jobs.append((i,k,x,min(b,x+240)))
    def seg(j):i,k,a,b=j;sp.run(['node','render.mjs','seg',str(K/f'{i}-{k}.mp4'),str(a),str(b),'1080'],check=True,timeout=240)
    with ThreadPoolExecutor(5) as ex:
        mx=ex.submit(audio.mix,F,music,K/'mix.wav');list(ex.map(seg,jobs));m=mx.result()
    for i in {j[0] for j in jobs}:
        ps=[K/f'{j[0]}-{j[1]}.mp4' for j in jobs if j[0]==i];(K/'c.txt').write_text(''.join(f"file '{p.name}'\n" for p in ps));sp.run(['ffmpeg','-v','error','-y','-f','concat','-i',str(K/'c.txt'),'-c','copy',str(G/f'{i}.mp4')],check=True)
    for i,_,_ in st:shutil.copy(G/f'{i}.mp4',K/f'{i}.mp4')
    (K/'l.txt').write_text(''.join(f"file '{i}.mp4'\n" for i,_,_ in st))
    sp.run(['ffmpeg','-v','error','-f','concat','-i',str(K/'l.txt'),'-i',str(K/'mix.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',str(R/'film.mp4')],check=True)
    shutil.copy('film.json',R)
    with (R/'cues.csv').open('w',encoding='utf-8-sig',newline='') as h:
        w=csv.writer(h);w.writerow(['帧','成片秒','原曲秒','cue','动作','拟音']);[w.writerow([c['frame_'],round(c['frame_']/60,3),round(F.source_s(c['frame_']),3),c['id'],c.get('action',''),' '.join(e['sound'] for e in F.events if e['cue']==c['id'])]) for c in F.cues]
    caps=[c[:3] for c in S['captions']]
    for s in S['shots']:
        if s['fn']=='s_ident':caps.append([s['at']+2,s['at']+2.9,S['topic']])
    caps.sort()
    ts=lambda b:(lambda ms:f'00:{ms//60000:02d}:{ms//1000%60:02d},{ms%1000:03d}')(round(b*BAR*1000))
    (R/'story.srt').write_text('\n'.join(f"{i}\n{ts(a)} --> {ts(b)}\n{s.replace('*','')}\n" for i,(a,b,s) in enumerate(caps,1)))
    ok,l,p,err=check.decode_loudness(R/'film.mp4');i=check.probe(R/'film.mp4');an=check.anchor_check(R/'film.mp4',F.anchor_frame,60)
    fast=[(s,round(len(re.sub(r'\W','',s))/((b-a)*BAR),1)) for a,b,s in caps if len(re.sub(r'\W','',s))/((b-a)*BAR)>8]
    rep=[f"{i['frames']}/{F.N} 帧 {i['w']}x{i['h']} {i['fps']} fps，解码{'通过' if ok else err}",f'响度 {l} LUFS，真峰值 {p} dBFS',f'高潮第 {F.anchor_frame} 帧：{an}',f'每秒超过 8 字的字幕：{fast or "无"}',f"被音乐盖住的拟音：{[(r['sound'],r['frame']) for r in m['rows'] if not r['audible']] or '无'}"]+m['warnings']
    (R/'report.txt').write_text('\n'.join(rep));shutil.rmtree(K);print(R,*rep,sep='\n')
if __name__=='__main__':main()
