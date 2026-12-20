const header = document.querySelector(".site-header");
const links = [...header.querySelectorAll("nav a")];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
let currentLink;
let framePending = false;

function updateHeader() {
  framePending = false;
  const scrolled = window.scrollY > 20;
  header.classList.toggle("is-scrolled", scrolled);

  // Keep the marker below the fixed header on short viewports.
  const marker = Math.max(window.innerHeight * 0.4, header.offsetHeight + 8);
  let nextLink;
  if (scrolled) {
    for (const [index, section] of sections.entries()) {
      if (section.getBoundingClientRect().top <= marker) nextLink = links[index];
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      nextLink = links.at(-1);
    }
  }

  if (nextLink === currentLink) return;
  currentLink?.removeAttribute("aria-current");
  nextLink?.setAttribute("aria-current", "location");
  currentLink = nextLink;
}

function scheduleUpdate() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(updateHeader);
}

window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
updateHeader();

const pill = header.querySelector(".pill");
const label = pill.textContent.trim();
const animatedLabel = document.createElement("span");
animatedLabel.className = "pill-text";
animatedLabel.setAttribute("aria-hidden", "true");
Array.from(label).forEach((character, index) => {
  const letter = document.createElement("span");
  letter.className = "pill-letter";
  letter.style.setProperty("--letter", index);
  letter.textContent = character === " " ? "\u00a0" : character;
  animatedLabel.append(letter);
});
pill.setAttribute("aria-label", label);
pill.replaceChildren(animatedLabel);

;(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const viewer=$('#viewer')
let group=[],index=0
function show(diff){
 index=(index+diff+group.length)%group.length
 const pic=group[index].cloneNode()
 pic.loading='eager'
 $('#image').replaceChildren(pic)
 $('#image').scrollTop=0
 $('#idx').textContent=(index+1)+' / '+group.length
 if(!viewer.open)viewer.showModal()
}
function openGallery(imgs,i){group=imgs;index=i;show(0)}
all('.job, #htr-design').forEach(job=>{
 const images=[...job.querySelectorAll('.zoom img:not([aria-hidden])')]
 images.forEach((im,i)=>{im.closest(".zoom").onclick=()=>openGallery(images,i)})
})
function openArtwork(images,i){
 viewer.classList.add('art-view')
 openGallery(images,i)
}
const campaigns=all('.banner-set img')
campaigns.forEach((im,i)=>im.closest('button').onclick=()=>openArtwork(campaigns,i))
let entry=null
const cards=all('.card-series button')
cards.forEach(button=>{
 button.onclick=()=>{
   entry=button
   openArtwork([button.querySelector('img'),...button.querySelector('template').content.querySelectorAll('img')],0)
 }
})
function fromLink(){
 const button=cards.find(btn=>'#'+btn.id===location.hash)
 if(button){
  $('#content-styles').scrollIntoView({behavior:'instant'})
  button.focus({preventScroll:true})
  button.click()
 }
}
viewer.addEventListener('close',()=>{
 viewer.classList.remove('art-view')
 if(entry&&location.hash==='#'+entry.id)history.replaceState(null,'','#content-styles')
 entry=null
})
let start
viewer.addEventListener('touchstart',e=>{
 start=e.touches.length===1?e.touches[0]:null
},{passive:true})
viewer.addEventListener('touchend',e=>{
 if(!start||!viewer.classList.contains('art-view'))return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)show(dx<0?1:-1)
 start=null
},{passive:true})
window.addEventListener('hashchange',fromLink)
if(location.hash.startsWith('#cards-'))requestAnimationFrame(fromLink)

$('#close').onclick=()=>viewer.close()
$('#prev').onclick=()=>show(-1)
$('#next').onclick=()=>show(1)
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
document.addEventListener('keydown',e=>{
 
 if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(e.key==='ArrowRight'?1:-1)
})
$('#clip').onclick=async e=>{
 const btn=e.currentTarget,mail=$('.reach a')
 try{await navigator.clipboard.writeText(mail.getAttribute('href').slice(7));btn.textContent='복사 완료'}
 catch{const range=document.createRange();range.selectNodeContents(mail.firstChild);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);btn.textContent='주소 선택됨'}
 setTimeout(()=>btn.textContent='주소 복사',2000)
}

})()
;(()=>{
 const demo=document.querySelector('.press-demo')
 const view=demo.querySelector('.press-view'), play=demo.querySelector('.press-play')
 const all=q=>[...demo.querySelectorAll(q)]
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const topics=all('[data-pick]'), controls=all('[data-phase-pick]')
 const stories=all('.press-story')
 let active=0,phase=0,visible=false,paused=reduce.matches,clock
 function paint(){
  const key=topics[active].dataset.pick
  topics.forEach((b,i)=>b.setAttribute('aria-pressed',active===i))
  stories.forEach((el,i)=>{el.hidden=i!==active})
  controls.forEach((b,i)=>b.setAttribute('aria-pressed',phase===i))
  demo.querySelector('.press-mobile-note').textContent=controls[phase].querySelector('span>span').textContent
  view.dataset.subject=key
  view.dataset.phase=phase
  view.querySelector('.current-phase').textContent=(phase+1)+'  /  '+controls.length
  play.classList.toggle('paused',paused)
  play.setAttribute('aria-label',paused?'자동 재생 시작':'자동 재생 멈추기')
  play.title=play.getAttribute('aria-label')
  run()
 }
 function run(){
  clearTimeout(clock)
  if(visible&&!document.hidden&&!paused)clock=setTimeout(()=>{
   phase++
   if(phase===controls.length){phase=0;active=(active+1)%topics.length}
   paint()
  },3800)
 }
 topics.forEach((b,i)=>b.onclick=()=>{active=i;paint()})
 controls.forEach((b,i)=>b.onclick=()=>{paused=true;phase=i;paint()})
 play.onclick=()=>{paused=!paused;paint()}
 document.addEventListener('visibilitychange',run)
 reduce.addEventListener('change',()=>{paused=reduce.matches;paint()})
 paint()
 new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.48;run()},{threshold:[0,.48]}).observe(view)
})()

;(()=>{
 const field=document.querySelector('#offer')
 const won=n=>n.toLocaleString('ko-KR')+'원'
 // November demo figures from the Lume profit ledger. Match its net merchandise coupon calculation.
 const merch=64467500,sales=66294500,profit=27903041
 function update(){
   const rate=Number(field.value),cost=Math.round(merch*rate/100),result=profit-cost
   document.querySelector('#offer-val').value=rate+'%'
   field.setAttribute('aria-valuetext',rate+'%')
   document.querySelector('#lume-cost').textContent=won(cost)
   document.querySelector('#lume-profit').textContent=won(result)
   document.querySelector('#lume-margin').textContent=(result/(sales-cost)*100).toFixed(1)+'%'
   field.closest('.calculator').classList.toggle('loss',result<0)
 }
 field.oninput=update
 update()
})()
