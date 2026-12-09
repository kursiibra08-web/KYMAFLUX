(()=>{'use strict';
const $=s=>document.querySelector(s),cv=$('#c'),ctx=cv.getContext('2d',{alpha:true,desynchronized:true});
const ACC=[
{n:'Graphite',d:{fg:'#f5f5f7',hot:'#ff453a',on:'#000'},l:{fg:'#1c1c1e',hot:'#ff3b30',on:'#f2f2f7'}},
{n:'Blue',d:{fg:'#0a84ff',hot:'#64d2ff',on:'#fff'},l:{fg:'#007aff',hot:'#ff9500',on:'#fff'}},
{n:'Pink',d:{fg:'#ff375f',hot:'#ffd60a',on:'#fff'},l:{fg:'#ff2d55',hot:'#ff9500',on:'#fff'}},
{n:'Green',d:{fg:'#30d158',hot:'#ffd60a',on:'#000'},l:{fg:'#34c759',hot:'#ff9500',on:'#000'}}];
let pref='auto',isDark=true,T=[];
try{const v=localStorage.getItem('sb-mode');pref=v==='dark'||v==='light'?v:'auto'}catch(e){}
const mql=matchMedia('(prefers-color-scheme: dark)');
function dk(){return pref==='auto'?mql.matches:pref==='dark'}
isDark=dk();
const MDK=['p','onp','pc','onpc','sec','secc','onsecc','ter','s','scl','sc','sch','ons','onsv','out','outv','inv','invon'],SEED=['#5f6b85','#1a73e8','#e8336d','#1e8e3e'];
function okhex(L,C,h){for(let k=0;k<26;k++){const r0=h*Math.PI/180,a=C*Math.cos(r0),b=C*Math.sin(r0),l_=L+.3963377774*a+.2158037573*b,m_=L-.1055613458*a-.0638541728*b,s_=L-.0894841775*a-1.291485548*b,l=l_**3,m=m_**3,s=s_**3,
r=4.0767416621*l-3.3077115913*m+.2309699292*s,g=-1.2684380046*l+2.6097574011*m-.3413193965*s,bl=-.0041960863*l-.7034186147*m+1.707614701*s;
if(r>=-.002&&r<=1.002&&g>=-.002&&g<=1.002&&bl>=-.002&&bl<=1.002){const f=v=>{v=Math.min(1,Math.max(0,v));v=v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055;return Math.round(v*255).toString(16).padStart(2,'0')};return'#'+f(r)+f(g)+f(bl)}C*=.93}return'#808080'}
function hueOf(hex){const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)),
l=Math.cbrt(.4122214708*c[0]+.5363325363*c[1]+.0514459929*c[2]),m=Math.cbrt(.2119034982*c[0]+.6806995451*c[1]+.1073969566*c[2]),s=Math.cbrt(.0883024619*c[0]+.2817188376*c[1]+.6299787005*c[2]);
return(Math.atan2(.0259040371*l+.7827717662*m-.808675766*s,1.9779984951*l-2.428592205*m+.4505937099*s)*180/Math.PI+360)%360}
function mdPal(seed,dark,k){const h=hueOf(seed),t=(h+60)%360,o=(L,C,hh)=>okhex(L,C*k,hh==null?h:hh),n=(L,C)=>okhex(L,C,h);
return dark?{p:o(.8,.13),onp:o(.3,.09),pc:o(.4,.12),onpc:o(.92,.05),sec:o(.8,.05),secc:o(.36,.04),onsecc:o(.92,.03),ter:o(.8,.09,t),s:n(.15,.008),scl:n(.18,.008),sc:n(.205,.009),sch:n(.235,.01),ons:n(.92,.008),onsv:n(.78,.012),out:n(.62,.012),outv:n(.38,.01),inv:n(.92,.008),invon:n(.26,.01)}
:{p:o(.5,.17),onp:'#ffffff',pc:o(.9,.06),onpc:o(.3,.1),sec:o(.5,.05),secc:o(.91,.035),onsecc:o(.3,.05),ter:o(.5,.09,t),s:n(.985,.005),scl:n(.97,.006),sc:n(.955,.007),sch:n(.94,.008),ons:n(.22,.01),onsv:n(.42,.015),out:n(.58,.015),outv:n(.84,.012),inv:n(.3,.01),invon:n(.95,.006)}}
const bgRGB=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');return'rgba('+[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)).join(',')+','};
function build(){if(gs===3){T=ACC.map((a,i)=>{const m=mdPal(SEED[i],isDark,i?1:.3);return{n:a.n,bg:m.s,ink:m.ons,fg:m.p,hot:m.ter,on:m.onp,light:isDark?0:1,md:m}});return}const b=isDark?{bg:'#000',ink:'#f5f5f7'}:{bg:'#f2f2f7',ink:'#1c1c1e',light:1};T=ACC.map(a=>Object.assign({n:a.n},b,isDark?a.d:a.l))}
build();
function syncMode(){document.querySelectorAll('#appSeg button').forEach(b=>b.classList.toggle('on',b.dataset.v===pref))}
function setPref(v){pref=v;try{v==='auto'?localStorage.removeItem('sb-mode'):localStorage.setItem('sb-mode',v)}catch(e){}isDark=dk();build();setTheme(themeI)}
function toggleMode(){setPref(isDark?'light':'dark')}
(mql.addEventListener?mql.addEventListener.bind(mql,'change'):mql.addListener.bind(mql))(()=>{if(pref==='auto'){isDark=mql.matches;build();setTheme(themeI)}});
const LOW=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4;var WSTR=16,gs=0;
let DPRCAP=LOW?1:1.5,W,H,cx,m,mode='bars',themeI=0,sens=1.2,source=null,AC,an,freq,wave,fileNode,micNode,micStream,edges,bs=0,seeking=false;
const N=LOW?40:64,lvl=new Float32Array(N),pk=new Float32Array(N),ws=new Float32Array(100);
const audio=new Audio(),pv=new Float32Array(N),rip=[];let avg=0,lastBeat=0;
function resize(){dirty=3;W=Math.max(1,innerWidth);H=Math.max(1,innerHeight);const d=Math.min(devicePixelRatio||1,DPRCAP,4096/Math.max(W,H));cv.width=W*d|0;cv.height=H*d|0;ctx.setTransform(d,0,0,d,0,0);cx=W/2;layout();ctx.font='11px -apple-system,"SF Pro Text",system-ui,sans-serif'}
addEventListener('resize',resize);
function ensure(){if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();an=AC.createAnalyser();an.fftSize=LOW?1024:2048;an.smoothingTimeConstant=.55;
freq=new Uint8Array(an.frequencyBinCount);WSTR=an.fftSize/128;wave=new Uint8Array(an.fftSize);fileNode=AC.createMediaElementSource(audio);
const hz=AC.sampleRate/an.fftSize;edges=[];for(let i=0;i<=N;i++)edges.push(Math.max(1,Math.round(40*Math.pow(350,i/N)/hz)));
for(let i=1;i<=N;i++)if(edges[i]<=edges[i-1])edges[i]=edges[i-1]+1}
if(AC.state==='suspended')ign(AC.resume())}
function route(k){try{fileNode.disconnect()}catch(e){}try{micNode&&micNode.disconnect()}catch(e){}try{demoBus&&demoBus.disconnect()}catch(e){}an.disconnect();
if(k==='file'){fileNode.connect(an);an.connect(AC.destination)}else if(k==='demo'){demoBus.connect(an);an.connect(AC.destination)}else micNode.connect(an)}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),3800)}
const playB=$('#play'),seek=$('#seek'),micB=$('#mic');
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function stopMic(){if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}micB.classList.remove('on');$('#menuB').classList.remove('rec')}
async function toggleMic(){if(source==='mic'){stopMic();source=null;an.disconnect();$('#title').textContent='No song selected';showHint();return}
try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
ensure();audio.pause();stopDemo();micStream=s;micNode=AC.createMediaStreamSource(s);route('mic');source='mic';showNav();
micB.classList.add('on');$('#menuB').classList.add('rec');$('#hint').classList.add('gone');document.body.classList.add('live');playB.disabled=seek.disabled=true;$('#title').textContent='Listening to the microphone'}
catch(e){toast('Microphone blocked. Allow access in your browser, or upload a track.')}}
function togglePlay(){if(source!=='file')return;ensure();audio.paused?ign(audio.play()):audio.pause()}
function setPlay(on){playB.innerHTML=on?'<svg viewBox="0 0 24 24"><path d="M7.5 5h3v14h-3zM13.5 5h3v14h-3z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';playB.setAttribute('aria-label',on?'Pause':'Play')}
audio.onplay=()=>setPlay(1);audio.onpause=audio.onended=()=>setPlay(0);
audio.ontimeupdate=()=>{if(!seeking)seek.value=audio.duration?audio.currentTime/audio.duration*1000:0;$('#time').textContent=fmt(audio.currentTime)+' / '+fmt(audio.duration);fillR(seek)};
seek.oninput=()=>{fillR(seek);seeking=true;if(audio.duration)audio.currentTime=seek.value/1000*audio.duration;seeking=false};
playB.onclick=togglePlay;$('#file').onclick=()=>$('#pick').click();$('#pick').onchange=e=>{const fs=[...e.target.files];e.target.value='';addFiles(fs)};micB.onclick=toggleMic;
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();dg=0;dropFiles([...e.dataTransfer.files]);endDrag()});
$('#sens').oninput=e=>{sens=+e.target.value;fillR(e.target)};
const MODES=['bars','mirror','ring','wave','flux'];
let prevM=null,swX=0,swY=0,inited=false;
function setMode(k){if(k===mode&&inited){posInd();return}prevM=inited?mode:null;mode=k;swap=RM?0:1;dirty=3;tick();document.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===k));posInd();
const r=mdEl.getBoundingClientRect();swX=r.left+Ltx+Ltw/2;swY=r.top+r.height/2;inited=true}
document.querySelectorAll('#modes button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
function setTheme(i){themeI=i;const t=T[i],r=document.documentElement.style;r.setProperty('--bg',t.bg);r.setProperty('--fg',t.fg);r.setProperty('--hot',t.hot);r.setProperty('--ink',t.ink);r.setProperty('--on',t.on);MDK.forEach(k=>t.md?r.setProperty('--m-'+k,t.md[k]):r.removeProperty('--m-'+k));r.colorScheme=t.light?'light':'dark';
document.querySelectorAll('#themes button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.style.background=T[j].fg});document.body.classList.toggle('light',!!t.light);syncMode();dirty=3}
T.forEach((t,i)=>{const b=document.createElement('button');b.title=t.n;b.setAttribute('aria-label',t.n+' colors');
b.style.background=t.fg;b.onclick=()=>setTheme(i);$('#themes').appendChild(b)});
const FSERR='Fullscreen isn’t available here. Open the artifact in its own tab.';
function fs(){const d=document,r=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);
else{const p=(r.requestFullscreen||r.webkitRequestFullscreen).call(r);p&&p.catch&&p.catch(()=>toast(FSERR))}}catch(e){toast(FSERR)}}
$('#fs').onclick=fs;
addEventListener('keydown',e=>{if(e.key===' '&&/^(INPUT|BUTTON)$/.test(e.target.tagName))return;
if(e.key===' '){e.preventDefault();togglePlay()}else if(e.key==='f'||e.key==='F')fs();else if(e.key==='d'||e.key==='D')toggleMode();else if(e.target.tagName!=='INPUT'&&e.key==='ArrowRight'&&source==='file')audio.currentTime+=5;else if(e.target.tagName!=='INPUT'&&e.key==='ArrowLeft'&&source==='file')audio.currentTime-=5;else if(e.target.tagName!=='INPUT'&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();adj(e.key==='ArrowUp'?.1:-.1)}else if(/^[1-5]$/.test(e.key))setMode(MODES[e.key-1])});
const dock=$('#dock');let ht;
function wake(){dock.classList.remove('idle');document.body.style.cursor='';clearTimeout(ht);
ht=setTimeout(()=>{if(source&&!menuOpen&&!dock.matches(':hover')&&!dock.contains(document.activeElement)){dock.classList.add('idle');document.body.style.cursor='none'}},document.fullscreenElement?1800:3000)}
['pointermove','pointerdown','keydown'].forEach(e=>addEventListener(e,wake));
function update(t,live){let bass=0,mx=0;sensS+=(sens-sensS)*(1-Math.exp(-DT/120));
if(live){an.getByteFrequencyData(freq);if(mode==='wave')an.getByteTimeDomainData(wave);let rm=0;for(let k=2;k<300;k++)if(freq[k]>rm)rm=freq[k];ag+=(rm/255-ag)*(1-Math.exp(-DT/(rm/255>ag?150:2500)));gA+=((autoGain?Math.min(3.5,Math.max(1,.62/Math.max(.08,ag))):1)-gA)*(1-Math.exp(-DT/600))}
for(let i=0;i<N;i++){let v=0;
if(live){let s=0;for(let k=edges[i];k<edges[i+1];k++)s=Math.max(s,freq[k]);v=Math.max(0,(s/255-.08)/.92);v=Math.min(1,Math.pow(v,1.15)*sensS*gA*(1+i/N*.7))}
v+=source?.015:.04+.3*(Math.sin(t*.0012+i*.2)*.5+.5)*(Math.sin(t*.0007-i*.08)*.5+.5)+(i<10?.4*Math.pow(Math.max(0,Math.sin(t*.0105)),10):0);
lvl[i]+=(v-lvl[i])*(1-Math.exp(-DT/(v>lvl[i]?32:150)));pv[i]+=DT*2e-6;pk[i]-=pv[i]*DT;if(lvl[i]>=pk[i]){pk[i]=lvl[i];pv[i]=0}if(i<6)bass+=lvl[i]/6;if(pk[i]>mx)mx=pk[i]}lvMax=mx;
bs+=(bass-bs)*(1-Math.exp(-DT/60));avg+=(bass-avg)*(1-Math.exp(-DT/1100));
if(bass>avg*1.3+.05&&t-lastBeat>230&&(live||!source)){lastBeat=t;rip.push(t)}
}
function rb(x,y,w,h){ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,Math.min(w,h)/2):ctx.rect(x,y,w,h);ctx.fill()}
function bars(){const t=T[themeI],U=cB-cT,base=cT+U*.8,rh=U*.2-6,mh=U*.72,bw=W/N,g=Math.max(2,bw*.3),w=bw-g,lite=gs===2;
ctx.fillStyle=t.fg;
for(let i=0;i<N;i++){const v=lvl[i],h=Math.max(w,v*mh);ctx.globalAlpha=.5+.5*v;rb(i*bw+g/2,base-h,w,h)}
ctx.save();ctx.beginPath();ctx.rect(0,base+4,W,rh);ctx.clip();
for(let i=0;i<N;i++){const v=lvl[i],h=Math.max(w,Math.min(v*mh*.42,rh));ctx.globalAlpha=lite?.16:(.5+.5*v)*.4;rb(i*bw+g/2,base+6,w,h)}
if(!lite){ctx.globalAlpha=1;const f=ctx.createLinearGradient(0,base+4,0,base+4+rh);
if(wOn){ctx.globalCompositeOperation='destination-out';f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,1)')}
else{const c0=bgRGB(t.bg);f.addColorStop(0,c0+'0)');f.addColorStop(1,c0+'1)');ctx.fillStyle=t.bg}
ctx.fillStyle=f;ctx.fillRect(0,base+4,W,rh)}
ctx.restore();
ctx.fillStyle=t.hot;ctx.globalAlpha=.9;for(let i=0;i<N;i++)rb(i*bw+g/2,base-pk[i]*mh-w-6,w,w);
ctx.globalAlpha=.4;ctx.fillStyle=t.ink;showLbl&&[[100,'100 Hz'],[1000,'1 kHz'],[10000,'10 kHz']].map(([f,l])=>[Math.round(N*Math.log(f/40)/Math.log(350)),l]).forEach(([i,s])=>ctx.fillText(s,i*bw,cT+14));ctx.globalAlpha=1}
function mirror(){const t=T[themeI],c=cy,bw=W/N,g=Math.max(2,bw*.3),w=bw-g;ctx.fillStyle=t.fg;
for(let i=0;i<N;i++){const v=lvl[i],h=Math.max(w,v*(cB-cT)*.45),x=i*bw+g/2;ctx.globalAlpha=.5+.5*v;rb(x,c-h,w,h*2)}ctx.globalAlpha=1}
function ring(tm){const t=T[themeI],r=m*.2*(1+bs*.15),len=m*.32,ox=cx,oy=cy;ctx.lineCap='round';ctx.lineWidth=Math.max(2.5,Math.PI*r/N);ctx.strokeStyle=t.fg;
for(let i=0;i<N;i++){const a=i/N*Math.PI*2-Math.PI/2,c=Math.cos(a),s=Math.sin(a),l=r+10+lvl[i]*len;ctx.globalAlpha=.5+.5*lvl[i];ctx.beginPath();ctx.moveTo(ox+c*(r+10),oy+s*(r+10));ctx.lineTo(ox+c*l,oy+s*l);ctx.stroke()}
ctx.globalAlpha=.3;ctx.lineWidth=1;ctx.beginPath();ctx.arc(ox,oy,r,0,7);ctx.stroke();ctx.globalAlpha=1;ripples(tm,ox,oy,r+len*.5);sparks(ox,oy,r)}
function waveM(t,live){const th=T[themeI],P=96,r=m*.22*(1+bs*.2),ox=cx,oy=cy;
for(let k=0;k<=P;k++){const tg=live?(wave[k*WSTR]-128)/128*sensS*gA:Math.sin(t*.002+k*.2)*.04;ws[k]+=(tg-ws[k])*(1-Math.exp(-DT/45))}
ctx.strokeStyle=th.fg;ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();
for(let k=0;k<=P;k++){const w=k>P*.88?(P-k)/(P*.12):1,v=ws[k]*w+ws[0]*(1-w),a=k/P*Math.PI*2-Math.PI/2,rad=r+v*m*.4;
ctx[k?'lineTo':'moveTo'](ox+Math.cos(a)*rad,oy+Math.sin(a)*rad)}
ctx.closePath();ctx.stroke();ripples(t,ox,oy,r+m*.1);sparks(ox,oy,r)}
function ripples(t,ox,oy,r0){const th=T[themeI];ctx.lineWidth=1.5;ctx.strokeStyle=th.hot;while(rip.length&&t-rip[0]>1100)rip.shift();
for(const b of rip){const k=(t-b)/1100,e=1-Math.pow(1-k,3);ctx.globalAlpha=(1-k)*.6;ctx.beginPath();ctx.arc(ox,oy,r0+e*m*.3,0,7);ctx.stroke()}ctx.globalAlpha=1}
const PN=LOW?90:200,PX=new Float32Array(PN),PY=new Float32Array(PN),VX=new Float32Array(PN),VY=new Float32Array(PN),LF=new Float32Array(PN),SZ=new Float32Array(PN);let pi=0,lb=0;
function sparks(ox,oy,r){const th=T[themeI];if(lb!==lastBeat){lb=lastBeat;for(let n=0;n<24;n++){const a=n/24*Math.PI*2,k=pi++%PN,sp=2.5+Math.random()*2.5;PX[k]=ox+Math.cos(a)*r;PY[k]=oy+Math.sin(a)*r;VX[k]=Math.cos(a)*sp;VY[k]=Math.sin(a)*sp;LF[k]=1;SZ[k]=2.5+Math.random()*1.5}}
ctx.fillStyle=th.hot;const k=DT/16.7;for(let i=0;i<PN;i++){if(LF[i]<=0)continue;PX[i]+=VX[i]*k;PY[i]+=VY[i]*k;VX[i]*=.985;VY[i]*=.985;LF[i]-=.011*k;ctx.globalAlpha=Math.max(0,LF[i])*.9;ctx.beginPath();ctx.arc(PX[i],PY[i],Math.max(.4,SZ[i]*LF[i]),0,7);ctx.fill()}ctx.globalAlpha=1}
const FN=LOW?110:240,TL=LOW?5:9,FX=new Float32Array(FN),FY=new Float32Array(FN),TX=new Float32Array(FN*TL),TY=new Float32Array(FN*TL);let fInit=0,fh=0;
function fSpawn(i){const x=Math.random()*W,y=cT+Math.random()*(cB-cT);FX[i]=x;FY[i]=y;for(let j=0;j<TL;j++){TX[i*TL+j]=x;TY[i*TL+j]=y}}
function flux(t){const th=T[themeI],k=DT/16.7,FNa=gs===2?Math.min(FN,110):FN,s1=t*.0003,s2=t*.0002,s3=t*.0004,ka=5/m,kb=6/m,kc=3.4/m,r1=ka/kb,r2=kc/kb;
if(!fInit){for(let i=0;i<FN;i++)fSpawn(i);fInit=1}
fh=(fh+1)%TL;ctx.lineCap='round';ctx.lineJoin='round';
for(let i=0;i<FNa;i++){const x=FX[i],y=FY[i],b=lvl[(i*7)%N],A=x*ka+s1,B=y*kb-s2,C=(x+y)*kc+s3;
let vx=(-Math.sin(A)*Math.sin(B)+.5*Math.cos(C)*r2)*1.3,vy=-(Math.cos(A)*Math.cos(B)*r1+.5*Math.cos(C)*r2)*1.3;
const dx0=x-cx,dy0=y-cy,d=Math.hypot(dx0,dy0)+1,sw=bs*1.6,rd=bs*.9;
vx+=-dy0/d*sw+dx0/d*rd;vy+=dx0/d*sw+dy0/d*rd;
const sp=(.9+b*4+bs*2)*k;FX[i]=x+vx*sp;FY[i]=y+vy*sp;
if(FX[i]<0||FX[i]>W||FY[i]<cT||FY[i]>cB||Math.random()<.004*k)fSpawn(i);else{TX[i*TL+fh]=FX[i];TY[i*TL+fh]=FY[i]}
ctx.globalAlpha=.3+.7*b;ctx.strokeStyle=b>.7?th.hot:th.fg;ctx.lineWidth=1.2+b*2.2;ctx.beginPath();
for(let j=0;j<TL;j++){const q=i*TL+(fh-j+TL)%TL;j?ctx.lineTo(TX[q],TY[q]):ctx.moveTo(TX[q],TY[q])}ctx.stroke()}
ctx.globalAlpha=1}
let lastT=0,acc=0,fc=0,pl=0,FPSCAP=0,ES=1,lastDraw=0,pt=0,DT=16.7,swap=0,ag=.5,gA=1,sensS=1.2,autoGain=1,showLbl=0,autoSave=1,lib=[],queue=[],qI=0,curId=null,wOn=false,wImg=null,dirty=3,lvMax=1;
function perf(t){if(document.hidden){lastT=0;return}const d=t-lastT;lastT=t;if(d>0&&d<250){acc+=d;if(++fc===45){const a=acc/fc;acc=fc=0;if(a>((FPSCAP||!source)?40:25)&&pl<4){pl++;degrade()}}}}
function degrade(){if(pl===1){REFRACT=false;document.querySelectorAll('.glass').forEach(g=>g.style.removeProperty('--rf'))}else if(pl===2){DPRCAP=1;resize()}else if(pl===3)setGlass(2,false);else{FPSCAP=30;ES=1.6}
if(pl>=3)toast('Reduced some effects to keep it smooth.')}
const VM={bars,mirror,ring,wave:waveM,flux};
function frame(t){try{frame0(t)}catch(e){soft(e,e&&e.message);requestAnimationFrame(frame)}}
function frame0(t){if((FPSCAP||!source)&&t-lastDraw<29){requestAnimationFrame(frame);return}lastDraw=t;perf(t);DT=Math.min(50,t-pt||16.7);pt=t;if(source==='file'&&audio.paused&&mode!=='flux'&&swap===0&&lvMax<.012&&t-lastBeat>1300&&dirty<=0){lastDraw=t;requestAnimationFrame(frame);return}if(dirty>0)dirty--;if(wOn&&wZoom&&!wBlur&&gs!==2)wallEl.style.transform='scale('+(1+bs*.04).toFixed(4)+')';const live=!!an&&(source==='mic'||source==='demo'||(source==='file'&&!audio.paused));update(t,live);
if(wOn)ctx.clearRect(0,0,W,H);else{ctx.fillStyle=T[themeI].bg;ctx.fillRect(0,0,W,H)}if(gs<2&&!wOn&&!T[themeI].light){const th=T[themeI],g=ctx.createRadialGradient(cx,cy,0,cx,cy,m*.95);g.addColorStop(0,th.fg);g.addColorStop(1,th.bg);ctx.globalAlpha=.04+Math.min(.2,bs*.2);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}if(swap>0&&prevM){ctx.save();VM[prevM](t,live);ctx.restore()}
ctx.save();
if(swap>0){const e=1-swap,rr=(1-Math.pow(1-e,3))*Math.hypot(W,H)+8;ctx.beginPath();ctx.arc(swX,swY,rr,0,7);ctx.clip();if(prevM){if(wOn)ctx.clearRect(0,0,W,H);else{ctx.fillStyle=T[themeI].bg;ctx.fillRect(0,0,W,H)}}}
const zz=1+bs*.02;ctx.translate(cx,cy);ctx.scale(zz,zz);ctx.translate(-cx,-cy);VM[mode](t,live);ctx.restore();
if(swap>0)swap=Math.max(0,swap-DT/560);requestAnimationFrame(frame)}
function posInd(inst){const a=$('#modes .on');if(!a)return;const e=gs===3?0:6;Ltx=a.offsetLeft-e;Ltw=a.offsetWidth+2*e;if(inst||!Linit||RM){Lx=Ltx;Lw=Ltw;Lv=Lwv=0;Linit=true;lensApply()}else lensKick()}
let g0=LOW?2:(matchMedia('(pointer:coarse)').matches?3:0);try{const st=localStorage.getItem('sb-glass');if(st!==null&&/^[0-3]$/.test(st))g0=+st}catch(e){}
function setGlass(g,keep=true){gs=g;const B=document.body.classList;B.toggle('clear',g===1);B.toggle('lite',g===2);B.toggle('material',g===3);const cap=LOW||g===2?1:1.5;if(cap!==DPRCAP){DPRCAP=cap;resize()}dirty=3;build();setTheme(themeI);posInd(true);document.querySelectorAll('#glSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.v===g));
document.querySelectorAll('.glass').forEach(e=>g===1?refract(e):e.style.removeProperty('--rf'));if(keep)try{localStorage.setItem('sb-glass',g)}catch(e){}}
document.querySelectorAll('#glSeg button').forEach(b=>b.onclick=()=>setGlass(+b.dataset.v));
let pm=0;addEventListener('pointermove',e=>{const g=e.target.closest&&e.target.closest('.glass');if(!g||pm||gs>=2)return;pm=1;requestAnimationFrame(()=>{pm=0;const b=g.getBoundingClientRect();g.style.setProperty('--hx',e.clientX-b.left+'px');g.style.setProperty('--hy',e.clientY-b.top+'px')})});
let REFRACT=/Chrome\//.test(navigator.userAgent)&&CSS.supports('backdrop-filter','url(#a) blur(1px)');
function mapURL(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),d=im.data,hw=w/2,hh=h/2,r=Math.min(hh,28),B=Math.min(h*.5,26);
for(let j=0;j<h;j++)for(let i=0;i<w;i++){const px=i+.5-hw,py=j+.5-hh,qx=Math.abs(px)-(hw-r),qy=Math.abs(py)-(hh-r);let dist,nx=0,ny=0;
if(qx>0&&qy>0){const l=Math.hypot(qx,qy);dist=l-r;nx=qx/l*Math.sign(px);ny=qy/l*Math.sign(py)}else if(qx>qy){dist=qx-r;nx=Math.sign(px)}else{dist=qy-r;ny=Math.sign(py)}
const din=-dist,t=din<B?Math.pow(1-Math.max(din,0)/B,2):0,o=(j*w+i)*4;d[o]=128-nx*t*127;d[o+1]=128-ny*t*127;d[o+2]=128;d[o+3]=255}
x.putImageData(im,0,0);return c.toDataURL()}
const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');defs.setAttribute('width',0);defs.setAttribute('height',0);defs.style.position='absolute';document.body.appendChild(defs);
function refract(el){if(!REFRACT||!document.body.classList.contains('clear'))return;const id='lg-'+el.id,w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;const o=document.getElementById(id);o&&o.remove();
defs.insertAdjacentHTML('beforeend',`<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${mapURL(w,h)}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="44" xChannelSelector="R" yChannelSelector="G"/></filter>`);
el.style.setProperty('--rf',`url(#${id})`)}
const ro=new ResizeObserver(es=>es.forEach(e=>refract(e.target)));document.querySelectorAll('.glass').forEach(g=>ro.observe(g));
addEventListener('resize',posInd);document.fonts&&document.fonts.ready.then(posInd);
let cT=70,cB=600,cy=330;
function layout(){const g=$('#g0').getBoundingClientRect(),t=$('#top').getBoundingClientRect();cT=t.bottom+14;cB=Math.max(cT+120,g.top-14);cy=(cT+cB)/2;m=Math.min(W,cB-cT);$('#toast').style.top='auto';$('#toast').style.bottom=(H-g.top+10)+'px';$('#hint').style.paddingTop=cT+'px';$('#hint').style.paddingBottom=Math.max(12,H-cB)+'px';$('#menu').style.top=(t.bottom+8)+'px'}
const lro=new ResizeObserver(layout);lro.observe($('#g0'));lro.observe($('#top'));
let tp=0;addEventListener('pointermove',e=>{if(tp||gs>=2)return;tp=1;requestAnimationFrame(()=>{tp=0;document.documentElement.style.setProperty('--tilt',((e.clientX/W-.5)*2).toFixed(2))})});
const h1=$('#hint h1'),h1t=h1.textContent;let dg=0;
function endDrag(){h1.textContent=h1t;$('#hint').classList.remove('drag');if(source)$('#hint').classList.add('gone')}
addEventListener('dragenter',()=>{dg++;$('#hint').classList.remove('gone');$('#hint').classList.add('drag');h1.textContent='Drop to play'});
addEventListener('dragleave',()=>{if(--dg<=0){dg=0;endDrag()}});
function adj(d){const sl=$('#sens');sl.value=Math.min(3,Math.max(.4,+sl.value+d));sens=+sl.value;fillR(sl)}
const menu=$('#menu'),menuB=$('#menuB');let menuOpen=false;
function showPg(x){const n=x===true?'set':x===false?'main':x;['Main','Set','Wall','Lib'].forEach(k=>$('#pg'+k).hidden=k.toLowerCase()!==n)}
function openMenu(){refreshCont();menuOpen=true;document.body.classList.add('menu-open');showPg(false);menu.classList.remove('shut');menuB.setAttribute('aria-expanded','true')}
function closeMenu(){menuOpen=false;document.body.classList.remove('menu-open');menu.classList.add('shut');menuB.setAttribute('aria-expanded','false')}
menuB.onclick=()=>menuOpen?closeMenu():openMenu();
$('#toSet').onclick=()=>showPg(true);$('#toMain').onclick=()=>showPg(false);
document.querySelectorAll('#pgMain [data-close]').forEach(b=>b.addEventListener('click',closeMenu));
addEventListener('pointerdown',e=>{if(menuOpen&&!menu.contains(e.target)&&!menuB.contains(e.target))closeMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen)closeMenu()});
try{autoGain=localStorage.getItem('sb-ag')==='0'?0:1;showLbl=localStorage.getItem('sb-lbl')==='1'?1:0;autoSave=localStorage.getItem('sb-as')==='0'?0:1}catch(e){}
function bindSeg(id,key,get,set){const bs=document.querySelectorAll('#'+id+' button'),sync=()=>bs.forEach(b=>b.classList.toggle('on',+b.dataset.v===get()));bs.forEach(b=>b.onclick=()=>{set(+b.dataset.v);try{localStorage.setItem(key,get())}catch(e){}sync()});sync()}
bindSeg('agSeg','sb-ag',()=>autoGain,v=>autoGain=v);bindSeg('lbSeg','sb-lbl',()=>showLbl,v=>{showLbl=v;dirty=3});
let demoT=null,demoBus,nextB=0,stp=0,noiseB;
function startDemo(){stopMic();ensure();audio.pause();stopDemo();
if(!demoBus){demoBus=AC.createGain();demoBus.gain.value=.55;const L=AC.sampleRate*.06|0;noiseB=AC.createBuffer(1,L,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<L;i++)d[i]=Math.random()*2-1}
route('demo');source='demo';showNav();nextB=AC.currentTime+.05;stp=0;demoT=setInterval(sched,25);
$('#title').textContent='Sample beat';playB.disabled=seek.disabled=true;$('#hint').classList.add('gone');document.body.classList.add('live');wake()}
function stopDemo(){if(demoT){clearInterval(demoT);demoT=null}}
function envl(g,t,a,d,k){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(k,t+a);g.gain.exponentialRampToValueAtTime(.001,t+a+d)}
function sched(){while(nextB<AC.currentTime+.15){note(nextB,stp++);nextB+=.15}}
function note(t,n){const s=n%16,o=(f,type,k,a,d,lp)=>{const x=AC.createOscillator(),g=AC.createGain();x.type=type;x.frequency.setValueAtTime(f,t);envl(g,t,a,d,k);if(lp){const b=AC.createBiquadFilter();b.type='lowpass';b.frequency.value=lp;x.connect(b);b.connect(g)}else x.connect(g);g.connect(demoBus);x.start(t);x.stop(t+a+d+.05);return x},B=[0,3,6,10,12];
if(s%4===0){const x=o(150,'sine',.95,.003,.28);x.frequency.exponentialRampToValueAtTime(42,t+.14)}
if(s%2===1){const h=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();h.buffer=noiseB;f.type='highpass';f.frequency.value=7000;envl(g,t,.002,.05,.22);h.connect(f);f.connect(g);g.connect(demoBus);h.start(t)}
if(B.includes(s))o([55,55,65.4,49,73.4][B.indexOf(s)],'sawtooth',.35,.01,.25,500);
if(s===0)[220,277.2,329.6].forEach(f=>o(f,'triangle',.07,.4,2.2));
if(s===8||s===14)o(880,'square',.06,.003,.09,2400)}
let curName='',acted=false;
addEventListener('pointerdown',()=>acted=true,{once:true});
function tick(){if(acted&&navigator.vibrate)try{navigator.vibrate(8)}catch(e){}}
function saveLast(){if(source==='file'&&curId!=null&&audio.currentTime>1)try{localStorage.setItem('sb-last',JSON.stringify({n:curName,id:curId,t:Math.floor(audio.currentTime)}))}catch(e){}}
setInterval(saveLast,4000);addEventListener('pagehide',saveLast);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveLast()});
const shortN=n=>n.length>22?n.slice(0,21)+'…':n,isAudio=f=>/^audio|video/.test(f.type)||/\.(mp3|wav|ogg|m4a|flac|aac|opus|weba|webm)$/i.test(f.name);
function refreshCont(){let o=null;try{o=JSON.parse(localStorage.getItem('sb-last')||'null')}catch(e){}const b=$('#contB'),h=$('#h-cont'),ok=o&&Number.isInteger(o.id)&&typeof o.n==='string'&&Number.isFinite(o.t)&&o.t>=0&&o.t<345600&&lib.some(x=>x.id===o.id);
b.hidden=h.hidden=!ok;if(ok){const t='Continue: '+shortN(o.n.replace(/\.[^.]+$/,''))+' · '+fmt(o.t),go=()=>{queue=lib.map(x=>x.id);qI=queue.indexOf(o.id);playId(o.id,o.t)};b.textContent=h.textContent=t;b.onclick=h.onclick=go}}
async function shareVisual(){try{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d');x.fillStyle=T[themeI].bg;x.fillRect(0,0,c.width,c.height);if(wOn&&wImg){const iw=wImg.width,ih=wImg.height,k=Math.max(c.width/iw,c.height/ih);x.drawImage(wImg,(c.width-iw*k)/2,(c.height-ih*k)/2,iw*k,ih*k);x.globalAlpha=wDim/100;x.fillRect(0,0,c.width,c.height);x.globalAlpha=1}x.drawImage(cv,0,0);const d=c.width/W;
x.fillStyle=T[themeI].ink;x.globalAlpha=.8;x.font='600 '+16*d+'px -apple-system,system-ui,sans-serif';x.fillText((source?$('#title').textContent+' · ':'')+'Kymaflux',20*d,c.height-20*d);
const blob=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([blob],'kymaflux.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Kymaflux'});else toast('Sharing isn’t available here. Try opening the page in its own tab on your phone.')}
catch(e){if(e.name!=='AbortError')toast('Couldn’t share this one.')}}
$('#shareB').onclick=shareVisual;refreshCont();
let Lx=0,Lw=60,Lv=0,Lwv=0,Ltx=0,Ltw=60,Lps=1,Lpv=0,Lpt=1,Lrun=false,Linit=false,Llast=0,Ldrag=null,Lsup=false;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,mdEl=$('#modes'),lensEl=$('#lens'),linEl=$('#lin');
document.querySelectorAll('#modes .tab').forEach(b=>{const c=document.createElement('span');c.className='tabc';c.textContent=b.textContent;linEl.appendChild(c)});
function lensApply(){if(!isFinite(Lx)||!isFinite(Lw)||!isFinite(Lv)){Lx=Ltx;Lw=Ltw;Lv=Lwv=0}const sp=Math.abs(Lv),st=Math.min(70,sp*.05),w=Lw+st,l=Lx-st/2,sy=1-st/300,sk=gs===3?0:Math.max(-8,Math.min(8,-Lv*.004)),cs=Math.min(1,sp/1200);
lensEl.style.width=w+'px';lensEl.style.setProperty('--cs',cs.toFixed(3));lensEl.style.transform='translateX('+l+'px) skewX('+sk+'deg) scale('+Lps+','+(Lps*sy)+')';
linEl.style.transformOrigin=(l+w/2)+'px 50%';linEl.style.transform='translateX('+(-l)+'px) scale('+(gs===3?1:1.16+.06*cs)+')'}
function lensTick(ts){let rem=Math.min(.05,(ts-Llast)/1000||.016);Llast=ts;
while(rem>0){const h=Math.min(rem,.004);rem-=h;let a=260*(Ltx-Lx)-22*Lv;Lv+=a*h;Lx+=Lv*h;a=320*(Ltw-Lw)-25*Lwv;Lwv+=a*h;Lw+=Lwv*h;a=420*(Lpt-Lps)-20*Lpv;Lpv+=a*h;Lps+=Lpv*h}
if(Math.abs(Ltx-Lx)<.2&&Math.abs(Lv)<2&&Math.abs(Ltw-Lw)<.2&&Math.abs(Lwv)<2&&Math.abs(Lpt-Lps)<.002&&Math.abs(Lpv)<.05){Lx=Ltx;Lw=Ltw;Lps=Lpt;Lv=Lwv=Lpv=0;lensApply();Lrun=false;return}
lensApply();requestAnimationFrame(lensTick)}
function lensKick(){if(!Lrun){Lrun=true;Llast=performance.now();requestAnimationFrame(lensTick)}}
mdEl.addEventListener('pointerdown',e=>{if(e.button>0)return;Lsup=false;Ldrag={x0:e.clientX,m:0,id:e.pointerId};Lpt=1.1;lensKick()});
mdEl.addEventListener('pointermove',e=>{if(!Ldrag||e.pointerId!==Ldrag.id)return;
if(!Ldrag.m&&Math.abs(e.clientX-Ldrag.x0)>(e.pointerType==='mouse'?5:12)){Ldrag.m=1;try{mdEl.setPointerCapture(e.pointerId)}catch(_){}}
if(Ldrag.m){const r=mdEl.getBoundingClientRect(),b=mdEl.querySelectorAll('.tab'),pad=gs===3?0:6,lo=b[0].offsetLeft-pad,hi=b[b.length-1].offsetLeft+b[b.length-1].offsetWidth+pad-Ltw;Ltx=Math.max(lo,Math.min(hi,e.clientX-r.left-Ltw/2));lensKick()}});
function lensUp(){if(!Ldrag)return;const d=Ldrag;Ldrag=null;Lpt=1;
if(d.m){const c=Ltx+Ltw/2;let best=null,bd=1e9;mdEl.querySelectorAll('.tab').forEach(b=>{const x=Math.abs(b.offsetLeft+b.offsetWidth/2-c);if(x<bd){bd=x;best=b}});if(!best)best=mdEl.querySelector('.tab.on');Lsup=true;if(best)setMode(best.dataset.m)}
posInd();lensKick()}
mdEl.addEventListener('pointerup',lensUp);mdEl.addEventListener('pointercancel',lensUp);
mdEl.addEventListener('click',e=>{if(Lsup){e.stopPropagation();e.preventDefault();Lsup=false}},true);
const MAXF=250*1048576,MAXN=50;let adding=false;
const cleanName=n=>String(n==null?'':n).normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').trim().slice(0,120)||'Untitled';
const okRec=r=>!!r&&Number.isInteger(r.id)&&typeof r.name==='string'&&Number.isFinite(r.size)&&r.size>0&&r.size<=MAXF&&Number.isFinite(r.added);
async function sniffOK(f){try{const u=new Uint8Array(await f.slice(0,16).arrayBuffer()),t=String.fromCharCode(...u.slice(0,12));
return(u[0]===0x49&&u[1]===0x44&&u[2]===0x33)||(u[0]===0xFF&&(u[1]&0xE0)===0xE0)||(t.startsWith('RIFF')&&t.slice(8,12)==='WAVE')||t.startsWith('OggS')||t.startsWith('fLaC')||t.slice(4,8)==='ftyp'||t.startsWith('FORM')||(u[0]===0x1A&&u[1]===0x45&&u[2]===0xDF&&u[3]===0xA3)}catch(e){return false}}
async function vetFiles(fs){fs=fs.slice(0,MAXN);const ok=[];let bad=0;for(const f of fs){if(f&&f.size>0&&f.size<=MAXF&&isAudio(f)&&await sniffOK(f))ok.push(f);else bad++}
if(bad)toast(bad+(bad===1?' file was':' files were')+' skipped: not a real audio file, or larger than 250 MB.');return ok}
const ign=p=>{if(p&&p.catch)p.catch(()=>{})};
let errT=0,lastErr='';const soft=(err,msg)=>{const nm=err&&err.name||'Error',tx=String(msg||(err&&err.message)||'').slice(0,90);
if(/ResizeObserver loop|Script error/i.test(tx)||nm==='AbortError'||nm==='NotAllowedError')return;
try{console.warn('Kymaflux:',err||msg)}catch(_){}lastErr=nm+': '+tx;const d=$('#diag');if(d)d.textContent='Last problem: '+lastErr;
const n=Date.now();if(n-errT>4000){errT=n;toast('Something went wrong ('+nm+'). Your songs are safe.')}};
addEventListener('error',e=>soft(e.error,e.message));addEventListener('unhandledrejection',e=>{e.preventDefault();soft(e.reason,e.reason&&e.reason.message)});
audio.addEventListener('error',()=>{if(audio.getAttribute('src'))toast('Couldn’t play that file. It may be damaged.')});
addEventListener('pagehide',()=>{if(micStream)stopMic()});
let hidT=0;document.addEventListener('visibilitychange',()=>{clearTimeout(hidT);if(document.hidden&&source==='mic')hidT=setTimeout(()=>{if(document.hidden&&source==='mic'){stopMic();source=null;try{an.disconnect()}catch(e){}$('#title').textContent='No song selected';showHint()}},60000)});
let eraseArm=0;$('#eraseB').onclick=async()=>{const b=$('#eraseB');if(!eraseArm){eraseArm=1;b.textContent='Tap again to erase';setTimeout(()=>{eraseArm=0;b.textContent='Erase All'},4000);return}
eraseArm=0;b.textContent='Erase All';audio.pause();audio.removeAttribute('src');audio.load();stopMic();stopDemo();source=null;queue=[];lib=[];curId=null;
try{const d=await db();d.close()}catch(e){}dbp=null;await new Promise(r=>{try{const q=indexedDB.deleteDatabase('kymaflux');q.onsuccess=q.onerror=q.onblocked=()=>r()}catch(e){r()}});
try{Object.keys(localStorage).filter(k=>k.startsWith('sb-')).forEach(k=>localStorage.removeItem(k))}catch(e){}wp='none';wDim=45;wBlur=0;wZoom=1;setC(null);loadWall();
refreshLib();refreshCont();showNav();$('#title').textContent='No song selected';playB.disabled=seek.disabled=true;showHint();toast('All saved songs and settings were erased.');setTimeout(()=>location.reload(),1100)};
let dbp=null,objUrl=null;
function db(){return dbp||(dbp=new Promise((res,rej)=>{try{const r=indexedDB.open('kymaflux',2);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('tracks'))d.createObjectStore('tracks',{keyPath:'id',autoIncrement:true});if(!d.objectStoreNames.contains('blobs'))d.createObjectStore('blobs');if(!d.objectStoreNames.contains('wall'))d.createObjectStore('wall')};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();res(r.result)};r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('blocked'))}catch(e){rej(e)}}))}
const rq=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function libList(){const d=await db();lib=(await rq(d.transaction('tracks').objectStore('tracks').getAll())).filter(okRec).map(r=>({id:r.id,name:cleanName(r.name),size:r.size,added:r.added})).sort((a,b)=>a.added-b.added)}
async function libAdd(f){const ex=lib.find(x=>x.name===cleanName(f.name)&&x.size===f.size);if(ex)return ex.id;if(lib.length>=300){const e=new Error('full');e.name='LibFull';throw e}const d=await db(),m={name:cleanName(f.name),size:f.size,added:Date.now()};
return new Promise((res,rej)=>{const t=d.transaction(['tracks','blobs'],'readwrite'),q=t.objectStore('tracks').add(m);q.onsuccess=()=>{t.objectStore('blobs').put(f,q.result);m.id=q.result};t.oncomplete=()=>{lib.push(m);res(m.id)};t.onerror=t.onabort=()=>rej(t.error||new Error('abort'))})}
async function libBlob(id){const d=await db();const b=await rq(d.transaction('blobs').objectStore('blobs').get(id));return b instanceof Blob&&b.size<=MAXF?b:null}
async function libDel(id){const d=await db();await new Promise(r=>{const t=d.transaction(['tracks','blobs'],'readwrite');t.objectStore('tracks').delete(id);t.objectStore('blobs').delete(id);t.oncomplete=r;t.onerror=r});lib=lib.filter(x=>x.id!==id)}
function persistOnce(){try{navigator.storage&&navigator.storage.persist&&ign(navigator.storage.persist())}catch(e){}}
function showNav(){$('#prevB').hidden=$('#nextB').hidden=!(source==='file'&&queue.length>1)}
function startTrack(b,name,id,t0){stopMic();stopDemo();ensure();if(objUrl)URL.revokeObjectURL(objUrl);objUrl=URL.createObjectURL(b);audio.src=objUrl;curName=name;curId=id;
if(t0>1)audio.addEventListener('loadedmetadata',()=>{audio.currentTime=Math.max(0,Math.min(t0,(audio.duration||t0)-1))},{once:true});
route('file');source='file';$('#title').textContent=name.replace(/\.[^.]+$/,'');playB.disabled=seek.disabled=false;$('#hint').classList.add('gone');document.body.classList.add('live');
try{if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:name.replace(/\.[^.]+$/,''),artist:'Kymaflux'})}catch(e){}
audio.play().catch(()=>toast('Press Play to start the track.'));showNav();refreshLib();wake()}
async function playId(id,t0){try{const b=await libBlob(id),f=lib.find(x=>x.id===id);if(!b||!f){toast('That song is missing. Remove it from the Library.');return}startTrack(b,f.name,id,t0||0)}catch(e){toast('Couldn’t open that song.')}}
function nextTrack(d){if(queue.length<2)return;qI=(qI+d+queue.length)%queue.length;playId(queue[qI],0)}
audio.addEventListener('ended',()=>{if(queue.length>1)nextTrack(1)});
async function addFiles(fs){if(adding)return;adding=true;try{await addFiles2(fs)}finally{adding=false}}
async function addFiles2(fs){fs=await vetFiles(fs);if(!fs.length)return;
queue=[];qI=0;startTrack(fs[0],cleanName(fs[0].name),null,0);const ids=[];
if(autoSave)for(const f of fs){try{ids.push(await libAdd(f))}catch(e){toast(e&&e.name==='QuotaExceededError'?'Not enough storage to save this song.':e&&e.name==='LibFull'?'Library is full (300 songs). Remove some songs first.':'Couldn’t save to the Library.');break}}
if(ids.length){curId=ids[0];queue=ids;qI=0;persistOnce();toast(fs.length>1?ids.length+' songs saved to Library':'Saved to Library')}
showNav();refreshLib();refreshCont()}
function refreshLib(){$('#libCount').textContent=lib.length?String(lib.length):'›';$('#h-lib').hidden=!lib.length;if($('#pgLib').hidden)return;const L=$('#libList');L.textContent='';
if(!lib.length){const p=document.createElement('p');p.className='note2';p.textContent='No saved songs yet. Songs you open are saved here, so you can play them again without picking the file. They stay on this device only.';L.appendChild(p)}
lib.forEach(t=>{const r=document.createElement('div');r.className='lrow'+(t.id===curId&&source==='file'?' now':'');const b=document.createElement('button'),z=document.createElement('span'),x=document.createElement('button');
b.className='lname';b.textContent=t.name.replace(/\.[^.]+$/,'');z.className='lsz';z.textContent=(t.size/1048576).toFixed(1)+' MB';x.className='ldel';x.textContent='✕';x.setAttribute('aria-label','Remove '+t.name);
b.onclick=()=>{queue=lib.map(y=>y.id);qI=queue.indexOf(t.id);playId(t.id,0);closeMenu()};x.onclick=async e=>{e.stopPropagation();await libDel(t.id);refreshLib();refreshCont()};r.append(b,z,x);L.appendChild(r)});
const mb=lib.reduce((a,t)=>a+t.size,0)/1048576;$('#libUse').textContent=lib.length+(lib.length===1?' song · ':' songs · ')+(mb<1024?mb.toFixed(0)+' MB':(mb/1024).toFixed(1)+' GB');
try{navigator.storage.estimate().then(e=>{if(e&&e.quota)$('#libUse').textContent+=' of '+(e.quota/1073741824).toFixed(1)+' GB'}).catch(()=>{})}catch(_){}}
$('#toLib').onclick=()=>{showPg('lib');refreshLib()};$('#toMain2').onclick=()=>showPg('main');$('#libAdd').onclick=()=>$('#pick').click();
$('#h-lib').onclick=()=>{openMenu();showPg('lib');refreshLib()};$('#nextB').onclick=()=>nextTrack(1);$('#prevB').onclick=()=>nextTrack(-1);
bindSeg('asSeg','sb-as',()=>autoSave,v=>autoSave=v);
try{if('mediaSession' in navigator){const m=navigator.mediaSession;m.setActionHandler('play',()=>ign(audio.play()));m.setActionHandler('pause',()=>audio.pause());m.setActionHandler('nexttrack',()=>nextTrack(1));m.setActionHandler('previoustrack',()=>nextTrack(-1))}}catch(e){}
libList().then(()=>{refreshLib();refreshCont()}).catch(()=>{});
const PRE={ember:{t:'r',p:[.2,.1],c:['#ff6a3d','#7a1020','#12060a']},tide:{t:'r',p:[.8,.15],c:['#2ec4ff','#0b3c6f','#050b18']},moss:{t:'r',p:[.15,.85],c:['#b9e36b','#1f5a3a','#07130d']},dusk:{t:'l',c:['#ff9a6a','#b3478a','#2a1b5e','#0a0a1a']},mono:{t:'l',c:['#52525a','#1c1c21','#060608']}};
const WN={none:'None',ember:'Ember',tide:'Tide',moss:'Moss',dusk:'Dusk',mono:'Mono',custom:'Your photo'},WID=['none','ember','tide','moss','dusk','mono'];
let wp='none',wDim=45,wBlur=0,wZoom=1,wUrl=null,cBlob=null,cUrl=null;const wallEl=$('#wall');
try{const a=localStorage.getItem('sb-wp');if(a==='custom'||(a&&PRE[a]))wp=a;
const d=localStorage.getItem('sb-wd'),b=localStorage.getItem('sb-wb');if(d!==null&&+d>=0&&+d<=85)wDim=Math.round(+d);if(b!==null&&+b>=0&&+b<=24)wBlur=Math.round(+b);wZoom=localStorage.getItem('sb-wz')==='0'?0:1}catch(e){}
function saveW(){try{localStorage.setItem('sb-wp',wp);localStorage.setItem('sb-wd',wDim);localStorage.setItem('sb-wb',wBlur);localStorage.setItem('sb-wz',wZoom)}catch(e){}}
function drawPre(id,c){const w=c.width,h=c.height,x=c.getContext('2d'),q=PRE[id];let g;
if(q.t==='r'){g=x.createRadialGradient(q.p[0]*w,q.p[1]*h,0,q.p[0]*w,q.p[1]*h,Math.max(w,h)*1.05)}else g=x.createLinearGradient(w*.25,0,w*.75,h);
q.c.forEach((col,i)=>g.addColorStop(i/(q.c.length-1),col));x.fillStyle=g;x.fillRect(0,0,w,h)}
function setC(b){if(cUrl)URL.revokeObjectURL(cUrl);cBlob=b;cUrl=b?URL.createObjectURL(b):null}
function applyW(){dirty=3;wallEl.style.setProperty('--wd',(wDim/100).toFixed(2));wallEl.style.setProperty('--wb',wBlur+'px');const z=wOn&&wZoom&&!wBlur&&gs!==2;wallEl.style.willChange=z?'transform':'auto';if(!z)wallEl.style.transform=''}
function refreshWall(){$('#wPrev').style.backgroundImage=wOn&&wUrl?'url("'+wUrl+'")':'none';
document.querySelectorAll('#wSw button').forEach(b=>b.classList.toggle('on',b.dataset.v===wp));
const ph=$('#wSw [data-v="custom"]');ph.style.backgroundImage=cUrl?'url("'+cUrl+'")':'none';ph.textContent=cUrl?'':'+';
$('#wName').textContent=WN[wp]||'None';$('#wDel').hidden=!cBlob;$('#wDim').value=wDim;$('#wBlur').value=wBlur;fillR($('#wDim'));fillR($('#wBlur'))}
async function loadWall(){let blob=null,img=null;
if(wp==='custom'){if(cBlob){blob=cBlob;try{img=await createImageBitmap(cBlob)}catch(e){img=null}}if(!img){wp='none';saveW()}}
else if(wp!=='none'){const c=document.createElement('canvas');c.width=c.height=1024;drawPre(wp,c);img=c;blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9))}
if(wUrl&&wUrl!==cUrl)URL.revokeObjectURL(wUrl);
if(wImg&&wImg.close&&wImg!==img)try{wImg.close()}catch(e){}
if(!img||!blob){wOn=false;wImg=null;wUrl=null;wallEl.classList.remove('on')}
else{wImg=img;wUrl=wp==='custom'?cUrl:URL.createObjectURL(blob);wallEl.style.backgroundImage='url("'+wUrl+'")';wallEl.classList.add('on');wOn=true}
applyW();refreshWall()}
async function wPut(b){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('wall','readwrite');t.objectStore('wall').put(b,'current');t.oncomplete=res;t.onerror=t.onabort=()=>rej(t.error||new Error('abort'))})}
async function wGet(){const d=await db(),b=await rq(d.transaction('wall').objectStore('wall').get('current'));return b instanceof Blob&&b.size<=8*1048576&&/^image\//.test(b.type)?b:null}
async function wRemove(){const d=await db();return new Promise(r=>{const t=d.transaction('wall','readwrite');t.objectStore('wall').delete('current');t.oncomplete=r;t.onerror=r})}
async function sniffImg(f){try{const u=new Uint8Array(await f.slice(0,16).arrayBuffer()),t=String.fromCharCode(...u.slice(0,12));
return(u[0]===0xFF&&u[1]===0xD8&&u[2]===0xFF)||(u[0]===0x89&&t.slice(1,4)==='PNG')||(t.startsWith('RIFF')&&t.slice(8,12)==='WEBP')||t.startsWith('GIF8')||/^ftyp(avif|avis|heic|heix|mif1)/.test(t.slice(4))}catch(e){return false}}
async function pickPhoto(f){if(!f)return;if(f.size>20*1048576){toast('That photo is too large (max 20 MB).');return}
if(!await sniffImg(f)){toast('That isn’t a supported image (JPG, PNG, WebP, GIF).');return}
let bmp;try{try{bmp=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(_){bmp=await createImageBitmap(f)}}catch(e){toast('Couldn’t read that image.');return}
if(bmp.width*bmp.height>64e6){bmp.close&&bmp.close();toast('That image is too large.');return}
const k=Math.min(1,1600/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas');c.width=Math.max(1,bmp.width*k|0);c.height=Math.max(1,bmp.height*k|0);
const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);bmp.close&&bmp.close();
const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));if(!blob){toast('Couldn’t process that image.');return}
try{await wPut(blob)}catch(e){toast('Not enough storage to save the wallpaper.');return}
setC(blob);wp='custom';saveW();await loadWall();toast('Wallpaper set')}
function dropFiles(fs){const im=fs.filter(f=>/^image\//.test(f.type)),au=fs.filter(f=>!/^image\//.test(f.type));if(au.length)addFiles(au);else if(im.length)pickPhoto(im[0])}
WID.forEach(id=>{const b=document.createElement('button');b.dataset.v=id;b.title=WN[id];b.setAttribute('aria-label',WN[id]+' wallpaper');
if(id==='none')b.textContent='✕';else{const c=document.createElement('canvas');c.width=c.height=48;drawPre(id,c);b.style.backgroundImage='url("'+c.toDataURL('image/jpeg',.8)+'")'}
b.onclick=()=>{wp=id;saveW();loadWall()};$('#wSw').appendChild(b)});
const pb=document.createElement('button');pb.dataset.v='custom';pb.title='Your photo';pb.setAttribute('aria-label','Your photo');pb.onclick=()=>{if(cBlob){wp='custom';saveW();loadWall()}else $('#wPickIn').click()};$('#wSw').appendChild(pb);
$('#toWall').onclick=()=>{refreshWall();showPg('wall')};$('#toSet2').onclick=()=>showPg('set');$('#wPick').onclick=()=>$('#wPickIn').click();
$('#wPickIn').onchange=e=>{const f=e.target.files[0];e.target.value='';pickPhoto(f)};
$('#wDel').onclick=async()=>{try{await wRemove()}catch(e){}setC(null);wp='none';saveW();await loadWall()};
$('#wDim').oninput=e=>{wDim=+e.target.value;applyW();saveW();fillR(e.target)};$('#wBlur').oninput=e=>{wBlur=+e.target.value;applyW();saveW();fillR(e.target)};
bindSeg('wzSeg','sb-wz',()=>wZoom,v=>{wZoom=v;applyW()});
wGet().then(b=>{if(b)setC(b)}).catch(()=>{}).then(loadWall);
function showHint(){$('#hint').classList.remove('gone');document.body.classList.remove('live')}
['pointerdown','touchend','keydown'].forEach(ev=>addEventListener(ev,()=>{try{ensure()}catch(e){}},{once:true,capture:true}));
addEventListener('pointerdown',e=>{if(gs!==3)return;const b=e.target.closest&&e.target.closest('.glass button:not(.tab),.pill,.link');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,x=document.createElement('span');x.className='rip';x.style.width=x.style.height=d+'px';x.style.left=(e.clientX-r.left-d/2)+'px';x.style.top=(e.clientY-r.top-d/2)+'px';b.appendChild(x);setTimeout(()=>x.remove(),650)},true);
function fillR(el){el.style.setProperty('--p',(el.value-el.min)/(el.max-el.min)*100+'%')}
$('#h-demo').onclick=startDemo;$('#demoB').onclick=startDemo;$('#h-file').onclick=()=>$('#pick').click();$('#h-mic').onclick=toggleMic;
resize();setTheme(0);document.querySelectorAll('#appSeg button').forEach(b=>b.onclick=()=>setPref(b.dataset.v));setMode('ring');fillR(seek);fillR($('#sens'));setGlass(g0,false);wake();requestAnimationFrame(frame);
})();
