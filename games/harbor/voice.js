/* Recorded speech: Hebrew for every game, Russian for the words game (S.ruVoice picks it or the game's own clips). PHRASES covers every sentence in the games; record.html lists the same phrases */
const PHRASES=(()=>{const n=TEXT.he.num,m=['שני','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה'],L=GAMES.find(g=>g.id=='letters'),N=GAMES.find(g=>g.id=='numbers');
 const lang=S.lang;S.lang='he';const SH=GAMES.find(g=>g.id=='shapes').text();const names=L.keys().map(L.name),meets=L.keys().map(L.hello),gives=N.keys().map(k=>N.text().give[k]);S.lang=lang;
 return[...new Set([...n.slice(1),...names,...WORDS.map(w=>w[0]).filter(Boolean),...meets,...gives,...m,'שתי',
 'זאת הספרה','זה המספר עשר','איפה','געו בכולן','מציירים','כותבים','איפה מתחבאת','יש כבר','זה מספיק','עוד לא מספיק. ממשיכים','כמה יש בצלחת?','באיזו צלחת יש',
 'גזר אחד למרק','עגבנייה אחת למרק','פטרייה אחת למרק','בצל אחד למרק','תפוח אדמה אחד למרק','גזרים למרק','עגבניות למרק','פטריות למרק','בצלים למרק','תפוחי אדמה למרק',
 'מה מתחיל באות','נוגעים כאן פעם אחת על כל אחד','מרכיבים את המילה','יש קרון ריק','בתמונה יש',
 'בונים גשר באורך','שמים קורה על המים','הגענו עד','חסרות עוד','חסרה עוד אחת','הגשר ארוך מדי, עודף של','ועוד','הן',
 ...SH.names.slice(1),'תופרים','במפרש',SH.how,SH.hole,SH.over,SH.sail,'למצוא בבית שלושה דברים מרובעים','לקפל דף לשני משולשים','לבנות צורה מכפיות על השולחן','מה האות הראשונה של',
 'לקפוץ פעם אחת ולספור בקול','לקפוץ פעמיים ולספור בקול','לקפוץ','פעמים ולספור בקול','למצוא בבית כפית אחת ולסדר בשורה','למצוא בבית','כפיות ולסדר בשורה','לבנות מגדל','קובייה אחת','קוביות',
 'למצוא בבית משהו שמתחיל באות','לצייר','גדולה באוויר עם כל היד','לכתוב','באצבע על קמח או חול',
 ...TEXT.he.effort,...TEXT.he.kept,...TOPICS.flatMap(c=>c.items.map(i=>i.he))])]})();
const plain=s=>s.replace(/[.,?!:]/g,' ').trim().split(/\s+/),norm=s=>plain(s).join(' ');

/* recordings made on record.html stay in this browser's database: {text, blob, from, len, gain} */
let pack=null,ruPack=null,clipsHere=0,ruHere=0,playing=[],turn=0;
const readClips=()=>new Promise(k=>{try{const o=indexedDB.open('harbor-voice',1);o.onupgradeneeded=()=>o.result.createObjectStore('clips');o.onerror=()=>k([]);o.onsuccess=()=>{const q=o.result.transaction('clips').objectStore('clips').getAll();q.onsuccess=()=>{k(q.result);o.result.close()};q.onerror=()=>k([])}}catch{k([])}});
async function loadPack(){const saved=await readClips(),ru=c=>/[а-яё]/i.test(c.text),all=saved.filter(c=>!ru(c)),rus=saved.filter(ru);ruHere=rus.length;ruPack=ruHere&&S.ruVoice!='game'?new Map(rus.map(c=>[norm(c.text),c])):null;clipsHere=all.length;pack=all.length&&S.voice!='device'?new Map(all.map(c=>[norm(c.text),c])):null}

/* sentence -> clips by longest match, or null when a part was not recorded */
function split(s,has=pack){const w=plain(s),out=[];for(let i=0;i<w.length;){let j=w.length;while(j>i&&!has.has(w.slice(i,j).join(' ')))j--;if(j==i)return null;out.push(w.slice(i,j).join(' '));i=j}return out}
function hush(){turn++;self.stopClips?.();synth?.cancel();for(const p of playing)try{p.stop()}catch{}playing=[]}
/* start one clip at a given time, trimmed and evened out as measured on record.html; returns when it ends */
const decode=async c=>c.sound??=await ac.decodeAudioData(await c.blob.arrayBuffer());
function startClip(c,at,done=null){const n=ac.createBufferSource(),g=ac.createGain(),len=Math.min(c.len??c.sound.duration,c.sound.duration);n.buffer=c.sound;g.gain.value=c.gain??1;n.connect(g).connect(ac.destination);n.onended=done;n.start(at,c.from??0,len);playing.push(n);return at+len}
/* true when the recorded voice takes the sentence */
function recorded(s){if(!pack||S.lang!='he'||!ac)return false;const parts=split(s);if(!parts)return false;const mine=turn;
 (async()=>{try{const cs=parts.map(p=>pack.get(p));for(const c of cs)await decode(c);if(mine!=turn)return;let at=ac.currentTime+.03;
  for(const c of cs)at=startClip(c,at)+.03}catch{if(mine==turn)machine(s)}})();return true}
