"""python export_cards.py：cards/cards.js 的 TOPICS 改过以后运行，重新生成 engine/cards.data.js。"""
import base64,json,re,subprocess as sp,tempfile
from pathlib import Path
K=Path(__file__).resolve().parents[1];C=K/'cards';s=(C/'cards.js').read_text();a=s.index('const TOPICS=[');n=len(re.findall(r"^\s*\[\s*['\"]",s[a+14:s.index('function cardFace')],re.M))
with tempfile.TemporaryDirectory() as d:
    sp.run(['node','render.mjs','stills',d,'880',*map(str,range(n+1))],cwd=C,check=True)
    x=['data:image/jpeg;base64,'+base64.b64encode((Path(d)/f'{i:05d}.jpg').read_bytes()).decode() for i in range(n+1)]
(K/'engine/cards.data.js').write_text('// 牌面图：前面按 TOPICS 顺序，最后一张是牌背。由 scripts/export_cards.py 生成\nconst CARD_SRC='+json.dumps(x)+';\n');print(n,'张牌面 + 牌背')
