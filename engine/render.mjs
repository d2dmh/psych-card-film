// 无头 Chrome 逐帧取图。node render.mjs stills 出图目录 宽 帧…  |  node render.mjs seg 输出.mp4 起帧 止帧 宽
import{spawn}from'node:child_process';import{mkdtempSync,rmSync,writeFileSync}from'node:fs';import{tmpdir}from'node:os';import path from'node:path';
const[mode,dst,...r]=process.argv.slice(2),dir=mkdtempSync(path.join(tmpdir(),'spot-'));
const ch=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','--use-angle=metal','--allow-file-access-from-files','about:blank'],{stdio:['ignore','ignore','pipe']});
let code=0;try{
const ws=await new Promise((ok,no)=>{let s='';ch.stderr.on('data',d=>{s+=d;const m=s.match(/ws:\/\/\S+/);if(m)ok(m[0])});setTimeout(()=>no('Chrome 没有启动'),15000)});
const t=await(await fetch(`http://127.0.0.1:${new URL(ws).port}/json/new?`+encodeURIComponent(new URL('index.html',import.meta.url).href),{method:'PUT'})).json();
const s=new WebSocket(t.webSocketDebuggerUrl);await new Promise(k=>s.onopen=k);let id=0;const w={};s.onmessage=e=>{const m=JSON.parse(e.data);w[m.id]?.(m);delete w[m.id]};
const ev=x=>new Promise((ok,no)=>{w[++id]=m=>m.result?.exceptionDetails?no(m.result.exceptionDetails.exception?.description||JSON.stringify(m.result.exceptionDetails)):ok(m.result?.result?.value);s.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression:x,awaitPromise:true,returnByValue:true}}))});
for(let i=0;;i++){if(await ev('typeof grab')=='function')break;if(i>50)throw'页面脚本没有加载';await new Promise(k=>setTimeout(k,100))}
await ev(`document.fonts.load('900 60px "Songti SC"').then(()=>1)`);if(process.env.NOCAP)await ev('window.NOCAP=1');
if(mode=='stills'){const W=+r[0];for(const f of r.slice(1))writeFileSync(path.join(dst,String(f).padStart(5,'0')+'.jpg'),Buffer.from(await ev(`grab('${f}'=='cover'?'cover':+'${f}',${W})`),'base64'))}
else{const[a,b,W]=r.map(Number);const ff=spawn(process.env.FFMPEG||'ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','60','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','fast','-crf',process.env.CRF||'20','-maxrate','18M','-bufsize','36M','-bf','0','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',dst],{stdio:['pipe','inherit','inherit']});
for(let f=a;f<b;f++){const j=Buffer.from(await ev(`grab(${f},${W},.96)`),'base64');if(!ff.stdin.write(j))await new Promise(k=>ff.stdin.once('drain',k))}ff.stdin.end();code=await new Promise(k=>ff.on('close',k))}
}catch(e){console.error(e);code=1}const gone=new Promise(k=>ch.on('exit',k));ch.kill();await Promise.race([gone,new Promise(k=>setTimeout(k,3000))]);if(ch.exitCode==null&&ch.signalCode==null){ch.kill('SIGKILL');await Promise.race([gone,new Promise(k=>setTimeout(k,2000))])}try{rmSync(dir,{recursive:true,force:true,maxRetries:5})}catch{}process.exit(code);
