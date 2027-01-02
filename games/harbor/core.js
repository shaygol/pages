/* shared by every game: saved choices, sound, speech, glyphs, stage and the common activities */
const $=i=>document.getElementById(i),stage=$('stage'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pads_=(w,h)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="transparent"/>`;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* games register here; G is the one being played */
const GAMES=[];let G=null;

let S={lang:'he',snd:true,vce:true,voice:'',active:'',profiles:{},names:{}};
/* every child has a profile; settings and voice belong to the device. Progress from before profiles goes to the lion */
const PROFILES=[['lion','#ffd15c',0],['panda','#86d0e8',2],['penguin','#cbb8f5',8],['fox','#f5a398',4]];
try{const{done,level:l,review:v,...rest}=JSON.parse(localStorage.getItem('harbor')||'{}');Object.assign(S,rest);if(done&&!rest.profiles)S.profiles={lion:{done,level:l||{},review:v||{}}}}catch{}
const prof=()=>S.profiles[S.active||'lion']??={done:{},level:{},review:{}};
const save=()=>{try{localStorage.setItem('harbor',JSON.stringify(S))}catch{}};
const doneList=(g=G)=>prof().done[g.key()]??=[];
const at=k=>G.keys().indexOf(k),after=k=>G.keys()[(at(k)+1)%G.keys().length];

const TEXT={he:{
 title:'נמל המשחקים',set:'הגדרות',snd:'צלילים',vce:'קריינות',on:'פועל',off:'כבוי',inst:'התקנה במכשיר',whoPlays:'מי משחק?',nameIt:'שם או כינוי',nameOk:'שמירה',wipe:n=>`איפוס הכוכבים של ${n} (ללחוץ ולהחזיק)`,sure:'לחיצה נוספת תמחק',holding:'ממשיכים להחזיק…',shut:'סגירה',noVoice:'במכשיר הזה לא נמצא קול בעברית. ההוראות מופיעות ככיתוב למעלה.',
 who:'קול ההקראה בעברית',whoRu:'קול ההקראה ברוסית',device:'של המכשיר',built:'של המשחק',own:(n,all)=>`ההקלטות שלנו (${n} מתוך ${all})`,mine:'להקליט קול משלנו',more:'להמשיך להקליט או לשנות',
 num:['אפס','אחת','שתיים','שלוש','ארבע','חמש','שש','שבע','שמונה','תשע','עשר'],effort:['התאמצת והגעת עד הסוף','עבדת לאט ובסבלנות, והצלחת','חשבת, בדקת והצלחת'],kept:['ניסית שוב עד שהצלחת','היה קשה, והמשכת לנסות','כל ניסיון עזר לך להבין'],mission:'משימה מחוץ למסך, ביחד',off_:'הולכים לעשות',skip:'לא עכשיו',back_:'חזרתם? סופרים ביחד',tapEach:'נוגעים כאן פעם אחת על כל אחד',ready:'סיימנו לספור',fresh:'לספור מחדש',adultAsks:'המבוגר שואל, הילד מסביר',childAsks:'הילד שואל, המבוגר עונה',talked:'דיברנו',another:'עוד שאלה',short:(a,d)=>`הגענו עד ${TEXT.he.num[a]}. ${d==1?'חסרה עוד אחת':`חסרות עוד ${TEXT.he.num[d]}`}`,enough:n=>`יש כבר ${TEXT.he.num[n]}, זה מספיק`,back:'חזרה',say:'לשמוע שוב',again:'עוד פעם',next:'הבא'},
en:{title:'Game Harbor',set:'Settings',snd:'Sounds',vce:'Voice',on:'on',off:'off',inst:'Install on this device',whoPlays:'Who is playing?',nameIt:'Name or nickname',nameOk:'Save',wipe:n=>`Clear the stars of the ${n.toLowerCase()} (press and hold)`,sure:'Tap again to clear',holding:'Keep holding…',shut:'Close',noVoice:'This device has no English voice. Instructions appear as text at the top.',
 who:'Hebrew voice',whoRu:'Russian voice',device:'This device',built:'The game',own:(n,all)=>`Our recordings (${n} of ${all})`,mine:'Record our own voice (page in Hebrew)',more:'Record more or change (page in Hebrew)',
 num:['zero','one','two','three','four','five','six','seven','eight','nine','ten'],effort:['You worked hard, right to the end','You took your time and got there','You checked and solved it'],kept:['You tried again until it worked','It was hard and you kept trying','Every try helped you learn'],mission:'Away from the screen, together',off_:'Off we go',skip:'Not now',back_:'Back? Count together',tapEach:'Tap here once for each one',ready:'Done counting',fresh:'Count again',adultAsks:'Grown-up asks, child explains',childAsks:'Child asks, grown-up answers',talked:'We talked',another:'Another question',short:(a,d)=>`We reached ${TEXT.en.num[a]}. ${TEXT.en.num[d]} more to go`,enough:n=>`That is already ${TEXT.en.num[n]}`,back:'Back',say:'Hear again',again:'Play again',next:'Next'}};
const t=()=>TEXT[S.lang];

/* sound */
let ac;const audio=()=>{if(!ac)try{ac=new(window.AudioContext||webkitAudioContext)}catch{}ac?.state=='suspended'&&ac.resume().catch(()=>{})};
addEventListener('pointerdown',audio,true);addEventListener('pointerup',audio,true);
function tone(f,at=0,d=.25,type='sine',v=.16,to){if(!ac||!S.snd)return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,s);to&&o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.02)}
const sc=[262,294,330,392,440,523,587,659,784,880,1047];
const note=i=>{tone(sc[i%11],0,.4,'triangle');tone(sc[i%11]*2,0,.25,'sine',.05)},pop=()=>tone(420,0,.12,'sine',.2,980),hm=()=>{tone(330,0,.16,'sine',.1);tone(392,.14,.2,'sine',.08)},yay=()=>[0,2,3,5,8].forEach((k,i)=>tone(sc[k],i*.11,.5,'triangle'));
const synth=window.speechSynthesis;let voices=[];
const lv=()=>{voices=synth?.getVoices()||[]};lv();synth?.addEventListener?.('voiceschanged',()=>{lv();self.labels?.()});
const rank=v=>/natural|neural|enhanced|premium/i.test(v.name)?2:/google|online/i.test(v.name)?1:0;
const voice=()=>voices.filter(v=>(S.lang=='he'?/^(he|iw)/i:/^en/i).test(v.lang)).sort((a,b)=>rank(b)-rank(a))[0];
/* the device's own voice: natural and online voices sound best, so they go first */
/* what a device voice reads wrong, for every game: plain words -> the spelling it reads right, picked by ear (captions keep the original).
   SAY is the default on every device (heard so far only with Microsoft Asaf, on Windows); a parent's own picks (say.js) stay on the device and win */
const SAY={'תו':'טָאב','אותך':'אותָאך','תורך':'תוֹרֵךְ','כל הכבוד':'כל הכבוד','לדוד משה יש חווה':'לדוד משה יש חָאוָה','לדוד משה יש חוה':'לדוד משה יש חָאוָה','אן דן דינו':'אֶן דֶן דִינוֹ','רוץ בן סוסי':'רוּץ בֶּן סוּסִי','קן לציפור':'קֵן לַצִּפּוֹר','סוף על הקטינו':'סוף על הָקָטִינוֹ'};
const NIQ=/[\u0591-\u05BD\u05BF-\u05C7]/g,bare=s=>s.replace(NIQ,'').replace(/\s+/g,' ').trim().replace(/[.,!?:…]+$/,'');
const stored=(k,none)=>{try{return JSON.parse(localStorage.getItem(k))||none}catch{return none}};
const defaults=()=>({...(typeof SPOKEN=='object'?SPOKEN:{}),...SAY});
const sayFor=(name='')=>({...defaults(),...stored('harbor-say',{})[name]});
/* one pass, longest entry first, so a whole line wins over a word in it and nothing is replaced twice */
function respell(s,dict){const keys=Object.keys(dict).filter(Boolean).sort((a,b)=>b.length-a.length);if(!keys.length)return s;
 const N='[\\u0591-\\u05BD\\u05BF-\\u05C7]*',E='[א-ת\\u0591-\\u05BD\\u05BF-\\u05C7]',any=keys.map(k=>[...k].map(c=>c==' '?'\\s+':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+N).join('')).join('|');
 return s.replace(new RegExp(`(^|(?!${E}).)(${any})(?!${E})`,'g'),(m,before,hit)=>before+(dict[bare(hit)]??hit))}
/* the latest lines the device voice read, so a parent can find the one that sounded wrong */
const hear_=s=>{if(!/[א-ת]/.test(s))return;try{localStorage.setItem('harbor-heard',JSON.stringify([s,...stored('harbor-heard',[]).filter(x=>x!=s)].slice(0,30)))}catch{}};
const machine=s=>{if(!synth||(voices.length&&!voice()))return;const v=voice(),u=new SpeechSynthesisUtterance(respell(s,sayFor(v?.name)));hear_(s);u.lang=S.lang=='he'?'he-IL':'en-US';if(v)u.voice=v;u.rate=.92;synth.speak(u)};
function speak(s){if(!S.vce)return;hush();G?.speech?.(s)||recorded(s)||machine(s)}
let line='';const tell=s=>{line=s;$('cap').textContent=s;speak(s)};

/* centre lines in a 100x160 box, used for drawing and tracing: digits, Hebrew, English */
const D=[['M50 10C10 10 10 150 50 150C90 150 90 10 50 10'],['M22 48L58 12L58 150'],['M16 46C20-4 88 0 84 50C82 82 40 112 16 150L88 150'],['M18 28C36-2 86 4 82 42C80 68 58 74 44 74C66 74 90 86 88 114C84 160 28 160 14 126'],['M62 12L14 104L90 104','M66 62L66 150'],['M28 14L22 72C44 56 88 62 88 104C88 156 30 160 14 130','M28 14L82 14'],['M74 12C40 26 14 70 14 106C14 164 88 164 88 106C88 64 30 60 16 98'],['M14 14L86 14L40 150'],['M50 76C8 62 10 10 50 10C90 10 92 62 50 76C4 90 4 150 50 150C96 150 96 90 50 76'],['M84 52C84-4 14-4 14 52C14 98 76 98 84 52L80 150']];
const ABC={
 א:['M16 18L86 142','M82 18C84 50 76 68 58 90','M40 61C20 74 16 100 18 142'],
 ב:['M20 22H64Q80 22 80 38V138','M12 138H94'],
 ג:['M34 20H54Q68 20 68 36V96L74 140','M68 106L30 140'],
 ד:['M10 24H92','M76 24V142'],
 ה:['M12 22H70Q86 22 86 38V142','M26 66V142'],
 ו:['M32 22H46Q60 22 60 36V142'],
 ז:['M24 22H78','M52 22C62 60 46 90 50 142'],
 ח:['M14 22H70Q86 22 86 38V142','M24 22V142'],
 ט:['M14 20V118Q14 142 38 142H64Q88 142 88 118V46Q88 20 66 20Q50 20 48 46'],
 י:['M34 40H50Q62 40 62 54V92'],
 כ:['M18 22H56Q86 22 86 52V110Q86 140 56 140H18'],
 ל:['M24 6V52H66Q82 52 82 68C82 100 56 112 46 148'],
 מ:['M14 20L32 54Q42 22 62 22Q88 22 88 50V140H48','M32 54L14 142'],
 נ:['M36 22H54Q68 22 68 38V140H24'],
 ס:['M10 22H60Q88 22 88 64Q88 142 50 142Q14 142 14 72V24'],
 ע:['M84 20V70Q84 116 14 144','M22 20L50 122'],
 פ:['M46 78H20V22H58Q86 22 86 52V110Q86 140 56 140H16'],
 צ:['M18 20L80 112Q92 140 70 140H14','M84 20C84 50 74 64 56 77'],
 ק:['M12 22H66Q86 22 86 46C86 74 72 90 58 110','M24 62V156'],
 ר:['M14 22H56Q82 22 82 50V142'],
 ש:['M88 20C88 92 82 142 50 142C18 142 12 92 12 20','M50 20C52 62 42 84 20 104'],
 ת:['M14 22H66Q84 22 84 40V142','M32 22V122Q32 142 10 142'],
 A:['M50 12L12 148','M50 12L88 148','M26 100H74'],B:['M18 12V148','M18 12H50Q80 12 80 44Q80 76 50 76H18','M50 76Q88 76 88 112Q88 148 50 148H18'],
 C:['M86 36Q72 12 50 12Q12 12 12 80Q12 148 50 148Q72 148 86 124'],D:['M18 12V148','M18 12H42Q88 12 88 80Q88 148 42 148H18'],
 E:['M84 12H18V148H84','M18 78H72'],F:['M84 12H18V148','M18 78H70'],G:['M86 36Q72 12 50 12Q12 12 12 80Q12 148 50 148Q88 148 88 90H56'],
 H:['M16 12V148','M84 12V148','M16 80H84'],I:['M50 12V148','M26 12H74','M26 148H74'],J:['M72 12V108Q72 148 44 148Q18 148 16 116'],
 K:['M18 12V148','M84 12L20 88','M42 62L88 148'],L:['M20 12V148H84'],M:['M12 148V12L50 96L88 12V148'],N:['M16 148V12L84 148V12'],
 O:['M50 12Q12 12 12 80Q12 148 50 148Q88 148 88 80Q88 12 50 12'],P:['M18 148V12H50Q86 12 86 48Q86 84 50 84H18'],
 Q:['M50 12Q12 12 12 80Q12 148 50 148Q88 148 88 80Q88 12 50 12','M58 112L90 152'],R:['M18 148V12H50Q86 12 86 46Q86 80 50 80H18','M48 80L86 148'],
 S:['M84 36Q72 12 48 12Q16 12 16 44Q16 72 50 78Q86 86 86 116Q86 148 50 148Q22 148 12 122'],T:['M10 12H90','M50 12V148'],
 U:['M14 12V98Q14 148 50 148Q86 148 86 98V12'],V:['M12 12L50 148L88 12'],W:['M6 12L28 148L50 56L72 148L94 12'],X:['M14 12L86 148','M86 12L14 148'],
 Y:['M12 12L50 78','M88 12L50 78V148'],Z:['M14 12H86L14 148H86']};
const strokes=k=>k===10?[[D[1][0],-22],[D[0][0],72]]:(D[k]||ABC[k]).map(d=>[d,0]);
const gw=k=>k===10?170:100;
const glyph=(k,c,w=22,edge='#fff')=>{const p=strokes(k).map(([d,x])=>`<path d="${d}" transform="translate(${x})"/>`).join('');return `<g transform="translate(${-gw(k)/2} -80)" fill="none" stroke-linecap="round" stroke-linejoin="round">${edge?`<g stroke="${edge}" stroke-width="${w+12}">${p}</g>`:''}<g stroke="${c}" stroke-width="${w}">${p}</g></g>`};
const INK=['#e8432e','#2b62d9','#8a3fc4','#0d8a6a','#d6247f','#c25a00'],ink=k=>INK[(at(k)+1)%6];

/* stage */
let W=1600,H=900,tall=false,run=0,cur=null,hintT=0,last=0,offs=[];
const size=()=>{const w=stage.clientWidth||1600,h=stage.clientHeight||900;tall=h>w;if(tall){W=900;H=Math.min(2200,900*h/w)}else{H=900;W=Math.min(2600,900*w/h)}stage.setAttribute('viewBox',`0 0 ${W} ${H}`)};
const pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(stage.getScreenCTM().inverse());
const wait=ms=>{const r=run;return new Promise(k=>setTimeout(()=>r==run&&k(),ms))};
const put=g=>{const p=g.p;g.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s})`);return g};
function add(x,y,s,art,o={}){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<g class="in ${o.cls||''}">${art}</g>`;g.p={x,y,s,r:o.r||0};(o.to||stage).append(put(g));g.i=g.firstChild;return g}
function go(g,to,ms=450,arc=0){const r=run,a={...g.p},b={...a,...to};if(calm)ms=1;return new Promise(k=>{const t0=performance.now();const f=now=>{if(r!=run)return;let q=Math.min(1,Math.max(0,(now-t0)/ms)),e=1-(1-q)**3;for(const z of'xysr')g.p[z]=a[z]+(b[z]-a[z])*e;g.p.y-=Math.sin(q*Math.PI)*arc;put(g);q<1?requestAnimationFrame(f):k()};requestAnimationFrame(f)})}
function kick(g,c){const i=g.i;i.classList.remove('pulse','shake','wig','hop');void i.getBoundingClientRect();i.classList.add(c);setTimeout(()=>i.classList.remove(c),c=='pulse'?1800:1000)}
function tap(g,fn){g.classList.add('tap');g.addEventListener('pointerdown',e=>{last=Date.now();fn(e)})}
function drag(g,fn){g.classList.add('tap');g.addEventListener('pointerdown',e=>{if(g.off||g.d)return;last=Date.now();const a=pt(e),o={...g.p};g.d=1;g.i.classList.remove('float');let far=0;
 const mv=v=>{if(v.pointerId!=e.pointerId)return;const b=pt(v);far=Math.max(far,Math.hypot(b.x-a.x,b.y-a.y));g.p.x=o.x+b.x-a.x;g.p.y=o.y+b.y-a.y;put(g)};
 const up=v=>{if(v.pointerId!=e.pointerId)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);g.d=0;last=Date.now();if(!g.isConnected)return;g.parentNode.append(g);fn(far<18,o)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)})}
const hint=fn=>{clearInterval(hintT);last=Date.now();hintT=setInterval(()=>{if(Date.now()-last>9000){last=Date.now()-1500;const g=fn();g&&kick(g,'pulse')}},500)};
function burst(x,y,n=8){if(calm)return;for(let i=0;i<n;i++){const a=i/n*6.28,c=add(x,y,.35,P(starP,pick(cols)));c.style.pointerEvents='none';go(c,{x:x+Math.cos(a)*rnd(90,170),y:y+Math.sin(a)*rnd(90,170),s:.08,r:rnd(-180,180)},700).then(()=>c.remove())}}
/* remember the stage of a lesson; the first stage and the party are never kept */
function keep(){if(!cur)return;const m=prof().step??={},id=G.key()+':'+cur.k;if(cur.step&&cur.step<G.acts.length-1)m[id]=cur.step;else delete m[id];save()}
function clear(k){keep();clearInterval(hintT);stage.innerHTML='';$('end').hidden=$('mission').hidden=true;$('play').style.background=G.bg(k);
 add(0,0,1,`<path d="M${-W} ${H*.72}Q${W*.2} ${H*.56} ${W*.55} ${H*.7}T${W*2} ${H*.62}V${H*2}H${-W}z" fill="#fff" opacity=".22"/><path d="M${-W} ${H*.9}Q${W*.3} ${H*.83} ${W*.6} ${H*.89}T${W*2} ${H*.86}V${H*2}H${-W}z" fill="#26304f" opacity=".14"/>`)}

/* big round button on the stage */
const button=(x,y,d,c)=>{const g=add(x,y,.01,C(0,0,58,c,'stroke="#fff" stroke-width="8"')+L(d,'#fff',12));g.ready=false;go(g,{s:BIG()},350);return g},BIG=()=>tall?1.3:1.4;
const TICK='M-24 2L-8 20L26-18',ARROW='M-24 0H24M4-22L26 0L4 22';
/* wait until the child moves on */
const onward=(x,y)=>new Promise(k=>{const b=button(x,y,ARROW,'#f2553d');b.ready=true;tap(b,()=>{pop();k()});hint(()=>b)});

/* something to do and talk about away from the screen */
async function outside(k){clear(k);const m=cur.mission=G.mission(k),q=t(),press=id=>new Promise(d=>$(id).onclick=d),show=(head,text,yes,no)=>{$('mh').textContent=head;$('mt').textContent=text;$('did').textContent=yes;$('more').textContent=no};
 $('cap').textContent='';$('mission').hidden=false;$('tally').hidden=true;
 /* 1. do it away from the screen */
 show(q.mission,m.act,q.off_,q.skip);line=m.act;speak(m.act);if(await Promise.race([press('did').then(()=>0),press('more').then(()=>1)])){$('mission').hidden=true;return}pop();
 /* 2. come back and count it here, one tap for each */
 let n=0;const draw=()=>{$('tally').className=n<5?'big':'';$('tally').innerHTML=n?`<svg viewBox="-56 -56 112 112">${m.token}</svg>`.repeat(n):`<span>${q.tapEach}</span>`};
 $('tally').hidden=false;show(m.role||q.back_,m.ask,q.ready,q.fresh);draw();line=q.tapEach;speak(q.tapEach);
 $('tally').onclick=()=>{if(n>=12)return;n++;note(n-1);speak(q.num[n]||'');$('cap').textContent='';draw()};
 for(;;){if(await Promise.race([press('did').then(()=>0),press('more').then(()=>1)])){n=0;$('cap').textContent='';draw();continue}
  if(!n||(m.goal&&n<m.goal)){hm();tell(n?q.short(n,m.goal-n):q.tapEach);continue}if(m.goal&&n>m.goal){hm();tell(q.enough(m.goal));await wait(1600);n=0;draw();continue}break}
 $('cap').textContent='';yay();$('tally').hidden=true;
 /* 3. talk about it: the grown-up asks, the child explains */
 for(let i=0;;i++){show(i%2?q.childAsks:q.adultAsks,m.talk[i%m.talk.length],q.talked,q.another);if(!await Promise.race([press('did').then(()=>0),press('more').then(()=>1)]))break;pop()}
 $('mission').hidden=true;pop()}

/* find every one */
async function find(n){clear(n);tell(G.text().find(n));const good=tall?6:5,all=mix([...Array(good).fill(n),...rivals(n,Math.min(tall?6:5,3+Math.round(level('find'))),'find')]);
 const c=tall?3:5,rows=Math.ceil(all.length/c),y0=0,hh=H;let left=good,miss=0;const gs=all.map((v,i)=>{const g=add(W*(i%c+.5)/c+rnd(-10,10),-150,Math.min(1.5,W/c/(gw(v)+60),hh/rows/240),pads_(gw(v)+40,180)+glyph(v,INK[i%6]),{r:rnd(-9,9),cls:'float'});g.v=v;g.i.style.animationDelay=-i*.5+'s';go(g,{y:y0+hh*((i/c|0)+.5)/rows+rnd(-10,10)},500+i*60);return g});
 await new Promise(done=>{gs.forEach(g=>tap(g,()=>{if(g.off)return;if(g.v!=n){miss++;hm();g.i.classList.remove('float');kick(g,'wig');if(miss==1)speak(G.name(g.v));else if(miss==2){speak(line);kick(gs.find(q=>q.v==n&&!q.off),'pulse')}else gs.filter(q=>q.v!=n&&!q.off).slice(0,2).forEach(q=>{q.off=1;go(q,{s:0},350)});return}g.off=1;note(good-left);speak(G.name(n));go(g,{s:0,r:180},350).then(()=>g.remove());if(!--left){gs.forEach(q=>q.off=1);score(n,'find',!miss);done()}}));hint(()=>gs.find(g=>g.v==n&&!g.off))});
 await wait(400);yay();gs.forEach(g=>g.v!=n&&go(g,{y:H+200},600));await wait(900)}

/* trace */
async function trace(n){clear(n);tell(G.text().trace(n));const s=Math.min(5.6,W*.86/(gw(n)+40),H*.94/206),ox=W/2-gw(n)*s/2,oy=H*.5-80*s;
 const st=strokes(n),g=add(ox,oy,s,`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${['#fff" stroke-width="36','#dfe4f0" stroke-width="26'].map(a=>st.map(([d,x])=>`<path d="${d}" transform="translate(${x})" stroke="${a}"/>`).join('')).join('')}${st.map(([d,x])=>`<path d="${d}" transform="translate(${x})" stroke="${ink(n)}" stroke-width="26" class="f" visibility="hidden"/>`).join('')}${st.map(([d,x])=>`<path d="${d}" transform="translate(${x})" stroke="#fff" stroke-width="3" stroke-dasharray=".1 9"/>`).join('')}</g>`);
 const bug=add(0,0,s*.5,L('M8-14Q20-30 32-28M8 14Q20 30 32 28',K,4)+C(20,0,15,K)+C(0,0,24,'#e8432e','stroke="#fff" stroke-width="4"')+L('M-24 0H22',K,4)+[[-8,-11],[8,-11],[-8,11],[8,11]].map(a=>C(...a,4.5,K)).join('')+C(27,-6,4,'#fff')+C(27,6,4,'#fff')),flag=add(0,0,s*.45,L('M0 0V-50','#26304f',6)+P('M0-52L38-38L0-22z','#17a27c')+C(0,0,8,'#26304f'));flag.style.pointerEvents='none';
 for(let j=0;j<st.length;j++){const p=g.querySelectorAll('.f')[j],dx=st[j][1],len=p.getTotalLength();let done_=0;const pos=q=>{const a=p.getPointAtLength(q);return{x:ox+(a.x+dx)*s,y:oy+a.y*s}};
  const show=()=>{const a=pos(done_),b=pos(Math.min(len,done_+3)),c=pos(Math.max(0,done_-(done_+3>len?3:0)));Object.assign(bug.p,a,{r:Math.atan2(b.y-c.y,b.x-c.x)*57.3});put(bug);p.setAttribute('stroke-dasharray',`${done_} ${len+40}`);p.setAttribute('visibility',done_>1?'visible':'hidden')};show();Object.assign(flag.p,pos(len));put(flag);
  hint(()=>bug);
  await new Promise(done=>{let on=false,tick=0;const mv=e=>{if(!on)return;last=Date.now();const m=pt(e);let best=1e9,b=done_;for(let q=done_;q<=Math.min(len,done_+42);q+=2){const a=pos(q),d=Math.hypot(a.x-m.x,a.y-m.y);if(d<best){best=d;b=q}}if(best<34*s&&b>done_){done_=b;if(done_-tick>28){tick=done_;note(done_/40|0)}show();if(done_>=len-6){done_=len;show();off();done()}}};
   const dn=e=>{const m=pt(e),a=pos(done_);on=Math.hypot(a.x-m.x,a.y-m.y)<40*s;on?mv(e):kick(bug,'pulse')},up=()=>on=false,off=()=>{stage.removeEventListener('pointerdown',dn);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
   stage.addEventListener('pointerdown',dn);addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);offs.push(off)});offs=[]}
 bug.remove();flag.remove();yay();speak(G.name(n));kick(g,'hop');burst(W/2,H/2,16);await wait(1600)}

/* hidden in a picture */
async function hide(n){clear(n);tell(G.text().hide(n));const q=SC[at(n)%3],s=tall?W*.96/1000:Math.min((W-250)/1000,(H-40)/700),x0=W/2-500*s+(tall?0:60),y0=tall?Math.max(150,H*.45-350*s):(H-700*s)/2,m=tall?105:Math.min(135,140*s);
 add(x0,y0,s,`<clipPath id="cl"><rect width="1000" height="700" rx="50"/></clipPath><g clip-path="url(#cl)"><rect width="1000" height="700" fill="${q.bg}"/>${q.base}</g>`);
 const ty=y0-90,tray=[0,1,2,3,4].map(i=>add(tall?W/2+(i-2)*m:x0-75,tall?ty:y0+350*s+(i-2)*m,gw(n)>100?m/290:m/215,glyph(n,'#26304f55',22,'#ffffff80')));let left=5;const ds=[];
 q.o.forEach(([x,y,art],i)=>{const h=q.s.find(z=>z[0]==i),g=add(x0+(x+h[1])*s,y0+(y+h[2])*s,s*(gw(n)>100?.76:.94),glyph(n,INK[(i*2+at(n))%6]),{r:h[3]});g.i.insertAdjacentHTML('afterbegin',`<circle r="80" fill="transparent"/>`);ds.push(g);const o=add(x0+x*s,y0+y*s,s,art);tap(o,()=>{kick(o,'wig');tone(300,0,.1,'triangle',.08)})});
 await new Promise(done=>{ds.forEach(g=>tap(g,async()=>{if(g.off)return;g.off=1;const k=5-left--;note(k);speak(t().num[k+1]);stage.append(g);await go(g,{s:g.p.s*1.5,r:0},220);await go(g,{x:tray[k].p.x,y:tray[k].p.y,s:gw(n)>100?m/290:m/215},450);if(k==4)done()}));hint(()=>ds.find(g=>!g.off))});
 yay();burst(tray[2].p.x,tray[2].p.y,14);await wait(1500)}

/* party */
async function party(n){clear(n);const who=G.hero(n),list=doneList();const yy=H*(tall?.74:.94);if(!list.includes(n)){list.push(n);save()}tell(pick(tally?t().kept:t().effort));yay();const s=Math.min(who.max||1.6,W/(who.wide||600),(yy-20)/who.tall),an=add(W/2,yy,.2,who.art);go(an,{s},500);tap(an,()=>{kick(an,'hop');pop()});
 $('nn').textContent=after(n);$('end').hidden=false;const r=run;(async()=>{for(let k=0;k<8;k++){if(stage.childElementCount<16){const b=add(rnd(.08,.92)*W,H+120,rnd(.85,1.2),C(0,0,80,'#ffffff59','stroke="#fff" stroke-width="6"')+E(-30,-42,17,10,'#fff',-35)+(G.mark?.(n,INK[k%6])??`<g transform="scale(${gw(n)>100?.5:.62})">${glyph(n,INK[k%6],22,'')}</g>`));let gone=0;tap(b,()=>{if(gone)return;gone=1;pop();b.remove()});if(calm)b.p.y=rnd(.25,.5)*H,put(b);else rise(b,r)}await wait(calm?1500:750)}})();for(let k=0;k<3;k++){await wait(1600);kick(an,'hop')}}
function rise(b,r){const v=rnd(1.6,2.8),x=b.p.x,f=rnd(0,6);let p=performance.now();const q=now=>{if(r!=run||!b.isConnected)return;b.p.y-=v*(now-p)/14;p=now;b.p.x=x+Math.sin(now/700+f)*26;put(b);b.p.y>-120?requestAnimationFrame(q):b.remove()};requestAnimationFrame(q)}
