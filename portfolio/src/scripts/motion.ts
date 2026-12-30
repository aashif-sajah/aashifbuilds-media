/** Two scroll moments only: the closing line fills in, and the day adds up line by line.
    The page is complete without this file, and nothing runs when reduced motion is on. */
const fill = document.querySelector<HTMLElement>('[data-fill]');
const day = document.querySelector<HTMLElement>('[data-day]');
if (fill && day && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const load = async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
    gsap.registerPlugin(ScrollTrigger);
    const text = fill.textContent!;
    const words = text.split(' ').map((w) => { const s = document.createElement('span'); s.textContent = w; return s; });
    fill.replaceChildren(...words.flatMap((w) => [w, document.createTextNode(' ')]));
    gsap.fromTo(words, { color: '#767676' }, { color: '#111111', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: fill, start: 'top 82%', end: 'top 38%', scrub: 0.5 } });
    // only hide lines that are still below the screen, so nothing blinks out
    if (day.getBoundingClientRect().top > innerHeight * 0.9)
      gsap.from(day.children, { opacity: 0, y: 14, duration: 0.5, stagger: 0.35, ease: 'power2.out', scrollTrigger: { trigger: day, start: 'top 78%', once: true } });
  };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '900px' });
  io.observe(day);
}
