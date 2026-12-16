'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=$('#menu'),nav=$('#nav'),viewer=$('#viewer')
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
 menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
const sections=all('nav a').map(a=>[a,$(a.hash)])
function mark(){
 const current=sections.filter(([a,s])=>s.getBoundingClientRect().top<=innerHeight*.32).at(-1)
 for (const [a] of sections)if(current?.[0]===a&&$('#contact').getBoundingClientRect().top>innerHeight*.5)a.setAttribute('aria-current','location')
 else a.removeAttribute('aria-current')
}
addEventListener('scroll',mark,{passive:true});mark()
const prints=all('.print')
function swap(){
 for (const link of prints)link.dataset.place=link.dataset.place==='front'?'back':'front'
 $('#current').textContent=prints[1].dataset.place==='front'?'01 / 02　LEGO® Ideas':'02 / 02　TAMBURINS'
}
all('[data-swap]').forEach(btn=>btn.onclick=swap)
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
all('.job').forEach(job=>{
 const images=[...job.querySelectorAll('.zoom img')]
 images.forEach((im,i)=>{im.parentNode.onclick=()=>openGallery(images,i)})
})
$('#covers').onclick=()=>openGallery(all('.social img'),0)
$('#close').onclick=()=>viewer.close()
$('#prev').onclick=()=>show(-1)
$('#next').onclick=()=>show(1)
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggle(false)
 if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(e.key==='ArrowRight'?1:-1)
})
$('#clip').onclick=async e=>{
 const btn=e.currentTarget,mail=$('.reach a')
 try{await navigator.clipboard.writeText(mail.getAttribute('href').slice(7));btn.textContent='복사 완료'}
 catch{const range=document.createRange();range.selectNodeContents(mail.firstChild);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);btn.textContent='주소 선택됨'}
 setTimeout(()=>btn.textContent='주소 복사',2000)
}
