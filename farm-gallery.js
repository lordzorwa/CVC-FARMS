const gallery=document.getElementById('farmGallery');
const lightbox=document.getElementById('galleryLightbox');
if(gallery&&lightbox){
  const image=lightbox.querySelector('img');
  const caption=lightbox.querySelector('p');
  function close(){lightbox.classList.remove('open');document.body.classList.remove('lock')}
  gallery.addEventListener('click',event=>{
    const tile=event.target.closest('.gallery-tile');
    if(!tile)return;
    image.src=tile.dataset.image;
    image.alt=tile.dataset.alt||'';
    caption.textContent=tile.querySelector('span')?.textContent||'';
    lightbox.classList.add('open');
    document.body.classList.add('lock');
    lightbox.querySelector('.lightbox-close').focus();
  });
  lightbox.addEventListener('click',event=>{if(event.target===lightbox||event.target.closest('.lightbox-close'))close()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')close()});
}
