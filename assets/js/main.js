const toggle=document.querySelector('[data-nav-toggle]');
const nav=document.querySelector('[data-nav]');

if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
  });
  nav.addEventListener('click',event=>{
    if(event.target.closest('a')){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
    }
  });
}

document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

const galleryImages=[...document.querySelectorAll('.gallery-grid img')];
if(galleryImages.length){
  const dialog=document.createElement('dialog');
  dialog.className='lightbox';
  dialog.innerHTML='<button type="button" class="lightbox-close" aria-label="Bezárás">×</button><button type="button" class="lightbox-prev" aria-label="Előző kép">‹</button><img alt=""><button type="button" class="lightbox-next" aria-label="Következő kép">›</button>';
  document.body.appendChild(dialog);

  const dialogImage=dialog.querySelector('img');
  let activeIndex=0;

  function showImage(index){
    activeIndex=(index+galleryImages.length)%galleryImages.length;
    dialogImage.src=galleryImages[activeIndex].currentSrc||galleryImages[activeIndex].src;
    dialogImage.alt=galleryImages[activeIndex].alt;
  }

  galleryImages.forEach((image,index)=>{
    image.tabIndex=0;
    image.setAttribute('role','button');
    image.setAttribute('aria-label',`${image.alt} – nagyítva megnyitása`);
    const open=()=>{showImage(index);dialog.showModal();};
    image.addEventListener('click',open);
    image.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' ')open();});
  });

  dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click',()=>showImage(activeIndex-1));
  dialog.querySelector('.lightbox-next').addEventListener('click',()=>showImage(activeIndex+1));
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft')showImage(activeIndex-1);
    if(event.key==='ArrowRight')showImage(activeIndex+1);
  });
}