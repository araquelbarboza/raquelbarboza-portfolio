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


/* Abrir cada trabalho em uma janela sobreposta */
const projectModal=document.querySelector('#project-modal');
if(projectModal){
  const modalTitle=projectModal.querySelector('#modal-title');
  const modalCategory=projectModal.querySelector('.project-modal-category');
  const modalMedia=projectModal.querySelector('.project-modal-media');
  const closeProjectModal=()=>{
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden','true');
    document.body.classList.remove('modal-open');
    modalMedia.replaceChildren();
  };
  document.querySelectorAll('.work-grid .project').forEach(project=>{
    project.addEventListener('click',()=>{
      const title=project.querySelector('h3')?.textContent?.trim()||'';
      const category=project.querySelector('.project-meta p')?.textContent?.trim()||'';
      const media=project.querySelector('.project-image img, .project-image iframe');
      modalTitle.textContent=title;
      modalCategory.textContent=category;
      modalMedia.replaceChildren();
      if(media) modalMedia.appendChild(media.cloneNode(true));
      projectModal.classList.add('is-open');
      projectModal.setAttribute('aria-hidden','false');
      document.body.classList.add('modal-open');
      projectModal.querySelector('.project-modal-close').focus();
    });
  });
  projectModal.querySelectorAll('[data-modal-close]').forEach(el=>el.addEventListener('click',closeProjectModal));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&projectModal.classList.contains('is-open'))closeProjectModal();});
}


/* Miniaturas em carrossel na página de Trabalhos */
const selectedTrack=document.querySelector('#selected-work-track');
if(selectedTrack){
  document.querySelectorAll('.work-grid .project').forEach(project=>{
    const slide=document.createElement('button');
    slide.type='button';
    slide.className='selected-work-slide';
    const source=project.querySelector('.project-image img, .project-image iframe');
    const thumb=document.createElement('img');
    if(source?.tagName==='IMG'){
      thumb.src=source.getAttribute('src');
      thumb.alt=source.getAttribute('alt')||project.querySelector('h3')?.textContent||'';
    }else if(source?.tagName==='IFRAME'){
      const match=source.src.match(/youtube(?:-nocookie)?\.com\/embed\/([^?&/]+)/);
      if(match) thumb.src='https://i.ytimg.com/vi/'+match[1]+'/hqdefault.jpg';
      thumb.alt='Vídeo: '+(project.querySelector('h3')?.textContent||'');
    }
    const caption=document.createElement('span');
    caption.textContent=project.querySelector('h3')?.textContent?.trim()||'';
    slide.append(thumb,caption);
    slide.addEventListener('click',()=>project.click());
    selectedTrack.appendChild(slide);
  });

  /* Avanço automático do carrossel de Trabalhos */
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && selectedTrack.children.length > 1) {
    let autoplayPaused = false;
    const pauseAutoplay = () => { autoplayPaused = true; };
    const resumeAutoplay = () => { autoplayPaused = false; };
    selectedTrack.addEventListener('mouseenter', pauseAutoplay);
    selectedTrack.addEventListener('mouseleave', resumeAutoplay);
    selectedTrack.addEventListener('focusin', pauseAutoplay);
    selectedTrack.addEventListener('focusout', resumeAutoplay);
    document.addEventListener('visibilitychange', () => {
      autoplayPaused = document.hidden;
    });
    window.setInterval(() => {
      if (autoplayPaused || document.hidden) return;
      const firstSlide = selectedTrack.querySelector('.selected-work-slide');
      if (!firstSlide) return;
      const gap = parseFloat(getComputedStyle(selectedTrack).gap) || 14;
      const step = firstSlide.getBoundingClientRect().width + gap;
      const atEnd = selectedTrack.scrollLeft + selectedTrack.clientWidth >= selectedTrack.scrollWidth - 8;
      selectedTrack.scrollTo({
        left: atEnd ? 0 : selectedTrack.scrollLeft + step,
        behavior: 'smooth'
      });
    }, 3500);
  }
}
