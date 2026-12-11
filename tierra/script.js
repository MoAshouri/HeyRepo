const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const featuredCard = document.querySelector('.project--featured');
const featuredFrame = featuredCard?.querySelector('.project-art');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

// The default is visible, so content remains available without JavaScript or IntersectionObserver.
if (featuredCard && featuredFrame && !reducedMotion.matches && 'IntersectionObserver' in window) {
  featuredCard.classList.add('reveal-pending');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.25)) {
      featuredCard.classList.remove('reveal-pending');
      observer.disconnect();
    }
  }, { threshold: 0.25 });
  revealObserver.observe(featuredFrame);
  reducedMotion.addEventListener?.('change', (event) => {
    if (event.matches) {
      featuredCard.classList.remove('reveal-pending');
      revealObserver.disconnect();
    }
  });
}

if (featuredCard && precisePointer.matches) {
  featuredCard.classList.add('spotlight-interactive');
  featuredCard.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    const rect = featuredCard.getBoundingClientRect();
    featuredCard.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    featuredCard.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    featuredCard.classList.add('is-pointed');
  }, { passive: true });
  featuredCard.addEventListener('pointerleave', () => featuredCard.classList.remove('is-pointed'));
}
