{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const probe=document.createElement("i");probe.style.display="none";document.body.appendChild(probe);const PAL={};const readPal=()=>["--ink","--ac","--bg2","--line","--mute","--card"].forEach(v=>{probe.style.color=`var(${v})`;PAL[v]=getComputedStyle(probe).color});readPal();matchMedia("(prefers-color-scheme:dark)").addEventListener("change",readPal);const css=v=>PAL[v]||"#888";
const tEl=$("#toast");let tT;const toast=m=>{tEl.textContent=m;tEl.classList.add("show");clearTimeout(tT);tT=setTimeout(()=>tEl.classList.remove("show"),1900)};

const root=document.documentElement;const isDark=()=>root.dataset.mode==="dark";
const fine=matchMedia("(pointer:fine)").matches;
const tsw=$("#tsw");const syncSw=()=>{const d=isDark();tsw.setAttribute("aria-checked",d);$$(".tswrap .lb").forEach(l=>l.classList.toggle("a",(l.dataset.m==="dark")===d))};
let vtBusy=false,lastT=0;
const setTheme=(n,x=innerWidth/2,y=innerHeight/2)=>{if((n==="dark")===isDark()||vtBusy)return;const apply=()=>{root.dataset.mode=n;readPal();syncSw();try{if(localStorage.getItem("apogyStore")==="yes")localStorage.setItem("srTheme2",n)}catch(e){}};
  const now=performance.now(),quick=now-lastT<900;lastT=now;
  if(quick){apply();return}
  if(document.startViewTransition&&!RM){vtBusy=true;const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));const vt=document.startViewTransition(apply);vt.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:800,easing:"cubic-bezier(.2,.8,.2,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{});vt.finished.catch(()=>{}).finally(()=>{vtBusy=false});setTimeout(()=>{vtBusy=false},1500)}
  else{root.classList.add("fade");apply();setTimeout(()=>root.classList.remove("fade"),550)}};
const ctr=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
$("#themeBtn").addEventListener("click",e=>setTheme(isDark()?"light":"dark",...ctr(e.currentTarget)));
tsw.addEventListener("click",e=>setTheme(isDark()?"light":"dark",...ctr(e.currentTarget)));
$$(".tswrap .lb").forEach(l=>l.addEventListener("click",()=>setTheme(l.dataset.m,...ctr(tsw))));syncSw();

const hn=$("#hname");hn.innerHTML=[..."apogy"].map((c,i)=>`<span class="l" aria-hidden="true" style="--i:${i}">${c}</span>`).join("")+`<span class="l dot" aria-hidden="true" style="--i:5">.</span>`;
$("#fbig").innerHTML=[..."apogy"].map(c=>`<span>${c}</span>`).join("");
const ls=[...hn.querySelectorAll(".l")];if(RM)ls.forEach(l=>l.classList.add("lok"));else ls.forEach(l=>l.addEventListener("animationend",()=>l.classList.add("lok"),{once:true}));
hn.addEventListener("click",()=>ls.forEach((l,i)=>{l.classList.remove("hop");void l.offsetWidth;setTimeout(()=>l.classList.add("hop"),i*60)}));
const RW=["team","club","business","school","idea","crew","class"];let ri=0;const rot=$("#rot");const nextW=()=>{ri=(ri+1)%RW.length;rot.classList.remove("sw");void rot.offsetWidth;rot.textContent=RW[ri];rot.classList.add("sw")};
let rTimer=RM?0:setInterval(nextW,2400);rot.addEventListener("click",()=>{nextW();clearInterval(rTimer);if(!RM)rTimer=setInterval(nextW,2400)});

const ML=[["Portfolio","https://ssrineel5.github.io"],["GitHub","https://github.com/ssrineel5"],["Devpost","https://devpost.com/ssrineel5"],["Résumé","https://docs.google.com/document/d/1eBkFdcXwUfUbEYOABZISzDnPngbEywwekJ467zqR8k8/edit?usp=sharing"],["Asteroid Defense","https://ssrineel5.github.io/asteroid-defense/"]];
const mh=ML.map(([t,u])=>`<a href="${u}">${t}</a>`).join("");$("#mtr").innerHTML=mh+`<span style="display:contents" aria-hidden="true">${ML.map(([t,u])=>`<a href="${u}" tabindex="-1">${t}</a>`).join("")}</span>`;

const sp=$("#sayp");const HI=["websites","simulators","sync."];sp.innerHTML=sp.textContent.split(" ").map(w=>`<span class="w ${HI.includes(w)?"hi":""}">${w}</span>`).join(" ");const sw=[...$$("#sayp .w")];

$$(".roll").forEach(r=>{const n=r.dataset.n,s=r.dataset.s||"";r.innerHTML=[...n].map(d=>`<span class="col" data-d="${d}">${Array.from({length:10},(_,i)=>`<span>${i}</span>`).join("")}</span>`).join("")+(s?`<em>${s}</em>`:"")});
const rollIt=()=>$$(".col").forEach((c,i)=>{c.style.transitionDelay=i*90+"ms";c.style.transform=`translateY(-${c.dataset.d}em)`});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");if(e.target.classList.contains("ng"))rollIt();io.unobserve(e.target)}),{threshold:.15});$$(".up").forEach(el=>io.observe(el));
if(RM)rollIt();

/* Certification count and latest list come from ssrineel5.github.io/certs.json, so a new certificate there updates this page too. Under 10 shows the exact count; from 10 it rounds down to the nearest 5 with a plus (12 -> 10+, 23 -> 20+). */
const setRoll=(r,v)=>{const n=String(v.n),s=v.s||"";r.dataset.n=n;r.dataset.s=s;r.innerHTML=[...n].map(d=>`<span class="col" data-d="${d}">${Array.from({length:10},(_,i)=>`<span>${i}</span>`).join("")}</span>`).join("")+(s?`<em>${s}</em>`:"");if(RM||r.closest(".ng.in"))requestAnimationFrame(()=>r.querySelectorAll(".col").forEach((c,i)=>{c.style.transitionDelay=i*90+"ms";c.style.transform=`translateY(-${c.dataset.d}em)`}))};
const certShow=k=>k<10?{n:k}:{n:Math.floor(k/5)*5,s:"+"};
fetch("https://ssrineel5.github.io/certs.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(d=>{if(!Array.isArray(d)||!d.length)return;const v=certShow(d.length);setRoll($("#certN"),v);$("#credAll").innerHTML=`See all ${v.n}${v.s||""} certifications <span class="ar">↗</span>`;$("#credList").innerHTML=d.filter(c=>c.u).slice(0,3).map(c=>`<div class="cr"><span><b>${esc(c.t)}</b><small>${esc(c.o)}${/\d{4}/.test(c.d)?" · "+esc(c.d.replace(/^.*?,\s*/,"")):""}</small></span><a href="${esc(c.u.startsWith("http")?c.u:"https://ssrineel5.github.io/"+c.u)}">view ↗</a></div>`).join("")}).catch(()=>{});

let target=scrollY,cur=scrollY,raf=0;const smooth=!RM&&matchMedia("(pointer:fine)").matches;
const maxY=()=>document.documentElement.scrollHeight-innerHeight;
function step(){cur+=(target-cur)*.12;if(Math.abs(target-cur)<.5){cur=target;scrollTo(0,cur);raf=0;return}scrollTo(0,cur);raf=requestAnimationFrame(step)}
if(smooth){addEventListener("wheel",e=>{if(e.ctrlKey||e.target.closest("textarea,select"))return;e.preventDefault();if(!raf){target=cur=scrollY}target=clamp(target+e.deltaY,0,maxY());if(!raf)raf=requestAnimationFrame(step)},{passive:false})}
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const el=document.querySelector(a.getAttribute("href"));if(!el)return;e.preventDefault();if(el.hasAttribute("tabindex"))el.focus({preventScroll:true});const y=a.getAttribute("href")==="#top"?0:el.getBoundingClientRect().top+scrollY-70;if(smooth){if(!raf)cur=scrollY;target=clamp(y,0,maxY());if(!raf)raf=requestAnimationFrame(step)}else scrollTo({top:y,behavior:RM?"auto":"smooth"})}));

const hdr=$("#hdr"),hc=$("#hc"),say=$("#say"),log=$("#work"),rail=$("#rail"),steps=[...$$(".step")],pvs=[...$$(".pv")],lc=$("#lc");
rail.insertAdjacentHTML("beforeend",steps.map((_,i)=>`<i style="top:calc(${i/(steps.length-1)*100}% - 5px)"></i>`).join(""));const dots=[...rail.querySelectorAll("i")];
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight||1))};let act=-1;
const sprog=$("#sprog"),scue=$(".scue");
const onS=()=>{hdr.classList.toggle("s",scrollY>40);sprog.style.transform=`scaleX(${clamp(scrollY/Math.max(1,maxY()))})`;scue.style.opacity=Math.max(0,1-scrollY/220);
  if(!RM){const h=clamp(scrollY/innerHeight);hc.style.transform=`translateY(${h*-60}px) scale(${1-h*.1})`;hc.style.opacity=Math.max(0,1-h*1.1)}
  const s=RM?1:prog(say);const lit=Math.round(clamp(s*1.3)*sw.length);sw.forEach((w,i)=>w.classList.toggle("on",i<lit));
  if(innerWidth>860&&!RM){const p=prog(log);rail.style.setProperty("--lp",p);const a=Math.min(steps.length-1,Math.floor(p*steps.length*.999));
    if(a!==act){act=a;steps.forEach((x,i)=>x.classList.toggle("on",i===a));pvs.forEach((x,i)=>x.classList.toggle("on",i===a));lc.textContent=`0${a+1} / 0${steps.length}`}
    dots.forEach((d,i)=>d.classList.toggle("on",i<=a))}};
addEventListener("scroll",onS,{passive:true});addEventListener("resize",onS);onS();

const hero=$("#top"),cv=$("#arc"),g=cv.getContext("2d");let W=0,H=0,mx=0,my=0,sx=0,sy=0;const wins=[...$$(".win")];
setTimeout(()=>hero.classList.add("ready"),150);
const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
const arcRO=new ResizeObserver(size);arcRO.observe(cv);
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const t0=performance.now();let launches=[],sparks=[],nLaunch=0;
const draw=t=>{if(scrollY<innerHeight*1.2){sx+=(mx-sx)*.06;sy+=(my-sy)*.06;const sc=clamp(scrollY/innerHeight);
  wins.forEach(w=>{const d=+w.dataset.d;w.style.setProperty("--px",`${sx*-60*d+(w.offsetLeft<W/2?-1:1)*sc*220*d}px`);w.style.setProperty("--py",`${sy*-40*d-sc*120*d+(RM?0:Math.sin(t/900*d+d*7)*5)}px`)});
  g.clearRect(0,0,W,H);const ink=css("--ink"),ac=css("--ac"),line=css("--line");
  const x0=W*.06,x1=W*.94,base=H*.86,peak=H*.2,cx=(x0+x1)/2+sx*30,py=peak+sy*20;
  g.strokeStyle=line;g.lineWidth=1;g.setLineDash([4,6]);g.beginPath();g.moveTo(x0,base);g.lineTo(x1,base);g.stroke();g.beginPath();g.moveTo(cx,py);g.lineTo(cx,base);g.stroke();g.setLineDash([]);
  const k=RM?1:clamp((t-t0-400)/2200);const ease=1-Math.pow(1-k,3);
  g.strokeStyle=ac;g.globalAlpha=.55;g.lineWidth=1.5;g.beginPath();const N=80;for(let i=0;i<=N*ease;i++){const u=i/N,x=x0+(x1-x0)*u,y=base-(base-py)*4*u*(1-u);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.globalAlpha=1;
  const u=ease*.5+(k>=1&&!RM?0:0),px=x0+(x1-x0)*Math.min(ease,1)*1,ppy=base-(base-py)*4*Math.min(ease,1)*(1-Math.min(ease,1));
  const dotU=k<1?ease:.5,dx=x0+(x1-x0)*dotU,dy=base-(base-py)*4*dotU*(1-dotU);
  g.fillStyle=ac;g.beginPath();g.arc(dx,dy,5,0,7);g.fill();if(k>=1){g.globalAlpha=.18+.12*Math.sin(t/500);g.beginPath();g.arc(dx,dy,14,0,7);g.fill();g.globalAlpha=1;g.fillStyle=css("--mute");g.font='500 11px "JetBrains Mono",monospace';g.textAlign="center";g.fillText(nLaunch?"apogee":"apogee · tap anywhere to launch",dx,dy-22);g.textAlign="start"}
  launches=launches.filter(L=>{const u=(t-L.t)/1900;if(u>1)return false;const e2=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;const uu=L.dir>0?e2:1-e2;const x=x0+(x1-x0)*uu,y=base-(base-py)*4*uu*(1-uu);L.tr.push([x,y]);if(L.tr.length>30)L.tr.shift();
    if(!L.pop&&u>.5){L.pop=1;const r=cv.getBoundingClientRect();boom(x+r.left,y+r.top,90)}
    for(let i=1;i<L.tr.length;i++){g.globalAlpha=i/L.tr.length*.7;g.strokeStyle=ac;g.lineWidth=i/L.tr.length*3;g.beginPath();g.moveTo(L.tr[i-1][0],L.tr[i-1][1]);g.lineTo(L.tr[i][0],L.tr[i][1]);g.stroke()}g.globalAlpha=1;
    const ang=Math.atan2(-(base-py)*4*(1-2*uu)*L.dir,(x1-x0)*L.dir);g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=ink;g.beginPath();g.moveTo(9,0);g.lineTo(-6,-4.5);g.lineTo(-3,0);g.lineTo(-6,4.5);g.closePath();g.fill();g.fillStyle="#ff7a59";g.beginPath();g.arc(-7,0,2+Math.random()*1.5,0,7);g.fill();g.restore();return true});
  sparks=sparks.filter(p=>p.l>0);sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.98;p.l-=.018;g.globalAlpha=Math.max(0,p.l);g.fillStyle=ac;g.beginPath();g.arc(p.x,p.y,2,0,7);g.fill()});g.globalAlpha=1;
}requestAnimationFrame(draw)};requestAnimationFrame(draw);

const PV=[];const pv=(id,fn)=>{const c=$(id),x=c.getContext("2d");PV.push(()=>{if(!c.closest(".pv").classList.contains("on")||c.clientWidth===0)return;const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)){c.width=w*d;c.height=h*d}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);fn(x,w,h,performance.now(),css("--ink"),css("--ac"),css("--bg2"),css("--line"),css("--mute"))})};
const rr=(x,a,b,w,h,r)=>{x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)};
pv("#pv0",(x,w,h,t,ink,ac,bg2,line,mute)=>{x.fillStyle=bg2;x.fillRect(0,0,w,40);[0,1,2].forEach(i=>{x.fillStyle=line;x.beginPath();x.arc(20+i*16,20,5,0,7);x.fill()});const y0=70,s=Math.sin(t/1400)*6;x.fillStyle="#2f6b3a";rr(x,30,y0,w-60,h*.34,14);x.fill();x.fillStyle="#fff";x.font=`400 ${h*.08}px "Instrument Serif",serif`;x.fillText("Oak & Ash Tree Care",48,y0+h*.14);x.font=`500 ${h*.035}px Geist,sans-serif`;x.fillText("Stump grinding · Removal · Trimming",48,y0+h*.21);x.fillStyle=ac;rr(x,48,y0+h*.25+s*.2,w*.28,h*.06,99);x.fill();x.fillStyle="#fff";x.fillText("Get a free quote",60,y0+h*.29);
  const by=y0+h*.4;[0,1,2].forEach(i=>{x.fillStyle=bg2;rr(x,30+i*((w-60)/3),by,(w-60)/3-10,h*.22,12);x.fill();x.fillStyle=mute;x.fillRect(44+i*((w-60)/3),by+h*.15,(w-60)/3-40,6)});});
pv("#pv1",(x,w,h,t)=>{x.fillStyle="#070b14";x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle="#fff";x.globalAlpha=.5;x.fillRect((i*97)%w,(i*61)%h,1.5,1.5)}x.globalAlpha=1;const cx=w*.62,cy=h*.55,r=h*.26;const gr=x.createRadialGradient(cx-r*.4,cy-r*.4,r*.1,cx,cy,r);gr.addColorStop(0,"#5aa0ff");gr.addColorStop(1,"#0b2a5c");x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle="#2f8f4a";x.beginPath();x.arc(cx-r*.3,cy-r*.15,r*.35,0,7);x.fill();x.fillStyle="#00e0a0";x.beginPath();x.arc(cx-r*.4,cy-r*.3,4,0,7);x.fill();const k=(t/3200)%1;const ax=w*.05+k*(cx-w*.05),ay=h*.15+k*(cy-r-h*.15)-k*k*60;x.fillStyle="#b59a8a";x.beginPath();x.arc(ax,ay,7,0,7);x.fill();x.strokeStyle="#ff7a59";x.lineWidth=2;x.beginPath();x.moveTo(ax-8,ay-3);x.lineTo(ax-34,ay-14);x.stroke();x.fillStyle="#fff";x.font=`500 ${h*.035}px "JetBrains Mono",monospace`;x.fillText("Δv 12 mm/s · MISS",w*.06,h*.1)});
pv("#pv2",(x,w,h,t,ink,ac,bg2,line,mute)=>{x.strokeStyle=line;x.lineWidth=1;for(let i=0;i<w;i+=24){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let i=0;i<h;i+=24){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}const y=h*.5,l=w*.12,R=w*.84;x.strokeStyle=ink;x.lineWidth=2;x.beginPath();x.moveTo(l,y-h*.08);x.lineTo(R-w*.12,y-h*.08);x.quadraticCurveTo(R,y-h*.06,R+w*.04,y);x.quadraticCurveTo(R,y+h*.06,R-w*.12,y+h*.08);x.lineTo(l,y+h*.08);x.closePath();x.stroke();x.beginPath();x.moveTo(l,y-h*.08);x.lineTo(l-w*.05,y-h*.2);x.lineTo(l+w*.08,y-h*.08);x.moveTo(l,y+h*.08);x.lineTo(l-w*.05,y+h*.2);x.lineTo(l+w*.08,y+h*.08);x.stroke();
  [["motor",.02,.2],["payload",.42,.2],["parachute",.64,.14]].forEach(([n,a,b],i)=>{const px=l+(R-l)*a,pw=(R-l)*b;x.fillStyle=i===1?ac:bg2;x.globalAlpha=i===1?.25+.15*Math.sin(t/500):1;x.fillRect(px+4,y-h*.06,pw,h*.12);x.globalAlpha=1;x.fillStyle=mute;x.font=`500 ${h*.032}px "JetBrains Mono",monospace`;x.fillText(n,px+4,y+h*.17)});x.fillStyle=ac;x.beginPath();x.arc(l+(R-l)*.5,y,5,0,7);x.fill();x.fillStyle=ink;x.fillText("CG",l+(R-l)*.5-8,y-h*.11)});
pv("#pv3",(x,w,h,t,ink,ac,bg2,line,mute)=>{x.fillStyle="#0f5c5c";rr(x,w*.18,h*.22,w*.5,h*.5,16);x.fill();for(let i=0;i<14;i++){x.fillStyle="#d4d4d4";x.fillRect(w*.21+i*w*.031,h*.24,w*.02,h*.04);x.fillRect(w*.21+i*w*.031,h*.66,w*.02,h*.04)}x.fillStyle="#222";x.fillRect(w*.32,h*.38,w*.18,h*.16);x.fillStyle="#fff";x.font=`600 ${h*.04}px Geist,sans-serif`;x.fillText("UNO",w*.36,h*.48);const on=Math.sin(t/300)>0;x.fillStyle=on?"#ff4d3d":"#5a1d18";x.beginPath();x.arc(w*.82,h*.4,h*.05,0,7);x.fill();if(on){x.globalAlpha=.25;x.beginPath();x.arc(w*.82,h*.4,h*.1,0,7);x.fill();x.globalAlpha=1}x.strokeStyle=ac;x.lineWidth=3;x.beginPath();x.moveTo(w*.68,h*.32);x.bezierCurveTo(w*.74,h*.28,w*.76,h*.4,w*.79,h*.4);x.stroke();x.strokeStyle=ink;x.beginPath();x.moveTo(w*.68,h*.6);x.bezierCurveTo(w*.76,h*.66,w*.8,h*.5,w*.82,h*.45);x.stroke();x.fillStyle=mute;x.font=`500 ${h*.035}px "JetBrains Mono",monospace`;x.fillText("digitalWrite(13, HIGH);",w*.18,h*.86)});
pv("#pv4",(x,w,h,t,ink,ac,bg2,line,mute)=>{const n=12;for(let i=0;i<n;i++){const a=i/n*6.28+t/4000,cx=w/2+Math.cos(a)*w*.28,cy=h*.5+Math.sin(a)*h*.28;x.strokeStyle=line;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(cx,cy);x.stroke();x.fillStyle=i%3?ink:ac;x.beginPath();x.arc(cx,cy,i%3?3:5,0,7);x.fill()}x.fillStyle=ac;x.beginPath();x.arc(w/2,h/2,h*.09+Math.sin(t/400)*3,0,7);x.fill();x.fillStyle="#fff";x.font=`500 ${h*.05}px "JetBrains Mono",monospace`;x.textAlign="center";x.fillText("AI",w/2,h/2+h*.018);x.textAlign="start";x.fillStyle=mute;x.font=`500 ${h*.035}px "JetBrains Mono",monospace`;x.fillText("hackathon clock running",w*.06,h*.1)});
const pvLoop=()=>{PV.forEach(f=>f());requestAnimationFrame(pvLoop)};requestAnimationFrame(pvLoop);

const SOL=["Members join in one tap, and the count updates for everyone.","Everyone marks when they're free. The best time lights up on its own.","Each person logs progress. The board ranks itself, so nobody falls behind.","Every task in one shared list, checked off as it gets done."],TT=["Signups","Scheduling","Progress board","Planning"];
const showP=i=>{$$(".pb").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p==i));$$(".pane").forEach((p,j)=>p.hidden=j!=i);$("#dTitle").textContent=TT[i];$("#dSol").textContent=SOL[i]};
$("#probs").addEventListener("click",e=>{const b=e.target.closest(".pb");if(b)showP(+b.dataset.p)});showP(0);
const CAP=20;let ppl=["Maya","Jordan","Arjun","Lena","Chris","Priya"];
const rP=()=>{$("#ppl").innerHTML=ppl.map(n=>`<span>${esc(n)}</span>`).join("");$("#meter").style.width=ppl.length/CAP*100+"%";$("#spots").textContent=`${ppl.length} signed up · ${CAP-ppl.length} spots left`};rP();
$("#joinF").addEventListener("submit",e=>{e.preventDefault();const v=$("#joinI").value.trim();if(!v)return;if(ppl.length>=CAP){toast("This group is full");return}ppl.push(v);$("#joinI").value="";rP();toast(`Welcome, ${v}`)});
const D=["Mon","Tue","Wed","Thu","Fri"],T=["3:30","4:30","6:00"],base=[2,5,1,4,3,6,2,3,1,4,2,5,3,1,2],mine=new Set();
const rS=()=>{let best="",bv=-1;D.forEach((d,i)=>T.forEach((t,j)=>{const k=d+" "+t,v=base[i*3+j]+(mine.has(k)?1:0);if(v>bv){bv=v;best=k}}));
  $("#sched").innerHTML=`<span></span>${D.map(x=>`<span class="h">${x}</span>`).join("")}`+T.map((t,j)=>`<span class="t">${t}</span>${D.map((d,i)=>{const k=d+" "+t,v=base[i*3+j]+(mine.has(k)?1:0);return`<button class="slot ${mine.has(k)?"v":""} ${k===best?"best":""}" data-k="${k}" aria-pressed="${mine.has(k)}">${v}</button>`}).join("")}`).join("");
  $("#best").textContent=`best time: ${best} · ${bv} free · tap the times you're free`};rS();
$("#sched").addEventListener("click",e=>{const s=e.target.closest(".slot");if(!s)return;const k=s.dataset.k;mine.has(k)?mine.delete(k):mine.add(k);rS()});
let team=[["Maya",72],["Arjun",55],["Lena",40],["Chris",28]];
const rB=()=>{team.sort((a,b)=>b[1]-a[1]);$("#board").innerHTML=team.map(([n,v])=>`<div class="mem"><span>${esc(n)}</span><div class="b"><i style="width:${v}%"></i></div><span>${v}%</span><button data-n="${esc(n)}" aria-label="Add progress for ${esc(n)}">+</button></div>`).join("")};rB();
$("#board").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const m=team.find(x=>x[0]===b.dataset.n);m[1]=Math.min(100,m[1]+10);if(m[1]===100)toast(`${m[0]} reached 100%`);rB()});
let tasks=[["Book the gym","Maya",1],["Order team shirts","Arjun",0],["Make the flyer","Lena",0],["Send parent reminder","Chris",0]];
const rT=()=>{$("#plan").innerHTML=tasks.map(([n,o,d],i)=>`<button class="pi ${d?"dn":""}" data-i="${i}" aria-pressed="${!!d}"><i>${d?"✓":""}</i>${esc(n)}<small>${esc(o)}</small></button>`).join("");const dn=tasks.filter(x=>x[2]).length;$("#planN").textContent=`${dn} of ${tasks.length} done · tap to check off`};rT();
$("#plan").addEventListener("click",e=>{const b=e.target.closest(".pi");if(!b)return;const t=tasks[+b.dataset.i];t[2]=t[2]?0:1;rT();if(tasks.every(x=>x[2]))toast("Event ready to go")});

const whoV=()=>{const v=($('input[name="who"]:checked')||{}).value||"";return v==="__other"?($("#fo").value.trim()||"Other"):v};
let sending=false;
$("#rf").addEventListener("submit",async e=>{e.preventDefault();if(sending)return;
  const name=$("#fn").value.trim(),email=$("#fe").value.trim(),who=whoV(),msg=$("#fm").value.trim(),done=$("#done"),T=$("#sendT");
  const body=`Name: ${name}\nEmail: ${email}\nFor: ${who}\n\n${msg}`;
  sending=true;T.textContent="Sending…";done.classList.remove("on");
  try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({access_key:"3c24938a-1986-44c4-9c59-7709f51a5241",subject:`New Apogy request from ${name} (${who})`,from_name:"apogy.app",name,email,who_its_for:who,message:msg||"(no message)",botcheck:$("#fbot").checked})});
    const j=await r.json().catch(()=>({}));if(!r.ok||!j.success)throw new Error(j.message||"send failed");
    done.innerHTML=`<b>Sent!</b> Check your email at <b>${esc(email)}</b> shortly. I'll reply from <b>ssrineel5@gmail.com</b> with a plan. If you don't see it, look in your spam or promotions folder.`;done.classList.add("on");T.textContent="✓ Sent";confetti(...ctr($("#sendB")),120);toast("Request sent");
    $("#rf").reset();$("#otherW").classList.remove("on");$("#otherLbl").textContent="Other ✎";$("#cc").textContent="0 / 1200";$("#fmL").textContent="What does your club need?"}
  catch(err){done.innerHTML=`Couldn't send right now. <a href="mailto:ssrineel5@gmail.com?subject=${encodeURIComponent("Request from "+name)}&body=${encodeURIComponent(body)}" style="color:var(--ac)">Email it instead</a> and it'll reach me.`;done.classList.add("on");T.textContent="Send request";toast("Couldn't send. Try the email link.")}
  finally{sending=false;setTimeout(()=>{if(T.textContent==="✓ Sent")T.textContent="Send request"},3500)}});
/* confetti + fireworks */
const fxc=document.createElement("canvas");fxc.className="fx";fxc.setAttribute("aria-hidden","true");document.body.appendChild(fxc);const fg=fxc.getContext("2d");let bits=[],rkts=[],fw=[],flashes=[],fxOn=0;
const FWC=[["#ff5470","#ffb3c1"],["#3048ff","#9fb0ff"],["#ffb703","#fff1b8"],["#00c49a","#a7f3d0"],["#a855f7","#e9d5ff"],["#ff7a59","#ffd0c2"]];
const fxStart=()=>{if(!fxOn){fxOn=1;requestAnimationFrame(fxLoop)}};
function confetti(x,y,n=90){if(RM)return;const cols=[css("--ac"),"#ff7a59","#0e9384","#f5b700",css("--ink")];for(let i=0;i<n;i++){const a=Math.random()*6.28,sp=3+Math.random()*8;bits.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-5,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,c:cols[i%cols.length],l:1,w:5+Math.random()*5})}fxStart()}
function boom(x,y,n=120){if(RM||fw.length>2200)return;const [c1,c2]=FWC[Math.random()*FWC.length|0],ring=Math.random()<.35;
  for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.08,sp=ring?4.6+Math.random()*.6:1+Math.random()*5.2;fw.push({x,y,px:x,py:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1,d:.009+Math.random()*.008,c:Math.random()<.7?c1:c2,tw:Math.random()<.3})}
  flashes.push({x,y,l:1,c:c2});fxStart()}
function rocket(x,ty){if(RM){boom(x,ty);return}rkts.push({x,y:innerHeight+10,vx:(Math.random()-.5)*1.2,vy:-(11+Math.random()*3),ty,tr:[]});fxStart()}
let lastV=0;function volley(){const now=performance.now();if(now-lastV<350||rkts.length>8||fw.length>1600)return;lastV=now;const n=3+(Math.random()*2|0);for(let i=0;i<n;i++)setTimeout(()=>rocket(innerWidth*(.15+Math.random()*.7),innerHeight*(.12+Math.random()*.3)),i*220)}
function fxLoop(){const d=Math.min(2,devicePixelRatio||1),W2=innerWidth,H2=innerHeight;if(fxc.width!==Math.round(W2*d)||fxc.height!==Math.round(H2*d)){fxc.width=W2*d;fxc.height=H2*d}fg.setTransform(d,0,0,d,0,0);fg.clearRect(0,0,W2,H2);
  rkts=rkts.filter(r=>{r.x+=r.vx;r.y+=r.vy;r.vy*=.985;r.tr.push([r.x,r.y]);if(r.tr.length>18)r.tr.shift();
    for(let i=1;i<r.tr.length;i++){fg.globalAlpha=i/r.tr.length*.8;fg.strokeStyle="#ffb703";fg.lineWidth=i/r.tr.length*3;fg.beginPath();fg.moveTo(r.tr[i-1][0],r.tr[i-1][1]);fg.lineTo(r.tr[i][0],r.tr[i][1]);fg.stroke()}
    fg.globalAlpha=1;fg.save();fg.translate(r.x,r.y);fg.rotate(Math.atan2(r.vy,r.vx)+Math.PI/2);fg.fillStyle=css("--ink");fg.beginPath();fg.moveTo(0,-11);fg.lineTo(4.5,4);fg.lineTo(0,1.5);fg.lineTo(-4.5,4);fg.closePath();fg.fill();fg.fillStyle="#ff7a59";fg.beginPath();fg.arc(0,6,2+Math.random()*2,0,7);fg.fill();fg.restore();
    if(r.y<=r.ty||r.vy>-2){boom(r.x,r.y);return false}return true});
  flashes=flashes.filter(f=>f.l>0);flashes.forEach(f=>{fg.globalAlpha=f.l*.35;fg.fillStyle=f.c;fg.beginPath();fg.arc(f.x,f.y,(1-f.l)*60+10,0,7);fg.fill();f.l-=.08});
  fw=fw.filter(p=>p.l>0);fw.forEach(p=>{p.px=p.x;p.py=p.y;p.vx*=.965;p.vy=p.vy*.965+.07;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;const a=Math.max(0,p.l)*(p.tw&&p.l<.5?(Math.random()<.5?1:.2):1);
    fg.globalAlpha=a;fg.strokeStyle=p.c;fg.lineWidth=2;fg.lineCap="round";fg.beginPath();fg.moveTo(p.px,p.py);fg.lineTo(p.x,p.y);fg.stroke()});
  bits=bits.filter(b=>b.l>0);bits.forEach(b=>{b.vy+=.25;b.vx*=.985;b.x+=b.vx;b.y+=b.vy;b.r+=b.vr;b.l-=.011;fg.save();fg.globalAlpha=Math.max(0,b.l);fg.translate(b.x,b.y);fg.rotate(b.r);fg.fillStyle=b.c;fg.fillRect(-b.w/2,-b.w/4,b.w,b.w/2);fg.restore()});
  fg.globalAlpha=1;if(bits.length||rkts.length||fw.length||flashes.length)requestAnimationFrame(fxLoop);else{fxOn=0;fg.clearRect(0,0,W2,H2)}}

/* rocket launches */
const launch=()=>{launches.push({t:performance.now(),dir:Math.random()<.5?1:-1,tr:[]});nLaunch++;if(nLaunch===5)toast("Five launches. Mission control is impressed.");if(nLaunch===15)toast("Okay, you really like rockets.")};
hero.addEventListener("click",e=>{if(e.target.closest("a,button,.win,input"))return;launch()});

/* draggable hero windows */
let zTop=6;wins.forEach(w=>{let ox=0,oy=0,dx=0,dy=0,down=false,drag=false;
  w.addEventListener("pointerdown",e=>{w.style.zIndex=++zTop;if(e.target.closest("button"))return;down=true;ox=e.clientX-dx;oy=e.clientY-dy;try{w.setPointerCapture(e.pointerId)}catch(_){}});
  w.addEventListener("pointermove",e=>{if(!down)return;const nx=e.clientX-ox,ny=e.clientY-oy;if(!drag&&Math.hypot(nx-dx,ny-dy)<4)return;drag=true;w.classList.add("drag");dx=nx;dy=ny;w.style.setProperty("--dx",dx+"px");w.style.setProperty("--dy",dy+"px")});
  const end=()=>{down=false;if(drag){drag=false;w.classList.remove("drag")}};w.addEventListener("pointerup",end);w.addEventListener("pointercancel",end)});

/* hero window: signups */
const NM=["Maya","Arjun","Lena","Dev","Sofia","Kai","Noah","Ava","Ishan","Zara","Leo","Mia","Rohan","Ella"],COL=["#3048ff","#0f766e","#c93a62","#b45309","#7c3aed","#0e7490"];let wl=["Maya","Arjun","Lena"];
const rWL=nw=>{$("#wList").innerHTML=wl.slice(-3).map((n,i,a)=>`<div class="av ${nw&&i===a.length-1?"pop":""}"><em style="background:${COL[NM.indexOf(n)%COL.length]}">${n[0]}</em>${n}<span>joined</span></div>`).join("");$("#wCount").textContent=wl.length+" in"};rWL();
$("#wJoin").addEventListener("click",e=>{const left=NM.filter(n=>!wl.includes(n));if(!left.length){toast("Everyone's in. Full house.");confetti(...ctr(e.currentTarget),60);return}wl.push(left[Math.random()*left.length|0]);rWL(1)});

/* hero window: meeting time */
const cb=[3,1,0,2,2,2,0,3,1,1],cm=new Set(),DN=["Mon","Tue","Wed","Thu","Fri"],DL=["Monday","Tuesday","Wednesday","Thursday","Friday"],TN=["3:30","4:30"];
const note=(b,sm)=>{$("#wNb").textContent=b;$("#wNs").textContent=sm;const n=$("#wNote");n.classList.remove("pulse");void n.offsetWidth;n.classList.add("pulse")};
const rCal=(fromClick)=>{let bi=0;const cnt=i=>cb[i]+(cm.has(i)?1:0);cb.forEach((_,i)=>{if(cnt(i)>cnt(bi))bi=i});
  $("#wCal").innerHTML=cb.map((_,i)=>`<button class="${i===bi?"b":cnt(i)>=2?"v":""} ${cm.has(i)?"me":""}" data-i="${i}" aria-pressed="${cm.has(i)}" aria-label="${DL[i%5]} ${TN[i/5|0]}, ${cnt(i)} free"></button>`).join("");
  $("#wBest").textContent=`${DN[bi%5].toLowerCase()} ${TN[bi/5|0]}`;if(fromClick)note("Meeting set",`${DL[bi%5]} ${TN[bi/5|0]} · ${cnt(bi)+7} people`)};rCal();
$("#wCal").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.i;cm.has(i)?cm.delete(i):cm.add(i);rCal(1)});

/* hero window: progress */
const wp=[["Maya",82],["Arjun",64],["Lena",41]];
$("#wProg").innerHTML=wp.map(([n,v],i)=>`<button class="pr" data-i="${i}" aria-label="Add progress for ${n}"><span>${n}</span><i><b style="--v:${v}%"></b></i><span>${v}%</span></button>`).join("");
$("#wProg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const m=wp[+b.dataset.i];if(m[1]>=100){m[1]=10}else{m[1]=Math.min(100,m[1]+9)}b.querySelector("b").style.setProperty("--v",m[1]+"%");b.lastElementChild.textContent=m[1]+"%";if(m[1]===100){confetti(...ctr(b),70);note(`${m[0]} hit 100%`,"Goal complete this week")}});

/* hero window: event plan */
const wt=[["Book the gym",1],["Order shirts",1],["Make the flyer",1],["Send reminder",0]];
const rWT=()=>{$("#wPlan").innerHTML=wt.map(([n,d],i)=>`<button class="ck ${d?"d":""}" data-i="${i}" aria-pressed="${!!d}"><i></i>${n}</button>`).join("");$("#wPlanN").textContent=`${wt.filter(x=>x[1]).length} / ${wt.length}`};rWT();
$("#wPlan").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const t=wt[+b.dataset.i];t[1]=t[1]?0:1;rWT();if(wt.every(x=>x[1])){confetti(...ctr($("#wPlan")),110);note("Event ready","All 4 tasks done")}});

/* headings: word-by-word reveal */
const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");hio.unobserve(e.target)}}),{threshold:.2});
$$("h2").forEach(h=>{let i=0;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){fr.appendChild(document.createTextNode(p));return}const o=document.createElement("span");o.className="wd";const t=document.createElement("span");t.textContent=p;t.style.setProperty("--i",i++);o.appendChild(t);fr.appendChild(o)});c.replaceWith(fr)}else if(c.nodeType===1)walk(c)});walk(h);hio.observe(h)});

/* small labels: decode effect on reveal and hover */
const GL="abcdefghijklmnopqrstuvwxyz#/·";const scr=el=>{if(el._s||RM)return;const o=el.textContent;let f=0;el._s=1;const id=setInterval(()=>{el.textContent=[...o].map((ch,i)=>i<f/2||ch===" "?ch:GL[Math.random()*GL.length|0]).join("");if(++f>o.length*2){clearInterval(id);el.textContent=o;el._s=0}},26)};
const labs=[...$$(".mono.up")].filter(el=>!el.children.length);const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>scr(e.target),250);lio.unobserve(e.target)}}),{threshold:.5});
labs.forEach(el=>{lio.observe(el);el.addEventListener("mouseenter",()=>scr(el))});

/* click ripple */
document.addEventListener("pointerdown",e=>{if(RM)return;const b=e.target.closest(".btn,.pb,.chip>span,.tsw,.slot,.pi");if(!b)return;const r=b.getBoundingClientRect(),sz=Math.max(r.width,r.height)*2.2,i=document.createElement("span");i.className="rip";i.style.cssText=`width:${sz}px;height:${sz}px;left:${e.clientX-r.left-sz/2}px;top:${e.clientY-r.top-sz/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),700)});

if(fine&&!RM){
  /* magnetic buttons */
  $$(".btn").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});
  /* tilt + spotlight cards */
  $$(".tc").forEach(c=>{c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");c.style.transform=`perspective(800px) rotateY(${(x-.5)*7}deg) rotateX(${(.5-y)*7}deg) translateX(-4px)`});c.addEventListener("pointerleave",()=>c.style.transform="")});
  /* cursor ring */
  const cu=document.createElement("div");cu.className="cur";cu.setAttribute("aria-hidden","true");document.body.appendChild(cu);let cx=-100,cy=-100,tx=-100,ty=-100;
  addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;cu.classList.toggle("big",!!e.target.closest("a,button,.win,input,textarea,label,h1"))});
  document.addEventListener("pointerdown",()=>cu.classList.add("dn"));document.addEventListener("pointerup",()=>cu.classList.remove("dn"));document.addEventListener("mouseleave",()=>cu.style.opacity=0);document.addEventListener("mouseenter",()=>cu.style.opacity=1);
  const cl=()=>{cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cu.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(cl)};cl();
}

/* request form: chips, Other, live hints */
const HINT={"Student club":"What does your club need?","Sports team":"What does your team need?","Small business":"What does your business need?","Nonprofit":"What does your group need?","School or class":"What does your class need?","Event":"Tell us about the event","__other":"What do you need?"};
$("#chips").addEventListener("change",()=>{const v=$('input[name="who"]:checked').value,on=v==="__other",fo=$("#fo");$("#otherW").classList.toggle("on",on);fo.required=on;fo.tabIndex=on?0:-1;$("#fmL").textContent=HINT[v];if(on)setTimeout(()=>fo.focus(),200)});
$("#fo").addEventListener("input",e=>{const v=e.target.value.trim();$("#otherLbl").textContent=v?`Other: ${v.slice(0,22)}`:"Other ✎"});
$("#fm").addEventListener("input",e=>{$("#cc").textContent=`${e.target.value.length} / 1200`});


/* pricing: build sizer (no prices, just scope) */
{const qb=$("#qb"),SZ=[["Light","A focused build, quick to launch."],["Standard","A few tools or pages working together."],["Full","A bigger build with custom pieces. We'll plan it in stages."]];
 const pick=()=>({need:[...qb.querySelectorAll('[data-g="need"] input:checked')].map(i=>i.value),size:qb.querySelector('[data-g="size"] input:checked').value,extra:[...qb.querySelectorAll('[data-g="extra"] input:checked')].map(i=>i.value)});
 const upd=()=>{const ins=[...qb.querySelectorAll("input:checked")],need=qb.querySelectorAll('[data-g="need"] input:checked').length;const w=ins.reduce((a,i)=>a+(+i.dataset.w||0),0);
   if(!need){$("#qsize").innerHTML="Pick <em>something</em>";$("#qbar").style.width="0";$("#qdesc").textContent="Choose at least one thing you need to see your build size.";return}
   const k=w<=3?0:w<=7?1:2;$("#qsize").innerHTML=`<em>${SZ[k][0]}</em> build`;$("#qbar").style.width=Math.min(100,18+w*8)+"%";$("#qdesc").textContent=SZ[k][1]+" Your quote is free."};
 qb.addEventListener("change",upd);upd();
 $("#qgo").addEventListener("click",()=>{const p=pick();if(!p.need.length){toast("Pick at least one thing you need");return}
   const lines=[`I'm interested in: ${p.need.join(", ")}`,`Size: ${p.size}`];if(p.extra.length)lines.push(`Extras: ${p.extra.join(", ")}`);lines.push("","More about what we need: ");
   const fm=$("#fm");fm.value=lines.join("\n");fm.dispatchEvent(new Event("input"));
   const y=$("#request").getBoundingClientRect().top+scrollY-70;scrollTo({top:y,behavior:RM?"auto":"smooth"});setTimeout(()=>$("#fn").focus({preventScroll:true}),700);toast("Added to your request")});}
/* keyboard fun */
let keysOn=true;$("#keysT").addEventListener("click",e=>{keysOn=!keysOn;e.currentTarget.setAttribute("aria-pressed",keysOn);e.currentTarget.textContent=keysOn?"shortcuts on":"shortcuts off"});
{const bar=$("#ckBar");let st=null;try{st=localStorage.getItem("apogyStore")}catch(e){}
 const set=v=>{try{localStorage.setItem("apogyStore",v);if(v==="yes")localStorage.setItem("srTheme2",root.dataset.mode);else localStorage.removeItem("srTheme2")}catch(e){}bar.hidden=true;toast(v==="yes"?"Theme will be remembered":"Nothing will be remembered")};
 if(st!=="yes"&&st!=="no")bar.hidden=false;
 $("#ckYes").addEventListener("click",()=>set("yes"));$("#ckNo").addEventListener("click",()=>set("no"));
 $("#ckOpen").addEventListener("click",()=>{bar.hidden=false;$("#ckNo").focus()})}
addEventListener("keydown",e=>{if(!keysOn||e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.closest("input,textarea,select,[contenteditable]"))return;const k=e.key.toLowerCase();
  if(k==="t")setTheme(isDark()?"light":"dark",innerWidth/2,innerHeight/2);
  if(k==="l")volley()});
}
