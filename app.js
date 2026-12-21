const all = selector => [...document.querySelectorAll(selector)];
const one = selector => document.querySelector(selector);
const art = all('.art');
const dialog = one('dialog[aria-labelledby="case-title"]');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const number = index => String(index + 1).padStart(2, '0');
const animate = () => motion.matches && window.gsap;
const cards = all('.card');

const projects = [
  {
    stack: 'React, Node.js, Express, Supabase and PostgreSQL',
    challenge: 'How can someone listen to a passage again without generating the audio twice?',
    learning: 'Voice and language choices shape the first listen. Private history and favorites make the next one easier.',
    live: 'https://speechengine-six.vercel.app/',
    github: 'https://github.com/Ashisswain77/Speech-Engine',
  },
  {
    stack: 'React, Express, MongoDB and Clerk',
    challenge: 'How can a person see what a single transaction means for their monthly budget and savings goals?',
    learning: 'The same ledger can show individual purchases and progress toward a goal. Clerk authentication keeps each person’s records separate.',
    live: 'https://spendwise-three-zeta.vercel.app/',
    github: 'https://github.com/Ashisswain77/spendwise',
  },
  {
    stack: 'TypeScript, React Router and Puter.js',
    challenge: 'How can applicants tell which parts of their résumé need attention for a specific job?',
    learning: 'An applicant tracking system score gives a starting point. Suggestions tied to the job description give the applicant something concrete to revise.',
    live: 'https://ai-resume-analyzer-mocha.vercel.app/',
    github: 'https://github.com/Ashisswain77/AI-Resume-Analyzer',
  },
].map((project, index) => ({
  ...project,
  title: cards[index].querySelector('.name').textContent,
  image: art[index].querySelector('img'),
}));

function openCase(project) {
  const detail = one('#detail');
  detail.innerHTML = `
    <small>Case study</small>
    <h2 id="case-title">${project.title}</h2>
    <img alt="${project.image.alt}" src="${project.image.src}">
    <h3>Stack</h3><p>${project.stack}</p>
    <h3>Challenges</h3><p>${project.challenge}</p>
    <h3>Learnings</h3><p>${project.learning}</p>
    <div class="links"></div>`;
  for (const [text, url] of [
    ['Live site', project.live],
    ['GitHub', project.github],
  ]) {
    const item = document.createElement('a');
    item.href = url;
    item.textContent = text + ' ↗';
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
      (active === i ? 'Open case study, ' : 'Show artwork, ') + projects[i].title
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

// Follow the most recent moment to reach the upper third of the viewport.
const moments = all('.timeline li');
const counter = one('.journey-index');
const timeline = one('.timeline');
counter.lastElementChild.textContent = number(moments.length - 1);
counter.hidden = false;
let highlighted = -1;
function highlightMoment() {
  const line = Math.min(innerHeight * 0.3, 240);
  const bounds = timeline.getBoundingClientRect();
  if (highlighted !== -1 && (bounds.bottom < 0 || bounds.top > innerHeight)) return;
  const index = Math.max(0, moments.findLastIndex(item => item.getBoundingClientRect().top <= line));
  if (highlighted === index) return;
  moments[highlighted]?.classList.remove('in-view');
  moments[index].classList.add('in-view');
  highlighted = index;
  counter.firstElementChild.textContent = number(index);
  counter.style.setProperty('--progress', (index + 1) / moments.length);
}

// Map by anchor, so navigation remains accurate if sections move.
const links = all('nav a');
const sections = links.map(link => one(link.hash));
const indicator = one('.indicator');
function placeIndicator(link) {
  indicator.style.width = link.offsetWidth + 'px';
  indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
}
function highlight() {
  highlightMoment();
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

if (window.gsap) {
  gsap.matchMedia().add(motion.media, context => {
    const entrance = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'opacity,transform' } });
    entrance
      .from('.headshot', { opacity: 0, y: 10, duration: 0.65 })
      .from('#title span', { yPercent: 8, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.08)
      .from('.role, .byline', { opacity: 0, duration: 0.45 }, 0.2);
    context.add('reveal', target => {
      if (target.matches('.preview')) {
        gsap.fromTo(
          target,
          { clipPath: 'inset(0% 0% 20%)' },
          {
            clipPath: 'inset(0% 0% 0%)',
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'clipPath',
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
    all('.preview, section h2, .bio, #off-the-clock > div, .timeline li').forEach(element => {
      observer.observe(element);
    });
    return () => observer.disconnect();
  });
}
