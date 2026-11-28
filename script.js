const menu=document.querySelector('.menu');if(menu){menu.addEventListener('click',()=>{const nav=document.querySelector('.top nav');const open=nav.style.display==='flex';nav.style.display=open?'none':'flex';if(!open){nav.style.position='absolute';nav.style.top='65px';nav.style.right='5vw';nav.style.background='var(--paper)';nav.style.padding='22px';nav.style.flexDirection='column';nav.style.gap='20px';nav.style.border='1px solid var(--line)';}});}
const workCarousel=document.querySelector('.work-carousel');
const prevCarousel=document.querySelector('[data-carousel-prev]');
const nextCarousel=document.querySelector('[data-carousel-next]');
if(workCarousel&&prevCarousel&&nextCarousel){
  const moveCarousel=(direction)=>{
    const slide=workCarousel.querySelector('.carousel-slide');
    const gap=parseFloat(getComputedStyle(workCarousel).gap)||18;
    const distance=slide?slide.getBoundingClientRect().width+gap:320;
    workCarousel.scrollBy({left:direction*distance,behavior:'smooth'});
  };
  prevCarousel.addEventListener('click',()=>moveCarousel(-1));
  nextCarousel.addEventListener('click',()=>moveCarousel(1));
}
