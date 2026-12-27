'use strict';
/* Letter Flight: a hot-air balloon for every letter, Hebrew or English by the chosen language */
{
const LT={he:{name:'טיסת האותיות',tile:k=>`האות ${nameOf(k)}`,
 names:{א:'אָלֶף',ב:'בֵּית',ג:'גִּימֶל',ד:'דָּלֶת',ה:'הֵא',ו:'וָו',ז:'זַיִן',ח:'חֵית',ט:'טֵית',י:'יוֹד',כ:'כָּף',ל:'לָמֶד',מ:'מֵם',נ:'נוּן',ס:'סָמֶךְ',ע:'עַיִן',פ:'פֵּא',צ:'צָדִי',ק:'קוֹף',ר:'רֵישׁ',ש:'שִׁין',ת:'תָּו'},
 meet:(k,w)=>`${nameOf(k)}, כמו ${w}`,load:k=>`מה מתחיל באות ${nameOf(k)}?`,find:k=>`איפה ${nameOf(k)}? געו בכולן`,trace:k=>`כותבים ${nameOf(k)}`,hide:k=>`איפה מתחבאת ${nameOf(k)}?`,build:w=>`מרכיבים את המילה ${w}`,gap:'יש קרון ריק',shows:w=>`בתמונה יש ${w}`,mission:k=>{const x=nameOf(k),talk=[`מי מהמשפחה או מהחברים מתחיל באות ${x}?`,`על מה עוד בחדר כתובה האות ${x}?`,`איזו מילה מצחיקה מתחילה באות ${x}?`,`למה האות ${x} דומה?`];return pick([
  {act:`למצוא בבית משהו שמתחיל באות ${x}`,ask:'כמה דברים מצאתם? אומרים את השם של כל אחד',token:token(k),talk},{act:`לצייר ${x} גדולה באוויר עם כל היד`,role:'הילד מצייר, המבוגר נוגע',ask:'שלושה ציורים באוויר',token:token(k),goal:3,talk},{act:`לכתוב ${x} באצבע על קמח או חול`,role:'פעם הילד, פעם המבוגר',ask:'שלוש פעמים, ביחד',token:token(k),goal:3,talk}])},first:w=>`מה האות הראשונה של ${w}?`,
 look:['בכפנ','דר','החת','וזיג','סט','עצא','קר'],
 same:['אעה','בו','כחק','טת','סשצ']},
en:{name:'Letter Flight',tile:k=>`Letter ${k}`,names:{},
 meet:(k,w)=>`${k} is for ${w}`,load:k=>`What starts with ${k}?`,find:k=>`Where is ${k}? Tap them all`,trace:k=>`Write the letter ${k}`,hide:k=>`Where is ${k} hiding?`,build:w=>`Build the word ${w}`,gap:'One car is still empty',shows:w=>`The picture shows ${w}`,mission:k=>{const talk=[`Whose name starts with ${k}?`,`Where else in this room is there a ${k}?`,`What silly word starts with ${k}?`,`What does ${k} look like?`];return pick([
  {act:`Find something at home that starts with ${k}`,ask:'How many did you find? Say the name of each',token:token(k),talk},{act:`Draw a giant ${k} in the air with your whole arm`,role:'Child draws, grown-up taps',ask:'Three times in the air',token:token(k),goal:3,talk},{act:`Write ${k} with a finger in flour or sand`,role:'Take turns',ask:'Three times, together',token:token(k),goal:3,talk}])},first:w=>`What does ${w} start with?`,
 look:['OQCG','MNW','EF','PRB','VWYU','IJLT','XKZ','DO','AH','SZ'],
 same:['CKQS','GJ','IY','SZX','VW']}};
const token=k=>`<g transform="scale(.56)">${glyph(k,INK[at(k)%6],24)}</g>`;
const txt=()=>LT[S.lang],nameOf=k=>txt().names[k]||k;
const keys=()=>Object.keys(ABC).filter(k=>(k>'Z')==(S.lang=='he'));
const words=()=>WORDS.map(([he,en,art])=>({w:S.lang=='he'?he:en,art})).filter(x=>x.w);
const mine=k=>words().filter(x=>x.w[0]==k);
/* letters that sound alike never compete with each other */
const alike=k=>txt().same.filter(s=>s.includes(k)).join('')+k;
const SKY=['#ffd15c','#86d0e8','#f5a398','#cbb8f5','#8fdcc9','#ffbe85','#9fcdf5'],CLOTH=['#e8432e','#2b62d9','#8a3fc4','#0d8a6a','#d6247f','#c25a00'];
const cloth=k=>CLOTH[at(k)%6];
const label=(w,y,size)=>`<text y="${y}" font-size="${size}" fill="${K}" direction="${S.lang=='he'?'rtl':'ltr'}"><tspan fill="#d5301c">${w[0]}</tspan>${w.slice(1)}</text>`;
const card=x=>C(0,0,132,PAPER)+`<g transform="translate(0 -24) scale(1.45)">${x.art()}</g>`+label(x.w,92,Math.min(46,330/x.w.length));

/* say a picture's word and lift its first letter out of it */
async function starts(g){const w=g.o.w,e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=C(0,0,84,'#26304f')+`<g transform="scale(.66)">${glyph(w[0],'#fff',24,'')}</g>`;speak(`${w}, ${nameOf(w[0])}`);g.i.append(e);await wait(1900);e.remove()}

/* mixed questions: which letter opens the word, or which picture opens with the letter */
const letterCard=(c,i)=>C(0,0,132,PAPER)+`<g transform="scale(1.05)">${glyph(c,INK[i%6],24,'')}</g>`;
function ask(k,kind,l){const c=l<.7?1:2,x=pick(mine(k));
 if(!kind)return{say:txt().first(x.w),art:C(0,0,132,PAPER)+`<g transform="scale(1.7)">${x.art()}</g>`,options:[k,...rivals(k,c,'mixed',q=>!alike(k).includes(q))].map((q,i)=>({art:letterCard(q,i+at(k)),ok:q==k})),
  clue:async(g,top)=>{top.i.innerHTML=card(x);speak(x.w);kick(top,'pulse');await wait(1500)}};
 return{say:txt().load(k),art:letterCard(k,at(k)),options:[x,...mix(words().filter(y=>!alike(k).includes(y.w[0]))).slice(0,c)].map(y=>({w:y.w,art:card(y),ok:y==x})),clue:starts}}

async function meet(k){clear(k);const x=mine(k)[0],s=tall?3.6:3.5,g=add(tall?W/2:W*.32,tall?H*.3:H*.5,.1,glyph(k,ink(k)));
 tell(txt().meet(k,x.w));note(at(k)%8);tap(g,()=>{kick(g,'hop');speak(nameOf(k));pop()});await go(g,{s:Math.min(s,H*(tall?.5:.9)/200)},700);await wait(350);
 const p=add(tall?W/2:W*.68,tall?H*.76:H*.5,.1,card(x));tap(p,()=>{kick(p,'hop');speak(x.w);pop()});pop();await go(p,{s:tall?Math.min(1.7,H*.42/270):2.2},500);kick(p,'hop');await wait(900);await onward(tall?W*.88:W*.92,tall?H*.5:H*.84);go(g,{y:-500},450);await go(p,{y:H+500},450)}

/* load the balloon with things that start with the letter */
async function load(k){clear(k);const bs=tall?Math.min(H*.54/262,W*.62/180):Math.min(H*.96/262,W*.3/180),bx=tall?W/2:W*.83,by=tall?H*.29:H*.5;
 const b=add(bx,H+400,bs,envelope(cloth(k),glyph(k,'#fff',24,''))+'<g></g>'+basket);const cargo=b.i.children[b.i.children.length-basket.split('<path').length];
 tap(b,()=>{kick(b,'wig');speak(nameOf(k));pop()});tell(txt().load(k));await go(b,{y:by},900);
 const good=mix(mine(k)).slice(0,3),bad=words().filter(x=>!alike(k).includes(x.w[0]));
 for(const[r,x]of good.entries()){if(r)tell(txt().load(k));const ps=tall?Math.min(1.05,H*.36/270):Math.min(1.5,W*.215/275);
  const c=choices('sound'),gs=mix([x,...mix(bad).slice(0,c-1)]).map((o,i)=>{const g=add(W*(c==2?(tall?[.28,.72]:[.19,.49]):tall?[.17,.5,.83]:[.12,.345,.57])[i],H+200,ps,card(o));g.o=o;g.ok=o==x;go(g,{y:H*(tall?.8:.52)},450+i*90);return g});
  const win=await quiz(gs,{k,skill:'sound',near:g=>Math.hypot(g.p.x-bx,g.p.y-by)<115*bs,clue:starts});speak(win.o.w);
  gs.forEach(g=>g!=win&&go(g,{y:H+260},400));note(r*2+2);await go(win,{x:bx,y:by+66*bs,s:.25*bs},520,90);win.remove();
  cargo.insertAdjacentHTML('beforeend',`<g transform="translate(${[0,-25,25][r]} 78) scale(.44)">${x.art()}</g>`);kick(b,'hop');await wait(1300);gs.forEach(g=>g.remove())}
 yay();await wait(500);await go(b,{y:-500},1300)}

/* build the word in the cars of a train. Easy levels leave one or two cars empty, hard ones most of the word */
async function train(k){clear(k);const lv=level('build'),end=/[ךםןףץ]/,able=mine(k).filter(x=>/^\p{L}+$/u.test(x.w)&&!end.test(x.w)).sort((a,b)=>a.w.length-b.w.length),x=able[Math.min(able.length-1,Math.random()*(lv<1?1:2)|0)];
 const w=[...x.w.toUpperCase()],n=w.length,dir=S.lang=='he'?-1:1,y=tall?H*.36:H*.42,u=Math.min(tall?165:200,W*.94/(n+1.75),(y-10)/2),x0=W/2-dir*(n+1.75)*u/2;
 const empty=new Set([0,...mix(w.map((_,i)=>i).slice(1)).slice(0,Math.min(4,Math.round(lv)))]),wheels=(a,b)=>[a,b].map(q=>C(q,58,17,K)+C(q,58,7,'#fff')).join('');
 const all=[],loco=add(x0+dir*.85*u,y,u/100,`<g transform="scale(${-dir} 1)">${P('M-78-30H-20V44H-78z','#2b62d9')+P('M-20-6H64V44H-20z','#e8432e')+P('M34-6V-40H54V-6z',K)+P('M-86-42H-12V-28H-86z',K)+P('M64 44L84 44L64 12z','#ffd21f')+wheels(-52,34)}</g>`);
 const pic=add(loco.p.x,y-u*1.25,u/100*(tall?1.15:1.2),C(0,0,62,PAPER)+x.art());all.push(loco,pic);
 const cars=w.map((c,i)=>{const g=add(x0+dir*(2.25+i)*u,y,u/100,L('M-50 34H50',K,6)+P('M-44-46H44V44H-44z',empty.has(i)?'#ffffff73':PAPER,`rx="14" stroke="${K}" stroke-width="4"${empty.has(i)?' stroke-dasharray="9 8"':''}`)+(empty.has(i)?'':`<g transform="scale(.46)">${glyph(c,K,22,'')}</g>`)+wheels(-24,24));g.want=c;g.open=empty.has(i);g.has=null;all.push(g);return g});
 all.forEach(g=>{const to_=g.p.x;g.p.x-=dir*W;put(g);go(g,{x:to_},1000)});tap(pic,()=>{speak(x.w);kick(pic,'hop')});tell(txt().build(x.w));
 const open=cars.filter(g=>g.open),pool=mix([...open.map(g=>g.want),...rivals(k,1+Math.round(lv/2),'build',c=>!w.some(q=>alike(q).includes(c)))]);
 const r_=Math.min(1.05,H*.3/(tall?420:300)),grid=rows(pool.map(()=>210*r_),W*(tall?.94:.72),14),top=tall?H*.56:H*.62,room=(tall?H-176:H-10)-top,rh=room/grid.lines,q=Math.min(r_,rh/205);
 const tiles=pool.map((c,i)=>{const g=add(W*(tall?.5:.43)+grid.at[i][0],top+rh*(grid.at[i][1]+.5),.01,C(0,0,96,PAPER)+`<g transform="scale(.84)">${glyph(c,INK[i%6],22,'')}</g>`);g.c=c;g.home={x:g.p.x,y:g.p.y,s:q};go(g,{s:q},350+i*50);return g});
 const out=g=>{const car=cars.find(a=>a.has==g);if(car)car.has=null},into=(g,car)=>{out(g);if(car.has){const b=car.has;car.has=null;go(b,b.home,300)}car.has=g;speak(nameOf(g.c));note(cars.indexOf(car)+1);return go(g,{x:car.p.x,y,s:u/100*.5},260,30)};
 tiles.forEach(g=>drag(g,(isTap,o)=>{if(construct.busy){go(g,o,200);return}const sits=cars.some(a=>a.has==g);if(isTap&&sits){out(g);pop();go(g,g.home,300);return}
  const car=isTap?open.find(a=>!a.has):open.filter(a=>Math.hypot(a.p.x-g.p.x,a.p.y-g.p.y)<u*.95).sort((a,b)=>Math.abs(a.p.x-g.p.x)-Math.abs(b.p.x-g.p.x))[0];if(car)into(g,car);else{out(g);go(g,g.home,300)}}));
 const go_=button(tall?W/2:W-104,tall?H-86:H-96,ARROW,'#0d8a6a');go_.train=1;cur.cars=cars;cur.tiles=tiles;
 const moving=()=>[...all,...open.map(a=>a.has).filter(Boolean)],good=a=>a.has?.c==a.want;
 await construct(k,'build',go_,{async test(){if(open.some(a=>!a.has)){tell(txt().gap);open.filter(a=>!a.has).forEach(a=>kick(a,'wig'));await wait(1300);return false}
   for(const[i,a]of cars.entries()){kick(a,'hop');if(a.has)kick(a.has,'hop');note(i);speak(nameOf(a.has?.c||a.want));await wait(620)}
   const bad=open.filter(a=>!good(a));if(!bad.length)return true;for(const a of bad){const b=a.has;a.has=null;kick(a,'wig');await go(b,{y:y+u*.8},250);go(b,b.home,350)}tell(txt().shows(x.w));kick(pic,'hop');await wait(1600);return false},
  async help(l){const a=open.find(q=>!good(q));if(!a)return;if(l==2){a.i.querySelector('.tip')?.remove();a.i.insertAdjacentHTML('beforeend',`<g class="tip" transform="scale(.46)" opacity=".35">${glyph(a.want,K,14,'')}</g>`);await wait(300);return}
   const need=open.filter(q=>!good(q)).map(q=>q.want);for(const g of tiles)if(!cars.some(q=>q.has==g)&&!g.off){const i=need.indexOf(g.c);if(i<0){g.off=1;go(g,{s:0},300)}else need.splice(i,1)}await wait(350);const g=tiles.find(b=>!b.off&&b.c==a.want&&!cars.some(q=>q.has==b));if(g)await into(g,a)},
  idle:()=>{const a=open.find(q=>!q.has);return a?tiles.find(g=>g.c==a.want&&!cars.some(q=>q.has==g)):go_}});
 tiles.forEach(g=>{g.off=1;cars.some(a=>a.has==g)||go(g,{s:0},250)});go(go_,{s:0},250);yay();speak(x.w);kick(pic,'hop');await wait(1300);for(const g of moving())go(g,{x:g.p.x-dir*W*1.4},1400);await wait(1400)}

const flying=(k,color,cargo='')=>`<svg class="bal" viewBox="-104 -132 208 272" preserveAspectRatio="xMidYMid meet">${envelope(color,glyph(k,'#fff',24,''))}${cargo}${basket}</svg>`;
GAMES.push({id:'letters',key:()=>'letters-'+S.lang,text:txt,keys,name:nameOf,hello:k=>txt().meet(k,mine(k)[0].w),bg:k=>SKY[at(k)%7],others:k=>keys().filter(x=>x!=k),
 hero:k=>({tall:325,max:3,wide:360,art:`<g transform="translate(0 -134)">${envelope(cloth(k),glyph(k,'#fff',24,''))}${mine(k).slice(0,3).map((x,i)=>`<g transform="translate(${[0,-25,25][i]} 78) scale(.44)">${x.art()}</g>`).join('')}${basket}</g>`}),
 twins:k=>keys().filter(x=>x!=k&&txt().look.some(s=>s.includes(k)&&s.includes(x))),ask,
 rider:k=>`<g transform="scale(.62) translate(0 -132)">${envelope(cloth(k),glyph(k,'#fff',24,''))}${basket}</g>`,
 acts:[meet,load,find,trace,hide,train,mixed,outside,party],
 mission:k=>txt().mission(k),grid:p=>p?(S.lang=='he'?[4,6]:[5,6]):(S.lang=='he'?[8,3]:[9,3]),label:k=>txt().tile(k),sky:true,
 tile:(k,star)=>`<div class="lift" style="position:absolute;inset:3%;animation-delay:${-at(k)*.7}s">${flying(k,cloth(k),star?`<g transform="translate(66 104) scale(.62)">${P(starP,'#fff','stroke="#fff" stroke-width="16" stroke-linejoin="round"')+P(starP,'#f2553d')}</g>`:'')}</div>`,
 cover:()=>`<div class="lift" style="position:absolute;inset:0 0 5%">${flying(S.lang=='he'?'א':'A','#e8432e',`<g transform="translate(0 68) scale(.62)">${A[6]&&WORDS[0][2]()}</g>`)}</div>`,color:'#8ad3f4'});
}
