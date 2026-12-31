/* motion.js: add-on animations. Uses your own colours and fonts. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ease = 'cubic-bezier(.2,.7,.1,1)';
  const skip = 'dialog,[role="dialog"],[class*="modal"],form';

  const css = document.createElement('style');
  css.textContent = `
  .m-bar{position:fixed;top:0;left:0;height:3px;width:100%;background:currentColor;
    transform-origin:left;transform:scaleX(0);z-index:9999;pointer-events:none}
  .m-ticker{overflow:hidden;white-space:nowrap;padding:18px 0;
    border-block:1px solid color-mix(in srgb,currentColor 25%,transparent)}
  .m-track{display:inline-flex;animation:m-run 28s linear infinite}
  .m-track span{padding:0 28px;font-size:clamp(1.1rem,3vw,2rem)}
  .m-ticker:hover .m-track{animation-play-state:paused}
  @keyframes m-run{to{transform:translateX(-50%)}}
  .m-letter{display:inline-block;white-space:pre}
  a[aria-current="true"]{text-decoration:underline;text-underline-offset:6px}`;
  document.head.append(css);

  // 1. Scroll progress bar
  const bar = Object.assign(document.createElement('div'), { className: 'm-bar' });
  document.body.append(bar);
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', progress, { passive: true });
  progress();

  // 2. Name rises in letter by letter
  const h1 = document.querySelector('h1');
  if (h1 && !h1.children.length) {
    const text = h1.textContent.trim();
    h1.setAttribute('aria-label', text);
    h1.textContent = '';
    let i = 0;
    text.split(' ').forEach((word, w) => {
      if (w) h1.append(' ');
      const group = document.createElement('span');
      group.style.whiteSpace = 'nowrap';
      group.setAttribute('aria-hidden', 'true');
      [...word].forEach(ch => {
        const s = Object.assign(document.createElement('span'), { className: 'm-letter', textContent: ch });
        group.append(s);
        s.animate([{ opacity: 0, translate: '0 .6em' }, { opacity: 1, translate: '0 0' }],
          { duration: 700, delay: 150 + i++ * 45, easing: ease, fill: 'backwards' });
      });
      h1.append(group);
    });
  }

  // 3. Moving ticker under the first screen
  const hero = document.querySelector('#home') || h1?.closest('section, header');
  if (hero) {
    const words = ['Video editing', 'Cinematography', 'Colour grading', 'Brand films', 'Reels', 'Podcasts', 'Motion graphics'];
    const set = words.map(w => `<span>${w}</span><span>✦</span>`).join('');
    const ticker = document.createElement('div');
    ticker.className = 'm-ticker';
    ticker.setAttribute('aria-hidden', 'true');
    ticker.innerHTML = `<div class="m-track">${set}${set}</div>`;
    hero.after(ticker);
  }

  // 4. Headings wipe in, images and text slide up
  const io = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, n) => {
      const el = e.target;
      io.unobserve(el);
      const frames = el.tagName === 'H2'
        ? [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }]
        : [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }];
      el.animate(frames, { duration: 800, delay: n * 90, easing: ease, fill: 'backwards' });
    });
  }, { threshold: 0.15 });

  // 5. 3D tilt on cards
  const tilt = el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = 'transform .1s';
      el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .5s';
      el.style.transform = '';
    });
  };

  // 6. Magnetic buttons
  const magnet = el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  };

  // Runs again when your videos or cards load later
  const seen = new WeakSet();
  const once = (sel, fn) => document.querySelectorAll(sel).forEach(el => {
    if (!seen.has(el)) { seen.add(el); fn(el); }
  });
  const scan = () => {
    once('section h2, section h3, section p, section img', el => {
      if (!el.closest(skip)) io.observe(el);
    });
    if (!fine) return;
    document.querySelectorAll('#work [class*="card"], #work article, #testimonials [class*="card"]').forEach(el => {
      if (!seen.has(el) && !el.parentElement.closest('[class*="card"], article')) { seen.add(el); tilt(el); }
    });
    once('a[href="#work"], button[class*="btn"], a[class*="btn"]', el => {
      if (!el.closest('nav') && !el.closest(skip)) magnet(el);
    });
  };
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });

  // 7. Menu shows which section you are in
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll('nav a[href^="#"]').forEach(a =>
      a.setAttribute('aria-current', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('#testimonials, #work, #about, #contact').forEach(s => spy.observe(s));
})();
