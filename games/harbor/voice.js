/* Recorded Hebrew speech. A sentence is split into the longest phrases that have a clip: voice/he/<number>.mp3 */
const PHRASES=(()=>{const n=TEXT.he.num,m=['שני','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה'],L=GAMES.find(g=>g.id=='letters'),N=GAMES.find(g=>g.id=='numbers');
 const lang=S.lang;S.lang='he';const names=L.keys().map(L.name),meets=L.keys().map(L.hello),gives=N.keys().map(k=>N.text().give[k]);S.lang=lang;
 return[...new Set([...n.slice(1),...names,...WORDS.map(w=>w[0]).filter(Boolean),...meets,...gives,...m,'שתי',
 'זאת הספרה','זה המספר עשר','איפה','געו בכולן','מציירים','כותבים','איפה מתחבאת','יש כבר','זה מספיק','עוד לא מספיק. ממשיכים','כמה יש בצלחת?','באיזו צלחת יש',
 'גזר אחד למרק','עגבנייה אחת למרק','פטרייה אחת למרק','בצל אחד למרק','תפוח אדמה אחד למרק','גזרים למרק','עגבניות למרק','פטריות למרק','בצלים למרק','תפוחי אדמה למרק',
 'מה מתחיל באות','איזו אות חסרה?','מה האות הראשונה של',
 'לקפוץ פעם אחת ולספור בקול','לקפוץ פעמיים ולספור בקול','לקפוץ','פעמים ולספור בקול','למצוא בבית כפית אחת ולסדר בשורה','למצוא בבית','כפיות ולסדר בשורה','לבנות מגדל','קובייה אחת','קוביות',
 'למצוא בבית משהו שמתחיל באות','לצייר','גדולה באוויר עם כל היד','לכתוב','באצבע על קמח או חול',
 ...TEXT.he.effort,...TEXT.he.kept])]})();
const plain=s=>s.replace(/[.,?!:]/g,' ').trim().split(/\s+/);
const CLIP=new Map(PHRASES.map((p,i)=>[plain(p).join(' '),i+1]));
/* sentence -> clip numbers, or null when a part has no clip */
function split(s){const w=plain(s),out=[];for(let i=0;i<w.length;){let j=w.length;while(j>i&&!CLIP.has(w.slice(i,j).join(' ')))j--;if(j==i)return null;out.push(CLIP.get(w.slice(i,j).join(' ')));i=j}return out}
