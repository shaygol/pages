/* Recorded Hebrew speech. PHRASES is everything a voice pack needs; the recorder page lists the same phrases */
const PHRASES=(()=>{const n=TEXT.he.num,m=['שני','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה'],L=GAMES.find(g=>g.id=='letters'),N=GAMES.find(g=>g.id=='numbers');
 const lang=S.lang;S.lang='he';const names=L.keys().map(L.name),meets=L.keys().map(L.hello),gives=N.keys().map(k=>N.text().give[k]);S.lang=lang;
 return[...new Set([...n.slice(1),...names,...WORDS.map(w=>w[0]).filter(Boolean),...meets,...gives,...m,'שתי',
 'זאת הספרה','זה המספר עשר','איפה','געו בכולן','מציירים','כותבים','איפה מתחבאת','יש כבר','זה מספיק','עוד לא מספיק. ממשיכים','כמה יש בצלחת?','באיזו צלחת יש',
 'גזר אחד למרק','עגבנייה אחת למרק','פטרייה אחת למרק','בצל אחד למרק','תפוח אדמה אחד למרק','גזרים למרק','עגבניות למרק','פטריות למרק','בצלים למרק','תפוחי אדמה למרק',
 'מה מתחיל באות','איזו אות חסרה?','מה האות הראשונה של',
 'לקפוץ פעם אחת ולספור בקול','לקפוץ פעמיים ולספור בקול','לקפוץ','פעמים ולספור בקול','למצוא בבית כפית אחת ולסדר בשורה','למצוא בבית','כפיות ולסדר בשורה','לבנות מגדל','קובייה אחת','קוביות',
 'למצוא בבית משהו שמתחיל באות','לצייר','גדולה באוויר עם כל היד','לכתוב','באצבע על קמח או חול',
 ...TEXT.he.effort,...TEXT.he.kept])]})();
const plain=s=>s.replace(/[.,?!:]/g,' ').trim().split(/\s+/),norm=s=>plain(s).join(' ');

/* a pack is a zip of clips with pack.json: phrase -> {file, from, len, gain}. It may be locked with a password */
let pack=null,playing=[],turn=0;
const packStore=fn=>new Promise(k=>{try{const o=indexedDB.open('harbor-pack',1);o.onupgradeneeded=()=>o.result.createObjectStore('packs');o.onerror=()=>k(null);o.onsuccess=()=>{const q=fn(o.result.transaction('packs','readwrite').objectStore('packs'));q.onsuccess=()=>k(q.result);q.onerror=()=>k(null)}}catch{k(null)}});
async function unzip(buf){const v=new DataView(buf),u=new Uint8Array(buf),out={};let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw Error('zip');
 for(let n=v.getUint16(e+10,true),p=v.getUint32(e+16,true);n--;){const how=v.getUint16(p+10,true),size=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),at=v.getUint32(p+42,true),name=new TextDecoder().decode(u.subarray(p+46,p+46+nl)),d=at+30+v.getUint16(at+26,true)+v.getUint16(at+28,true);let b=u.slice(d,d+size);
  if(how==8)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());out[name.split('/').pop()]=b;p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return out}
async function readPack(buf){const f=await unzip(buf),list=JSON.parse(new TextDecoder().decode(f['pack.json'])),m=new Map();for(const[text,c]of Object.entries(list))if(f[c.file])m.set(norm(text),{...c,data:f[c.file].buffer});if(!m.size)throw Error('empty');return m}
/* locked file: "HVP1", 16 bytes of salt, 12 of iv, then the zip in AES-GCM */
const isLocked=buf=>new TextDecoder().decode(buf.slice(0,4))=='HVP1';
async function unlock(buf,pass){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass.normalize('NFC').trim()),'PBKDF2',false,['deriveKey']),key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:buf.slice(4,20),iterations:600000},k,{name:'AES-GCM',length:256},false,['decrypt']);return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(20,32)},key,buf.slice(32))}
async function usePack(buf,from){pack=await readPack(buf);await packStore(s=>s.put(buf,'pack'));S.voice=from;save()}
async function loadPack(){if(!S.voice)return;const buf=await packStore(s=>s.get('pack'));try{pack=await readPack(buf)}catch{S.voice='';save()}}

/* sentence -> clips by longest match, or null when a part was not recorded */
function split(s,has=pack){const w=plain(s),out=[];for(let i=0;i<w.length;){let j=w.length;while(j>i&&!has.has(w.slice(i,j).join(' ')))j--;if(j==i)return null;out.push(w.slice(i,j).join(' '));i=j}return out}
function hush(){turn++;synth?.cancel();for(const p of playing)try{p.stop()}catch{}playing=[]}
/* true when the recorded voice takes the sentence */
function recorded(s){if(!pack||S.lang!='he'||!ac)return false;const parts=split(s);if(!parts)return false;const mine=turn;
 (async()=>{try{const cs=parts.map(p=>pack.get(p));for(const c of cs)c.sound??=await ac.decodeAudioData(c.data.slice(0));if(mine!=turn)return;let at=ac.currentTime+.03;
  for(const c of cs){const n=ac.createBufferSource(),g=ac.createGain(),len=Math.min(c.len??c.sound.duration,c.sound.duration);n.buffer=c.sound;g.gain.value=c.gain??1;n.connect(g).connect(ac.destination);n.start(at,c.from??0,len);playing.push(n);at+=len+.03}}catch{if(mine==turn)machine(s)}})();return true}
