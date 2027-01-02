'use strict';
/* Singing Kitchen: free play. Pots, lids, glasses and jars are instruments; there is nothing to get wrong */
{
const TXT={he:{name:'מטבח מנגן',say:'לכל כוס יש צליל. דו, רה, מי!',notes:['דו','רה','מי','פה','סול','לה','סי','דו'],pot:'סיר תוף',lids:'מכסים',jar:'צנצנת אורז',pan:'מחבת',kettle:'קומקום',cup:'כוס',love:'אבא ואמא אוהבים אותך',
 follow:'אחריי',lesson:'קוֹדֶם מַקְשִׁיבִים, וְאָז תּוֹרֵךְ. בּוֹחֲרִים שִׁיר!',turn:'עַכְשָׁו תּוֹרֵךְ!',bravo:'כָּל הַכָּבוֹד!',
 ours:'עוד שירים',add:'שיר חדש',nameSong:'שם השיר (שם ריק מוחק)',keepName:'שמירה',teach:'ללמד',pickTeach:'איזה שיר ללמד את המטבח?',empty:'קודם מלמדים: לוחצים על העיפרון ואז על השיר',play:'נגנו את השיר על הכוסות, ולחצו שוב על השיר לשמירה',saved:'השיר נשמר באייפד הזה',short:'לא נשמרו תווים',
 missions:['מתופפים ביחד על סיר אמיתי את הקצב של השיר','שרים ביחד את השיר, בלי המסך','ממלאים שתי כוסות במים, מקישים בכפית ומקשיבים'],asks:['איזה צליל היה גבוה, ואיזה נמוך?','איזה חלק בשיר חזר פעמיים?','איזו כוס נשמעה הכי נמוכה?']},
en:{name:'Singing Kitchen',say:'Every glass is a note. Do, re, mi!',notes:['Do','Re','Mi','Fa','Sol','La','Ti','Do'],pot:'Pot drum',lids:'Lids',jar:'Rice jar',pan:'Frying pan',kettle:'Kettle',cup:'Glass',love:'Mom and Dad love you',
 follow:'Copy me',lesson:'Listen first, then it is your turn. Pick a song!',turn:'Your turn!',bravo:'Well done!',
 ours:'More songs',add:'New song',nameSong:'Song name (leave empty to delete)',keepName:'Save',teach:'Teach',pickTeach:'Which song shall we teach the kitchen?',empty:'Teach it first: tap the pencil, then the song',play:'Play the song on the glasses, then tap the song again to save',saved:'Saved on this device',short:'No notes were saved',
 missions:['Drum the beat of the song on a real pot, together','Sing the song together, away from the screen','Put water in two glasses, tap them with a spoon and listen'],asks:['Which sound was high, and which was low?','Which part of the song came back?','Which glass sounded lowest?']}};
const txt=()=>TXT[S.lang];

/* traditional tunes, free to use. c..b are the glasses, C the high do, _g an octave lower (same glass); a number is the length in beats */
const SONGS=[
 {id:'jonathan',icon:'🧒',he:'יונתן הקטן',en:'Little Hans',beat:330,tune:'g e e2|f d d2|c d e f g g g2|g e e2|f d d2|c e g g c4|d d d d d e f2|e e e e e f g2|g e e2|f d d2|c e g g c4'},
 {id:'star',icon:'⭐',he:'כוכב קטן',voiced:'כּוֹכָב קָטָן',en:'Little Star',beat:420,tune:'c c g g a a g2|f f e e d d c2|g g f f e e d2|g g f f e e d2|c c g g a a g2|f f e e d d c2'},
 {id:'jacob',icon:'🔔',he:'אחינו יעקב',voiced:'אָחִינוּ יַעֲקֹב',en:'Brother John',beat:400,tune:'c d e c|c d e c|e f g2|e f g2|g.5 a.5 g.5 f.5 e c|g.5 a.5 g.5 f.5 e c|c _g c2|c _g c2'},
 {id:'farm',icon:'🐮',he:'לדוד משה יש חווה',voiced:'לְדוֹד מֹשֶׁה יֵשׁ חַוָּה',en:'Old MacDonald',beat:350,tune:'c c c _g|_a _a _g2|e e d d c3|_g c c c _g|_a _a _g2|e e d d c3|_g.5 _g.5 c c c|_g.5 _g.5 c c c|c.5 c.5 c c.5 c.5 c|c.5 c.5 c.5 c.5 c c|c c c _g|_a _a _g2|e e d d c4'},
 {id:'bridge',icon:'🌉',he:'הגשר של לונדון',en:'London Bridge',beat:370,tune:'g1.5 a.5 g f|e f g2|d e f2|e f g2|g1.5 a.5 g f|e f g2|d2 g2|e c3'},
 {id:'birthday',icon:'🎂',he:'יום הולדת שמח',en:'Happy Birthday',beat:420,tune:'_g.75 _g.25 _a _g c _b2|_g.75 _g.25 _a _g d c2|_g.75 _g.25 g e c _b _a2|f.75 f.25 e c d c3'},
 {id:'andan',icon:'👆',he:'אן דן דינו',en:'En Den Dino',beat:460,rhyme:[['אֵן דֵּן דִּינוֹ',4],['סוֹף עַל הַקָּטִינוֹ',6],['סוֹף עַל הַקָּטִינוֹ',6],['אֵלִיק בֶּלִיק בּוֹם',5]]}];
/* songs the family teaches the kitchen: only the names are here, the tune is played in on the glasses and kept on this device */
const OURS=[{id:'hill',icon:'⛰️',he:'מאחורי ההר',en:'Behind the Hill'},{id:'granny',icon:'👵',he:'לסבתא של אפרים',en:"Ephraim's Granny"},{id:'horse',icon:'🐎',he:'רוץ בן סוסי',en:'Run, My Horse'},{id:'nest',icon:'🐦',he:'קן לציפור',en:'A Nest for the Bird'},{id:'ladder',icon:'🪜',he:'לאבא שלי יש סולם',en:'My Dad Has a Ladder'}];
let page=0;
const notes=t=>t.split(' ').map(w=>{const[,low,n,len]=w.match(/^(_?)([a-gC])([\d.]*)$/);return{i:'cdefgabC'.indexOf(n),oct:low?.5:1,len:+len||1}});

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
 cup(i,oct=1){const f=CUPS[i]*oct;ring(f,.65,1.6);ring(f*2,.14,.9);ring(f*3,.05,.4)}};

/* drawings, each around its own middle, about 300 wide. .m is the mouth that opens on a hit */
const face_=(y,x=38)=>eyes(x,y,14)+`<g transform="translate(0 ${y+34})"><g class="m">${L('M-26 0Q0 22 26 0',K,7)}</g></g>`+blush(x+30,y+24);
const ART={
 pot:()=>L('M-118-30Q-162-34-158 4T-116 30M118-30Q162-34 158 4T116 30','#9a2a1d',18)+P('M-124-62H124V76Q124 124 76 124H-76Q-124 124-124 76z','#e8432e')+E(0,-62,132,26,'#b83222')+E(0,-66,108,15,'#7c2216')+face_(0)+L('M-96-20V70','#ff8d7a',12),
 lids:()=>`<g transform="translate(-52 0) rotate(-14)">${E(0,0,96,96,'#c9d2e0')}${E(0,0,70,70,'#e4eaf3')}${C(0,0,22,'#3f4a6b')}</g><g transform="translate(58 12) rotate(12)">${E(0,0,104,104,'#aab6ca')}${E(0,0,80,80,'#dbe2ee')}${face_(-14,30)}${C(0,56,18,'#3f4a6b')}</g>`,
 jar:()=>P('M-92-88H92Q108-60 108-30V92Q108 126 74 126H-74Q-108 126-108 92V-30Q-108-60-92-88z','#dff3fb','stroke="#7fb8cf" stroke-width="8"')+P('M-102 10Q-40-8 0 8T102 2V92Q102 120 74 120H-74Q-102 120-102 92z','#fffaf0')+[[-60,44],[-20,30],[30,46],[66,28],[-40,92],[6,78],[52,88],[-78,74],[80,64]].map(([x,y],i)=>E(x,y,11,5,'#e3d3ad',i*47)).join('')+P('M-98-128H98V-86H-98z','#f28a1c')+L('M-98-106H98','#c25a00',6)+face_(-34),
 pan:()=>L('M70 40L150 118','#4a2f1c',34)+C(-20,-16,128,'#3f4a6b')+C(-20,-16,100,'#596588')+`<g transform="translate(-20 0)">${eyes(36,-34,16)}${C(-36,-34,7,'#fff')}${C(36,-34,7,'#fff')}<g transform="translate(0 10)"><g class="m">${L('M-28 0Q0 24 28 0','#fff',8)}</g></g></g>`,
 kettle:()=>L('M-70-70Q0-170 70-70','#26304f',20)+P('M86 20Q136 6 142-52L170-46Q170 50 104 80z','#128a69')+P('M-108 112Q-132-94 0-94Q132-94 108 112z','#17a27c')+E(0,112,108,14,'#0f7357')+E(0,-94,46,16,'#0f7357')+C(0,-114,17,'#f2c21c')+face_(0),
 cup:i=>{const top=-62+i*20;return `<rect class="glow" x="-76" y="-184" width="152" height="320" rx="44" fill="#fff" stroke="#f2553d" stroke-width="10" opacity="0"/><text y="-128" font-size="64" fill="${K}">${txt().notes[i]}</text>`+P('M-62-110H62L48 112Q46 126 30 126H-30Q-46 126-48 112z','#ffffffb0','stroke="#7fb8cf" stroke-width="7"')+P(`M${-57+(top+110)*.063} ${top}H${57-(top+110)*.063}L45 110Q43 119 30 119H-30Q-43 119-45 110z`,HUE[i])+eyes(22,58,10)+`<g transform="translate(0 82)"><g class="m">${L('M-14 0Q0 13 14 0',K,6)}</g></g>`}};

/* where everything stands, as fractions of the stage: [x, y, width, height] of each spot */
/* the glasses read left to right like a piano; two rows of four when the screen stands */
/* on a phone held upright the buttons take two rows, and the glasses and shelf move down to make room */
const narrow=()=>tall&&stage.clientWidth<600;
function spots(){const low=narrow(),cups=CUPS.map((_,i)=>tall?['cup',i,.125+(i%4)*.25,(low?.28:.23)+(i>>2)*(low?.175:.185),.235,low?.165:.17]:['cup',i,.0625+i*.125,.41,.123,.32]);
 return[...cups,...(tall?[['pot',0,.5,low?.66:.65,.44,.17],['lids',0,.22,low?.785:.78,.36,.13],['pan',0,.78,low?.785:.78,.32,.13],['jar',0,.27,.92,.34,.14],['kettle',0,.73,.92,.36,.14]]
 :[['lids',0,.11,.8,.2,.32],['jar',0,.3,.81,.17,.32],['pot',0,.52,.79,.27,.37],['pan',0,.74,.81,.18,.32],['kettle',0,.9,.81,.18,.32]])]}
const HEART=c=>P('M0 40C-70-5-55-60-25-55Q-6-52 0-32Q6-52 25-55C55-60 70-5 0 40z',c,'stroke="#fff" stroke-width="6"');
const NOTE=c=>E(-10,20,18,13,c,-20)+L('M6 16V-34Q26-26 28-6',c,7);

function play(){clear(1);$('cap').textContent='';
 const session=navigator.audioSession;if(session){const was=session.type;session.type='playback';offs.push(()=>session.type=was)}   /* iPad: play even with the silent switch on */
 add(0,0,1,`<path d="M${-W} ${H*(tall?narrow()?.545:.505:.59)}H${W*2}" stroke="#b97a45" stroke-width="22"/>`+(tall?'':`<path d="M${-W} ${H*.93}H${W*2}V${H*2}H${-W}z" fill="#c98a52"/>`));
 const items=[];let hits=0,next=rnd(9,15)|0;
 const fly=(g,c)=>{if(calm)return;const n=add(g.p.x+rnd(-60,60)*g.p.s,g.p.y-90*g.p.s,.9,NOTE(c));n.style.pointerEvents='none';go(n,{x:n.p.x+rnd(-90,90),y:n.p.y-rnd(130,230),r:rnd(-30,30),s:.3},900).then(()=>n.remove())};
 const bounce=(g,big=1)=>{if(calm)return;g.i.animate([{transform:'none'},{transform:`scale(${1+.16*big},${1-.14*big})`},{transform:`scale(${1-.08*big},${1+.1*big}) translateY(-${22*big}px)`},{transform:'none'}],{duration:380,easing:'ease-out'});
  g.querySelector('.m')?.animate([{transform:'none'},{transform:'scale(1.15,2.6)'},{transform:'none'}],{duration:420})};
 const sound=(g,oct)=>{const{name,n}=g;name=='cup'?PLAY.cup(n,oct):PLAY[name]();bounce(g);fly(g,name=='cup'?HUE[n]:pick(cols))};
 /* a song plays itself on the glasses; its button stops it, another button switches.
    In lesson mode it plays one phrase, then waits while the child repeats it on the lit glasses */
 let playing=null,take=0,lesson=false,want=null,rec=null,teach=false;
 const taught=id=>S.tunes?.[id];
 function phrases(song){if(song.rhyme){let n=0;return song.rhyme.map(([say,count])=>Object.assign(Array.from({length:count},()=>({i:n++%8,oct:1,ms:song.beat})),{say}))}
  if(song.tune)return song.tune.split('|').map(p=>notes(p).map(q=>({...q,ms:q.len*song.beat})));
  const list=taught(song.id),gap=j=>Math.min(1500,Math.max(140,list[j+1]?.[1]??600)),usual=list.map((_,j)=>gap(j)).sort((a,b)=>a-b)[list.length>>1],out=[[]];
  list.forEach(([i],j)=>{const p=out[out.length-1];p.push({i,oct:1,ms:gap(j)});if(j<list.length-1&&(p.length>=6||p.length>=3&&gap(j)>usual*1.4))out.push([])});return out}
 function keep(){if(!rec)return;const{b,list}=rec;rec=null;mark(b,false);if(list.length<2){tell(txt().short);return}(S.tunes??={})[b.song.id]=list;
  if(b.song.own){naming(b.song,b.song.he||'');return}save();b.querySelector('.new')?.remove();tell(txt().saved)}
 /* a song the family added gets its name here, in the dialog the animals use. Buttons and Enter, not a form submit: a preview frame blocks that */
 let closeName=null;
 function naming(song,name){const f=$('nf'),old=[f.onsubmit,$('nm').onclick];f.firstChild.textContent=txt().nameSong;$('nin').value=name;$('nin').placeholder='';$('nok').textContent=txt().keepName;$('nm').hidden=false;$('nin').focus();
  closeName=()=>{[f.onsubmit,$('nm').onclick]=old;$('nok').onclick=$('nin').onkeydown=null;$('nm').hidden=true;closeName=null};
  const done=e=>{e?.preventDefault();const v=$('nin').value.trim();closeName();S.mine=(S.mine||[]).filter(x=>x.id!=song.id);
   if(v){S.mine.push({id:song.id,name:v});tell(txt().saved)}else delete S.tunes[song.id];save();songs()};
  f.onsubmit=done;$('nok').onclick=done;$('nin').onkeydown=e=>e.key=='Enter'&&done(e);$('nm').onclick=null}   /* the dialog opens under the finger, so a tap outside must not close it */
 const mine=()=>(S.mine||[]).map(x=>({id:x.id,own:true,icon:'🎼',he:x.name,en:x.name}));
 /* pages: the known songs, the five the family asked for, then their own, six to a page with "new song" last */
 const pages=()=>{const own=[...mine(),{id:'add',add:true,own:true,icon:'➕',he:txt().add,en:txt().add}],out=[SONGS,OURS];for(let i=0;i<own.length;i+=6)out.push(own.slice(i,i+6));return out};
 const mark=(g,on)=>g.querySelector('.ring').setAttribute('stroke',on?'#f2553d':'#fff');
 const glass=i=>items.find(g=>g.name=='cup'&&g.n==i),glow=(g,on)=>g.querySelector('.glow').setAttribute('opacity',on?.8:0);
 function quit(){take++;if(playing)mark(playing,false);if(want)glow(glass(want.i),false);playing=want=null}
 let miss=0,slips=0,told=0;
 /* the light fades as the child gets better: at once, then after a moment, then only if they wait */
 const repeat=(q,lv)=>new Promise(done=>{const w=want={...q,done},g=glass(q.i),light=()=>{glow(g,true);kick(g,'pulse')};last=Date.now();slips=0;lv<1.3?light():wait(lv<2.5?1500:4000).then(()=>want==w&&light())});
 /* a wrong glass: light the right one, and the second time let it be heard */
 function slip(){miss++;const w=want,g=glass(w.i);glow(g,true);kick(g,'pulse');if(++slips==2)wait(600).then(()=>want==w&&PLAY.cup(w.i,w.oct))}
 const badge=(b)=>{if(doneList().includes(b.song.id))b.i.insertAdjacentHTML('beforeend','<text x="-52" y="-56" font-size="44">⭐</text>')};
 function together(){const q=txt(),m=told++;if(m)return;$('mh').textContent=t().mission;$('mt').textContent=q.missions[doneList().length%3]+'. '+q.asks[doneList().length%3];$('did').textContent=t().off_;$('more').textContent=t().skip;$('tally').hidden=true;$('mission').hidden=false;
  $('did').onclick=$('more').onclick=()=>{$('mission').hidden=true;pop()}}
 async function sing(b){if(b.song.add){if(rec){keep();return}quit();teach=false;bounce(b);rec={b:Object.assign(b,{song:{id:'m'+Date.now(),own:true}}),list:[],at:0};mark(b,true);tell(txt().play);return}
  if(rec){const same=rec.b==b;keep();if(same){bounce(b);return}}
  if(teach){quit();bounce(b);teach=false;mark(pencil,false);rec={b,list:[],at:0};mark(b,true);tell(txt().play);return}
  if(!b.song.tune&&!b.song.rhyme&&!taught(b.song.id)){quit();bounce(b);tell(txt().empty);return}
  const was=playing;quit();bounce(b);if(was==b){hush();return}const mine=take,song=b.song;playing=b;mark(b,true);tell(S.lang=='he'&&song.voiced||song[S.lang]);
  await wait(1100);let first=true;
  const lv=level('echo');let all=phrases(song);miss=0;
  if(lesson&&lv<1.3&&!song.rhyme)all=all.flatMap(p=>Array.from({length:Math.ceil(p.length/3)},(_,i)=>p.slice(i*3,i*3+3)));
  for(const phrase of lesson||song.rhyme?all:[all.flat()]){if(phrase.say)tell(phrase.say);
   for(const q of phrase){if(mine!=take)return;last=Date.now();sound(glass(q.i),q.oct);await wait(q.ms)}
   if(!lesson)continue;if(mine!=take)return;if(first)tell(txt().turn);else $('cap').textContent=txt().turn;first=false;
   for(const q of phrase){await repeat(q,lv);if(mine!=take)return}
   burst(W/2,H*.4,10);await wait(900);if(mine!=take)return}
  if(mine!=take)return;const learnt=lesson;quit();if(song.rhyme&&!learnt){const g=glass((all.flat().length-1)%8);kick(g,'hop');burst(g.p.x,g.p.y,14);yay()}
  if(!learnt)return;score(song.id,'echo',miss<=1);if(!doneList().includes(song.id)){doneList().push(song.id);save();badge(b)}yay();tell(txt().bravo);burst(W/2,H*.4,16);await wait(2500);if(!playing&&!rec)together()}
 const hit=g=>{last=Date.now();
  if(want&&g.name=='cup'&&g.n==want.i){const{oct,done}=want;want=null;glow(g,false);sound(g,oct);done();return}
  sound(g);if(want&&g.name=='cup')slip();if(rec){if(g.name=='cup'){rec.list.push([g.n,rec.at?Date.now()-rec.at:0]);rec.at=Date.now()}return}
  if(playing)return;
  if(++hits<next)return;hits=0;next=rnd(12,20)|0;surprise()};
 /* every so often the kitchen does something by itself: the pot burps, the kettle whistles, hearts fly out */
 let turn=0;async function surprise(){await wait(500);const what=['pot','kettle','love'][turn++%3];if(what=='love'){hearts();return}const g=items.find(q=>q.name==what);PLAY[g.name=='pot'?'burp':'kettle']();bounce(g,1.6);
  for(let i=0;i<6;i++){const p=add(g.p.x+rnd(-50,50),g.p.y-110*g.p.s,.3,C(0,0,40,'#ffffffcc'));p.style.pointerEvents='none';go(p,{x:p.p.x+rnd(-120,120),y:p.p.y-rnd(150,320),s:rnd(.8,1.5)},1100).then(()=>p.remove());await wait(110)}}
 function hearts(){tell(txt().love);CUPS.forEach((_,i)=>ring(CUPS[i],.4,.8,{at:i*.11}));const pot=items.find(q=>q.name=='pot');bounce(pot,1.4);
  for(let i=0;i<14;i++){const h=add(pot.p.x,pot.p.y-80*pot.p.s,.3,HEART(HUE[i%2?0:1]));h.style.pointerEvents='none';go(h,{x:rnd(.08,.92)*W,y:rnd(.08,.6)*H,s:rnd(.7,1.3),r:rnd(-25,25)},rnd(900,1700)).then(()=>go(h,{y:-150},1400)).then(()=>h.remove())}}
 for(const[name,n,x,y,w,h]of spots()){const s=Math.min(W*w/(name=='cup'?160:330),H*h/(name=='cup'?330:300),2);
  const g=add(W*x,H*y,s,pads_(name=='cup'?160:320,name=='cup'?330:290)+ART[name](n));Object.assign(g,{name,n});g.setAttribute('role','button');g.setAttribute('aria-label',txt()[name]+(name=='cup'?` ${txt().notes[n]}`:''));items.push(g);tap(g,()=>hit(g))}
 /* the row of buttons, eight places: a picture for the child, a name for the grown-up */
 const place=(i,icon,name,fill='#fff3dc')=>{const two=narrow(),short=!tall&&stage.clientHeight<450;
  const g=add(two?W*(i<5?i+.5:i-4)/5:W*(i+.5)/9,H*(two?(i<5?.05:.14):tall?.075:.105),two?Math.min(W/5/190,H*.095/200):Math.min(W/9/190,H*(tall?.11:short?.23:.19)/200,1.5),pads_(185,200)+C(0,-18,68,fill,'class="ring" stroke="#fff" stroke-width="12"')+`<text y="6" font-size="70">${icon}</text><text y="88" font-size="26" fill="${K}">${name}</text>`);
  g.setAttribute('role','button');g.setAttribute('aria-label',name);return g};
 let row=[],pencil=null;
 function songs(){row.forEach(g=>g.remove());pencil=null;const all=pages();page%=all.length;row=all[page].map((song,i)=>{const g=place(i,song.icon,song[S.lang]);g.song=song;g.classList.add('song');tap(g,()=>sing(g));badge(g);
   if(page&&!song.add&&!taught(song.id))g.i.insertAdjacentHTML('beforeend','<text class="new" x="52" y="-56" font-size="44">➕</text>');return g});
  if(page){pencil=place(6,'✏️',txt().teach);pencil.classList.add('pencil');row.push(pencil);tap(pencil,()=>{keep();quit();teach=!teach;mark(pencil,teach);bounce(pencil);if(teach)tell(txt().pickTeach);else{hush();$('cap').textContent=''}})}}
 const swap=place(7,'➡️',txt().ours,'#d8f3c8');swap.classList.add('swap');
 tap(swap,()=>{keep();quit();hush();teach=false;page++;$('cap').textContent='';songs();bounce(swap)});
 songs();
 /* the last button switches lesson mode on and off */
 const way=place(8,'🔁',txt().follow,'#cbe7ff');way.classList.add('way');way.setAttribute('aria-pressed',false);
 tap(way,()=>{keep();quit();teach=false;if(pencil)mark(pencil,false);lesson=!lesson;mark(way,lesson);way.setAttribute('aria-pressed',lesson);bounce(way);const due=lesson&&row.find(g=>g.song&&doneList().includes(g.song.id)&&book()[g.song.id]?.due<=Date.now());if(due)kick(due,'pulse');if(lesson)tell(txt().lesson);else{hush();$('cap').textContent=''}});
 offs.push(()=>{closeName?.();rec=null;take++});
 /* a finger sliding along the glasses plays them one after another */
 const under=new Map(),spot=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.tap');
 const down=e=>under.set(e.pointerId,spot(e)),up=e=>under.delete(e.pointerId),move=e=>{if(!under.has(e.pointerId))return;const g=spot(e);if(g==under.get(e.pointerId))return;under.set(e.pointerId,g);if(g?.name=='cup')hit(g)};
 const on=[['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up]];for(const[k,f]of on)addEventListener(k,f);offs.push(()=>on.forEach(([k,f])=>removeEventListener(k,f)));
 const nick=S.names?.[S.active];tell(nick?`${nick}, ${txt().say}`:txt().say);hint(()=>want?glass(want.i):playing||rec?null:pick(items));return new Promise(()=>{})}

const cover=()=>`<div class="lift" style="position:absolute;inset:6%"><svg class="bal" viewBox="-190 -215 380 360" preserveAspectRatio="xMidYMid meet">${ART.pot()}${[[-110,-150,'#2b62d9'],[0,-175,'#17a27c'],[110,-140,'#8a3fc4']].map(([x,y,c])=>`<g transform="translate(${x} ${y})">${NOTE(c)}</g>`).join('')}</svg></div>`;
/* solo: one endless activity, so the harbor card opens straight into it with no stops menu */
GAMES.push({id:'kitchen',solo:true,key:()=>'kitchen',text:txt,keys:()=>[1],acts:[play],lines:()=>{const q=TXT.he;return[q.say,q.lesson,q.turn,q.bravo,q.love,q.play,q.empty,q.pickTeach,q.saved,q.short,q.lids,q.jar,q.pan,q.kettle,q.pot,...q.notes,...SONGS.map(s=>s.voiced||s.he)]},bg:()=>'#ffe3a6',cover,color:'#ffc9a3'});
}
