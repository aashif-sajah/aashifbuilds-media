/** One open step at a time. The black bar slides to it and the picture beside it rolls to match. */
export function layoutSteps(root: HTMLElement) {
  const steps = [...root.querySelectorAll<HTMLButtonElement>('.step')];
  const i = steps.findIndex((s) => s.getAttribute('aria-expanded') === 'true');
  const bar = root.querySelector<HTMLElement>('.bar')!;
  const body = steps[i].nextElementSibling as HTMLElement;
  bar.style.height = `${steps[i].offsetHeight + body.offsetHeight - 8}px`;
  bar.style.transform = `translateY(${steps[i].offsetTop}px)`;
  const reel = root.parentElement!.querySelector<HTMLElement>('[data-reel]');
  if (reel) reel.style.transform = `translateY(${(-100 * i) / steps.length}%)`;
}
export function initSteps() {
  document.querySelectorAll<HTMLElement>('[data-steps]').forEach((root) => {
    const steps = [...root.querySelectorAll<HTMLButtonElement>('.step')];
    const open = (s: HTMLButtonElement) => {
      if (s.getAttribute('aria-expanded') === 'true') return;
      steps.forEach((x) => x.setAttribute('aria-expanded', String(x === s)));
      layoutSteps(root);
    };
    steps.forEach((s) => {
      s.addEventListener('click', () => open(s));
    });
    new ResizeObserver(() => { if (root.offsetHeight) layoutSteps(root); }).observe(root);
  });
}
