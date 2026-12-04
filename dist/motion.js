(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 701px) and (pointer: fine)');
  const seen = new WeakSet();
  const active = new Set();
  let observer, mutations, frame = 0, heroVisible = false;
  const hero = document.querySelector('.hero');
  const photo = hero.querySelector('img');
  const easing = 'cubic-bezier(.2,.75,.25,1)';
  function play(element, keyframes, options = {}) {
    if (reduced.matches || !element.animate) return;
    const animation = element.animate(keyframes, { duration: 720, easing, fill: 'backwards', ...options });
    active.add(animation);
    animation.finished.then(() => active.delete(animation), () => active.delete(animation));
  }
  function reveal(element) {
    if (reduced.matches || seen.has(element)) return;
    seen.add(element);
    const siblings = [...element.parentElement.children];
    const stagger = element.matches('article,.service-card,#gallery > *') ? Math.min(siblings.indexOf(element) % 3, 2) * 85 : 0;
    if (element.matches('h2,.intro,.final-copy')) {
      play(element, [{ opacity: .25, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 850, delay: stagger });
    } else if (element.matches('.final-portrait,.experience > video')) {
      play(element, [{ opacity: .45, transform: 'scale(.97)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 1000 });
    } else {
      play(element, [{ opacity: .3, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }], { delay: stagger });
    }
  }
  function observe(elements) {
    elements.forEach(element => { if (!seen.has(element)) observer.observe(element); });
  }
  function galleryEntrance() {
    if (!reduced.matches && observer) observe([...document.querySelector('#gallery').children]);
  }
  function drift() {
    frame = 0;
    if (reduced.matches || !desktop.matches || !heroVisible) { photo.style.removeProperty('--hero-drift'); return; }
    const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / hero.offsetHeight));
    photo.style.setProperty('--hero-drift', `${(progress * 20).toFixed(2)}px`);
  }
  function scroll() { if (!frame && heroVisible && !reduced.matches && desktop.matches) frame = requestAnimationFrame(drift); }
  const heroObserver = new IntersectionObserver(entries => {
    heroVisible = entries[0].isIntersecting;
    if (heroVisible) scroll();
  });
  heroObserver.observe(hero);
  function setup() {
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      observer.unobserve(entry.target);
    }), { threshold: .12, rootMargin: '0px 0px -20px 0px' });
    observe([...document.querySelectorAll('.styles > h2,.style-grid article,.experience > div,.experience > video,.services > .intro,.service-card,.notes,.results > h2,.filters,.videos > h2,.video-grid article,.final-portrait,.final-copy,.final-banner,footer')]);
    galleryEntrance();
    mutations = new MutationObserver(galleryEntrance);
    mutations.observe(document.querySelector('#gallery'), { childList: true });
    [...document.querySelector('.hero-copy').children].forEach((element, index) => {
      play(element, [{ opacity: 0, transform: 'translateY(15px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 900, delay: 80 + index * 85 });
    });
    play(photo, [{ opacity: .4 }, { opacity: 1 }], { duration: 1300 });
    const note = document.querySelector('.hero-note');
    if (note) play(note, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { delay: 500, duration: 900 });
  }
  function preferenceChanged() {
    observer?.disconnect(); mutations?.disconnect();
    active.forEach(animation => animation.cancel()); active.clear();
    cancelAnimationFrame(frame); frame = 0; photo.style.removeProperty('--hero-drift');
    if (!reduced.matches) setup();
  }
  reduced.addEventListener('change', preferenceChanged);
  desktop.addEventListener('change', drift);
  window.addEventListener('scroll', scroll, { passive: true });
  setup();
})();
