/* harbor screen, game menus, settings and navigation: #letters is a menu, #letters-3 its third stop */
const wide=()=>innerWidth>=innerHeight;
const beast=id=>PROFILES.find(p=>p[0]==id)||PROFILES[0],beastName=id=>S.names?.[id]||WORDS[beast(id)[2]][S.lang=='he'?0:1];
const face=id=>`<svg viewBox="-60 -58 120 116">${WORDS[beast(id)[2]][2]()}</svg>`;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let naming='';
function rename(id){naming=id;$('nf').firstChild.textContent=t().nameIt;$('nin').value=S.names?.[id]||'';$('nin').placeholder=WORDS[beast(id)[2]][S.lang=='he'?0:1];$('nok').textContent=t().nameOk;$('nm').hidden=false;$('nin').focus()}
$('nf').onsubmit=e=>{e.preventDefault();const v=$('nin').value.trim().slice(0,16);S.names??={};if(v)S.names[naming]=v;else delete S.names[naming];save();$('nm').hidden=true;who();faces();labels()};
$('nm').onclick=e=>{if(e.target==$('nm'))$('nm').hidden=true};
function who(){$('wname').textContent=document.title=t().whoPlays;$('kids').innerHTML=PROFILES.map(([id,c])=>`<button data-kid="${id}" aria-label="${beastName(id)}" style="background:${c}">${face(id)}${S.names?.[id]?`<b class="nm">${esc(S.names[id])}</b>`:''}<span class="ed" role="button" tabindex="0" data-edit="${id}" aria-label="${t().nameIt}"><svg viewBox="0 0 32 32"><path d="M6 26l1-6L21 6l5 5L12 25zM18 9l5 5"/></svg></span></button>`).join('')}
function faces(){for(const b of document.querySelectorAll('.kid')){b.innerHTML=face(S.active);b.style.background=beast(S.active)[1];b.ariaLabel=t().whoPlays}}
function hub(){faces();$('cards').style.setProperty(wide()?'--cols':'--rows',GAMES.length);$('cards').style.setProperty(wide()?'--rows':'--cols',1);$('hname').textContent=t().title;$('cards').innerHTML=GAMES.map(g=>`<button data-to="${g.id}" style="background:${g.color}"><b>${g.text().name}</b><i>${g.cover()}</i></button>`).join('');document.title=t().title}
function menu(){faces();const p=!wide(),[c,r]=G.grid(p),m=$('river');$('ttl').textContent=document.title=G.text().name;$('menu').className='view'+(G.sky||G.calm?' sky':'');$('menu').style.background=G.calm||'';m.dir=G.sky&&S.lang=='he'?'rtl':'ltr';m.style.setProperty('--cols',c);m.style.setProperty('--rows',r);
 const d=doneList();m.innerHTML=G.keys().map((k,i)=>`<button data-to="${G.id}-${i+1}" aria-label="${G.label(k)}">${G.tile(k,d.includes(k))}</button>`).join('')}
function stop(){run++;offs.forEach(f=>f());offs=[];clearInterval(hintT);hush();cur=null;stage.innerHTML=''}
async function sail(k,step=0){stop();tally=0;const r=run;size();for(let i=step;i<G.acts.length;i++){cur={k,step:i};await G.acts[i](k);if(r!=run)return}}
function route(){stop();const[id,i]=location.hash.slice(1).split('-');G=GAMES.find(g=>g.id==id)||null;const k=G&&(i||G.solo)?G.keys()[(i||1)-1]:null,ask=!G&&(id!='home'||!S.active);
 $('who').hidden=!ask;$('hub').hidden=!!G||ask;$('menu').hidden=!G||k!=null;$('play').hidden=k==null;if(ask)who();else if(!G)hub();else if(k==null)menu();else sail(k)}
const to=(h,swap)=>swap?location.replace('#'+h):location.hash=h;
document.addEventListener('click',e=>{const ed=e.target.closest('[data-edit]');if(ed){e.stopPropagation();rename(ed.dataset.edit);return}const kid=e.target.closest('[data-kid]');if(kid){audio();S.active=kid.dataset.kid;soft=0;prof();save();location.hash=='#home'?route():to('home');speak(beastName(S.active));return}const b=e.target.closest('[data-to]');if(b){audio();to(b.dataset.to)}});
$('up').onclick=()=>to('home',1);$('back').onclick=()=>to(G.solo?'home':G.id,1);$('say').onclick=()=>speak(line);$('again').onclick=()=>sail(cur.k);$('next').onclick=()=>to(`${G.id}-${at(after(cur.k))+1}`,1);
addEventListener('hashchange',route);

function labels(){const q=t(),d=document.documentElement;d.lang=S.lang;d.dir=S.lang=='he'?'rtl':'ltr';$('st').textContent=q.set;for(const b of document.querySelectorAll('.gear'))b.ariaLabel=q.set;$('up').ariaLabel=$('back').ariaLabel=q.back;for(const k of['say','again','next'])$(k).ariaLabel=q[k];
 for(const k of['snd','vce']){$(k).textContent=q[k]+': '+(S[k]?q.on:q.off);$(k).ariaPressed=S[k]}for(const k of['he','en'])$(k).ariaPressed=S.lang==k;$('inst').textContent=q.inst;$('wipe').textContent=q.wipe(beastName(S.active));$('wipe').hidden=!S.active;$('shut').textContent=q.shut;$('vn').textContent=q.noVoice;$('vn').hidden=!!voice()||(S.lang=='he'&&!!pack);voices_();self.wordsLabels?.();self.sayLabels?.()}
const redo=()=>{save();labels();if(!cur){if(G)menu();else{who();S.active&&hub()}}};let from;
for(const b of document.querySelectorAll('.gear'))b.onclick=()=>{from=b;labels();$('set').hidden=false;$('shut').focus({preventScroll:true});$('set').firstElementChild.scrollTop=0};
$('shut').onclick=()=>{$('set').hidden=true;from?.focus()};$('set').onclick=e=>{if(e.target==$('set'))$('shut').click()};
for(const k of['he','en'])$(k).onclick=()=>{S.lang=k;redo()};for(const k of['snd','vce'])$(k).onclick=()=>{S[k]=!S[k];hush();redo()};
/* a child's taps must not clear the stars: touch holds for 3 seconds, a keyboard confirms twice */
let asked=0,holding=0;const reset=()=>{asked=0;S.profiles[S.active]={done:{},level:{},review:{}};redo()},letGo=()=>{if(holding){clearTimeout(holding);holding=0;labels()}};
$('wipe').onpointerdown=()=>{letGo();$('wipe').textContent=t().holding;holding=setTimeout(()=>{holding=0;reset()},3000)};
for(const e of['pointerup','pointerleave','pointercancel'])$('wipe').addEventListener(e,letGo);$('wipe').oncontextmenu=e=>e.preventDefault();
$('wipe').onclick=e=>{if(e.detail)return;if(Date.now()-asked>4000){asked=Date.now();$('wipe').textContent=t().sure;return}reset()};

addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.dataset?.edit){e.preventDefault();rename(e.target.dataset.edit);return}if(e.key=='Escape'&&!$('nm').hidden){$('nm').hidden=true;return}if(e.key!='Escape')return;if(!$('set').hidden)$('shut').click();else if(cur)$('back').click();else if(G)$('up').click()});
addEventListener('resize',()=>{if(!cur){if(G)menu();else if(S.active)hub();return}const w=stage.clientWidth,h=stage.clientHeight;if(h>w!=tall||Math.abs(w/h/(W/H)-1)>.25)sail(cur.k,cur.step)});

let installer;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;$('inst').hidden=false});addEventListener('appinstalled',()=>$('inst').hidden=true);
$('inst').onclick=()=>{installer?.prompt();installer=null;$('inst').hidden=true};
try{navigator.serviceWorker?.register('sw.js').catch(()=>{})}catch{}
/* which voice: Hebrew from the device, Russian from the game, or what was recorded here */
function voices_(){const q=t();$('vt').textContent=q.who;$('vdev').textContent=q.device;$('vown').textContent=q.own(clipsHere,PHRASES.length);$('vown').hidden=!clipsHere;$('vdev').ariaPressed=!pack;$('vown').ariaPressed=!!pack;$('vrec').textContent=clipsHere?q.more:q.mine;
 $('rt').textContent=q.whoRu;$('rgame').textContent=q.built;$('rown').textContent=q.own(ruHere,TOPICS.flatMap(c=>c.items).length);$('rown').hidden=!ruHere;$('rgame').ariaPressed=!ruPack;$('rown').ariaPressed=!!ruPack;$('rrec').textContent=ruHere?q.more:q.mine}
const useVoice=async v=>{hush();S.voice=v;save();await loadPack();labels();speak(t().effort[0])};
const useRu=async v=>{hush();S.ruVoice=v;save();await loadPack();labels();if(S.vce)sayClips(TOPICS[0].items.find(i=>ruPack?.has(norm(i.ru)))||TOPICS[0].items[0],['ru'])};
$('rgame').onclick=()=>useRu('game');$('rown').onclick=()=>useRu('');
$('vdev').onclick=()=>useVoice('device');$('vown').onclick=()=>useVoice('');
addEventListener('pageshow',e=>e.persisted&&loadPack().then(labels));
/* a lesson left in the middle starts again at the same stage */
const sailFrom=sail;sail=(k,step)=>sailFrom(k,step??prof().step?.[G.key()+':'+k]);
labels();route();loadPack().then(labels);
