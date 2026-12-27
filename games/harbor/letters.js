'use strict';
/* Letter Flight: a hot-air balloon for every letter, Hebrew or English by the chosen language */
{
const LT={he:{name:'טיסת האותיות',tile:k=>`האות ${nameOf(k)}`,
 names:{א:'אָלֶף',ב:'בֵּית',ג:'גִּימֶל',ד:'דָּלֶת',ה:'הֵא',ו:'וָו',ז:'זַיִן',ח:'חֵית',ט:'טֵית',י:'יוֹד',כ:'כָּף',ל:'לָמֶד',מ:'מֵם',נ:'נוּן',ס:'סָמֶךְ',ע:'עַיִן',פ:'פֵּא',צ:'צָדִי',ק:'קוֹף',ר:'רֵישׁ',ש:'שִׁין',ת:'תָּו'},
 meet:(k,w)=>`${nameOf(k)}, כמו ${w}`,load:k=>`מה מתחיל באות ${nameOf(k)}?`,find:k=>`איפה ${nameOf(k)}? געו בכולן`,trace:k=>`כותבים ${nameOf(k)}`,hide:k=>`איפה מתחבאת ${nameOf(k)}?`,word:()=>'איזו אות חסרה?',mission:k=>pick([{act:`למצוא בבית משהו שמתחיל באות ${nameOf(k)}`,talk:`מי מהמשפחה או מהחברים מתחיל באות ${nameOf(k)}?`},{act:`לצייר ${nameOf(k)} גדולה באוויר עם כל היד`,talk:`על מה עוד בחדר כתובה האות ${nameOf(k)}?`},{act:`לכתוב ${nameOf(k)} באצבע על קמח או חול`,talk:`איזו מילה מצחיקה מתחילה באות ${nameOf(k)}?`}]),first:w=>`מה האות הראשונה של ${w}?`,
 look:['בכפנ','דר','החת','וזיג','סט','עצא','קר'],
 same:['אעה','בו','כחק','טת','סשצ']},
en:{name:'Letter Flight',tile:k=>`Letter ${k}`,names:{},
 meet:(k,w)=>`${k} is for ${w}`,load:k=>`What starts with ${k}?`,find:k=>`Where is ${k}? Tap them all`,trace:k=>`Write the letter ${k}`,hide:k=>`Where is ${k} hiding?`,word:()=>'Which letter is missing?',mission:k=>pick([{act:`Find something at home that starts with ${k}`,talk:`Whose name starts with ${k}?`},{act:`Draw a giant ${k} in the air with your whole arm`,talk:`Where else in this room is there a ${k}?`},{act:`Write ${k} with a finger in flour or sand`,talk:`What silly word starts with ${k}?`}]),first:w=>`What does ${w} start with?`,
 look:['OQCG','MNW','EF','PRB','VWYU','IJLT','XKZ','DO','AH','SZ'],
 same:['CKQS','GJ','IY','SZX','VW']}};
const txt=()=>LT[S.lang],nameOf=k=>txt().names[k]||k;
const keys=()=>Object.keys(ABC).filter(k=>(k>'Z')==(S.lang=='he'));
const words=()=>WORDS.map(([he,en,art])=>({w:S.lang=='he'?he:en,art})).filter(x=>x.w);
const mine=k=>words().filter(x=>x.w[0]==k);
/* letters that sound alike never compete with each other */
const alike=k=>txt().same.filter(s=>s.includes(k)).join('')+k;
const SKY=['#ffd15c','#86d0e8','#f5a398','#cbb8f5','#8fdcc9','#ffbe85','#9fcdf5'],CLOTH=['#e8432e','#2b62d9','#8a3fc4','#0d8a6a','#d6247f','#c25a00'];
const cloth=k=>CLOTH[at(k)%6];
const label=(w,y,size)=>`<text y="${y}" font-size="${size}" fill="${K}" direction="${S.lang=='he'?'rtl':'ltr'}"><tspan fill="#d5301c">${w[0]}</tspan>${w.slice(1)}</text>`;
const card=x=>C(0,0,132,'#fff')+`<g transform="translate(0 -24) scale(1.45)">${x.art()}</g>`+label(x.w,92,Math.min(36,300/x.w.length));

/* say a picture's word and lift its first letter out of it */
async function starts(g){const w=g.o.w,e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=C(0,0,84,'#26304f')+`<g transform="scale(.66)">${glyph(w[0],'#fff',24,'')}</g>`;speak(`${w}, ${nameOf(w[0])}`);g.i.append(e);await wait(1900);e.remove()}

/* mixed questions: which letter opens the word, or which picture opens with the letter */
const letterCard=(c,i)=>C(0,0,132,'#fff')+`<g transform="scale(1.05)">${glyph(c,INK[i%6],24,'')}</g>`;
function ask(k,kind,l){const c=l<.7?1:2,x=pick(mine(k));
 if(!kind)return{say:txt().first(x.w),art:C(0,0,132,'#fff')+`<g transform="scale(1.7)">${x.art()}</g>`,options:[k,...rivals(k,c,'mixed',q=>!alike(k).includes(q))].map((q,i)=>({art:letterCard(q,i+at(k)),ok:q==k})),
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

/* put the first letter back into the word */
async function word(k){clear(k);const list=mix(mine(k).filter(x=>/^\p{L}{2,9}$/u.test(x.w))).slice(0,3);
 for(const[r,x]of list.entries()){tell(txt().word());const n=x.w.length,u=Math.min(tall?170:165,W*.92/n),ltr=S.lang=='he'?-1:1,cx=tall?W/2:W*.5;
  const all=[],pic=add(tall?W/2:W*.5,-200,tall?Math.min(2.3,H*.27/110):Math.min(2.3,H*.3/110),x.art());all.push(pic);tap(pic,()=>{speak(x.w);kick(pic,'hop')});go(pic,{y:H*(tall?.17:.19)},500);
  const ty=H*(tall?.47:.53);[...x.w].forEach((c,i)=>{all.push(add(cx+(i-(n-1)/2)*u*ltr,ty,u/100,`<rect x="-46" y="-52" width="92" height="104" rx="18" fill="${i?'#fff':'#ffffff66'}"${i?'':` stroke="${K}" stroke-width="4" stroke-dasharray="9 8"`}/>`+(i?`<text y="24" font-size="72" fill="${K}">${S.lang=='he'?c:c.toUpperCase()}</text>`:'')))});
  const hole=all[1],wrong=rivals(k,choices('spell')-1,'spell',c=>!alike(k).includes(c)),os=Math.min(1.25,H*.24/190),oy=H*(tall?.79:.84);
  const gs=mix([k,...wrong]).map((c,i)=>{const g=add(W/2+(i-wrong.length/2)*Math.min(290,W*.3),H+200,os,C(0,0,96,'#fff')+`<g transform="scale(.84)">${glyph(c,INK[(i+r)%6],22,'')}</g>`);g.c=c;g.ok=c==k;all.push(g);go(g,{y:oy},450+i*80);return g});
  const win=await quiz(gs,{k,skill:'spell',near:g=>Math.hypot(g.p.x-hole.p.x,g.p.y-hole.p.y)<170,clue:async g=>{speak(nameOf(g.c));await wait(900);speak(x.w);kick(pic,'hop');await wait(1000)}});
  gs.forEach(g=>g!=win&&go(g,{y:H+260},350));await go(win,{x:hole.p.x,y:hole.p.y,s:u/200},420,60);win.remove();
  hole.i.innerHTML=`<rect x="-46" y="-52" width="92" height="104" rx="18" fill="#fff"/><text y="24" font-size="72" fill="#d5301c">${k}</text>`;
  yay();speak(x.w);all.forEach((g,i)=>i&&i<=n&&setTimeout(()=>kick(g,'hop'),i*70));kick(pic,'hop');await wait(2000);all.forEach(g=>go(g,{y:g.p.y-H},400).then(()=>g.remove()));await wait(420)}}

const flying=(k,color,cargo='')=>`<svg class="bal" viewBox="-104 -132 208 272" preserveAspectRatio="xMidYMid meet">${envelope(color,glyph(k,'#fff',24,''))}${cargo}${basket}</svg>`;
GAMES.push({id:'letters',key:()=>'letters-'+S.lang,text:txt,keys,name:nameOf,hello:k=>txt().meet(k,mine(k)[0].w),bg:k=>SKY[at(k)%7],others:k=>keys().filter(x=>x!=k),
 hero:k=>({tall:325,max:3,wide:360,art:`<g transform="translate(0 -134)">${envelope(cloth(k),glyph(k,'#fff',24,''))}${mine(k).slice(0,3).map((x,i)=>`<g transform="translate(${[0,-25,25][i]} 78) scale(.44)">${x.art()}</g>`).join('')}${basket}</g>`}),
 twins:k=>keys().filter(x=>x!=k&&txt().look.some(s=>s.includes(k)&&s.includes(x))),ask,
 rider:k=>`<g transform="scale(.62) translate(0 -132)">${envelope(cloth(k),glyph(k,'#fff',24,''))}${basket}</g>`,
 acts:[meet,load,find,trace,hide,word,mixed,outside,party],
 mission:k=>txt().mission(k),grid:p=>p?(S.lang=='he'?[4,6]:[5,6]):(S.lang=='he'?[8,3]:[9,3]),label:k=>txt().tile(k),sky:true,
 tile:(k,star)=>`<div class="lift" style="position:absolute;inset:3%;animation-delay:${-at(k)*.7}s">${flying(k,cloth(k),star?`<g transform="translate(66 104) scale(.62)">${P(starP,'#fff','stroke="#fff" stroke-width="16" stroke-linejoin="round"')+P(starP,'#f2553d')}</g>`:'')}</div>`,
 cover:()=>`<div class="lift" style="position:absolute;inset:0 0 5%">${flying(S.lang=='he'?'א':'A','#e8432e',`<g transform="translate(0 68) scale(.62)">${A[6]&&WORDS[0][2]()}</g>`)}</div>`,color:'#8ad3f4'});
}
