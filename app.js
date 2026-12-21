const all = selector => [...document.querySelectorAll(selector)];
const one = selector => document.querySelector(selector);
const art = all('.art');
const dialog = one('dialog');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const number = index => String(index + 1).padStart(2, '0');
const animate = () => motion.matches && window.gsap;
const cards = all('.card');

// Replace the prompts and empty URLs with real case study information.
const projects = [
  {
    color: '#ff5925',
    stack: '[List the audio and interface tools]',
    challenge: '[What made timing or playback difficult?]',
    learning: '[How did testing change the controls?]',
  },
  {
    color: '#ffdf9e',
    stack: '[List the design and publishing tools]',
    challenge: '[How did you organize the collection?]',
    learning: '[What helped visitors find a specific item?]',
  },
  {
    color: '#aca7ff',
    stack: '[List the graphics and rendering tools]',
    challenge: '[What limited performance on smaller devices?]',
    learning: '[Which rendering trade-offs worked best?]',
  },
].map((project, index) => ({
  ...project,
  title: cards[index].querySelector('.name').textContent,
  live: '',
  github: '',
  image: art[index].querySelector('img'),
}));

function openCase(project) {
  const detail = one('#detail');
  detail.innerHTML = `
    <small>Case study · Placeholder</small>
    <h2 id="case-title">${project.title}</h2>
    <img alt="${project.image.alt}" src="${project.image.src}" style="background:${project.color}">
    <h3>Stack</h3><p>${project.stack}</p>
    <h3>Challenges</h3><p>${project.challenge}</p>
    <h3>Learnings</h3><p>${project.learning}</p>
    <div class="links"></div>`;
  for (const [text, url] of [
    ['Live site', project.live],
    ['GitHub', project.github],
  ]) {
    const item = document.createElement(url ? 'a' : 'span');
    if (url) item.href = url;
    item.textContent = text + (url ? ' ↗' : ' · Add URL');
    detail.querySelector('.links').append(item);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  if (animate()) {
    gsap.fromTo(
      dialog,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.28, clearProps: 'transform,opacity', overwrite: true }
    );
  }
}

let active = 0;
function show(index) {
  active = (index + projects.length) % projects.length;
  art.forEach((button, i) => {
    const position = ['front', 'right', 'left'][(i - active + art.length) % art.length];
    button.className = 'art ' + position;
    button.setAttribute(
      'aria-label',
      (active === i ? 'Open sample case study, ' : 'Show artwork, ') + projects[i].title
    );
    button.setAttribute('aria-haspopup', active === i ? 'dialog' : 'false');
  });
  one('.controls span').textContent = number(active) + ' / ' + number(art.length - 1);
}
show(0);
projects.forEach((project, index) => {
  art[index].onclick = () => (active === index ? openCase(project) : show(index));
  cards[index].onclick = () => openCase(project);
});
one('.controls button:first-child').onclick = () => show(active - 1);
one('.controls button:last-child').onclick = () => show(active + 1);
one('.carousel').onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    if (art.includes(event.target)) art[active].focus({ preventScroll: true });
  }
};

// A horizontal swipe changes the front card. Leave vertical scrolling to the browser.
const deck = one('.deck');
let start;
let pointerHandled = false;
deck.onpointerdown = event => {
  start = event.isPrimary ? event : null;
  pointerHandled = false;
};
deck.onpointercancel = () => {
  start = null;
};
deck.onpointerup = event => {
  if (event.pointerId !== start?.pointerId) return;
  const distance = event.clientX - start.clientX;
  const vertical = event.clientY - start.clientY;
  const button = start.target.closest('.art');
  if (Math.abs(distance) > Math.max(36, Math.abs(vertical))) {
    pointerHandled = true;
    show(active + (distance < 0 ? 1 : -1));
  } else if (button && event.pointerType === 'touch' && Math.hypot(distance, vertical) < 10) {
    // A quick flick can suppress the next native click. Activate a tap once on release.
    pointerHandled = true;
    button.focus({ preventScroll: true });
    button.click();
  }
  start = null;
};
deck.addEventListener(
  'click',
  event => {
    if (pointerHandled && event.detail) event.stopPropagation();
  },
  true
);

const views = all('.switcher button');
views.forEach((button, index) => {
  button.onclick = () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    views.forEach(item => item.setAttribute('aria-pressed', item === button));
    const grid = one('#projects');
    const stack = one('#stack');
    grid.hidden = index === 2;
    stack.hidden = !grid.hidden;
    grid.classList.toggle('list', index === 1);
    if (animate()) {
      gsap.fromTo(
        grid.hidden ? stack : cards,
        { opacity: 0.35, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.05,
          overwrite: true,
          clearProps: 'opacity,transform',
        }
      );
    }
  };
});

// Map by anchor, so navigation remains accurate if sections move.
const links = all('nav a');
const sections = links.map(link => one(link.hash));
const indicator = one('.indicator');
function placeIndicator(link) {
  indicator.style.width = link.offsetWidth + 'px';
  indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
}
function highlight() {
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = bottom
    ? sections.length - 1
    : sections.findLastIndex(
        section => section.getBoundingClientRect().top <= Math.max(100, innerHeight * 0.35)
      );
  const link = links[Math.max(0, index)];
  if (link.hasAttribute('aria-current')) return;
  one('nav [aria-current]').removeAttribute('aria-current');
  link.setAttribute('aria-current', 'location');
  placeIndicator(link);
}
addEventListener('scroll', highlight, { passive: true });
function refreshNavigation() {
  highlight();
  placeIndicator(one('nav [aria-current]'));
}
refreshNavigation();
one('nav').classList.add('tracking');
new ResizeObserver(refreshNavigation).observe(document.body);
addEventListener('resize', refreshNavigation);
document.fonts.ready.then(refreshNavigation);

const address = one('#address');
const copy = one('#copy');
let resetCopy;
copy.onclick = async () => {
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(address.textContent);
    copy.textContent = 'Copied ✓';
  } catch {
    window.getSelection().selectAllChildren(address);
    copy.textContent = 'Select & copy';
  }
  resetCopy = setTimeout(() => (copy.textContent = 'Copy email'), 2400);
};
one('#message').onsubmit = event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = data.get('note') + '\n\n' + data.get('sender') + '\n' + data.get('reply');
  location.href =
    'mailto:' + address.textContent + '?subject=Portfolio%20inquiry&body=' + encodeURIComponent(body);
};

one('#year').textContent = new Date().getFullYear();

// The signature stays real, selectable text. The canvas only paints the sky behind it.
function animateSignature(canvas) {
  const ctx = canvas.getContext('2d');
  const spark = one('.nova svg');
  const surname = one('.wordmark em');
  const tau = 2 * Math.PI;
  const clock = { angle: 0 };
  let width, height;
  const stars = Array.from({ length: 185 }, () => ({
    x: Math.random(), y: Math.random(), size: 0.5 + Math.random() ** 3 * 1.25,
    offset: Math.random() * tau,
  }));

  function flare(x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 5);
    halo.addColorStop(0, color);
    halo.addColorStop(0.12, color + '72');
    halo.addColorStop(0.28, color + '2a');
    halo.addColorStop(0.55, color + '0c');
    halo.addColorStop(1, color + '00');
    ctx.fillStyle = halo;
    ctx.fillRect(-size * 5, -size * 5, size * 10, size * 10);
    ctx.scale(1, 0.055);
    ctx.fillRect(-size * 5, -size * 5, size * 10, size * 10);
    ctx.scale(1, 1 / 0.055);
    ctx.fillStyle = '#fff9e6';
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.lineTo(0, -size);
      ctx.quadraticCurveTo(0, 0, size, 0);
      ctx.rotate(tau / 4);
    }
    ctx.fill();
    ctx.restore();
  }

  function comet(rx, ry, angle, size, color) {
    const x = rx * Math.cos(angle);
    const y = ry * Math.sin(angle);
    const tail = angle - 0.65;
    const light = ctx.createLinearGradient(rx * Math.cos(tail), ry * Math.sin(tail), x, y);
    light.addColorStop(0, color + '00');
    light.addColorStop(0.8, color);
    light.addColorStop(1, '#fff7dc');
    ctx.strokeStyle = light;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, tail, angle);
    ctx.stroke();
    flare(x, y, size, color);
  }

  function draw() {
    if (!width || !height) return;
    const t = clock.angle;
    const stacked = width < height * 1.5;
    const scale = Math.min(1, width / 900);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffead3';
    for (const star of stars) {
      ctx.globalAlpha = 0.34 + 0.28 * Math.sin(star.offset + t * 4);
      ctx.fillRect(star.x * width, star.y * height, star.size, star.size);
    }
    ctx.globalAlpha = 1;
    flare(width * 0.18, height * 0.17, 4 + 4 * scale + 2 * Math.sin(t * 3), '#ff773a');
    flare(width * 0.87, height * 0.84, 3 + 5 * scale + 2 * Math.cos(t * 4), '#c59eff');

    ctx.save();
    ctx.translate(width / 2, height / 2);
    const rx = width * (stacked ? 0.54 : 0.447);
    const ry = height * (stacked ? 0.30 : 0.245);
    const tilt = (stacked ? -0.54 : -0.16) + 0.035 * Math.sin(t);
    const copper = ctx.createLinearGradient(-rx, 0, rx, 0);
    copper.addColorStop(0, '#af8afb');
    copper.addColorStop(0.31, '#ff7233');
    copper.addColorStop(0.65, '#ffb375');
    copper.addColorStop(1, '#ff5520');
    ctx.strokeStyle = copper;
    ctx.lineWidth = 0.85;
    for (let i = -8; i <= 8; i++) {
      const k = i / 8;
      ctx.globalAlpha = i === 0 ? 0.85 : 0.27 - 0.19 * Math.abs(k);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * (1 + 0.032 * k), ry * (1 + 0.16 * k),
        tilt + k * (0.08 + 0.06 * Math.cos(t * 2 + k)), 0, tau);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.rotate(tilt);
    ctx.lineWidth = 1.6;
    comet(rx, ry, t - 0.98, 8 + 10 * scale, '#ff712f');
    comet(rx, ry, t + 2.42, 5 + 6 * scale, '#c892ff');
    ctx.restore();
    spark.style.transform = `rotate(${t}rad)`;
    surname.style.transform = `translateY(${1.5 * Math.sin(2 * t)}%)`;
  }

  new ResizeObserver(([{ contentRect }]) => {
    width = contentRect.width;
    height = contentRect.height;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }).observe(canvas);

  if (!window.gsap) return;
  return gsap.to(clock, {
    angle: tau, duration: 24, ease: 'none', repeat: -1, paused: true, onUpdate: draw,
  });
}

// Keep the flight path anchored to the worlds as text wraps and the layout turns vertical.
function journeyFlight() {
  const map = one('.flight-map');
  const worlds = all('.world');
  const course = one('#course');
  const ship = one('.ship');
  const flight = { progress: 0 };
  let length, scale;

  function fly() {
    const distance = length * flight.progress;
    const point = course.getPointAtLength(distance);
    const next = course.getPointAtLength(distance + 1);
    const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI;
    ship.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle}) scale(${scale})`);
  }

  function plot() {
    const [start, mid, end] = worlds.map(world => ({
      x: world.offsetLeft + world.offsetWidth / 2,
      y: world.offsetTop + world.offsetHeight * 0.54,
    }));
    const radius = worlds[0].offsetWidth / 2;
    scale = Math.min(1, radius / 104);
    // On phones the ship travels from behind the first world to behind the last.
    if (start.x === mid.x) {
      const bend = radius * 0.85;
      const down = (from, to, x) =>
        `C${x} ${from + radius}, ${x} ${to - radius}, ${start.x} ${to}`;
      course.setAttribute('d', `M${start.x} ${start.y}
        ${down(start.y, mid.y, start.x + bend)}
        ${down(mid.y, end.y, start.x - bend)}`);
    } else {
      const { x, y } = start;
      const gap = mid.x - x;
      course.setAttribute('d', `M-42 ${y - radius * 0.6}
        Q${x / 2} ${y + radius * 0.6} ${x} ${y}
        c${gap * 0.45} ${-radius * 1.12} ${gap * 0.55} ${-radius * 1.12} ${gap} 0
        s${gap * 0.64} ${radius * 0.35} ${gap} 0
        Q${end.x + x / 2} ${y - radius * 0.25} ${map.clientWidth + 48} ${y - radius}`);
    }
    length = course.getTotalLength();
    fly();
  }

  plot();
  new ResizeObserver(plot).observe(map);
  if (!window.gsap) return;
  return gsap.to(flight, {
    progress: 1, duration: 14, paused: true,
    ease: 'none', repeat: -1, onUpdate: fly,
  }).progress(0.33);
}

const journey = journeyFlight();
const signature = animateSignature(one('.orbits'));

if (window.gsap) {
  // Both ends of the page control ambient motion. Only animate a visible scene.
  const sky = gsap.timeline({ paused: true, repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
    .to('.system', { yPercent: -2.2, rotation: 1.6, duration: 8 }, 0)
    .to('.near', { xPercent: -42, yPercent: 45, duration: 8 }, 0)
    .to('.far', { xPercent: 65, yPercent: -82, duration: 8 }, 0)
    .to('.flare', { opacity: 0.25, scale: 0.6, stagger: 0.42, duration: 1.8, repeat: 2, yoyo: true }, 0);
  const scenes = new Map([
    [one('#home'), sky],
    [one('.flight-map'), journey],
    [one('.orbits'), signature],
  ]);
  const toggles = all('.motion-toggle');
  const visible = new Set();
  let enabled = motion.matches;
  function sync() {
    scenes.forEach((animation, element) => animation.paused(!enabled || !visible.has(element)));
    for (const toggle of toggles) {
      toggle.textContent = enabled ? 'Pause motion' : 'Play motion';
      toggle.classList.toggle('playing', enabled);
    }
  }
  for (const toggle of toggles) {
    toggle.hidden = false;
    toggle.onclick = () => {
      enabled = !enabled;
      sync();
    };
  }
  motion.addEventListener('change', () => {
    enabled = motion.matches;
    sync();
  });
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    sync();
  });
  scenes.forEach((animation, element) => visibility.observe(element));
  sync();

  gsap.matchMedia().add(motion.media, context => {
    gsap.from('.intro > *', { opacity: 0, y: 16, stagger: 0.065, duration: 0.55, ease: 'power2.out' });
    gsap.from('.planetarium', {
      opacity: 0, y: 24, scale: 0.94, duration: 1.2, ease: 'power3.out', clearProps: 'opacity,transform',
    });
    context.add('reveal', target => {
      if (target.matches('.preview')) {
        gsap.fromTo(
          target,
          { clipPath: 'inset(12% 46% round 60px)', filter: 'brightness(.6)' },
          {
            clipPath: 'inset(0% 0% round 18px)',
            filter: 'brightness(1)',
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'clipPath,filter',
          }
        );
      } else {
        gsap.from(target, {
          opacity: 0,
          y: 20,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        });
      }
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        context.reveal(target);
      });
    });
    all('.preview,section h2,.tools li,.portrait').forEach(element => observer.observe(element));
    const portrait = one('.portrait');
    const pupils = one('.pupils');
    portrait.onpointermove = event => {
      const rect = portrait.getBoundingClientRect();
      gsap.to(pupils, {
        x: ((event.clientX - rect.left) / rect.width) * 22 - 11,
        y: ((event.clientY - rect.top) / rect.height) * 24 - 12,
        duration: 0.24,
        overwrite: true,
      });
    };
    portrait.onpointerleave = () => gsap.to(pupils, { x: 0, y: 0, duration: 0.35, overwrite: true });
    return () => {
      observer.disconnect();
      portrait.onpointermove = portrait.onpointerleave = null;
      gsap.killTweensOf(pupils);
      gsap.set(pupils, { clearProps: 'transform' });
    };
  });
}
