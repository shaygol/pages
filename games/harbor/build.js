/* Construction activities: the child builds an answer, tries it out, and sees what the build does.
   test() runs the try and returns true when it is exact. help(2) points at the gap, help(3) breaks the problem down */
function construct(k,skill,go_,{test,help,idle}){return new Promise(done=>{let tries=0,helped=false,quiet=0;const st=construct;st.busy=false;
 tap(go_,async()=>{if(st.busy)return;st.busy=true;pop();tries++;const ok=await test();if(ok){clearInterval(hintT);score(k,skill,tries==1&&!helped);if(tries>1)$('cap').textContent=t().kept[0];done();return}
  hm();if(tries==2)await help(2);if(tries>=3){soft=3;await help(3)}last=Date.now();st.busy=false});
 hint(()=>{if(st.busy)return null;if(!quiet++){speak(line);return null}helped=true;return idle()})})}
const pads=(w,h)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="transparent"/>`;
/* lay items in centred rows: widths -> positions */
function rows(ws,max,gap){const out=[];let row=[],sum=0;const flush=()=>{let x=-(sum-gap)/2;for(const w of row){out.push([x+w/2,lines]);x+=w+gap}row=[];sum=0;lines++};let lines=0;for(const w of ws){if(sum+w>max&&row.length)flush();row.push(w);sum+=w+gap}flush();return{at:out,lines}}
