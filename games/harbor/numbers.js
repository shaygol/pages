'use strict';
/* Number Sail: a boat for every number from 1 to 10 */
{
const JUMP=`<g transform="scale(.27) translate(0 190)">${A[4]()}</g>`,SPOON=E(0,-26,17,24,'#8fa3b8')+L('M0-4V46','#8fa3b8',10),CUBE=P('M-34-20L0-38L34-20V20L0 40L-34 20z','#e8432e')+P('M-34-20L0-38L34-20L0-2z','#ff8a75')+P('M0-2L34-20V20L0 40z','#c22f1d');
const foods=['carrot','tomato','mushroom','onion','potato'];
const BG=['','#ffd15c','#86d0e8','#f5a398','#cbb8f5','#5cc4bb','#7cb9f0','#9fd98f','#3a4684','#ffbe85','#9fdcf3'];
const HULL=['','#2b62d9','#0d8a6a','#e8432e','#8a3fc4','#d6247f','#0d8a6a','#8a3fc4','#e8432e','#2b62d9','#c25a00'];
const NT={he:{name:'שייט המספרים',many:'כמה יש בצלחת?',
 span:n=>`בונים גשר באורך ${TEXT.he.num[n]}`,none:'שמים קורה על המים',short:(a,d)=>`הגענו עד ${TEXT.he.num[a]}. ${d==1?'חסרה עוד אחת':`חסרות עוד ${TEXT.he.num[d]}`}`,long:d=>`הגשר ארוך מדי, עודף של ${TEXT.he.num[d]}`,sum:(p,n)=>`${p.map(x=>TEXT.he.num[x]).join(' ועוד ')} הן ${TEXT.he.num[n]}`,enough:n=>`יש כבר ${TEXT.he.num[n]}, זה מספיק`,more:'עוד לא מספיק. ממשיכים',
 mission:n=>{const f=TEXT.he.num[n],q=(one,two,many)=>n==1?one:n==2?two:`${f} ${many}`,talk=['איך אפשר לבדוק שספרנו נכון?',`איפה עוד בבית רואים את המספר ${n}?`,'מה יקרה אם נוסיף עוד אחד?','ומה אם ניקח אחד?'];return pick([
  {act:`לקפוץ ${q('פעם אחת','פעמיים','פעמים')} ולספור בקול`,role:'הילד קופץ, המבוגר נוגע',ask:'נגיעה אחת על כל קפיצה',token:JUMP,goal:n,talk},
  {act:`למצוא בבית ${q('כפית אחת','שתי כפיות','כפיות')} ולסדר בשורה`,ask:'כמה כפיות יש בשורה?',token:SPOON,goal:n,talk},
  {act:`לבנות מגדל: ${q('קובייה אחת','שתי קוביות','קוביות')}`,ask:'כמה קוביות במגדל?',token:CUBE,goal:n,talk}])},plate:n=>`באיזו צלחת יש ${TEXT.he.num[n]}?`,boat:n=>`סירה ${n}`,
 give:['','כובע אחד להיפופוטם','שני מגפיים לשועל','שלושה כדורי גלידה לפנדה','ארבעה פרחים לצפרדע','חמישה צעיפים לג׳ירפה','שישה פפיונים לאריה','שבעה בלונים לחזרזיר','שמונה כוכבים לינשוף','תשעה עלים לקואלה','עשרה כדורי שלג לפינגווין'],
 meet:n=>n==10?'זה המספר עשר':`זאת הספרה ${TEXT.he.num[n]}`,find:n=>`איפה ${TEXT.he.num[n]}? געו בכולן`,trace:n=>`מציירים ${TEXT.he.num[n]}`,hide:n=>`איפה מתחבאת ${TEXT.he.num[n]}?`,
 soup:(f,n)=>{const m=['','','שני','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה'],w=['','','שתי','שלוש','ארבע','חמש','שש','שבע','שמונה','תשע','עשר'];const[a,b,fem]={carrot:['גזר','גזרים'],tomato:['עגבנייה','עגבניות',1],mushroom:['פטרייה','פטריות',1],onion:['בצל','בצלים'],potato:['תפוח אדמה','תפוחי אדמה']}[f];return (n==1?`${a} ${fem?'אחת':'אחד'}`:`${(fem?w:m)[n]} ${b}`)+' למרק'}},
en:{name:'Number Sail',many:'How many on the plate?',
 span:n=>`Build a bridge ${TEXT.en.num[n]} long`,none:'Put a plank on the water',short:(a,d)=>`We reached ${TEXT.en.num[a]}. ${TEXT.en.num[d]} more to go`,long:d=>`The bridge is ${TEXT.en.num[d]} too long`,sum:(p,n)=>`${p.map(x=>TEXT.en.num[x]).join(' and ')} make ${TEXT.en.num[n]}`,enough:n=>`That is already ${TEXT.en.num[n]}`,more:'Not enough yet. Keep going',
 mission:n=>{const f=TEXT.en.num[n],talk=['How can we check that we counted right?',`Where else at home can you see the number ${n}?`,'What happens if we add one more?','And if we take one away?'];return pick([
  {act:`Jump ${n==1?'once':n==2?'twice':f+' times'} and count out loud`,role:'Child jumps, grown-up taps',ask:'One tap for every jump',token:JUMP,goal:n,talk},{act:`Find ${f} spoon${n>1?'s':''} and line ${n>1?'them':'it'} up`,ask:'How many spoons in the row?',token:SPOON,goal:n,talk}])},plate:n=>`Which plate has ${TEXT.en.num[n]}?`,boat:n=>`Boat ${n}`,
 give:['','One hat for the hippo','Two boots for the fox','Three scoops for the panda','Four flowers for the frog','Five scarves for the giraffe','Six bows for the lion','Seven balloons for the piglet','Eight stars for the owl','Nine leaves for the koala','Ten snowballs for the penguin'],
 meet:n=>`This is ${TEXT.en.num[n]}`,find:n=>`Where is ${TEXT.en.num[n]}? Tap them all`,trace:n=>`Draw ${TEXT.en.num[n]}`,hide:n=>`Where is ${TEXT.en.num[n]} hiding?`,
 soup:(f,n)=>`${TEXT.en.num[n][0].toUpperCase()+TEXT.en.num[n].slice(1)} ${n==1?f:f+(/[ot]o$/.test(f)?'es':'s')} for the soup`}};
const numText=()=>NT[S.lang];

async function meet(n){clear(n);const g=add(W/2,H*.5,.1,glyph(n,ink(n)));tell(numText().meet(n));note(n);await go(g,{s:tall?4.3:3.7},700);tap(g,()=>{kick(g,'hop');speak(t().num[n]);pop()});await wait(300);kick(g,'hop');await wait(900);await onward(tall?W/2:W*.88,tall?H*.92:H*.84);await go(g,{y:-500},450)}

const slots=[null,[[0,-342]],[[-50,-20],[50,-20]],[[158,-172],[158,-218],[158,-264]],[[-66,-178],[-23,-156],[23,-156],[66,-178]],[0,1,2,3,4].map(i=>[0,-168-i*44]),
 [0,1,2,3,4,5].map(i=>{const a=(-160+i*28)*Math.PI/180;return[Math.cos(a)*112,-262+Math.sin(a)*108]}),
 [[-135,-430],[-45,-430],[45,-430],[135,-430],[-90,-520],[0,-520],[90,-520]],
 [0,1,2,3,4,5,6,7].map(i=>{const a=(-180+i*180/7)*Math.PI/180;return[Math.cos(a)*185,-230+Math.sin(a)*195]}),
 [[-42,-70],[42,-100],[-42,-140],[42,-170],[-42,-210],[42,-240],[-42,-280],[42,-310],[0,-362]].map(([x,y])=>[x+195,y]),
 [[0,0],[56,0],[112,0],[168,0],[28,-50],[84,-50],[140,-50],[56,-100],[112,-100],[84,-150]].map(([x,y])=>[x+150,y-29])];
/* widest side of each thing to give */
const SIZE=[,152,82,84,74,112,98,96,78,94,62];
const TALL=[,410,390,380,370,560,410,580,470,410,370];
/* give the animal exactly n things out of a bigger pile, then press the tick */
async function give(n){clear(n);const s=Math.min(1.5,W/(tall?690:900),(H*(tall?.54:.94)-20)/TALL[n]),ax=(tall?W*.5:W*.72)-(n==10?110:n==9?75:n==3?40:n==2?35:0)*s,ay=tall?H*.54:H*.94;
 const back=add(0,0,1,''),an=add(W+400,ay,s,`<g>${extra[n]||''}</g>`+A[n]());tell(numText().give[n]);await go(an,{x:ax},900,30);tap(an,()=>{kick(an,'hop');pop()});
 const z=tall?{x:30,y:H*.57,w:W-60,h:H*.43-176}:{x:W*.03,y:H*.04,w:W*.4,h:H*.9},all=n+1+Math.min(2,Math.round(level('give')));
 const c=Math.max(1,Math.min(all,Math.round(Math.sqrt(all*z.w/z.h)))),rows=Math.ceil(all/c),pile=[],given=[];
 for(let i=0;i<all;i++){const r=i/c|0,k=r==rows-1?all-r*c:c;const g=add(z.x+z.w*(i%c+.5)/k,z.y+z.h*(r+.5)/rows,.01,I[n](i),{cls:'float'});g.i.style.animationDelay=-i*.7+'s';pile.push(g);go(g,{s:Math.min(1.9,Math.min(z.w/c,z.h/rows)*.84/SIZE[n])},350);pop();await wait(70)}
 const tick=button(tall?W/2:W*.5,tall?H-86:H*.86,TICK,'#0d8a6a');
 await new Promise(done=>{let miss=0,helped=false,busy=false;
  pile.forEach(g=>drag(g,async(isTap,o)=>{if(g.off)return;const near=Math.abs(g.p.x-ax)<330*s&&g.p.y<ay+60&&g.p.y>ay-620*s;if(busy||(!isTap&&!near)){go(g,o,300);return}
   if(given.length==n){miss++;hm();kick(an,'wig');tell(numText().enough(n));go(g,o,350);return}
   g.off=1;const k=given.length,q=slots[n][k];given.push(g);if(n==3)g.i.innerHTML=I[3](k);if(n==2)g.i.innerHTML=I[2](k?0:1);speak(t().num[k+1]);await go(g,{x:ax+q[0]*s,y:ay+q[1]*s,s},420,60);note(k);
   if(n==7)back.i.insertAdjacentHTML('beforeend',L(`M${g.p.x} ${g.p.y+48*s}Q${ax+60} ${ay-330*s} ${ax+104*s} ${ay-160*s}`,'#fff',4));tick.ready=given.length==n}));
  tap(tick,async()=>{if(busy)return;if(given.length==n){busy=true;clearInterval(hintT);score(n,'give',!miss&&!helped);done();return}
   busy=true;miss++;hm();for(const[i,g]of given.entries()){kick(g,'hop');note(i);speak(t().num[i+1]);await wait(560)}tell(numText().more);last=Date.now();
   if(miss>1)kick(pile.find(g=>!g.off),'pulse');if(miss>2)pile.filter(g=>!g.off).slice(n-given.length).forEach(g=>{g.off=1;go(g,{s:0},350)});busy=false});
  hint(()=>{helped=true;return given.length==n?tick:pile.find(g=>!g.off)})});
 await wait(300);pile.filter(g=>!given.includes(g)).forEach(g=>go(g,{s:0},350));go(tick,{s:0},300);yay();kick(an,'hop');given.forEach(g=>kick(g,'pulse'));await wait(1700)}

function group(f,c){const k=c<4?c:c<5?2:c<7?3:4,r=Math.ceil(c/k);return Array.from({length:c},(_,i)=>{const b=i/k|0,m=b==r-1?c-b*k:k;return[(i%k-(m-1)/2)*60,(b-(r-1)/2)*62]})}
const plate=(f,c)=>`<ellipse cy="10" rx="142" ry="${tall?138:122}" fill="${PAPER}"/><ellipse cy="10" rx="122" ry="${tall?118:102}" fill="#f6e4c3"/>`+group(f,c).map(([x,y])=>`<g class="one" transform="translate(${x} ${y+8}) scale(.7)">${F[f]}</g>`).join('');
/* other amounts: far from n on easy levels, one away on hard ones */
const amounts=(n,c,l)=>{const want=l<1?5:l<2.5?3:1;return[1,2,3,4,5,6,7,8,9,10].filter(x=>x!=n).map(x=>[x,Math.abs(Math.abs(x-n)-want)+Math.random()*.9]).sort((a,b)=>a[1]-b[1]).slice(0,c).map(x=>x[0])};
/* count what is on a plate, one by one */
async function count(g){const all=[...g.i.querySelectorAll('.one')];for(const e of all)e.style.opacity=.25;for(const[i,e]of all.entries()){e.style.opacity=1;e.insertAdjacentHTML('beforeend',`<circle r="26" fill="#26304f"/><text y="13" font-size="38" fill="#fff">${i+1}</text>`);note(i);speak(t().num[i+1]);last=Date.now();await wait(520)}await wait(500);g.i.querySelectorAll('.one>circle:nth-last-child(2),.one>text').forEach(e=>e.remove())}
async function soup(n){clear(n);const s=tall?1.35:1.15,py=tall?H*.9:H*.95,ps=tall?.98:Math.min(1.4,W/1100);const pot=add(W/2,py,s,potBack),inn=add(0,0,1,''),front=add(W/2,py,s,potFront);const lay=inn.i;lay.classList.remove('in');tap(front,()=>{kick(front,'wig');pop()});
 for(const[ri,f]of mix(foods).slice(0,2).entries()){tell(numText().soup(f,n));const c=choices('amount'),opts=mix([n,...amounts(n,c-1,level('amount'))]);
  const gs=opts.map((v,i)=>{const g=add(W*(c==2?[.28,.72]:tall?[.17,.5,.83]:[.19,.5,.81])[i],-250,ps,plate(f,v));g.c=v;g.ok=v==n;go(g,{y:tall?H*(c==3?[.2,.34,.2][i]:.24):H*.23},500+i*90);return g});
  const win=await quiz(gs,{k:n,skill:'amount',near:g=>Math.hypot(g.p.x-W/2,g.p.y-(py-150*s))<260*s,clue:count});
  gs.forEach(g=>g!=win&&go(g,{y:-260},400));const at={...win.p};win.i.querySelectorAll('.one').forEach(e=>e.remove());
  await Promise.all(group(f,n).map(async([x,y],i)=>{const g=add(at.x+x*at.s,at.y+(y+8)*at.s,.7*at.s,F[f]);lay.append(g);await wait(i*150);await go(g,{x:W/2+rnd(-70,70)*s,y:py-190*s},330,60);note(i);await go(g,{y:py-60*s,s:.5},200);g.remove()}));
  go(win,{y:-260},300);const fl=add(W/2+(ri-1)*70*s,py-60*s,.85*s,F[f],{to:lay,r:(ri-1)*14});go(fl,{y:py-156*s},350);speak(t().num[n]);await wait(900);gs.forEach(g=>g.remove())}
 yay();await wait(700)}

/* join planks into a bridge of exactly n, then walk it */
const PILE=[,,[1,1,1],[1,1,2,2],[1,1,2,3,3],[1,2,2,3,4],[1,2,2,3,3,4],[1,2,3,3,4,4],[1,2,2,3,4,4],[1,2,3,3,4,4],[1,2,3,3,4,4]];
/* planks from the list that add up to n, or null */
const fill=(n,list)=>{if(!n)return[];for(let i=0;i<list.length;i++){if(list[i].len>n)continue;const r=fill(n-list[i].len,list.slice(i+1));if(r)return[list[i],...r]}return null};
async function bridge(n){if(n<2)return;clear(n);const lv=level('bridge'),u=Math.min(tall?120:130,(W-(tall?220:560))/n),x0=(W-n*u)/2,y=tall?H*.4:H*.46,hh=Math.max(tall?84:90,u*.42),as=Math.min(1,(y-20)/TALL[n],(tall?150:231)/TALL[n]);
 add(0,0,1,`<path d="M${-W} ${y+26}H${2*W}V${y+150}H${-W}z" fill="#1f9fb3"/><path d="M${-W} ${y+92}H${2*W}V${y+150}H${-W}z" fill="#168296"/><path d="M${-W} ${y}H${x0}V${y+150}H${-W}z" fill="#c98b45"/><path d="M${-W} ${y}H${x0}V${y+16}H${-W}z" fill="#8f5a26"/>`+Array.from({length:n},(_,i)=>`<rect x="${x0+i*u+4}" y="${y+32}" width="${u-8}" height="52" rx="10" fill="#ffffff2e"/>`).join(''));
 const goal=add(x0+n*u+(tall?53:110),y+44,tall?.45:.95,P('M-110-46Q0-26 110-46Q98 50 60 56H-60Q-98 50-110-46z',HULL[n])+P('M-110-46Q0-26 110-46L106-28Q0-8-106-28z','#fff'));
 const start=x0-(tall?52:90),me=add(-200,y,as,A[n]());tell(numText().span(n));go(me,{x:start},700,30);
 let lens=PILE[n];if(lv<1){const s=fill(n,mix(PILE[n].map(len=>({len})))).map(p=>p.len);lens=[...s,s[0]==1?2:1].filter(x=>x<n)}
 const gap=26,ws=lens.map(l=>Math.max(112,l*u)),box=rows(ws,W*(tall?.94:.74),gap),top=y+(tall?230:225),room=(tall?H-176:H-20)-top,rh=Math.min(150,room/box.lines);
 const wood=l=>`<rect x="${-l*u/2+2}" y="${-hh/2}" width="${l*u-4}" height="${hh}" rx="9" fill="#d9a05b" stroke="#8f5a26" stroke-width="4"/>`+Array.from({length:l},(_,i)=>C((i-(l-1)/2)*u,0,Math.min(11,u*.15),'#8f5a26')+(i?L(`M${(i-l/2)*u} ${-hh/2+4}V${hh/2-4}`,'#8f5a26',4):'')).join('')+pads_(Math.max(112,l*u),108);
 const pile=lens.map((l,i)=>{const g=add(W*(tall?.5:.43)+box.at[i][0],top+rh*(box.at[i][1]+.5)+(room-rh*box.lines)/2,.01,wood(l));g.len=l;g.home={x:g.p.x,y:g.p.y};go(g,{s:1},300+i*40);return g});
 let laid=[];const total=()=>laid.reduce((a,g)=>a+g.len,0),settle=()=>{let q=0;for(const g of laid){go(g,{x:x0+(q+g.len/2)*u,y:y+hh/2-4},220);q+=g.len}};
 pile.forEach(g=>drag(g,(isTap,o)=>{if(construct.busy){go(g,o,200);return}const on=laid.includes(g),drop=isTap?!on:g.p.y<y+170;if(drop&&!on){if(total()+g.len>n+3){hm();go(g,g.home,300);return}laid.push(g);note(total())}else if(!drop&&on){laid=laid.filter(q=>q!=g);pop()}if(!laid.includes(g))go(g,g.home,300);settle()}));
 const walk=button(tall?W/2:W-104,tall?H-86:H-96,ARROW,'#0d8a6a');cur.pile=pile;cur.n=n;walk.walk=1;let marks=null;
 const step=async i=>{note(i);speak(t().num[i+1]);await go(me,{x:x0+(i+.5)*u},300,26);await wait(260)};
 await construct(n,'bridge',walk,{async test(){const s=total();if(!s){tell(numText().none);await wait(900);return false}for(let i=0;i<Math.min(s,n);i++)await step(i);
   if(s==n){await go(me,{x:goal.p.x,y:goal.p.y-(tall?10:20)},420,60);return true}
   if(s<n){kick(me,'wig');tell(numText().short(s,n-s))}else{kick(laid.at(-1),'wig');tell(numText().long(s-n))}await wait(1500);await go(me,{x:start},700);await wait(700);return false},
  async help(l){marks?.remove();const s=total();if(l==2){const a=Math.min(s,n),b=Math.max(s,n);marks=add(0,0,1,Array.from({length:b-a},(_,i)=>`<rect x="${x0+(a+i)*u+5}" y="${y-8}" width="${u-10}" height="${hh+12}" rx="10" fill="none" stroke="${s<n?'#fff':'#e8432e'}" stroke-width="6" stroke-dasharray="12 9"/>`).join(''));marks.style.pointerEvents='none';await wait(300);return}
   let free=pile.filter(g=>!laid.includes(g)&&!g.off),need=s<n?fill(n-s,free):null;if(!need){laid.forEach(g=>go(g,g.home,300));laid=[];free=pile.filter(g=>!g.off);need=fill(n,free)}if(!need)return;free.filter(g=>!need.includes(g)).forEach(g=>{g.off=1;go(g,{s:0},300)});await wait(350);need.forEach(g=>kick(g,'pulse'))},
  idle:()=>total()>=n?walk:pile.find(g=>!laid.includes(g)&&!g.off)});
 marks?.remove();pile.forEach(g=>g.off=1);go(walk,{s:0},250);yay();tell(numText().sum(laid.map(g=>g.len),n));await wait(2600);for(const g of[me,goal])go(g,{x:g.p.x+W*.7},1000);await wait(1000)}

/* mixed questions: count the plate, or find the plate for the digit */
const digitCard=(n,i)=>C(0,0,132,PAPER)+`<g transform="scale(${n==10?.85:1.05})">${glyph(n,INK[i%6],24,'')}</g>`;
function ask(n,kind,l){const f=pick(foods),c=l<.7?2:3;
 if(!kind)return{say:numText().many,art:plate(f,n),options:[n,...amounts(n,c-1,l)].map((v,i)=>({art:digitCard(v,i+n),ok:v==n})),clue:(g,top)=>count(top)};
 return{say:numText().plate(n),art:digitCard(n,n),options:[n,...amounts(n,c-1,l)].map(v=>({art:plate(f,v),ok:v==n})),clue:g=>count(g)}}

const boat=(n,star)=>`<svg class="hill" viewBox="0 0 400 300" preserveAspectRatio="none"><path d="M0 60Q100 ${n%2?-10:20} 200 50T400 60V300H0z" fill="#f7b84f"/></svg><svg class="sea" viewBox="0 0 1 1" preserveAspectRatio="none"><path d="M0 0H1V1H0z" fill="#1f9fb3"/></svg><svg class="boat" viewBox="0 90 400 510" preserveAspectRatio="xMidYMax meet"><g class="bob" style="animation-delay:${-n*.8}s"><g transform="translate(200 ${n==5?500:452}) scale(${n==5?.74:.86})">${A[n]()}</g>${star?`<path d="M352 395V250" stroke="#7a4a28" stroke-width="9" stroke-linecap="round"/><g transform="translate(352 238)">${P(starP,'#fff','stroke="#fff" stroke-width="14" stroke-linejoin="round"')+P(starP,'#f2553d')}</g>`:''}<path d="M22 372Q200 408 378 372Q364 520 300 530H100Q36 520 22 372z" fill="${HULL[n]}"/><path d="M22 372Q200 408 378 372L374 398Q200 434 26 398z" fill="#fff"/><g transform="translate(200 456) scale(.46)">${glyph(n,'#fff',24,'')}</g></g></svg><svg class="wave" viewBox="0 0 400 92" preserveAspectRatio="none"><path d="M0 9q25 -18 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V92H0z" fill="#168296"/><path d="M0 52q25 -18 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V92H0z" fill="#106b7d"/></svg>`;
GAMES.push({id:'numbers',key:()=>'numbers',text:numText,keys:()=>[1,2,3,4,5,6,7,8,9,10],name:n=>t().num[n],bg:n=>BG[n],
 others:n=>[1,2,3,4,5,6,7,8,9,10].filter(x=>x!=n&&!(n==10&&x==1)&&!(n==1&&x==10)),
 hero:n=>({art:A[n](),tall:TALL[n]-(n==7?190:n==8?90:0)}),
 twins:n=>({1:[7,4],2:[5,7],3:[8,5],4:[1,9],5:[2,3,6],6:[9,8,5],7:[1,2],8:[3,6],9:[6,8],10:[6,9]})[n],ask,
 rider:n=>`<g transform="scale(.4) translate(-200 -520)"><g transform="translate(200 ${n==5?500:452}) scale(${n==5?.74:.86})">${A[n]()}</g>${P('M22 372Q200 408 378 372Q364 520 300 530H100Q36 520 22 372z',HULL[n])+P('M22 372Q200 408 378 372L374 398Q200 434 26 398z','#fff')}</g>`,
 acts:[meet,give,find,trace,hide,soup,bridge,mixed,outside,party],
 mission:n=>numText().mission(n),grid:p=>p?[2,5]:[5,2],label:n=>numText().boat(n),tile:boat,cover:()=>boat(1),color:'#ffd978'});
}
