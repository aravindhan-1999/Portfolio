const HEADER_HEIGHT = 80;

/**
 * Smooth-scrolls to a section below the fixed header. If images load on the way
 * and move the page, it corrects the position once scrolling has stopped.
 */
export const scrollToSection = (sectionId: string) => {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const offset = () => target.getBoundingClientRect().top - HEADER_HEIGHT;

  window.scrollTo({ top: window.scrollY + offset(), behavior: reducedMotion ? 'instant' : 'smooth' });

  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  events.forEach((name) => window.addEventListener(name, cancel, { passive: true, once: true }));
  const cleanUp = () => events.forEach((name) => window.removeEventListener(name, cancel));

  let lastY = -1;
  let stillFor = 0;
  let checks = 0;
  const settle = () => {
    if (cancelled || checks > 40) return cleanUp();
    checks += 1;
    stillFor = Math.abs(window.scrollY - lastY) < 1 ? stillFor + 1 : 0;
    lastY = window.scrollY;
    if (stillFor < 3) {
      window.setTimeout(settle, 100);
      return;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (Math.abs(offset()) > 4 && !(atBottom && offset() > 0) && window.scrollY + offset() > 0) {
      window.scrollTo({ top: window.scrollY + offset(), behavior: 'instant' });
    }
    cleanUp();
  };
  window.setTimeout(settle, 300);
};
