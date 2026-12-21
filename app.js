const all = selector => [...document.querySelectorAll(selector)];
const one = selector => document.querySelector(selector);
const art = all('.art');
const dialog = one('dialog');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const number = index => String(index + 1).padStart(2, '0');

// Replace the prompts and empty URLs with real case study information.
const projects = [
  { theme: 'Sound', color: '#ff5925', stack: '[List the audio and interface tools]',
    challenge: '[What made timing or playback difficult?]', learning: '[How did testing change the controls?]' },
  { theme: 'Botanical', color: '#d2f85b', stack: '[List the design and publishing tools]',
    challenge: '[How did you organize the collection?]', learning: '[What helped visitors find a specific item?]' },
  { theme: 'Spatial', color: '#aca7ff', stack: '[List the graphics and rendering tools]',
    challenge: '[What limited performance on smaller devices?]', learning: '[Which rendering trade-offs worked best?]' }
].map((project, index) => ({
  ...project, title: 'Sample project ' + number(index),
  live: '', github: '', image: art[index].querySelector('img')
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
  for (const [text, url] of [['Live site', project.live], ['GitHub', project.github]]) {
    const item = document.createElement(url ? 'a' : 'span');
    if (url) item.href = url;
    item.textContent = text + (url ? ' ↗' : ' · Add URL');
    detail.querySelector('.links').append(item);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}

let active = 0;
function show(index) {
  active = (index + projects.length) % projects.length;
  art.forEach((button, i) => {
    const position = ['front', 'right', 'left'][(i - active + art.length) % art.length];
    button.className = 'art ' + position;
    button.setAttribute('aria-label', (active === i ? 'Open ' : 'Show ') + projects[i].title);
  });
  one('.controls span').textContent = number(active) + ' / 03';
}
projects.forEach((project, index) => {
  art[index].onclick = () => active === index ? openCase(project) : show(index);
  const card = document.createElement('button');
  card.className = 'card';
  card.innerHTML = `<span class="preview"><img src="${project.image.src}" alt=""></span>
    <span class="name">${project.title}<span aria-hidden="true">↗</span></span>
    <small>${project.theme} / Case study</small>`;
  card.onclick = () => openCase(project);
  one('.grid').append(card);
});
one('.controls button:first-child').onclick = () => show(active - 1);
one('.controls button:last-child').onclick = () => show(active + 1);
one('.carousel').onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    if (art.includes(event.target)) art[active].focus({preventScroll: true});
  }
};

const sections = all('main section');
const links = all('nav a');
function highlight() {
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = bottom ? sections.length - 1 :
    sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight * .35);
  links.forEach((link, i) => {
    if (i === Math.max(0, index)) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', highlight, {passive:true});
addEventListener('resize', highlight);
highlight();

one('textarea').oninput = event => {
  one('#draft').href = 'mailto:hello@example.com?body=' + encodeURIComponent(event.target.value);
};

if (window.gsap) {
  gsap.matchMedia().add(motion.media, () => {
    gsap.from('.intro > *', {opacity:0, y:16, stagger:.065, duration:.55, ease:'power2.out'});
    gsap.from('.deck', {rotation:-8, scale:.9, opacity:0, duration:.8, ease:'power3.out'});
    gsap.from('.sticker', {rotation:85, duration:1.2, ease:'power3.out'});
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        gsap.fromTo(target, {clipPath:'inset(0 0 95% 0 round 18px)'},
          {clipPath:'inset(0 0 0% 0 round 18px)', duration:.75, ease:'power3.out', clearProps:'clipPath'});
      });
    });
    all('.preview').forEach(image => observer.observe(image));
    return () => observer.disconnect();
  });
}
