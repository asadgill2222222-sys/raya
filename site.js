const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
toggle.addEventListener('click', () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded','true');
  menu.querySelector('.close').focus();
});
menu.querySelector('.close').addEventListener('click',()=>menu.close());
menu.addEventListener('click',event=>{
  if(event.target===menu && event.clientY>menu.getBoundingClientRect().bottom) menu.close();
});
menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus()});
menu.addEventListener('keydown',event=>{
  if(event.key!=='Tab') return;
  const items=menu.querySelectorAll('a,button');
  const edge=event.shiftKey?items[0]:items[items.length-1];
  if(document.activeElement===edge){
    event.preventDefault(); (event.shiftKey?items[items.length-1]:items[0]).focus();
  }
});
const floatLink=document.querySelector('.float');
const primary=document.querySelector('.closing .primary');
const hero=document.querySelector('.hero');
const ribbons=[...document.querySelectorAll('.weave')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let scheduled=false;
function paintScroll(){
  scheduled=false;
  document.body.classList.toggle('scrolled',scrollY>24);
  if(floatLink){
    const contact=primary.getBoundingClientRect();
    const hidden=hero.getBoundingClientRect().bottom>0 || (contact.top<innerHeight && contact.bottom>0);
    floatLink.hidden=hidden;
    floatLink.inert=hidden;
  }
  for(const ribbon of ribbons){
    const bounds=ribbon.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(innerHeight*.86-bounds.top)/(bounds.height+innerHeight*.25)));
    for(const path of ribbon.children){
      path.style.strokeDasharray='1';
      path.style.strokeDashoffset=reduced.matches?'0':String(1-progress);
    }
  }
}
function queuePaint(){
  if(!scheduled){scheduled=true;requestAnimationFrame(paintScroll)}
}
addEventListener('scroll',queuePaint,{passive:true});
addEventListener('resize',queuePaint);
reduced.addEventListener('change',queuePaint);
paintScroll();
const row=document.querySelector('.carousel');
if(row){
  const [prev,next]=document.querySelectorAll('.car-controls button');
  const update=()=>{
    prev.disabled=row.scrollLeft<2;
    next.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-2;
  };
  [prev,next].forEach((button,index)=>button.addEventListener('click',()=>{
    const step=row.children[1].offsetLeft-row.children[0].offsetLeft;
    row.scrollBy({left:(index?1:-1)*step,behavior:reduced.matches?'instant':'smooth'});
  }));
  row.addEventListener('scroll',update,{passive:true});
  new ResizeObserver(update).observe(row);
  update();
}
