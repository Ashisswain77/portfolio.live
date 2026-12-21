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
    color: '#d2f85b',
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
    one('#projects').classList.toggle('list', index === 1);
    if (animate()) {
      gsap.fromTo(
        cards,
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

// The open panel selects a print. Keep the last print when all panels are closed.
const steps = all('.sequence button');
const prints = all('.poster svg');
steps.forEach((button, index) => {
  button.onclick = () => {
    const expand = button.getAttribute('aria-expanded') !== 'true';
    steps.forEach(step => {
      const selected = expand && button === step;
      step.setAttribute('aria-expanded', selected);
      const panel = document.getElementById(step.getAttribute('aria-controls'));
      panel.hidden = !selected;
      if (selected && animate()) {
        gsap.fromTo(panel, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, overwrite: true });
      }
    });
    const next = prints[index];
    const previous = one('.poster .current');
    if (!expand || previous === next) return;
    if (window.gsap) gsap.killTweensOf(prints);
    prints.forEach(print => print.removeAttribute('style'));
    previous.classList.remove('current');
    next.classList.add('current');
    one('.poster small span').textContent = number(index);
    if (animate()) {
      previous.style.visibility = 'visible';
      gsap.fromTo(
        next,
        { clipPath: 'circle(0% at 50% 50%)' },
        {
          clipPath: 'circle(75% at 50% 50%)',
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'clipPath',
          onComplete: () => previous.style.removeProperty('visibility'),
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

const sculpture = createSculpture(one('canvas'));
const play = one('#play');
function setPlayback(playing) {
  sculpture.setPlaying(playing);
  play.textContent = playing ? 'Pause' : 'Play';
  play.classList.toggle('playing', playing);
}
play.onclick = () => setPlayback(!play.classList.contains('playing'));
setPlayback(motion.matches);
motion.addEventListener('change', () => setPlayback(false));
all('.settings input').forEach(input => {
  input.oninput = () => {
    input.labels[0].querySelector('span').textContent = input.value;
    sculpture.update({ [input.id]: input.valueAsNumber });
  };
});
const colors = all('.colors button');
colors.forEach((swatch, palette) => {
  swatch.onclick = () => {
    colors.forEach(color => color.setAttribute('aria-pressed', color === swatch));
    sculpture.update({ palette });
    if (animate())
      gsap.fromTo(swatch, { scale: 0.85 }, { scale: 1, ease: 'back.out', duration: 0.35, overwrite: true });
  };
});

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

// Let the stamp print a new footer color from its center.
const footer = one('#footer');
const stamp = one('.stamp');
const paints = ['var(--accent)', '#b5aeff', '#d2f85b'];
let paint = 0;
one('#year').textContent = new Date().getFullYear();
stamp.onclick = () => {
  footer.style.setProperty('--previous', paints[paint]);
  paint = (paint + 1) % paints.length;
  footer.style.setProperty('--paint', paints[paint]);
  if (!animate()) return;
  const bounds = footer.getBoundingClientRect();
  const seal = stamp.getBoundingClientRect();
  const x = seal.left + seal.width / 2 - bounds.left;
  const y = seal.top + seal.height / 2 - bounds.top;
  footer.style.setProperty('--origin', `${100 * x / bounds.width}% ${100 * y / bounds.height}%`);
  gsap.fromTo(footer, { '--radius': '0%' }, {
    '--radius': '150%', ease: 'power2.out', duration: 0.75, overwrite: true,
  });
};

if (window.gsap) {
  gsap.matchMedia().add(motion.media, context => {
    gsap.from('.intro > *', { opacity: 0, y: 16, stagger: 0.065, duration: 0.55, ease: 'power2.out' });
    deck.classList.add('opening');
    const fan = gsap.from(art, {
      x: 0,
      y: 18,
      rotation: -5,
      scale: 0.82,
      opacity: 0,
      duration: 0.85,
      stagger: 0.04,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      onComplete: () => deck.classList.remove('opening'),
    });
    const finish = () => fan.progress(1);
    deck.addEventListener('pointerdown', finish, { once: true });
    gsap.from('.sticker', { rotation: 85, duration: 1.2, ease: 'power3.out' });
    context.add('reveal', target => {
      if (target.matches('.signature')) {
        gsap.timeline()
          .from('.wordmark > *', { yPercent: 28, opacity: 0, stagger: 0.1, duration: 0.65, ease: 'power3.out' })
          .from('.stamp svg', { scale: 0, rotation: -65, duration: 0.56, ease: 'back.out(1.6)' }, 0.2)
          .fromTo('.swash path', { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, 0.45);
      } else if (target.matches('.preview,.poster')) {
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
    all('.preview,.poster,section h2,.tools li,.portrait,.signature').forEach(element => observer.observe(element));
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
      deck.removeEventListener('pointerdown', finish);
      deck.classList.remove('opening');
      observer.disconnect();
      portrait.onpointermove = portrait.onpointerleave = null;
      gsap.killTweensOf(pupils);
      gsap.set(pupils, { clearProps: 'transform' });
    };
  });
}
