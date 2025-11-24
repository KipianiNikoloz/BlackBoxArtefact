// Subtle cursor-responsive glow for atmospheric depth
(function () {
  const root = document.documentElement;

  function updateGlow(event) {
    const x = (event.clientX / window.innerWidth) * 100;
    const y = (event.clientY / window.innerHeight) * 100;
    root.style.setProperty('--cursor-x', `${x}%`);
    root.style.setProperty('--cursor-y', `${y}%`);
  }

  // Initialize to center and update as the user moves
  updateGlow({ clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 });
  window.addEventListener('pointermove', updateGlow, { passive: true });
})();

// Lightweight lightbox for inspecting images
(function () {
  const triggers = Array.from(document.querySelectorAll('.tile, .card'));
  const lightbox = document.querySelector('.lightbox');
  if (!lightbox || !triggers.length) return;

  const contentImg = lightbox.querySelector('img');
  const contentCaption = lightbox.querySelector('figcaption');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  function openLightbox(target) {
    const figure = target.closest('figure') || target;
    const img = figure.querySelector('img');
    const captionText = figure?.querySelector('figcaption')?.textContent?.trim() || img?.alt || '';
    if (!img) return;

    contentImg.src = img.src;
    contentImg.alt = img.alt || '';
    contentCaption.textContent = captionText;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  triggers.forEach((figure) => {
    figure.addEventListener('click', (event) => openLightbox(event.target));
    figure.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(event.target);
      }
    });

    // Make keyboard-focusable if not already
    if (!figure.hasAttribute('tabindex')) {
      figure.setAttribute('tabindex', '0');
    }
    if (!figure.hasAttribute('role')) {
      figure.setAttribute('role', 'button');
    }
  });

  closeBtn?.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
})();
