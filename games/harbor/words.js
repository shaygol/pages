/* Words in three languages, on the harbor engine. A topic is a key (its picture stands for it); the answers are pictures and written words.
   The child hears the word in the language being learned and then in their own, from the clips in words/audio. A Russian word recorded on record.html replaces its clip */
const WL={he:'עברית',ru:'Русский',en:'English'};
const TOPICS=[
 {id:'animals',icon:'🐶',names:{he:'חיות',ru:'Животные',en:'Animals'},items:[
    {pic:'🐶',he:'כלב',ru:'собака',en:'dog'},{pic:'🐱',he:'חתול',ru:'кошка',en:'cat'},{pic:'🐴',he:'סוס',ru:'лошадь',en:'horse'},
    {pic:'🐮',he:'פרה',ru:'корова',en:'cow'},{pic:'🐟',he:'דג',ru:'рыба',en:'fish'},{pic:'🐦',he:'ציפור',ru:'птица',en:'bird'},
    {pic:'🐰',he:'ארנב',ru:'кролик',en:'rabbit'},{pic:'🐘',he:'פיל',ru:'слон',en:'elephant'},{pic:'🐻',he:'דוב',ru:'медведь',en:'bear'},
    {pic:'🐸',he:'צפרדע',ru:'лягушка',en:'frog'}]},
 {id:'food',icon:'🍎',names:{he:'אוכל',ru:'Еда',en:'Food'},items:[
    {pic:'🍎',he:'תפוח',ru:'яблоко',en:'apple'},{pic:'🍌',he:'בננה',ru:'банан',en:'banana'},{pic:'🍇',he:'ענבים',ru:'виноград',en:'grapes'},
    {pic:'🍓',he:'תות',ru:'клубника',en:'strawberry'},{pic:'🍊',he:'תפוז',ru:'апельсин',en:'orange'},{pic:'🍉',he:'אבטיח',ru:'арбуз',en:'watermelon'},
    {pic:'🥕',he:'גזר',ru:'морковь',en:'carrot'},{pic:'🍞',he:'לחם',ru:'хлеб',en:'bread'},{pic:'🥛',he:'חלב',ru:'молоко',en:'milk'},
    {pic:'🍦',he:'גלידה',ru:'мороженое',en:'ice cream'}]},
 {id:'colors',icon:'🎨',names:{he:'צבעים',ru:'Цвета',en:'Colors'},items:[
    {color:'#e53935',he:'אדום',ru:'красный',en:'red'},{color:'#1e66e8',he:'כחול',ru:'синий',en:'blue'},{color:'#ffd23f',he:'צהוב',ru:'жёлтый',en:'yellow'},
    {color:'#2fb85a',he:'ירוק',ru:'зелёный',en:'green'},{color:'#ff8a1f',he:'כתום',ru:'оранжевый',en:'orange'},{color:'#8e44d9',he:'סגול',ru:'фиолетовый',en:'purple'},
    {color:'#ff8fc0',he:'ורוד',ru:'розовый',en:'pink'},{color:'#ffffff',he:'לבן',ru:'белый',en:'white'},{color:'#222222',he:'שחור',ru:'чёрный',en:'black'},
    {color:'#8a5a33',he:'חום',ru:'коричневый',en:'brown'}]},
 {id:'numbers',icon:'🔢',names:{he:'מספרים',ru:'Числа',en:'Numbers'},items:[
    {num:1,he:'אחת',ru:'один',en:'one'},{num:2,he:'שתיים',ru:'два',en:'two'},{num:3,he:'שלוש',ru:'три',en:'three'},
    {num:4,he:'ארבע',ru:'четыре',en:'four'},{num:5,he:'חמש',ru:'пять',en:'five'},{num:6,he:'שש',ru:'шесть',en:'six'},
    {num:7,he:'שבע',ru:'семь',en:'seven'},{num:8,he:'שמונה',ru:'восемь',en:'eight'},{num:9,he:'תשע',ru:'девять',en:'nine'},
    {num:10,he:'עשר',ru:'десять',en:'ten'}]},
 {id:'things',icon:'🏠',names:{he:'דברים',ru:'Предметы',en:'Things'},items:[
    {pic:'🏠',he:'בית',ru:'дом',en:'house'},{pic:'🚗',he:'מכונית',ru:'машина',en:'car'},{pic:'⚽',he:'כדור',ru:'мяч',en:'ball'},
    {pic:'📖',he:'ספר',ru:'книга',en:'book'},{pic:'☀️',he:'שמש',ru:'солнце',en:'sun'},{pic:'🌙',he:'ירח',ru:'луна',en:'moon'},
    {pic:'⭐',he:'כוכב',ru:'звезда',en:'star'},{pic:'🌳',he:'עץ',ru:'дерево',en:'tree'},{pic:'🚌',he:'אוטובוס',ru:'автобус',en:'bus'},
    {pic:'🛏️',he:'מיטה',ru:'кровать',en:'bed'}]}
];
TOPICS.forEach(c=>c.items.forEach((it,i)=>{it.k=c.id+i}));

const topic=k=>TOPICS.find(c=>c.icon==k);
/* the pair of languages: own language and the one being learned */
function pairOf(){const w=S.words||{},mine=WL[w.mine]?w.mine:S.lang;let learn=WL[w.learn]?w.learn:mine=='he'?'ru':mine=='en'?'he':'en';if(learn==mine)learn=Object.keys(WL).find(x=>x!=mine);return{mine,learn}}
const seen=()=>prof().words??={};
const known=c=>{const a=c.items.filter(i=>seen()[i.k]);return a.length?a:c.items.slice(0,3)};

/* clips */
let playing_=[],clipRun=0,focus=null;
const byText=new Map();TOPICS.forEach(c=>c.items.forEach(it=>{for(const l of Object.keys(WL))byText.set(it[l],it)}));
self.stopClips=()=>{clipRun++;for(const a of playing_)a.pause();playing_=[]};
function sayClips(it){const{mine,learn}=pairOf(),mineRun=++clipRun,list=[learn,mine];let i=0;const live=()=>mineRun==clipRun,
  file=l=>{if(!live())return;const a=new Audio(`words/audio/${l}/${it.k}.mp3`);playing_.push(a);a.onended=a.onerror=next;a.play().catch(next)},
  own=async(c,l)=>{try{await decode(c)}catch{return file(l)}if(live())startClip(c,ac.currentTime+.03,next)},
  next=()=>{if(!live()||i>=list.length)return;const l=list[i++],c=l=='ru'&&ac&&ruPack.get(it.ru);c?own(c,l):file(l)};next()}
/* true when the sentence is one of the words */
const wordSpeech=s=>{const it=focus&&(focus[pairOf().learn]==s||focus[pairOf().mine]==s)?focus:byText.get(s);if(!it)return false;sayClips(it);return true};
const hear=it=>{const p=focus;focus=it;speak(it[pairOf().learn]);focus=p};

/* drawings */
const MASCOT=`<circle cx="48" cy="38" r="22" fill="#a8683b" stroke="#231f2a" stroke-width="5"/><circle cx="48" cy="40" r="11" fill="#e8c39a"/><circle cx="152" cy="38" r="22" fill="#a8683b" stroke="#231f2a" stroke-width="5"/><circle cx="152" cy="40" r="11" fill="#e8c39a"/><circle cx="100" cy="82" r="58" fill="#a8683b" stroke="#231f2a" stroke-width="5"/><ellipse cx="100" cy="104" rx="28" ry="22" fill="#e8c39a" stroke="#231f2a" stroke-width="3"/><ellipse cx="100" cy="94" rx="10" ry="7" fill="#231f2a"/><circle cx="76" cy="72" r="7" fill="#231f2a"/><circle cx="124" cy="72" r="7" fill="#231f2a"/><circle cx="78.5" cy="69.5" r="2.4" fill="#fff"/><circle cx="126.5" cy="69.5" r="2.4" fill="#fff"/><circle cx="60" cy="94" r="8" fill="#ff8a8a" opacity=".45"/><circle cx="140" cy="94" r="8" fill="#ff8a8a" opacity=".45"/><path d="M84 110Q100 124 116 110" stroke="#231f2a" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#fff" stroke="#231f2a" stroke-width="5"><circle cx="70" cy="24" r="22"/><circle cx="100" cy="8" r="26"/><circle cx="130" cy="24" r="22"/><rect x="66" y="26" width="68" height="22" rx="7"/></g>`;
const mascot=s=>`<g transform="scale(${s}) translate(-100 -140)">${MASCOT}</g>`;
const picArt=it=>pads_(280,280)+C(0,0,125,'#fff')+(it.pic?`<text font-size="150" text-anchor="middle" dy=".35em">${it.pic}</text>`:it.color?C(0,0,98,it.color,'stroke="#26304f33" stroke-width="6"'):`<g transform="scale(1.05)">${glyph(it.num,INK[it.num%6],24,'')}</g>`);
const wordArt=w=>pads_(320,170)+`<rect x="-150" y="-76" width="300" height="152" rx="38" fill="#fff"/><text font-size="${Math.min(76,270/(w.length*.56))}" font-weight="600" text-anchor="middle" dy=".35em" fill="#26304f">${w}</text>`;
const bubble=art=>C(0,0,142,'#ffffff2e','stroke="#fff" stroke-width="7"')+E(-62,-80,22,12,'#fff',-35)+art;

/* a question about the topic k: kind 0 shows the written word and asks for the picture, kind 1 the reverse */
const lastItem={};
function ask(k,kind,l){const c=topic(k),{learn}=pairOf(),it=pick(known(c)),n=l<.7?2:3,rest=mix(c.items.filter(x=>x!=it)).slice(0,n-1),w=it[learn];lastItem[k]=it;focus=it;
 const opts=[it,...rest].map(o=>({item:o,ok:o==it,art:kind?wordArt(o[learn]):picArt(o)}));
 return{say:w,art:kind?picArt(it):wordArt(w),options:opts,clue:(g,top)=>{hear(g.o.item);kick(top,'pulse')}}}

/* meet four words of the topic, the ones heard least first */
async function meet(k){const c=topic(k),{mine,learn}=pairOf(),s=seen(),next=[...c.items].sort((a,b)=>(s[a.k]||0)-(s[b.k]||0)||Math.random()-.5).slice(0,4);
 for(const[i,it]of next.entries()){clear(k);focus=it;tell(it[learn]);s[it.k]=(s[it.k]||0)+1;save();
  const sc=Math.min(1.7,H*.52/270,W*.7/270),y=H*(tall?.38:.42),pic=add(W/2,-280,sc,picArt(it));go(pic,{y},500);
  add(W/2,y+sc*135+58,1,`<text font-size="64" font-weight="600" text-anchor="middle" dy=".35em" fill="#26304f" opacity=".7">${it[mine]}</text>`);
  tap(pic,()=>{kick(pic,'hop');pop();hear(it)});note(i);await onward(W/2,H*.88)}
 yay();await wait(300)}

/* rounds of questions: bubbles carry the pictures, cards carry the words */
async function drill(k,skill,kind){clear(k);const rounds=3;
 for(let r=0;r<rounds;r++){const a=ask(k,kind,level(skill));tell(a.say);
  const ps=Math.min(tall?1.25:1.1,H*.3/270),top=add(W/2,-250,ps,a.art);go(top,{y:H*(tall?.2:.21)},500);tap(top,()=>{kick(top,'hop');speak(line)});
  const n=a.options.length,os=Math.min(1.1,H*.27/270,W*.29/270),gs=mix(a.options).map((o,i)=>{const g=add(W/2+(i-(n-1)/2)*Math.min(W*.31,330*os),H+250,os,kind?o.art:bubble(o.art),{cls:kind?'':'float'});g.o=o;g.ok=o.ok;if(!kind)g.i.style.animationDelay=-i*.7+'s';go(g,{y:H*(tall?.56:.59)},450+i*90);return g});
  const win=await quiz(gs,{k,skill,near:g=>Math.hypot(g.p.x-W/2,g.p.y-top.p.y)<190,clue:g=>a.clue(g,top)});
  note(r);speak(a.say);gs.forEach(g=>g!=win&&go(g,{y:-300},350));await go(win,{x:W/2,y:top.p.y,s:os*.9},380,40);win.remove();await go(top,{y:-300},400);top.remove();gs.forEach(g=>g.remove())}
 yay();burst(W/2,H/2,14);await wait(900)}

const NAME={he:'מילים בשלוש שפות',en:'Words in three languages'},SKY=['#8ad3f4','#ffd978','#b9e6d8','#cbb8f5','#f5a398'];
GAMES.push({id:'words',key:()=>'words-'+pairOf().learn,text:()=>({name:NAME[S.lang]}),keys:()=>TOPICS.map(c=>c.icon),
 name:k=>lastItem[k]?.[pairOf().learn]||topic(k).names[pairOf().learn],bg:k=>SKY[at(k)%5],ask,
 rider:()=>mascot(.5),hero:()=>({art:mascot(1.8),tall:300,max:2,wide:420}),mark:()=>`<text font-size="84" text-anchor="middle" dy=".35em">🎈</text>`,
 acts:[meet,k=>drill(k,'pop',0),k=>drill(k,'match',1),mixed,party],
 grid:p=>p?[2,3]:[5,1],label:k=>topic(k).names[pairOf().learn],calm:'#c9f0dd',
 tile:(k,star)=>{const c=topic(k);return`<svg class="boat" viewBox="0 0 400 510" preserveAspectRatio="xMidYMid meet"><circle cx="200" cy="230" r="150" fill="#fff" opacity=".75"/><text x="200" y="232" font-size="170" text-anchor="middle" dy=".35em">${c.icon}</text><text x="200" y="450" font-size="62" font-weight="600" text-anchor="middle" fill="#26304f">${c.names[pairOf().learn]}</text>${star?`<g transform="translate(318 96) scale(1.5)">${P(starP,'#fff','stroke="#fff" stroke-width="16" stroke-linejoin="round"')+P(starP,'#f2553d')}</g>`:''}</svg>`},
 cover:()=>`<svg viewBox="0 0 400 510" preserveAspectRatio="xMidYMax meet"><g font-weight="600" font-style="normal" text-anchor="middle"><circle cx="110" cy="330" r="92" fill="#e8432e"/><text x="110" y="368" font-size="108" fill="#fff">א</text><circle cx="290" cy="270" r="84" fill="#2b8fd6"/><text x="290" y="306" font-size="100" fill="#fff">A</text><circle cx="200" cy="140" r="74" fill="#ffd23f"/><text x="200" y="174" font-size="92" fill="#26304f">Я</text></g><g fill="#fff" opacity=".55"><circle cx="76" cy="296" r="12"/><circle cx="262" cy="240" r="11"/><circle cx="176" cy="114" r="10"/></g></svg>`,
 color:'#c9f0dd',speech:wordSpeech});

/* settings: which language is the child's own and which is being learned */
(()=>{const f=$('set').firstElementChild,box=document.createElement('div');box.id='wp';box.innerHTML='<h3 id="wpt"></h3><div class="seg3" id="wpm"></div><div class="seg3" id="wpl"></div><a id="rrec" href="record.html#ru"></a>';f.insertBefore(box,$('vt'));
 const pick_=(w,v)=>{const p=pairOf(),o=w=='mine'?'learn':'mine';S.words={...p,[w]:v};if(v==p[o])S.words[o]=p[w];redo()};
 for(const w of['mine','learn'])$(w=='mine'?'wpm':'wpl').onclick=e=>{const b=e.target.closest('button');b&&pick_(w,b.dataset.v)};
 self.wordsLabels=()=>{const p=pairOf(),he=S.lang=='he';$('wpt').textContent=he?'משחק המילים':'Words game';const n=ruPack.size,all=TOPICS.flatMap(c=>c.items).length;$('rrec').textContent=he?(n?`הקלטות שלנו ברוסית: ${n} מתוך ${all}`:'להקליט את המילים ברוסית'):n?`Our Russian recordings: ${n} of ${all} (page in Hebrew)`:'Record the Russian words (page in Hebrew)';
  for(const[id,w,name]of[['wpm','mine',he?'אני מדבר':'I speak'],['wpl','learn',he?'לומד':'Learning']])$(id).innerHTML=`<span>${name}</span>`+Object.keys(WL).map(l=>`<button type="button" data-v="${l}" lang="${l}" aria-pressed="${p[w]==l}">${WL[l]}</button>`).join('')}})();
