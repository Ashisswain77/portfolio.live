(function IntroLoader() {
  const root = document.documentElement;
  if (!root.classList.contains('intro-pending')) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = document.querySelector('#home .portrait');
  if (!window.gsap || !portrait || reduced.matches || scrollY || document.activeElement !== document.body) {
    root.classList.remove('intro-pending');
    return;
  }

  const overlay = document.createElement('div');
  overlay.className = 'intro-loader';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `
    <div class="intro-panel"></div>
    <div class="intro-panel"></div>
    <div class="intro-arch">
      <svg viewBox="0 0 100 130" preserveAspectRatio="none">
        <path d="M0 130V50A50 50 0 0 1 100 50V130Z" pathLength="1"
          stroke-dasharray="1" stroke-dashoffset="1"/>
      </svg>
      <span class="intro-percent">00%</span>
      <span class="intro-label">Full-stack Developer</span>
    </div>`;
  document.body.append(overlay);

  const events = new AbortController();
  const animation = gsap.context(() => {});
  function finish() {
    events.abort();
    animation.revert();
    overlay.remove();
    root.classList.remove('intro-active', 'intro-pending', 'intro-gutter');
    try {
      sessionStorage.setItem('portfolio_intro_seen', '1');
    } catch { /* Storage may have become unavailable during playback. */ }
  }

  function reveal() {
    const arch = overlay.querySelector('.intro-arch');
    const outline = arch.querySelector('path');
    const counter = overlay.querySelector('.intro-percent');
    const label = overlay.querySelector('.intro-label');
    const panels = overlay.querySelectorAll('.intro-panel');
    const { left, top, width, height } = portrait.getBoundingClientRect();
    const stacked = document.querySelector('.intro .role').getBoundingClientRect().top >= top + height;
    const scale = .96;
    const opening = height * scale / 2 + 2;
    const progress = { percent: 0 };

    // Move the hero's own image and mask together, leaving its grid cell in place.
    gsap.set(arch, { left, top, width, height, autoRound: false });
    // Size the stroke in viewBox units so the normalized dash still follows the whole arch.
    outline.setAttribute('stroke-width', 140 / (width * scale));
    gsap.set([arch, portrait], {
      scale,
      x: (overlay.clientWidth - width) / 2 - left,
      y: (overlay.clientHeight - height) / 2 - top,
    });
    // Preserve the nav's percentage centering even if its font finishes loading mid-reveal.
    gsap.set('header nav', { xPercent: -50, x: 0 });

    gsap.timeline({ defaults: { ease: 'sine.inOut' }, onComplete: finish })
      .to(outline, { attr: { 'stroke-dashoffset': 0 }, duration: 1.6 }, 0)
      .to(progress, {
        percent: 100, duration: 1.6,
        onUpdate() {
          counter.textContent = String(Math.round(progress.percent)).padStart(2, '0') + '%';
        },
      }, 0)
      .addLabel('open')
      .to(counter, { opacity: 0, duration: .28 }, 'open')
      .to(panels, { y: i => i ? opening : -opening, duration: 1.3 }, 'open')
      .from(portrait.querySelector('.headshot'), { yPercent: 9, duration: .98, ease: 'sine.out' }, 'open+=.28')
      .from(label, { y: 4, opacity: 0, duration: .5 }, 'open+=.48')
      .addLabel('hero')
      .to(label, { opacity: 0, duration: .3 }, 'hero')
      .to(panels, { y: i => (i ? 1 : -1) * (overlay.clientHeight / 2 + 2), duration: .95, ease: 'power1.out' }, 'hero')
      .to([arch, portrait], { x: 0, y: 0, scale: 1, duration: 1.05 }, 'hero')
      .to(arch, { opacity: 0, duration: .62 }, 'hero+=.1')
      // Animate the children so the fixed mobile nav stays relative to the viewport.
      .from('header > *', { opacity: 0, y: -5, duration: .75 }, 'hero+=.3')
      // In the single-column layout the portrait needs to clear the role's position first.
      .from('.intro .role, .intro .byline', {
        opacity: 0, y: 8, duration: .76, stagger: .09,
      }, stacked ? 'hero+=.71' : 'hero+=.37')
      .from('#title > span', { opacity: 0, yPercent: 12, duration: .9, stagger: .08 }, 'hero+=.62');
  }

  try {
    // Only reserve scrollbar space if the browser was using it before the lock.
    if (innerWidth > root.clientWidth) root.classList.add('intro-gutter');
    root.classList.add('intro-active');
    animation.add(reveal);
    root.classList.remove('intro-pending');
    // Let keyboard users skip immediately and discard stale measurements on resize.
    for (const type of ['keydown', 'focusin', 'resize', 'pagehide', 'hashchange']) {
      window.addEventListener(type, finish, { signal: events.signal });
    }
    reduced.addEventListener('change', finish, { signal: events.signal });
    overlay.addEventListener('click', finish, { signal: events.signal });
  } catch (error) {
    finish();
    throw error;
  }
})();
