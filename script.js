document.title=W.couple+' | বিয়ের আমন্ত্রণ';

/* ---------- your two-picture animations: [seconds per loop] ---------- */
const pair=(n,t)=>()=>`<div class="duo" style="--t:${t}s">${[1,2].map(i=>`<img src="assets/${n}-${i}.webp" alt="${i<2?'বর ও কনে':''}">`).join('')}</div>`;
const scenes={peek:pair('peek',2.4),run:pair('run',.8),wave:pair('watch',1.6),story:pair('sit',3),haldi:pair('haldi',1.6),mehendi:pair('mehendi',1.6),akd:pair('akd',2),reception:pair('reception',.8),boubhat:pair('boubhat',1),post:pair('post',1.6),rickshaw:pair('rickshaw',.7)};

/* ---------- page ---------- */
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const bn=n=>String(n).padStart(2,'0').replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const cal=(n,t,v)=>{const z=h=>new Date(new Date(t+':00+06:00').getTime()+h*36e5).toISOString().replace(/[-:]|\.\d+/g,'');
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&'+new URLSearchParams({text:`${n}: ${W.couple}`,dates:`${z(0)}/${z(3)}`,location:v})};
// each event may have its own venue and map link (7th and 8th items); otherwise the main ones are used
$('#events').innerHTML=W.events.map(([n,iso,d,t,s,line,ev,el])=>{const v=ev||W.venue, m=el||(ev?maps(ev):W.mapLink||maps(W.mapQuery));
  return `<div class="event">${s?`<div data-scene="${s}"></div>`:''}<h3>${n}</h3><p>${line}</p><p><b>${d}<br>${t}</b><br>${v}</p><a href="${m}" target="_blank" rel="noopener">ম্যাপে দেখুন</a> <a href="${cal(n,iso,v)}" target="_blank" rel="noopener">ক্যালেন্ডারে রাখুন</a></div>`}).join('');
$$('[data-k]').forEach(e=>e.textContent=W[e.dataset.k]);
$$('[data-scene]').forEach(e=>e.innerHTML=scenes[e.dataset.scene]());
const threads={heart:'M0 70C60 90 110 80 150 62C90 25 120-5 150 25C180-5 210 25 150 62C190 80 240 50 300 55',pulse:'M0 45H100l12-25 15 50 14-60 14 48 10-13H300',knot:'M0 55C90 25 140 70 165 40S130 5 135 40S210 65 300 35'};
$$('[data-thread]').forEach(e=>e.innerHTML=`<svg viewBox="0 0 300 90" width="100%"><path pathLength="1" d="${threads[e.dataset.thread]}"/></svg>`);
$('#tel').textContent=W.phone; $('#tel').href='tel:'+W.phone;

function tick(){
  const s=Math.max(0,Math.floor((new Date(W.date)-Date.now())/1000));
  $('#count').innerHTML=[[s/86400,'দিন'],[s/3600%24,'ঘণ্টা'],[s/60%60,'মিনিট'],[s%60,'সেকেন্ড']].map(([v,l])=>`<div><b>${bn(Math.floor(v))}</b>${l}</div>`).join('');
}
tick(); setInterval(tick,1000);

function sparkle(n){for(let i=0;i<n;i++){const e=document.createElement('i');e.textContent=['✦','✿','❀'][i%3];
  e.style.cssText=`left:${Math.random()*95}%;animation-duration:${7+Math.random()*8}s;animation-delay:${-Math.random()*10}s;opacity:.6`;$('#fx').append(e)}}
sparkle(10);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let opened=false;
$('#env').onclick=async()=>{ // open flap, slide card, zoom into it, show the site
  if(opened)return; opened=true;
  audio.play().catch(()=>{}); // music starts on the guest's first tap
  $('#env').classList.add('open'); sparkle(10); $('#hint').style.visibility='hidden';
  await wait(2500); $('#env').classList.add('zoom');
  await wait(900); enter();
};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.1});
function enter(){$('#gate').classList.add('gone');document.body.classList.remove('locked');scrollTo(0,0);
  $$('section,[data-thread]').forEach(e=>io.observe(e));setTimeout(()=>$('#gate').hidden=true,900)}
$('#rsvp').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  location.href=`mailto:${W.email}?subject=${encodeURIComponent('RSVP: '+f.get('n'))}&body=${encodeURIComponent(`নাম: ${f.get('n')}\nউত্তর: ${f.get('a')}\nঅতিথি: ${f.get('g')}\nবার্তা: ${f.get('m')}`)}`};

/* ---------- music player ---------- */
const audio=$('#audio'), player=$('#player'), M=W.music; ;
audio.src=M.file; $('#song').textContent=M.title; $('#artist').textContent=M.artist; $('#film').textContent=M.film;
const expand=()=>player.classList.add('open-p');
$('#play').onclick=()=>{
  if(!player.classList.contains('open-p')) return expand(); // small button: first tap only opens the player
  if(audio.paused) audio.play().catch(()=>{$('#song').textContent='গান পাওয়া যায়নি'}); else audio.pause();
};
$('#mute').onclick=()=>player.classList.remove('open-p'); // second tap on the same spot shrinks it; music keeps playing
audio.onplay=()=>{player.classList.add('playing'); $('#play').ariaLabel='গান থামান'};
audio.onpause=()=>{player.classList.remove('playing'); $('#play').ariaLabel='গান চালান'};
