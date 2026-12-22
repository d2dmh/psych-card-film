"""python new_episode.py 主题 --title 片名 --pick 牌号 [--music 歌曲 --bar 小节秒数 --drop 高潮秒数] [--example]
在 beat-story/episodes/ 下建好可直接出图、渲染的工程。--example 用《你看错了》重制版的完整内容，可当起点改。已有目录不会覆盖。"""
import argparse,json,os,shutil,sys
from pathlib import Path
K=Path(__file__).resolve().parents[1];ROOT=K.parents[2]
p=argparse.ArgumentParser();p.add_argument('name');p.add_argument('--title');p.add_argument('--pick',type=int,default=0);p.add_argument('--music',default=str(ROOT/'7120d49feaaec10574ed1efa221b29ed_MQ.mp3'));p.add_argument('--bar',type=float,default=1.8193);p.add_argument('--drop',type=float,default=91.475);p.add_argument('--example',action='store_true');a=p.parse_args()
D=ROOT/'beat-story/episodes'/a.name
if D.exists():sys.exit(f'已存在，未改动：{D}')
M=Path(a.music).resolve()
if not M.exists():sys.exit(f'找不到歌曲：{M}\n请用 --music 指定，并用 --bar 和 --drop 写上小节秒数和高潮秒数')
if not (ROOT/'beat-story/.claude/skills/beat-story/engine/audio.py').exists():sys.exit('缺少 beat-story 引擎，混音和检查要用它')
shutil.copytree(K/'engine',D);src=K/('example' if a.example else 'template')
for f in('scenes.js','sound.py'):shutil.copy(src/f,D/f)
if a.example:h=D/'index.html';h.write_text(h.read_text().replace('<script src="props.js"></script>','').replace('<script src="dolls.js"></script>',''))  # 范例自带同名道具
S=json.loads((src/'story.js').read_text().split('=',1)[1].rstrip().rstrip(';'))
S.update(title=a.title or(S['title'] if a.example else a.name),topic=a.name,pick=a.pick,music=os.path.relpath(M,D),bar=a.bar);S['anchor']['song']=a.drop
if a.example:S['topic'],S['pick']='煤气灯效应',3
one=lambda k:'[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in S[k])+']'
body=',\n'.join(f'"{k}":'+(one(k) if k in('shots','cues','captions') else json.dumps(v,ensure_ascii=False)) for k,v in S.items())
(D/'story.js').write_text('const STORY={\n'+body+'\n};\n');print(D)
