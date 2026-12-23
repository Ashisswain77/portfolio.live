const all = selector => [...document.querySelectorAll(selector)];
const one = selector => document.querySelector(selector);
const dialog = one('dialog[aria-labelledby="case-title"]');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const number = index => String(index + 1).padStart(2, '0');
const animate = () => motion.matches && window.gsap;
const cards = all('.project-card');

const projects = [
  {
    title: 'SpeechEngine',
    category: 'Text to speech',
    description: 'Turn text into audio, choose a voice and language, and replay saved passages from your library.',
    stack: 'React, Node.js, Express, Supabase and PostgreSQL',
    challenge: 'How can someone listen to a passage again without generating the audio twice?',
    learning: 'Voice and language choices shape the first listen. Private history and favorites make the next one easier.',
    live: 'https://speechengine-six.vercel.app/',
    github: 'https://github.com/Ashisswain77/Speech-Engine',
  },
  {
    title: 'SpendWise',
    category: 'Personal finance',
    description: 'Track spending, plan a monthly budget, and see how each transaction affects your savings goals.',
    stack: 'React, Express, MongoDB and Clerk',
    challenge: 'How can a person see what a single transaction means for their monthly budget and savings goals?',
    learning: 'The same ledger can show individual purchases and progress toward a goal. Clerk authentication keeps each person’s records separate.',
    live: 'https://spendwise-three-zeta.vercel.app/',
    github: 'https://github.com/Ashisswain77/spendwise',
  },
  {
    title: 'Resumind',
    category: 'AI résumé review',
    description: 'Compare your résumé with a job description and get AI feedback tailored to the role.',
    stack: 'TypeScript, React Router and Puter.js',
    challenge: 'How can applicants tell which parts of their résumé need attention for a specific job?',
    learning: 'An applicant tracking system score gives a starting point. Suggestions tied to the job description give the applicant something concrete to revise.',
    live: 'https://ai-resume-analyzer-mocha.vercel.app/',
    github: 'https://github.com/Ashisswain77/AI-Resume-Analyzer',
  },
  {
    title: 'ShadowGuard AI',
    category: 'Cloud security',
    subtitle: 'Cloud Security Risk Analysis & Remediation System',
    description: 'Find misconfigurations across AWS, Azure and Google Cloud, rank risks and review suggested fixes.',
    stack: 'React, Node.js, Express, Python and FastAPI',
    challenge: 'How can a team compare findings across three cloud providers and decide what to fix first?',
    learning: 'ShadowGuard weighs network exposure, asset sensitivity, configuration weaknesses and credential age. Pairing each score with a suggested CLI or Terraform fix helps teams act on the findings.',
    live: 'https://cloud-security-risk-analysis.vercel.app/',
    github: null,
  },
].map((project, index) => ({
  ...project,
  image: cards[index].querySelector('.project-window img'),
}));

function setProjectLinks(container, project) {
  container.querySelector('.live-site').href = project.live;
  const source = container.querySelector('.source-code');
  if (project.github) {
    source.href = project.github;
  } else {
    const note = document.createElement('span');
    note.className = 'private-repo';
    note.textContent = 'Private repository';
    source.replaceWith(note);
  }
}

function openCase(project) {
  const detail = one('#detail');
  detail.innerHTML = `
    <small>Case study</small>
    <h2 id="case-title">${project.title}</h2>
    ${project.subtitle ? `<p class="case-subtitle">${project.subtitle}</p>` : ''}
    <img alt="${project.image.alt}" src="${project.image.src}">
    <h3>Stack</h3><p>${project.stack}</p>
    <h3>Challenges</h3><p>${project.challenge}</p>
    <h3>Learnings</h3><p>${project.learning}</p>
    <div class="links">
      <a class="live-site">Live site ↗</a>
      <a class="source-code">GitHub ↗</a>
    </div>`;
  setProjectLinks(detail, project);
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

const projectsSection = one('#projects');
const deck = one('.deck');
const count = projects.length;
let active = count - 1;
let drag, deckMotion;

const canDrag = window.gsap && window.Draggable && window.InertiaPlugin;
if (canDrag) gsap.registerPlugin(Draggable, InertiaPlugin);
else one('.drag-hint').remove();

// Overlay captions in one grid cell so the links and arrows stay put during a crossfade.
const captions = projects.map((project, index) => {
  const info = one('#project-caption').content.firstElementChild.cloneNode(true);
  info.querySelector('.project-title').textContent = number(index) + ' — ' + project.title;
  info.querySelector('.project-category').textContent = project.category;
  info.querySelector('.project-link').onclick = () => openCase(project);
  info.querySelector('p').textContent = project.description;
  info.querySelector('.project-stack').textContent = '{' + project.stack.replace(' and ', ', ') + '}';
  setProjectLinks(info, project);
  one('.project-captions').append(info);
  cards[index].onclick = () => index === active ? openCase(project) : selectProject(index);
  return info;
});

function describeProject() {
  cards.forEach((card, index) => {
    const front = index === active;
    const name = number(index) + ' / ' + projects[index].title;
    card.inert = slotFor(index) === null;
    card.setAttribute('aria-label', front ? 'Open ' + name + ' case study' : 'Show ' + name);
    card.setAttribute('aria-haspopup', front ? 'dialog' : 'false');
    captions[index].inert = !front;
  });
  one('.controls span').textContent = number(active) + ' / ' + number(count - 1);
}

// Only the current project and its two immediate neighbours belong in the fan.
function slotFor(index) {
  const offset = (index - active + count) % count;
  if (offset === 0) return 0;
  if (offset === 1) return -1;
  if (offset === count - 1) return 1;
  return null;
}

function positionFor(index) {
  const slot = slotFor(index);
  const side = slot ?? 0;
  return {
    '--slot': side, '--open': slot === 0 ? 1 : 0,
    opacity: slot === null ? 0 : 1,
    x: 0, y: 0, yPercent: side ? 10 : 0,
    rotation: side * 8, rotationY: 0, scale: slot === null ? .75 : side ? .9 : 1,
  };
}

function placeDeck() {
  cards.forEach((card, index) => {
    const pose = positionFor(index);
    const front = index === active;
    card.style.zIndex = front ? 2 : 1;
    captions[index].style.opacity = front ? 1 : 0;
    if (window.gsap) gsap.set(card, pose);
    else {
      card.style.setProperty('--slot', pose['--slot']);
      card.style.setProperty('--open', pose['--open']);
      card.style.opacity = pose.opacity;
      card.style.transform = 'translateY(' + pose.yPercent + '%) rotate(' + pose.rotation + 'deg) scale(' + pose.scale + ')';
    }
  });
}

// The browser can dispatch a click after the dragged card has changed places.
let draggedCard = false;
deck.addEventListener('pointerdown', () => { draggedCard = false; }, true);
deck.addEventListener('click', event => {
  if (draggedCard && event.detail) event.stopPropagation();
}, true);

function enableCardDrag() {
  if (!canDrag) return;
  const card = cards[active];
  [drag] = Draggable.create(card, {
    type: 'x,y', edgeResistance: .65, zIndexBoost: false, minimumMovement: 5,
    cursor: 'grab', activeCursor: 'grabbing', allowEventDefault: true,
    onPress() {
      const width = card.offsetWidth;
      this.applyBounds({ minX: -width, maxX: width, minY: -width / 2, maxY: width / 2 });
    },
    onDragStart() { draggedCard = true; },
    onDrag() {
      if (motion.matches) gsap.set(card, { rotation: this.x * .05, rotationY: this.x * -.025 });
    },
    onDragEnd() {
      const vx = InertiaPlugin.getVelocity(card, 'x');
      const vy = InertiaPlugin.getVelocity(card, 'y');
      const threshold = Math.min(120, card.offsetWidth * .24);
      const flick = Math.abs(this.x) > 18 && Math.abs(vx) > 650 && this.x * vx > 0;
      const cancelled = this.pointerEvent.type.includes('cancel');
      if (!cancelled && (Math.hypot(this.x, this.y) >= threshold || flick)) {
        const direction = Math.sign(this.x || this.y);
        selectProject(active + direction, { direction, vx, vy, y: this.y });
      } else {
        gsap.to(card, { ...positionFor(active), duration: animate() ? .42 : 0, ease: 'back.out(1.4)' });
      }
    },
  });
}

function selectProject(index, toss) {
  if (drag?.isPressed) return;
  deckMotion?.progress(1);
  drag?.kill();
  const previous = active;
  const focusCard = cards.includes(document.activeElement) || captions[previous].contains(document.activeElement);
  active = (index + count) % count;
  describeProject();
  if (focusCard) cards[active].focus({ preventScroll: true });

  if (!animate()) {
    placeDeck();
    enableCardDrag();
    return;
  }

  const outgoing = cards[previous];
  deckMotion = gsap.timeline({ onComplete: enableCardDrag });
  deckMotion.to(captions[previous], { opacity: 0, duration: .16 }, 0)
    .to(captions[active], { opacity: 1, duration: .28 }, .1);

  // Carry the release velocity out past the viewport, then tuck the cover behind the new front.
  if (toss) {
    const { direction, vx, vy, y } = toss;
    const exit = direction * (innerWidth / 2 + outgoing.offsetWidth);
    deckMotion.set(outgoing, { zIndex: 3 }, 0)
      .to(outgoing, {
        inertia: {
          x: { velocity: vx, end: exit },
          y: { velocity: vy, end: y + gsap.utils.clamp(-150, 150, vy * .12) },
          duration: .32,
        },
        rotation: direction * 26, duration: .32,
      }, 0)
      .set(outgoing, { x: 0, y: 0, scale: .75, rotation: 0, '--open': 0, zIndex: 1 }, .32);
  }

  cards.forEach((card, i) => {
    const front = i === active;
    const thrown = toss && card === outgoing;
    if (!thrown) card.style.zIndex = front ? 2 : card === outgoing ? 1 : 0;
    deckMotion.to(card, {
      ...positionFor(i), duration: front ? .58 : .42, ease: front ? 'back.out(1.4)' : 'power3.out',
    }, thrown ? .32 : front && toss ? .1 : 0);
  });
}

one('.controls button:first-child').onclick = () => selectProject(active - 1);
one('.controls button:last-child').onclick = () => selectProject(active + 1);
projectsSection.onkeydown = event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  selectProject(active + (event.key === 'ArrowLeft' ? -1 : 1));
};
motion.addEventListener('change', () => {
  deckMotion?.progress(1);
  if (!drag?.isPressed) placeDeck();
});
describeProject();
placeDeck();
enableCardDrag();

// Keep touch scrolling native. Suppress the click that follows a mouse drag.
function enableRailDrag(rail) {
  let start, dragged;
  rail.onpointerdown = event => {
    if (rail.scrollWidth <= rail.clientWidth || !event.isPrimary || event.button !== 0 || event.pointerType !== 'mouse') return;
    start = event;
    dragged = false;
  };
  rail.onpointermove = event => {
    if (start?.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    if (!dragged) {
      rail.setPointerCapture(event.pointerId);
      rail.classList.add('dragging');
      dragged = true;
    }
    rail.scrollLeft -= dx;
    start = event;
  };
  rail.onpointerup = rail.onpointercancel = () => {
    rail.classList.remove('dragging');
    start = null;
  };
  rail.addEventListener('click', event => {
    if (event.detail && dragged) event.stopImmediatePropagation();
    dragged = false;
  }, true);
}

// Horizontal on wide screens, a vertical trail in the document on phones.
const timeline = one('.timeline');
const moments = all('.timeline li');
const chapterDetail = one('#chapter-detail');
const [previousChapter, nextChapter] = all('.journey-controls button');
const stacked = matchMedia('(max-width: 720px)');
const lastChapter = moments.length - 1;
let highlighted = -1;
let navigating = false;

function showProgress(index) {
  if (index === highlighted) return;
  const old = moments[highlighted];
  old?.classList.remove('in-view');
  old?.removeAttribute('aria-current');
  moments[index].classList.add('in-view');
  moments[index].setAttribute('aria-current', 'step');
  highlighted = index;
  timeline.style.setProperty('--chapter', index);
  previousChapter.setAttribute('aria-disabled', index === 0);
  nextChapter.setAttribute('aria-disabled', index === lastChapter);
}

function trackChapters() {
  if (navigating) return;
  const extent = timeline.scrollWidth - timeline.clientWidth;
  const progress = extent > 0 ? timeline.scrollLeft / extent : 0;
  showProgress(Math.round(Math.min(1, Math.max(0, progress)) * lastChapter));
}

function trackStack() {
  const bounds = timeline.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > innerHeight) return;
  // Follow the print nearest the centre, even when captions wrap.
  const centre = innerHeight / 2;
  let previous = 0;
  for (const [index, item] of moments.entries()) {
    const box = item.getBoundingClientRect();
    const middle = box.top + box.height / 2;
    if (middle >= centre) {
      showProgress(index && centre - previous < middle - centre ? index - 1 : index);
      return;
    }
    previous = middle;
  }
  showProgress(lastChapter);
}

function goToChapter(index) {
  if (!moments[index]) return;
  const behavior = motion.matches ? 'smooth' : 'instant';
  if (stacked.matches) {
    moments[index].scrollIntoView({ behavior, block: 'center' });
  } else {
    // Pick the nearest whole-card stop as the light traverses the row.
    const pitch = moments[1].offsetLeft - moments[0].offsetLeft;
    const extent = timeline.scrollWidth - timeline.clientWidth;
    const column = Math.round((index / lastChapter) * (extent / pitch));
    const left = moments[column].offsetLeft - moments[0].offsetLeft;
    showProgress(index);
    // A rounded column offset may differ from the scroll limit by one pixel.
    if (Math.abs(left - timeline.scrollLeft) <= 1) return;
    navigating = true;
    timeline.scrollTo({ left, behavior });
  }
}

function openChapter(item, index) {
  const story = chapterDetail.querySelector('.chapter-story');
  chapterDetail.querySelector('small').textContent = number(index) + ' / ' + item.querySelector('small').textContent;
  chapterDetail.querySelector('img').src = item.querySelector('img').src;
  one('#chapter-title').textContent = item.querySelector('h3').textContent;
  story.replaceChildren(item.querySelector('template').content.cloneNode(true));
  const apps = story.querySelector('[data-live-projects]');
  if (apps) {
    for (const project of projects) {
      const link = document.createElement('a');
      link.href = project.live;
      link.textContent = project.title + ' ↗';
      apps.append(link);
    }
  }
  chapterDetail.showModal();
  chapterDetail.scrollTop = 0;
  if (animate()) {
    gsap.fromTo(chapterDetail, { y: 14, opacity: 0 }, {
      y: 0, opacity: 1, duration: .27, overwrite: true, clearProps: 'opacity,transform',
    });
  }
}

moments.forEach((item, index) => {
  const heading = item.querySelector('h3');
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');
  button.textContent = heading.textContent;
  heading.replaceChildren(button);
  button.onclick = () => openChapter(item, index);
  button.onfocus = () => {
    if (button.matches(':focus-visible') && !stacked.matches) goToChapter(index);
  };
  button.onkeydown = event => {
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: lastChapter }[event.key];
    if (target == null || !moments[target]) return;
    event.preventDefault();
    moments[target].querySelector('button').focus({ preventScroll: true });
    if (stacked.matches) goToChapter(target);
  };
});
chapterDetail.onclick = event => {
  if (event.target !== chapterDetail) return;
  const rect = chapterDetail.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) chapterDetail.close();
};

one('.journey-controls').hidden = false;
showProgress(0);
previousChapter.onclick = () => goToChapter(highlighted - 1);
nextChapter.onclick = () => goToChapter(highlighted + 1);
enableRailDrag(timeline);
// A direct swipe, drag or wheel gesture takes over from the chapter buttons.
for (const event of ['pointerdown', 'wheel', 'scrollend']) {
  timeline.addEventListener(event, () => { navigating = false; }, { passive: true });
}
timeline.addEventListener('scroll', () => {
  if (!stacked.matches) trackChapters();
}, { passive: true });
new ResizeObserver(() => {
  navigating = false;
  if (stacked.matches) trackStack();
  else trackChapters();
}).observe(timeline);

// Map by anchor, so navigation remains accurate if sections move.
const links = all('nav a');
const sections = links.map(link => one(link.hash));
const indicator = one('.indicator');
function placeIndicator(link) {
  indicator.style.width = link.offsetWidth + 'px';
  indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
}
function highlight() {
  if (stacked.matches) trackStack();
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

// The footer follows Bhubaneswar's calendar, regardless of the visitor's time zone.
const bhubaneswar = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', timeZoneName: 'longOffset',
  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
});
const clock = one('#local-clock');
const calendar = one('#local-date');
let clockTimer;
function updateFooterClock() {
  clearTimeout(clockTimer);
  if (document.hidden) return;
  const now = new Date();
  const parts = Object.fromEntries(bhubaneswar.formatToParts(now).map(({ type, value }) => [type, value]));
  clock.dateTime = now.toISOString();
  clock.textContent = `${parts.hour}:${parts.minute}:${parts.second} ${parts.dayPeriod}`;
  const date = `${parts.weekday}, ${parts.month} ${parts.day}, ${parts.year} (${parts.timeZoneName})`;
  if (calendar.textContent !== date) {
    calendar.textContent = date;
    one('#year').textContent = parts.year;
  }
  clockTimer = setTimeout(updateFooterClock, 1000 - now.getMilliseconds());
}
updateFooterClock();
document.addEventListener('visibilitychange', updateFooterClock);

if (window.gsap) {
  gsap.matchMedia().add(motion.media, context => {
    context.add('reveal', target => {
      if (target.matches('.timeline li')) {
        const index = moments.indexOf(target);
        const delay = stacked.matches ? 0 : (index % 4) * .09;
        gsap.from(target, {
          y: index % 2 ? 36 : -14,
          opacity: 0,
          delay,
          duration: .85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
        gsap.delayedCall(.24 + delay * 3, () => target.classList.add('lit'));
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
    all('section h2, .bio, #off-the-clock > div, .timeline li').forEach(element => {
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      moments.forEach(item => item.classList.remove('lit'));
    };
  });
}
