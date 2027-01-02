/* The parent's pronunciation screen: pick a line the narrator reads wrong, listen to spellings in this device's own voice, keep the one that sounds right.
   Vowel points come from Dicta Nakdan (nakdan.dicta.org.il), mostly ahead of time; the spellings "for the ear" are deliberately not standard Hebrew. */
{
const NAKDAN='https://nakdan-u1-0.loadbalancer.dicta.org.il/api',box=$('sayed');
const el=(tag,text='',props={})=>Object.assign(document.createElement(tag),{textContent:text,...props});
const btn=(text,fn,props={})=>el('button',text,{type:'button',onclick:fn,...props});
const row=(...a)=>{const r=el('div','',{className:'row'});r.append(...a);return r};
const name=()=>voice()?.name||'';
const picks=()=>stored('harbor-say',{})[name()]||{};
function keepPick(from,to){const all=stored('harbor-say',{}),mine=all[name()]??={};if(to==null||(to==from&&!(from in SAY)))delete mine[from];else mine[from]=to;try{localStorage.setItem('harbor-say',JSON.stringify(all))}catch{}}
function play(s){if(!synth||!voice())return;hush();const u=new SpeechSynthesisUtterance(s);u.lang='he-IL';u.voice=voice();u.rate=.92;synth.speak(u)}

/* the narrator misreads some vowels: spelling them out as letters often helps */
const ear=w=>w.split(' ').map(one=>{let last=-1;const parts=one.match(/[א-ת][\u0591-\u05C7]*|[^א-ת]/g)||[];
 parts.forEach((p,i)=>{if(/[\u05B7\u05B8]/.test(p)&&parts[i+1]&&!/^[אה]/.test(parts[i+1]))last=i});
 return parts.map((p,i)=>{const next=parts[i+1]?.[0]||'',c=p[0];
  if(p.includes('\u05B9')&&c!='ו'&&next!='ו')return p.replace('\u05B9','')+'ו\u05B9';
  if(p.includes('\u05B4')&&next!='י')return p+'י';
  if(p.includes('\u05BB'))return p.replace('\u05BB','')+'ו\u05BC';
  return i==last?p+'א':p}).join('')}).join(' ');

/* readings of each word of a line, best first: from the fixed table (niqqud.js); only a word the games don't have is looked up online */
const asked=new Map();
async function readings(line){const q=bare(line),fixed=(q.match(/[א-ת׳״]+/g)||[]).map(word=>({word,options:NIQQUD[word]||[]}));
 if(fixed.every(w=>w.options.length))return fixed;if(asked.has(q))return asked.get(q);
 try{const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),6000);
  const res=await fetch(NAKDAN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task:'nakdan',data:q,genre:'modern'}),signal:stop.signal});clearTimeout(timer);
  if(!res.ok)return fixed;const out=(await res.json()).filter(w=>!w.sep).map(w=>({word:w.word,options:w.options.map(o=>o.replace(/[|\u05BD]/g,''))}));asked.set(q,out);return out}catch{return fixed}}

function head(title,back){const h=el('header'),x=btn(back?'חזרה':'סגירה',back||close);h.append(el('h2',title,{id:'sayh'}),x);box.replaceChildren(h);box.scrollTop=0;x.focus({preventScroll:true})}
function close(){box.hidden=true;hush();$('sayb').focus()}
const lines=()=>[...new Set([...TEXT.he.effort,...TEXT.he.kept,...GAMES.flatMap(g=>g.lines?.()||[]),...PHRASES])];

function list(){head('הגיית הקריין');
 if(!voice()){box.append(el('p','במכשיר הזה לא נמצא קול בעברית, ולכן אין מה לתקן כאן.'));return}
 box.append(el('p',`הקול במכשיר הזה: ${name()}. בוחרים משפט שנשמע לא נכון. התיקון נשמר רק במכשיר הזה.`));
 const find=el('input','',{placeholder:'מילה או משפט אחר','ariaLabel':'מילה או משפט לבדיקה'}),go_=()=>find.value.trim()&&edit(find.value.trim());
 find.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();go_()}};box.append(row(find,btn('בדיקה',go_)));
 const section=(title,items)=>{if(!items.length)return;box.append(el('h3',title));for(const s of items)box.append(row(btn(s,()=>edit(s)),btn('▶',()=>play(respell(s,sayFor(name()))),{ariaLabel:'להשמיע: '+s})))};
 const mine=Object.entries(picks());
 if(mine.length){box.append(el('h3','התיקונים שלי'));
  for(const[from,to]of mine)box.append(row(btn(`${from} ← ${to}`,()=>edit(from)),btn('מחיקה',()=>{keepPick(from,null);list()})));
  const text=['קול: '+name(),...mine.map(([a,b])=>a+' -> '+b)].join('\n'),out=el('p','',{hidden:true});out.style.whiteSpace='pre-line';
  box.append(btn('העתקת התיקונים',e=>{const b=e.target;navigator.clipboard?.writeText(text).then(()=>b.textContent='הועתק',()=>{out.textContent=text;out.hidden=false})??(out.textContent=text,out.hidden=false)}),out)}
 const ready=Object.entries(SAY).filter(([a,b])=>a!=b&&!(a in picks()));
 if(ready.length){box.append(el('h3','ברירת המחדל'),el('p','נבחרו בהאזנה במחשב. אם אחת נשמעת לא נכון כאן, לוחצים עליה ובוחרים אחרת.'));for(const[from,to]of ready)box.append(row(btn(from,()=>edit(from)),btn('▶',()=>play(to),{ariaLabel:'להשמיע: '+from})))}
 section('נשמעו לאחרונה במשחק',stored('harbor-heard',[]));
 section('כל המשפטים',lines())}

/* target is one word of the line, or the whole line */
function edit(line,target){const plain=bare(line),words=[...new Set(plain.split(' ').map(w=>w.replace(/^[^א-ת]+|[^א-ת]+$/g,'')).filter(Boolean))];
 target??=words.length>1?plain:words[0]||plain;const whole=target==plain;
 head(plain,list);
 const now=picks()[target]??SAY[target]??target;
 const dict=to=>{const d={...sayFor(name())};delete d[plain];d[target]=to;return d};
 const hearIt=to=>play(respell(line,dict(to)));
 if(words.length>1){box.append(el('h3','מה נשמע לא נכון?'));const chips=el('div','',{className:'chips'});
  for(const[label,value]of[['כל המשפט',plain],...words.map(w=>[w,w])])chips.append(btn(label,()=>edit(line,value),{ariaPressed:String(value==target)}));box.append(chips)}
 box.append(el('h3','לוחצים לשמוע, ומסמנים את הנכון'));
 const opts=el('div'),note=el('p');box.append(opts,note);
 const shown=new Set();
 const add=(to,tag='')=>{to=to.trim().replace(/[.,!?:…]+$/,'');if(!to||shown.has(to))return;shown.add(to);
  const ok=btn('נכון',()=>{keepPick(target,to);for(const b of opts.querySelectorAll('[aria-pressed]'))b.ariaPressed=String(b==ok);note.textContent='נשמר. מעכשיו הקריין יאמר כך במכשיר הזה.'},{ariaPressed:String(to==now&&target in sayFor(name()))});
  opts.append(row(btn(tag?`${to}  (${tag})`:to,()=>hearIt(to)),ok))};
 add(now,'עכשיו');add(target,'בלי ניקוד');
 const own=el('input','',{value:now,ariaLabel:'כתיב משלך'}),mineOk=btn('נכון',()=>{const v=own.value.trim();if(!v)return;keepPick(target,v);edit(line,target)});
 box.append(el('h3','כתיב משלך'),row(own,btn('▶',()=>hearIt(own.value.trim()||target),{ariaLabel:'להשמיע'}),mineOk));
 box.append(btn('ביטול התיקון שלי',()=>{keepPick(target,null);edit(line,target)},{hidden:!(target in picks())}));
 readings(line).then(found=>{if(!opts.isConnected)return;
  const best=found.map(w=>w.options[0]||w.word);let pointed=[];
  if(whole){if(found.length){let i=0;pointed=[plain.replace(/[א-ת]+(?:["'׳״][א-ת]+)*/g,w=>found[i]?.word==w?best[i++]:w)]}}
  else pointed=(found.find(w=>w.word==target)?.options||[]).slice(0,5);
  for(const p of pointed)add(p,'ניקוד');
  for(const p of pointed.slice(0,3))add(ear(p),'כתיב לאוזן');
  if(whole&&words.length>1)add(plain.replace(/ /g,', '),'עם הפסקות');
  if(found.some(w=>!w.options.length))note.textContent='למילה הזאת אין ניקוד בלי רשת. אפשר לנסות כתיב משלך.'})}

$('sayb').onclick=()=>{box.hidden=false;list()};
self.sayLabels=()=>{$('sayb').textContent='תיקון הגייה של הקריין';$('sayb').hidden=S.lang!='he'};
addEventListener('keydown',e=>{if(e.key=='Escape'&&!box.hidden){e.stopImmediatePropagation();close()}},true);
}
