'use strict';
/* Sail Mender: close the hole in the sail with patches. Shapes live on a grid whose cells are cut into four quarters, N E S W */
{
const SQ=P('M-38-38H38V38H-38z','#e8432e'),TR=P('M-40-40V40H40z','#2b8be0'),SIDE=L('M-36 0H36','#17a27c',16);
const TXT={he:{name:'מתפרת המפרשים',names:['','ריבוע','מלבן','משולש','מקבילית','טרפז','יהלום','בית','דג','ריבוע גדול','משושה'],
 mend:n=>`תופרים ${TXT.he.names[n]} במפרש`,how:'נגיעה בטלאי מסובבת אותו',hole:'הרוח עוברת דרך החור',over:'יש טלאי שלא יושב במקום',sail:'המפרש שלם, אפשר להפליג',
 mission:()=>{const talk=['איזו צורה יש לצלחת ואיזו לדלת?','מה קורה לצורה כשמסובבים אותה?','אילו צורות אפשר לבנות משני משולשים?'];return pick([{act:'למצוא בבית שלושה דברים מרובעים',ask:'אומרים מה מצאתם, ונוגעים על כל אחד',token:SQ,goal:3,talk},{act:'לקפל דף לשני משולשים',ask:'כמה משולשים יצאו?',token:TR,goal:2,talk},{act:'לבנות צורה מכפיות על השולחן',ask:'כמה צלעות יש לצורה?',token:SIDE,talk}])}},
en:{name:'Sail Mender',names:['','square','rectangle','triangle','parallelogram','trapezoid','diamond','house','fish','big square','hexagon'],
 mend:n=>`Sew a ${TXT.en.names[n]} into the sail`,how:'Tap a patch to turn it',hole:'The wind blows through the hole',over:'One patch is out of place',sail:'The sail is whole. Off we go',
 mission:()=>{const talk=['What shape is a plate? And a door?','What happens to a shape when you turn it?','What can you build from two triangles?'];return pick([{act:'Find three square things at home',ask:'Say what you found and tap for each',token:SQ,goal:3,talk},{act:'Fold a sheet of paper into two triangles',ask:'How many triangles are there?',token:TR,goal:2,talk},{act:'Build a shape from spoons on the table',ask:'How many sides does it have?',token:SIDE,talk}])}}};
const txt=()=>TXT[S.lang];
/* T small triangle, Q square, B big triangle. turn 0-3: right angle at bottom-left, top-left, top-right, bottom-right */
const CORNER=['SW','WN','NE','ES'],wide_=p=>p=='B'?2:1;
function cells(p,x,y,r){if(p=='Q')return[...'NESW'].map(q=>`${x},${y}${q}`);if(p=='T')return[...CORNER[r]].map(q=>`${x},${y}${q}`);
 const out=[];for(const[cx,cy,full]of[[0,0,0],[0,1,1],[1,1,0]]){let a=cx,b=cy;for(let i=0;i<r;i++)[a,b]=[1-b,a];out.push(...cells(full?'Q':'T',x+a,y+b,r))}return out}
/* drawn around the middle of the patch, one cell = 100 */
const patchPath=p=>p=='Q'?'M-50-50H50V50H-50z':p=='T'?'M-50-50V50H50z':'M-100-100V100H100z';
const PLAN=[null,[['T',0,0,0],['T',0,0,2]],[['Q',0,0,0],['Q',1,0,0]],[['T',0,0,3],['T',1,0,0]],[['T',0,0,3],['Q',1,0,0],['T',2,0,1]],[['T',0,0,3],['Q',1,0,0],['T',2,0,0]],
 [['T',0,0,3],['T',1,0,0],['T',0,1,2],['T',1,1,1]],[['T',0,0,3],['T',1,0,0],['Q',0,1,0],['Q',1,1,0]],[['T',0,0,3],['T',1,0,0],['T',0,1,2],['T',1,1,1],['T',2,0,3],['T',2,1,2]],
 [['B',0,0,0],['Q',1,0,0],['T',0,0,2],['T',1,1,2]],[['T',0,0,3],['Q',1,0,0],['T',2,0,0],['T',0,1,2],['Q',1,1,0],['T',2,1,1]]];
const span=n=>{const c=PLAN[n];return[Math.max(...c.map(([p,x])=>x+wide_(p))),Math.max(...c.map(([p,,y])=>y+wide_(p)))]};
const QUART={N:'0,0 100,0 50,50',E:'100,0 100,100 50,50',S:'100,100 0,100 50,50',W:'0,100 0,0 50,50'};
/* the hole as quarters; a stroke of the same colour hides the seams */
const area=(list,f,e='')=>list.map(c=>{const[,x,y,q]=c.match(/(-?\d+),(-?\d+)(\w)/);return`<polygon transform="translate(${x*100} ${y*100})" points="${QUART[q]}" fill="${f}" stroke="${f}" stroke-width="2" ${e}/>`}).join('');
const holeOf=n=>PLAN[n].flatMap(p=>cells(...p));
const shape=(n,f)=>{const[w,h]=span(n);return`<g transform="translate(${-w*50} ${-h*50})">${area(holeOf(n),f)}</g>`};
const HUE=['#e8432e','#ffd21f','#2b8be0','#17a27c','#e23f8c','#f28a1c','#8a3fc4','#2b62d9'],SEA=['','#ffe3a6','#bfe6f2','#f9c4bb','#d9ccf7','#b9e6d8','#ffd3b0','#c4defa','#d3edc4','#f7d0e2','#cfd8f3'];
/* hull and sail around the middle of the sail, one cell = 100 */
const SAIL='M-215-165Q0-200 215-165Q245 0 215 165Q0 190-215 165Q-190 0-215-165z',FULL='M-215-165Q20-215 235-165Q320 0 235 165Q20 205-215 165Q-150 0-215-165z';
const hull=c=>P('M-245 215Q0 245 245 215Q225 315 165 320H-165Q-225 315-245 215z',c)+P('M-245 215Q0 245 245 215L240 236Q0 266-240 236z','#fff'),mast=L('M0 230V-205','#7a4a28',14);
const ship=(n,done)=>mast+P(done?FULL:SAIL,PAPER)+shape(n,done?HUE[n%8]:'#c5c9d4')+hull(HUE[(n+2)%8]);

async function mend(k){clear(k);const due=review(k,1);for(const n of[k,...due])await one(n,k);yay();burst(W/2,H*.3,12);await wait(900)}
async function one(n,k){stage.querySelectorAll('#stage>g:nth-child(n+2)').forEach(g=>g.remove());const lv=level('mend'),[w,h]=span(n),plan=PLAN[n],hole=new Set(holeOf(n));
 const v=tall?Math.min(1.72,H*.56/540,W*.94/520):Math.min(1.62,H*.95/545,W*.58/520),bx=tall?W/2:W*.02+260*v,by=tall?210*v+10:210*v+8,ox=bx-w*50*v,oy=by-h*50*v;
 const boat=add(-W*.4,by,v,mast+P(SAIL,PAPER)+`<g transform="translate(${-w*50} ${-h*50})">${area([...hole],'#26304f')}</g>`+hull(HUE[(n+2)%8]));tell(txt().mend(n));await go(boat,{x:bx},900,20);
 const extra_=['T','Q','T'].slice(0,Math.min(3,Math.round(lv))),kit=mix([...plan.map(p=>({p:p[0],r:p[3]})),...extra_.map(p=>({p,r:0,spare:1}))]);
 const area_=tall?{x:W*.04,y:by+345*v,w:W*.92,h:H-by-345*v-178}:{x:bx+275*v,y:10,w:W-bx-275*v-20,h:H-185},c=Math.max(2,Math.min(kit.length,Math.round(Math.sqrt(kit.length*area_.w/area_.h)))),r_=Math.ceil(kit.length/c);
 const parts=kit.map((q,i)=>{const row=i/c|0,m=row==r_-1?kit.length-row*c:c,cw=area_.w/m,ch=area_.h/r_,small=Math.min(v,Math.min(area_.w/c,ch)/(wide_(q.p)*112));
  const g=add(area_.x+cw*(i%c+.5),area_.y+ch*(row+.5),.01,`<path d="${patchPath(q.p)}" fill="${HUE[(i+n)%8]}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`+pads_(100,100));
  Object.assign(g,{kind:q.p,turn:lv<1||q.p=='Q'?q.r:Math.random()*4|0,spare:q.spare,home:{x:g.p.x,y:g.p.y,s:small},cell:null});g.p.r=g.turn*90;go(g,{s:small},350);return g});
 const here=g=>cells(g.kind,g.cell[0],g.cell[1],g.turn),middle=(g,x,y)=>({x:ox+(x+wide_(g.kind)/2)*100*v,y:oy+(y+wide_(g.kind)/2)*100*v});
 parts.forEach(g=>drag(g,(isTap,o)=>{if(construct.busy){go(g,o,200);return}
  if(isTap){if(g.kind=='Q'){go(g,o,150);return}g.turn=(g.turn+1)%4;pop();Object.assign(g.p,{x:o.x,y:o.y});go(g,{r:g.p.r+90-(((g.p.r%90)+90)%90)},200);return}
  const z=wide_(g.kind)/2,x=Math.round((g.p.x-ox)/(100*v)-z),y=Math.round((g.p.y-oy)/(100*v)-z);
  if(x<-1||y<-1||x+2*z>w+1||y+2*z>h+1){g.cell=null;go(g,g.home,300);return}g.cell=[x,y];note(x+y+3);go(g,{...middle(g,x,y),s:v},160)}));
 cur.plan=()=>plan.map(p=>({kind:p[0],turn:p[3],...middle({kind:p[0]},p[1],p[2])}));cur.parts=parts;
 const wind=button(tall?W/2:W-104,tall?H-86:H-94,'M-30-10H8Q22-10 20-22T4-28M-30 10H18Q32 10 30 24T14 30','#2b62d9');wind.wind=1;
 if(lv>=1)setTimeout(()=>line==txt().mend(n)&&parts[0].isConnected&&tell(txt().how),2600);
 let ghost=null;const place=async(g,p)=>{g.cell=[p[1],p[2]];g.turn=p[3];await go(g,{...middle(g,p[1],p[2]),s:v,r:p[3]*90},400,30)};
 const gust=async list=>{for(let i=0;i<3;i++){const q=list.length?list[i*7%list.length].match(/(-?\d+),(-?\d+)/):null,y=q?oy+(+q[2]+.5)*100*v:by+(i-1)*90*v,x=q?ox+(+q[1]+.5)*100*v:bx,a=add(-160,y,v,L('M-90 0Q-45-22 0 0T90 0','#2b62d9',9));a.style.pointerEvents='none';go(a,{x:list.length?x+W*.35:bx-150*v},700).then(()=>a.remove());await wait(150)}tone(200,0,.7,'sine',.05,420);await wait(650)};
 await construct(n,'mend',wind,{async test(){const on=parts.filter(g=>g.cell),used=on.flatMap(here),count=new Map();for(const c of used)count.set(c,(count.get(c)||0)+1);const missing=[...hole].filter(c=>!count.has(c)),bad=on.filter(g=>here(g).some(c=>!hole.has(c)||count.get(c)>1));
   await gust(missing);if(!missing.length&&!bad.length)return true;kick(boat,'wig');if(bad.length){bad.forEach(g=>kick(g,'wig'));tell(txt().over)}else tell(txt().hole);await wait(1300);return false},
  async help(l){ghost?.remove();const free=plan.filter(p=>!parts.some(g=>g.cell&&g.kind==p[0]&&g.cell[0]==p[1]&&g.cell[1]==p[2]&&here(g).join()==cells(...p).join()));if(!free.length)return;
   const right=g=>g.cell&&plan.some(p=>p[0]==g.kind&&p[1]==g.cell[0]&&p[2]==g.cell[1]&&here(g).join()==cells(...p).join());
   if(l==2){const p=free[0],m=middle({kind:p[0]},p[1],p[2]);ghost=add(m.x,m.y,v,`<path d="${patchPath(p[0])}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="14 12"/>`,{r:p[3]*90});ghost.style.pointerEvents='none';await wait(400)}
   else{for(const g of parts)if(g.cell&&!right(g)){g.cell=null;go(g,g.home,300)}parts.filter(g=>g.spare&&!g.cell).forEach(g=>{g.off=1;go(g,{s:0},300)});await wait(350);const p=free[0],g=parts.find(q=>!q.cell&&!q.off&&q.kind==p[0]);if(g)await place(g,p)}},
  idle:()=>parts.find(g=>!g.cell&&!g.spare&&!g.off)||wind});
 ghost?.remove();go(wind,{s:0},250);parts.filter(g=>!g.cell).forEach(g=>go(g,{s:0},250));tell(txt().sail);yay();
 boat.i.children[1].setAttribute('d',FULL);for(const g of[boat,...parts.filter(g=>g.cell)])g.off=1;await wait(1100);for(const g of[boat,...parts.filter(g=>g.cell)])go(g,{x:g.p.x+W*1.3},1500);await wait(1550)}

const tile=(n,star)=>`<div class="lift" style="position:absolute;inset:4%;animation-delay:${-n*.6}s"><svg class="bal" viewBox="-265 -215 540 545" preserveAspectRatio="xMidYMid meet">${ship(n,star)}</svg></div>`;
GAMES.push({id:'shapes',key:()=>'shapes',text:txt,keys:()=>[1,2,3,4,5,6,7,8,9,10],name:n=>txt().names[n],bg:n=>SEA[n],others:()=>[],twins:()=>[],
 hero:n=>({art:`<g transform="translate(0 -325)">${ship(n,true)}</g>`,tall:560,max:1.5,wide:620}),mark:(n,c)=>`<g transform="scale(${1.05/Math.max(...span(n))})">${shape(n,c)}</g>`,
 acts:[mend,outside,party],mission:()=>txt().mission(),grid:p=>p?[2,5]:[5,2],label:n=>txt().names[n],tile,calm:'#b9e6d8',cover:()=>tile(7,true),color:'#b9e6d8'});
}
