'use strict';
/* Singing Kitchen: free play. Pots, lids, glasses and jars are instruments; there is nothing to get wrong */
{
const TXT={he:{name:'מטבח מנגן',say:'כל כוס היא תו. דו, רה, מי!',notes:['דו','רה','מי','פה','סול','לה','סי','דו'],pot:'סיר תוף',lids:'מכסים',jar:'צנצנת אורז',pan:'מחבת',kettle:'קומקום',cup:'כוס',love:'אבא ואמא אוהבים אותך'},
en:{name:'Singing Kitchen',say:'Every glass is a note. Do, re, mi!',notes:['Do','Re','Mi','Fa','Sol','La','Ti','Do'],pot:'Pot drum',lids:'Lids',jar:'Rice jar',pan:'Frying pan',kettle:'Kettle',cup:'Glass',love:'Mom and Dad love you'}};
const txt=()=>TXT[S.lang];

/* louder than the rest of the harbor: its own bus with a limiter, so many fingers at once don't crackle */
let out,hiss;
function bus(){if(!ac)return null;if(!out){out=ac.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=8;out.connect(ac.destination);
 hiss=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return out}
function env(s,v,d,a=.004){const g=ac.createGain();g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+a);g.gain.exponentialRampToValueAtTime(.0001,s+d);g.connect(out);return g}
function ring(f,v,d,{at=0,type='sine',to,a}={}){if(!S.snd||!bus())return;const s=ac.currentTime+at,o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,s);to&&o.frequency.exponentialRampToValueAtTime(to,s+d*.6);o.connect(env(s,v,d,a));o.start(s);o.stop(s+d+.05)}
function noise(f,v,d,{at=0,type='bandpass',q=1,a}={}){if(!S.snd||!bus())return;const s=ac.currentTime+at,n=ac.createBufferSource(),fl=ac.createBiquadFilter();n.buffer=hiss;fl.type=type;fl.frequency.value=f;fl.Q.value=q;n.connect(fl).connect(env(s,v,d,a));n.start(s,Math.random()*.4);n.stop(s+d+.05)}
/* a real C major scale, C5 to C6, in equal temperament with A = 440 */
const CUPS=[523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5],HUE=['#e8432e','#f28a1c','#f2c21c','#5cb531','#17a27c','#2b8be0','#8a3fc4','#d6247f'];
const PLAY={
 pot(){ring(130.81,.9,.7);ring(261.63,.4,.5,{type:'triangle'});noise(1400,.25,.05)},   /* a low do */
 lids(){noise(6500,.5,1,{type:'highpass'});for(const f of[820,1370,2210,3150])ring(f,.09,.9,{type:'square'})},
 jar(){for(let i=0;i<3;i++)noise(4200,.55-i*.1,.11,{at:i*.11,q:1.6,a:.03})},
 pan(){ring(392,.6,1.4);ring(784,.18,.8);ring(1176,.08,.5);noise(2500,.15,.04)},   /* sol */
 kettle(){ring(1046.5,.28,.9,{to:1567.98,type:'triangle',a:.12});ring(1053,.16,.9,{to:1577,a:.12});noise(5000,.12,.9,{type:'highpass',a:.2})},
 burp(){ring(150,.8,.5,{type:'sawtooth',to:60,a:.05});ring(110,.5,.35,{at:.18,type:'square',to:75,a:.04})},
 cup(i){const f=CUPS[i];ring(f,.65,1.6);ring(f*2,.14,.9);ring(f*3,.05,.4)}};

/* drawings, each around its own middle, about 300 wide. .m is the mouth that opens on a hit */
const face_=(y,x=38)=>eyes(x,y,14)+`<g transform="translate(0 ${y+34})"><g class="m">${L('M-26 0Q0 22 26 0',K,7)}</g></g>`+blush(x+30,y+24);
const ART={
 pot:()=>L('M-118-30Q-162-34-158 4T-116 30M118-30Q162-34 158 4T116 30','#9a2a1d',18)+P('M-124-62H124V76Q124 124 76 124H-76Q-124 124-124 76z','#e8432e')+E(0,-62,132,26,'#b83222')+E(0,-66,108,15,'#7c2216')+face_(0)+L('M-96-20V70','#ff8d7a',12),
 lids:()=>`<g transform="translate(-52 0) rotate(-14)">${E(0,0,96,96,'#c9d2e0')}${E(0,0,70,70,'#e4eaf3')}${C(0,0,22,'#3f4a6b')}</g><g transform="translate(58 12) rotate(12)">${E(0,0,104,104,'#aab6ca')}${E(0,0,80,80,'#dbe2ee')}${face_(-14,30)}${C(0,56,18,'#3f4a6b')}</g>`,
 jar:()=>P('M-92-88H92Q108-60 108-30V92Q108 126 74 126H-74Q-108 126-108 92V-30Q-108-60-92-88z','#dff3fb','stroke="#7fb8cf" stroke-width="8"')+P('M-102 10Q-40-8 0 8T102 2V92Q102 120 74 120H-74Q-102 120-102 92z','#fffaf0')+[[-60,44],[-20,30],[30,46],[66,28],[-40,92],[6,78],[52,88],[-78,74],[80,64]].map(([x,y],i)=>E(x,y,11,5,'#e3d3ad',i*47)).join('')+P('M-98-128H98V-86H-98z','#f28a1c')+L('M-98-106H98','#c25a00',6)+face_(-34),
 pan:()=>L('M70 40L150 118','#4a2f1c',34)+C(-20,-16,128,'#3f4a6b')+C(-20,-16,100,'#596588')+`<g transform="translate(-20 0)">${eyes(36,-34,16)}${C(-36,-34,7,'#fff')}${C(36,-34,7,'#fff')}<g transform="translate(0 10)"><g class="m">${L('M-28 0Q0 24 28 0','#fff',8)}</g></g></g>`,
 kettle:()=>L('M-70-70Q0-170 70-70','#26304f',20)+P('M86 20Q136 6 142-52L170-46Q170 50 104 80z','#128a69')+P('M-108 112Q-132-94 0-94Q132-94 108 112z','#17a27c')+E(0,112,108,14,'#0f7357')+E(0,-94,46,16,'#0f7357')+C(0,-114,17,'#f2c21c')+face_(0),
 cup:i=>{const top=-62+i*20;return `<text y="-128" font-size="64" fill="${K}">${txt().notes[i]}</text>`+P('M-62-110H62L48 112Q46 126 30 126H-30Q-46 126-48 112z','#ffffffb0','stroke="#7fb8cf" stroke-width="7"')+P(`M${-57+(top+110)*.063} ${top}H${57-(top+110)*.063}L45 110Q43 119 30 119H-30Q-43 119-45 110z`,HUE[i])+eyes(22,58,10)+`<g transform="translate(0 82)"><g class="m">${L('M-14 0Q0 13 14 0',K,6)}</g></g>`}};

/* where everything stands, as fractions of the stage: [x, y, width, height] of each spot */
/* the glasses read left to right like a piano; two rows of four when the screen stands */
function spots(){const cups=CUPS.map((_,i)=>tall?['cup',i,.125+(i%4)*.25,.12+(i>>2)*.22,.235,.2]:['cup',i,.0625+i*.125,.23,.123,.44]);
 return[...cups,...(tall?[['pot',0,.5,.6,.46,.2],['lids',0,.22,.74,.38,.15],['pan',0,.78,.74,.34,.15],['jar',0,.27,.9,.36,.17],['kettle',0,.73,.9,.38,.17]]
 :[['lids',0,.11,.72,.2,.4],['jar',0,.3,.74,.17,.4],['pot',0,.52,.71,.27,.48],['pan',0,.74,.73,.18,.4],['kettle',0,.9,.73,.18,.4]])]}
const HEART=c=>P('M0 40C-70-5-55-60-25-55Q-6-52 0-32Q6-52 25-55C55-60 70-5 0 40z',c,'stroke="#fff" stroke-width="6"');
const NOTE=c=>E(-10,20,18,13,c,-20)+L('M6 16V-34Q26-26 28-6',c,7);

function play(){clear(1);$('cap').textContent='';
 const session=navigator.audioSession;if(session){const was=session.type;session.type='playback';offs.push(()=>session.type=was)}   /* iPad: play even with the silent switch on */
 add(0,0,1,`<path d="M${-W} ${H*(tall?.45:.47)}H${W*2}" stroke="#b97a45" stroke-width="22"/>`+(tall?'':`<path d="M${-W} ${H*.93}H${W*2}V${H*2}H${-W}z" fill="#c98a52"/>`));
 const items=[];let hits=0,next=rnd(9,15)|0;
 const fly=(g,c)=>{if(calm)return;const n=add(g.p.x+rnd(-60,60)*g.p.s,g.p.y-90*g.p.s,.9,NOTE(c));n.style.pointerEvents='none';go(n,{x:n.p.x+rnd(-90,90),y:n.p.y-rnd(130,230),r:rnd(-30,30),s:.3},900).then(()=>n.remove())};
 const bounce=(g,big=1)=>{if(calm)return;g.i.animate([{transform:'none'},{transform:`scale(${1+.16*big},${1-.14*big})`},{transform:`scale(${1-.08*big},${1+.1*big}) translateY(-${22*big}px)`},{transform:'none'}],{duration:380,easing:'ease-out'});
  g.querySelector('.m')?.animate([{transform:'none'},{transform:'scale(1.15,2.6)'},{transform:'none'}],{duration:420})};
 const hit=g=>{last=Date.now();const{name,n}=g;name=='cup'?PLAY.cup(n):PLAY[name]();bounce(g);fly(g,name=='cup'?HUE[n]:pick(cols));
  if(++hits<next)return;hits=0;next=rnd(12,20)|0;surprise()};
 /* every so often the kitchen does something by itself: the pot burps, the kettle whistles, hearts fly out */
 let turn=0;async function surprise(){await wait(500);const what=['pot','kettle','love'][turn++%3];if(what=='love'){hearts();return}const g=items.find(q=>q.name==what);PLAY[g.name=='pot'?'burp':'kettle']();bounce(g,1.6);
  for(let i=0;i<6;i++){const p=add(g.p.x+rnd(-50,50),g.p.y-110*g.p.s,.3,C(0,0,40,'#ffffffcc'));p.style.pointerEvents='none';go(p,{x:p.p.x+rnd(-120,120),y:p.p.y-rnd(150,320),s:rnd(.8,1.5)},1100).then(()=>p.remove());await wait(110)}}
 function hearts(){tell(txt().love);CUPS.forEach((_,i)=>ring(CUPS[i],.4,.8,{at:i*.11}));const pot=items.find(q=>q.name=='pot');bounce(pot,1.4);
  for(let i=0;i<14;i++){const h=add(pot.p.x,pot.p.y-80*pot.p.s,.3,HEART(HUE[i%2?0:1]));h.style.pointerEvents='none';go(h,{x:rnd(.08,.92)*W,y:rnd(.08,.6)*H,s:rnd(.7,1.3),r:rnd(-25,25)},rnd(900,1700)).then(()=>go(h,{y:-150},1400)).then(()=>h.remove())}}
 for(const[name,n,x,y,w,h]of spots()){const s=Math.min(W*w/(name=='cup'?160:330),H*h/(name=='cup'?330:300),2);
  const g=add(W*x,H*y,s,pads_(name=='cup'?160:320,name=='cup'?330:290)+ART[name](n));Object.assign(g,{name,n});g.setAttribute('role','button');g.setAttribute('aria-label',txt()[name]+(name=='cup'?` ${txt().notes[n]}`:''));items.push(g);tap(g,()=>hit(g))}
 /* a finger sliding along the glasses plays them one after another */
 const under=new Map(),spot=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.tap');
 const down=e=>under.set(e.pointerId,spot(e)),up=e=>under.delete(e.pointerId),move=e=>{if(!under.has(e.pointerId))return;const g=spot(e);if(g==under.get(e.pointerId))return;under.set(e.pointerId,g);if(g?.name=='cup')hit(g)};
 const on=[['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up]];for(const[k,f]of on)addEventListener(k,f);offs.push(()=>on.forEach(([k,f])=>removeEventListener(k,f)));
 const nick=S.names?.[S.active];tell(nick?`${nick}, ${txt().say}`:txt().say);hint(()=>pick(items));return new Promise(()=>{})}

const cover=()=>`<div class="lift" style="position:absolute;inset:6%"><svg class="bal" viewBox="-190 -215 380 360" preserveAspectRatio="xMidYMid meet">${ART.pot()}${[[-110,-150,'#2b62d9'],[0,-175,'#17a27c'],[110,-140,'#8a3fc4']].map(([x,y,c])=>`<g transform="translate(${x} ${y})">${NOTE(c)}</g>`).join('')}</svg></div>`;
/* solo: one endless activity, so the harbor card opens straight into it with no stops menu */
GAMES.push({id:'kitchen',solo:true,key:()=>'kitchen',text:txt,keys:()=>[1],acts:[play],bg:()=>'#ffe3a6',cover,color:'#ffc9a3'});
}
