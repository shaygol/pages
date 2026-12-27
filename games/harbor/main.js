/* harbor screen, game menus, settings and navigation: #letters is a menu, #letters-3 its third stop */
const wide=()=>innerWidth>=innerHeight;
function hub(){$('hname').textContent=t().title;$('cards').innerHTML=GAMES.map(g=>`<button data-to="${g.id}" style="background:${g.color}"><b>${g.text().name}</b><i>${g.cover()}</i></button>`).join('');document.title=t().title}
function menu(){const p=!wide(),[c,r]=G.grid(p),m=$('river');$('ttl').textContent=document.title=G.text().name;$('menu').className='view'+(G.sky?' sky':'');m.dir=G.sky&&S.lang=='he'?'rtl':'ltr';m.style.setProperty('--cols',c);m.style.setProperty('--rows',r);
 const d=doneList();m.innerHTML=G.keys().map((k,i)=>`<button data-to="${G.id}-${i+1}" aria-label="${G.label(k)}">${G.tile(k,d.includes(k))}</button>`).join('')}
function stop(){run++;offs.forEach(f=>f());offs=[];clearInterval(hintT);hush();cur=null;stage.innerHTML=''}
async function sail(k,step=0){stop();tally=0;const r=run;size();for(let i=step;i<G.acts.length;i++){cur={k,step:i};await G.acts[i](k);if(r!=run)return}}
function route(){stop();const[id,i]=location.hash.slice(1).split('-');G=GAMES.find(g=>g.id==id)||null;const k=G&&i?G.keys()[i-1]:null;
 $('hub').hidden=!!G;$('menu').hidden=!G||k!=null;$('play').hidden=k==null;if(!G)hub();else if(k==null)menu();else sail(k)}
const to=(h,swap)=>swap?location.replace('#'+h):location.hash=h;
document.addEventListener('click',e=>{const b=e.target.closest('[data-to]');if(b){audio();to(b.dataset.to)}});
$('up').onclick=()=>to('home',1);$('back').onclick=()=>to(G.id,1);$('say').onclick=()=>speak(line);$('again').onclick=()=>sail(cur.k);$('next').onclick=()=>to(`${G.id}-${at(after(cur.k))+1}`,1);
addEventListener('hashchange',route);

function labels(){const q=t(),d=document.documentElement;d.lang=S.lang;d.dir=S.lang=='he'?'rtl':'ltr';$('st').textContent=q.set;for(const b of document.querySelectorAll('.gear'))b.ariaLabel=q.set;$('up').ariaLabel=$('back').ariaLabel=q.back;for(const k of['say','again','next'])$(k).ariaLabel=q[k];
 for(const k of['snd','vce']){$(k).textContent=q[k]+': '+(S[k]?q.on:q.off);$(k).ariaPressed=S[k]}for(const k of['he','en'])$(k).ariaPressed=S.lang==k;$('inst').textContent=q.inst;$('wipe').textContent=q.wipe;$('shut').textContent=q.shut;$('vn').textContent=q.noVoice;$('vn').hidden=!!voice()||(S.lang=='he'&&!!pack);voices_()}
const redo=()=>{save();labels();if(!cur)G?menu():hub()};let from;
for(const b of document.querySelectorAll('.gear'))b.onclick=()=>{from=b;labels();$('set').hidden=false;$('shut').focus()};
$('shut').onclick=()=>{$('set').hidden=true;from?.focus()};$('set').onclick=e=>{if(e.target==$('set'))$('shut').click()};
for(const k of['he','en'])$(k).onclick=()=>{S.lang=k;redo()};for(const k of['snd','vce'])$(k).onclick=()=>{S[k]=!S[k];hush();redo()};$('wipe').onclick=()=>{S.done={};S.level={};S.review={};redo()};
addEventListener('keydown',e=>{if(e.key!='Escape')return;if(!$('set').hidden)$('shut').click();else if(cur)$('back').click();else if(G)$('up').click()});
addEventListener('resize',()=>{if(!cur){if(G)menu();return}const w=stage.clientWidth,h=stage.clientHeight;if(h>w!=tall||Math.abs(w/h/(W/H)-1)>.25)sail(cur.k,cur.step)});

let installer;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;$('inst').hidden=false});addEventListener('appinstalled',()=>$('inst').hidden=true);
$('inst').onclick=()=>{installer?.prompt();installer=null;$('inst').hidden=true};
try{navigator.serviceWorker?.register('sw.js').catch(()=>{})}catch{}
/* which Hebrew voice: the device, the locked family pack that ships with the site, or a pack from a file */
const FAMILY='voice/family.voice';let waiting=null,offered=null;
function voices_(){const q=t();$('vt').textContent=q.who;for(const[k,v]of[['vdev',''],['vfam','family'],['vfile','file']]){$(k).textContent=q[{vdev:'device',vfam:'family',vfile:'file'}[k]];$(k).ariaPressed=S.voice==v}$('pw').ariaLabel=$('pw').placeholder=q.pass;$('pgo').textContent=q.open;$('vrec').textContent=q.mine;$('lock').hidden=!waiting;$('vs').textContent=pack?q.ready(pack.size):'';
 if(offered==null){offered=false;fetch(FAMILY,{method:'HEAD'}).then(r=>{offered=r.ok;$('vfam').hidden=!r.ok}).catch(()=>{})}$('vfam').hidden=!offered&&S.voice!='family'}
async function take(buf,from){if(isLocked(buf)){waiting={buf,from};voices_();$('pw').focus();return}try{await usePack(buf,from);waiting=null;voices_();$('vn').hidden=true;speak('איזו אות חסרה?')}catch{$('vs').textContent=t().bad}}
$('vdev').onclick=()=>{hush();pack=waiting=null;S.voice='';save();packStore(s=>s.delete('pack'));labels()};
$('vfam').onclick=async()=>{if(S.voice=='family')return;try{const r=await fetch(FAMILY);if(!r.ok)throw 0;await take(await r.arrayBuffer(),'family')}catch{$('vs').textContent=t().bad}};
$('vfile').onclick=()=>$('vf').click();$('vf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)await take(await f.arrayBuffer(),'file')};
$('set').querySelector('form').onsubmit=async e=>{e.preventDefault();if(!waiting)return;const w=waiting;$('vs').textContent=t().busy;let buf;try{buf=await unlock(w.buf,$('pw').value)}catch{$('vs').textContent=t().wrong;return}$('pw').value='';await take(buf,w.from)};
labels();route();loadPack().then(()=>labels());
