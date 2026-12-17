(() => {
  const strip = document.querySelector('.opening-photos');
  const nav = document.querySelector('.topnav');

  // Fade as the photos approach the sticky navigation, without moving the text.
  function update() {
    const { top, height } = strip.getBoundingClientRect();
    const distance = top - nav.offsetHeight;
    const visibility = Math.min(1, Math.max(0, (distance / height + 0.75) / 2));
    strip.style.setProperty('--visibility', visibility);
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', update);
  new ResizeObserver(update).observe(strip.parentElement);
  update();
})();
