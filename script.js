/* ============ OVDJE MIJENJAŠ TEKST ČESTITKE ============ */
const CARD = {
  title: "helloo luv",
  text: `volim te jaako jaako puno, ti si moj beaver :)

Happy crimas, happy crisis, happy crysler

Jednom kada se move innamo zajedno ćemo raditi božićno drvce, ukrašavati ga, skrivati se jedno od drugog sa poklonima.

Znam da te nerviram neki puta i puno ragebaitam, ali ne brini, bit će gore 😈

A sada moj beaveru želim ti Sretan Žić i da vidiš puuuno kittyz na ulici vani!`,
  signature: "VOLIM TE MMMMMMMMISEK!!!"
};
/* ======================================================= */

{
const $=i=>document.getElementById(i), B=document.body, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('ct').textContent=CARD.title; $('cx').textContent=CARD.text; $('cs').textContent=CARD.signature;

/* ---- pozadina ---- */
$('firs').innerHTML=[[60,150,1],[150,175,.7],[250,140,1.1],[365,170,.8],[820,150,.8],[920,125,1.15],[1030,150,.8],[1130,150,1.1]].map(([x,y,s])=>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="var(--fir)"><path d="M0-90L26-40H-26ZM0-60L36 0H-36ZM0-24L46 50H-46Z"/><path d="M0-90L13-65Q0-58-13-65Z" fill="#fff8ee"/><rect x="-7" y="50" width="14" height="60" fill="#4b2a1c"/></g>`).join('');
const cv=$('sky'), c=cv.getContext('2d'); let W,H,flakes=[],hearts=[];
function size(){
  const d=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; cv.width=W*d; cv.height=H*d; c.setTransform(d,0,0,d,0,0);
  flakes=Array.from({length:Math.min(150,Math.round(W/8))},()=>({x:Math.random()*W,y:Math.random()*H,r:1.5+Math.random()*3.5,p:Math.random()*7}));
  const n=Math.max(6,Math.round(W/90)), col=['#ffc94d','#fff8ee','#4fb98a','#ff8f8f'], sag=t=>14+34*Math.abs(Math.sin(t*Math.PI*3));
  let d2='M0 14'; for(let i=1;i<=60;i++)d2+=`L${W*i/60} ${sag(i/60)}`;
  $('lights').innerHTML=`<path d="${d2}" fill="none" stroke="#3b1a12" stroke-width="3"/><g>`+Array.from({length:n},(_,i)=>{const t=(i+.5)/n;return `<ellipse class="bulb" cx="${W*t}" cy="${sag(t)+10}" rx="7" ry="10" fill="${col[i%4]}"/>`}).join('')+'</g>';
  moveNo(0,0); if(calm)draw(0);
}
function heart(x,y,s,a,col){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle=col;c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-18,-3,-7,-15,0,-6);c.bezierCurveTo(7,-15,18,-3,0,10);c.fill();c.restore()}
function draw(dt){
  c.clearRect(0,0,W,H); const rain=B.dataset.mood==='sad';
  c.strokeStyle='#cfe6f8'; c.lineWidth=2; c.fillStyle='#fff8ee'; c.beginPath();
  for(const f of flakes){
    f.p+=dt; f.y+=(rain?620+f.r*70:22+f.r*14)*dt; f.x+=(rain?-90:Math.sin(f.p)*16)*dt;
    if(f.y>H+20){f.y=-20;f.x=Math.random()*(W+80)} if(f.x<-10)f.x=W+9;
    if(rain){c.moveTo(f.x,f.y);c.lineTo(f.x+3,f.y-18)}else{c.moveTo(f.x+f.r,f.y);c.arc(f.x,f.y,f.r,0,7)}
  }
  rain?c.stroke():c.fill();
  hearts=hearts.filter(h=>h.y<H+40);
  for(const h of hearts){h.vy+=520*dt;h.vx*=.99;h.x+=h.vx*dt;h.y+=h.vy*dt;h.a+=h.w*dt;heart(h.x,h.y,h.s,h.a,h.c)}
}
let t0=0; function loop(t){draw(Math.min(.05,(t-t0)/1000));t0=t;requestAnimationFrame(loop)}
function burst(x,y,n=46){ if(calm)return;
  for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.2,v=300+Math.random()*560;
    hearts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:0,w:Math.random()*6-3,s:.7+Math.random()*1.1,c:['#ffc94d','#fff8ee','#ff9aa5','#4fb98a'][i%4]})}}

/* ---- scene ---- */
let timers=[]; const later=(f,ms)=>timers.push(setTimeout(f,ms));
function show(scene,mood){
  timers.forEach(clearTimeout); timers=[];
  for(const s of ['ask','why','yes','card'])$('s-'+s).hidden=s!==scene;
  B.classList.remove('mail'); B.dataset.scene=scene; B.dataset.mood=mood; scrollTo(0,0);
  $('s-'+scene).querySelector('[tabindex="-1"]').focus({preventScroll:true});
}

/* ---- "No" gumb koji bježi ---- */
const no=$('no'), LINES=["Oops, it slipped.","Wrong button, the other one!","It's a bit shy.","Almost had it…","And it's gone. Guess it has to be yes.","Still trying? Really?","It's getting tired…"];
let n=0,last=0,free=false,m={x:0,y:0};
function moveNo(x,y){no.style.transform=`translate(${x}px,${y}px)`}
function spot(first){
  const h=$('slot').getBoundingClientRect(), w=no.offsetWidth, ht=no.offsetHeight, box=[$('yes'),$('q'),$('say')].map(e=>e.getBoundingClientRect());
  const ok=(x,y)=>x>=12&&y>=60&&x+w<=innerWidth-12&&y+ht<=innerHeight-16&&box.every(b=>x+w+14<b.left||x-14>b.right||y+ht+14<b.top||y-14>b.bottom);
  const far=(x,y)=>Math.hypot(x+w/2-m.x,y+ht/2-m.y);
  if(first){const x=h.left+190*n; if(ok(x,h.top)&&far(x,h.top)>110)return [x-h.left,0]}
  let best=[0,0],bd=-1;
  for(let i=0;i<80;i++){const x=12+Math.random()*(innerWidth-w-24),y=60+Math.random()*(innerHeight-ht-76),d=Math.min(far(x,y),330)+Math.random()*60;
    if(ok(x,y)&&d>bd){bd=d;best=[x-h.left,y-h.top]}}
  return best;
}
function dodge(){
  const now=performance.now(); if(free||now-last<380)return; last=now;
  $('say').textContent=LINES[n]; n++; $('yes').style.transform=`scale(${1+n*.05})`;
  if(n===5){ last=now+1500; no.classList.add('gone');
    later(()=>{moveNo(...spot());later(()=>{no.classList.remove('gone');$('say').textContent="Just kidding, here it is."},120)},1300); return }
  if(n>=LINES.length){ free=true; last=now;
    later(()=>{moveNo(0,0);$('say').textContent="Fine. You can press it now."},900); return moveNo(...spot()) }
  moveNo(...spot(n<3));
}
addEventListener('pointermove',e=>{
  m={x:e.clientX,y:e.clientY};
  const d=$('deer').getBoundingClientRect(),a=Math.atan2(m.y-d.top-d.height*.4,m.x-d.left-d.width/2);
  document.querySelector('.pupils').setAttribute('transform',`translate(${Math.cos(a)*6} ${Math.sin(a)*6})`);
  if(B.dataset.scene!=='ask'||e.pointerType==='touch'||free)return;
  const r=no.getBoundingClientRect(),dx=Math.max(r.left-m.x,0,m.x-r.right),dy=Math.max(r.top-m.y,0,m.y-r.bottom);
  if(Math.hypot(dx,dy)<26)dodge();
});
no.addEventListener('pointerdown',e=>{m={x:e.clientX,y:e.clientY};if(!free)dodge()});
no.addEventListener('click',()=>{ if(!free)return dodge(); if(performance.now()-last>900)show('why','sad') });

/* ---- zvončići ---- */
function jingle(){ try{
  const A=new (window.AudioContext||window.webkitAudioContext)(), q=.24; let t=A.currentTime+.1;
  for(const [f,l] of [[659,1],[659,1],[659,2],[659,1],[659,1],[659,2],[659,1],[784,1],[523,1.5],[587,.5],[659,4],[698,1],[698,1],[698,1.5],[698,.5],[698,1],[659,1],[659,1],[659,.5],[659,.5],[784,1],[784,1],[698,1],[587,1],[523,4]]){
    for(const [k,g] of [[1,.09],[2,.045],[4,.015]]){const o=A.createOscillator(),v=A.createGain();o.frequency.value=f*k;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+.9);o.connect(v).connect(A.destination);o.start(t);o.stop(t+.95)}
    t+=q*l }
  later(()=>A.close(),14000);
}catch(e){} }

/* ---- da ---- */
function yes(){
  show('yes','happy'); $('env').hidden=$('tap').hidden=true; $('env').classList.remove('open'); $('env').disabled=false; jingle();
  burst(innerWidth/2,innerHeight*.75,70); later(()=>burst(innerWidth*.2,innerHeight*.8),700); later(()=>burst(innerWidth*.8,innerHeight*.8),1300);
  const s=$('sleigh'); s.classList.remove('go'); s.getBoundingClientRect(); s.classList.add('go');
  later(()=>{$('env').hidden=$('tap').hidden=false;B.classList.add('mail')},calm?300:3600);
}
$('yes').onclick=$('changed').onclick=yes;
$('env').onclick=()=>{ $('env').disabled=true; $('env').classList.add('open'); $('tap').hidden=true;
  later(()=>{ $('sadtop').hidden=true; show('card','happy'); burst(innerWidth/2,innerHeight*.6,60) },calm?100:1250) };

/* ---- ne ---- */
$('f').onsubmit=e=>{ e.preventDefault(); const v=$('why').value.trim(), w=$('why');
  $('err').hidden=!!v;
  if(!v){w.classList.remove('shake');w.getBoundingClientRect();w.classList.add('shake');w.focus();return}
  $('reason').textContent=`“${v}”`; $('sadtop').hidden=false; show('card','sad') };

$('again').onclick=()=>{ n=0;free=false;last=0;moveNo(0,0);no.classList.remove('gone');$('yes').style.transform='';$('say').textContent='';$('why').value='';$('err').hidden=true;$('sleigh').classList.remove('go');show('ask','ask') };

addEventListener('resize',size); size(); if(!calm)requestAnimationFrame(loop);
}
