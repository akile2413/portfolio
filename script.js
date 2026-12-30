const $=s=>document.querySelectorAll(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});
$('.reveal').forEach(e=>seen.observe(e));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});
$('section[id]').forEach(s=>spy.observe(s));
addEventListener('scroll',()=>bar.style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight)})`);
$('.zoom').forEach(img=>{
  img.tabIndex=0;
  const open=()=>{show(img);box.showModal()};
  img.onclick=open;img.onkeydown=e=>e.key==='Enter'&&open();
  if(still)return;
  img.onpointermove=e=>{const r=img.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;img.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`};
  img.onpointerleave=()=>img.style.transform='';
});
let cur=0;const all=[...$('.zoom')];
function show(el){cur=all.indexOf(el);big.src=el.src;big.alt=cap.textContent=el.alt}
const step=n=>show(all[(cur+n+all.length)%all.length]);
prev.onclick=()=>step(-1);next.onclick=()=>step(1);
box.onclick=e=>{if(e.target===box||e.target===big)box.close()};
box.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
if(!still)addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$('.float').forEach(f=>f.style.translate=`${x*f.dataset.d}px ${y*f.dataset.d}px`)});

const TO='lianabengoza231@gmail.com';
const enc=encodeURIComponent;
function compose(){
  const t=document.querySelector('.topics .on').textContent;
  const su=enc(`Portfolio inquiry: ${t}`);
  const body=enc(`Hi Lian,\n\nI saw your portfolio and would like to ask about: ${t}.\n\nMy concern:\n${msg.value}\n\nThank you,\n`);
  const m=`mailto:${TO}?subject=${su}&body=${body}`;
  mail.href=m;$('a.mail').forEach(a=>a.href=m);
  gmail.href=`https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${su}&body=${body}`;
}
msg.oninput=compose;
$('.filters button').forEach(b=>b.onclick=()=>{
  b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  if(b.dataset.f)$('.cert').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.by!==b.dataset.f);else compose();
});
compose();
copy.onclick=async()=>{try{await navigator.clipboard.writeText(TO);copy.textContent='Copied ♡'}catch{copy.textContent=TO}};
up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>up.classList.toggle('show',scrollY>600));

function spark(x,y,dx,dy){
  const s=document.createElement('i');s.className='spark';
  s.textContent=['♡','✦','✿','♥'][Math.random()*4|0];
  s.style.cssText=`left:${x}px;top:${y}px;--x:${dx}px;--y:${dy}px;color:hsl(${270+Math.random()*60} 85% 70%)`;
  (box.open?box:document.body).append(s);setTimeout(()=>s.remove(),900);
}
if(!still){
  let last=0;
  const halo=document.createElement('div');halo.id='halo';document.body.append(halo);
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    halo.style.opacity=1;halo.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
    halo.classList.toggle('big',!!e.target.closest('a,button,.zoom'));
    if(e.timeStamp-last>60){last=e.timeStamp;spark(e.clientX,e.clientY,Math.random()*30-15,30)}
  });
  addEventListener('click',e=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;spark(e.clientX,e.clientY,Math.cos(a)*55,Math.sin(a)*55)}});
}
