const galleryLinks = Array.from(document.querySelectorAll('[data-gallery] a'));
const lightbox = document.querySelector('.lightbox');
const largePhoto = lightbox.querySelector('[data-large-photo]');
const caption = lightbox.querySelector('figcaption');
const counter = lightbox.querySelector('[data-counter]');
let currentPhoto = 0;
let openingLink;

function showPhoto(index) {
  currentPhoto = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[currentPhoto];
  largePhoto.src = link.href;
  caption.textContent = link.querySelector('img').alt;
  counter.textContent = `${currentPhoto + 1} de ${galleryLinks.length}`;
}

if (typeof lightbox.showModal === 'function') {
  galleryLinks.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      openingLink = link;
      showPhoto(index);
      lightbox.showModal();
    });
  });

  lightbox.querySelector('[data-close]').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('[data-prev]').addEventListener('click', () => showPhoto(currentPhoto - 1));
  lightbox.querySelector('[data-next]').addEventListener('click', () => showPhoto(currentPhoto + 1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  });
  lightbox.addEventListener('close', () => openingLink?.focus());
}
