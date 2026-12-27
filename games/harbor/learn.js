/* How hard the next question is, what to review, and what happens after a mistake. Used by every game.
   A question goes: ask -> right: the game world moves on, a bit harder, booked for review
                        -> wrong: 1st a worked clue, 2nd the answer moves, 3rd fewer choices and easier questions for a while */

/* level 0-4 for each game and skill. Steps of +0.15 and -0.85 settle where 85% of first tries are right */
const UP=.15,DOWN=.85,MAX=4;
let soft=0,tally=0;
const skillKey=s=>G.key()+':'+s,rawLevel=s=>prof().level[skillKey(s)]??1;
const level=s=>Math.max(0,rawLevel(s)-(soft>0?1.5:0));
const choices=s=>level(s)<.7?2:3;

/* review dates: every first-try success moves an item to a longer gap */
const MIN=6e4,DAY=864e5,GAP=[MIN,10*MIN,DAY,3*DAY,7*DAY,21*DAY];
const book=(g=G)=>prof().review[g.key()]??={};
function score(k,s,ok){prof().level[skillKey(s)]=Math.min(MAX,Math.max(0,rawLevel(s)+(ok?UP:-DOWN)));
 const b=book()[k]||{step:0,due:0};b.step=ok?Math.min(GAP.length-1,b.step+1):Math.max(0,b.step-1);b.due=Date.now()+GAP[b.step];book()[k]=b;if(!ok)tally++;if(soft>0)soft--;save()}
/* finished items other than k, the longest overdue first */
const review=(k,n)=>doneList().filter(x=>x!==k).map(x=>[x,book()[x]?.due||0]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(x=>x[0]);

/* wrong letters or digits to stand next to k: easy levels avoid look-alikes, hard ones bring them */
function rivals(k,n,s,allow=()=>true){const l=level(s),all=mix(G.others(k).filter(allow)),twins=all.filter(x=>G.twins(k).includes(x)),rest=all.filter(x=>!twins.includes(x));
 return(l<1?[...rest,...twins]:l<2.5?all:[...twins,...rest]).slice(0,n)}

/* gs are the choices, one with ok set. near: dropped on target? clue(g): explains the wrong choice g */
function quiz(gs,{k,skill,near,clue}){return new Promise(done=>{let miss=0,helped=false,busy=false,idle=0;const right=gs.find(g=>g.ok);
 gs.forEach(g=>drag(g,async(isTap,o)=>{if(busy||g.off||(!isTap&&!near(g))){if(!g.off)go(g,o,300);return}
  if(g.ok){gs.forEach(q=>q.off=1);clearInterval(hintT);score(k,skill,!miss&&!helped);if(miss)$('cap').textContent=t().kept[0];done(g);return}
  miss++;busy=true;hm();kick(g,'wig');await go(g,o,350);
  if(miss==1)await clue(g);
  else if(miss==2){speak(line);kick(right,'pulse');await wait(900)}
  else{soft=3;const wrong=gs.filter(q=>!q.ok&&!q.off),out=wrong.length>1?wrong.filter(q=>q!=wrong[0]):wrong;out.forEach(q=>{q.off=1;go(q,{s:0},350)});await wait(400);speak(line);kick(right,'pulse')}
  last=Date.now();busy=false}));
 hint(()=>{if(busy)return null;if(!idle++){speak(line);return null}helped=true;return right})})}

/* mixed questions: the new item between items that are due, while the traveller moves toward the flag */
async function mixed(k){clear(k);const due=review(k,2),list=due.length?[due[0],k,due[1]??due[0],k]:[k,k,k];
 const y=H*(tall?.87:.9),x0=W*.12,x1=W*.88,way=q=>x0+(x1-x0)*q;
 add(0,0,1,`<path d="M${x0} ${y}H${x1}" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray=".1 26" fill="none"/>`);
 add(x1,y,1.1,L('M0 0V-84',K,7)+P('M0-86L56-64L0-42z','#17a27c'));const me=add(x0,y,1,G.rider(k));
 for(const[r,q]of list.entries()){const a=G.ask(q,r%2,level('mixed'));tell(a.say);
  const ps=Math.min(tall?1.25:1.1,H*.3/270),top=add(W/2,-250,ps,a.art);go(top,{y:H*(tall?.2:.21)},500);tap(top,()=>{kick(top,'hop');speak(line)});
  const n=a.options.length,os=Math.min(1.1,H*.27/270,W*.29/270),gs=mix(a.options).map((o,i)=>{const g=add(W/2+(i-(n-1)/2)*Math.min(W*.31,330*os),H+250,os,o.art);g.o=o;g.ok=o.ok;go(g,{y:H*(tall?.56:.59)},450+i*90);return g});
  const win=await quiz(gs,{k:q,skill:'mixed',near:g=>Math.hypot(g.p.x-W/2,g.p.y-top.p.y)<190,clue:g=>a.clue(g,top)});
  note(r*2+2);speak(G.name(q));gs.forEach(g=>g!=win&&!g.gone&&go(g,{y:-300},350));await go(win,{x:W/2,y:top.p.y,s:os*.9},380,40);
  win.remove();go(top,{y:-300},400).then(()=>top.remove());kick(me,'hop');await go(me,{x:way((r+1)/list.length)},900,50);gs.forEach(g=>g.remove())}
 yay();burst(x1,y-60,14);await wait(1300)}
