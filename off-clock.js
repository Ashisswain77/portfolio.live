(() => {
  // Fictional sample collection. Replace the entries here, including the optional Spotify URLs.
  const records = [
    { title: 'After Hours', artist: 'Juniper Trio', track: 'Window Seat', genre: 'Jazz', spotify: '',
      note: 'Side B is for slow evenings. Listen for the piano answering the bass.' },
    { title: 'Soft Focus', artist: 'The Sundials', track: 'Daylight', genre: 'Indie', spotify: '',
      note: 'A little offbeat, like a song you can still hear from the next room.' },
    { title: 'Signal', artist: 'Studio 48', track: 'Switchback', genre: 'Electronic', spotify: '',
      note: 'The same three notes keep turning up in a different order.' },
    { title: 'Still Water', artist: 'Cedar Isle', track: 'Low Tide', genre: 'Ambient', spotify: '',
      note: 'Each chord hangs in the air just long enough to meet the next one.' },
  ];
  const films = [
    { title: 'Rain Check', genre: 'Noir', director: 'M. Roy', rating: 4, watches: 2,
      note: 'One streetlamp, one empty road. The sound of steps just outside the frame does all the work.' },
    { title: 'Elsewhere', genre: 'Sci-fi', director: 'R. Ali', rating: 5, watches: 3,
      note: 'Every trip through the door costs a memory. Watch what disappears from the family photographs.' },
    { title: 'Wild Lily', genre: 'Drama', director: 'L. Chen', rating: 4, watches: 1,
      note: 'Two sisters tend the same garden in different decades. The cuts between summers are beautiful.' },
    { title: 'Floor 9', genre: 'Mystery series', director: 'A. Shah', rating: 5, watches: 2,
      note: 'Each episode follows a different tenant up the stairs. The last one finally takes the lift.' },
    { title: 'Long Way Home', genre: 'Road movie', director: 'K. Bose', rating: 4, watches: 2,
      note: 'The detour through the forest lasts ten minutes without dialogue. Just tyres, birds and a failing radio.' },
    { title: 'Last Light', genre: 'Thriller', director: 'N. Rao', rating: 4, watches: 1,
      note: 'A lighthouse keeper misses a single signal. By sunset, every passing boat has a different story.' },
  ];
  const books = [
    { title: 'The Quiet City', author: 'N. Day', note: 'A city sounds different when the narrator works the night shift.' },
    { title: 'Small Hours', author: 'M. Das', note: 'Tiny essays on what happens between the last train and the first bus.' },
    { title: 'Field Notes', author: 'S. Vale', note: 'Try sketching the same tree every week. The changes are easier to see on paper.', progress: 62 },
    { title: 'Intervals', author: 'V. Sen', note: 'The spaces between notes can change an entire melody.' },
    { title: 'Northbound', author: 'R. Bell', note: 'A journey told through letters that arrive in the wrong order.' },
    { title: 'On Paper', author: 'D. Kapoor', note: 'An invitation to keep the messy first draft alongside the finished work.' },
  ];
  const souvenirs = [
    { title: 'Night screening', kind: 'Cinema ticket', note: 'A stub from the midnight showing of Rain Check. Row G, seat 12, right beside the projector booth.' },
    { title: 'Pocket Quest', kind: 'Game cartridge', note: 'A tiny world where the map changes with the music. The secret level starts when the drums drop out.' },
    { title: 'Ink & Echo', kind: 'Comic · Issue 01', note: 'A comic about a sound engineer who can see echoes. Each sound gets its own shape in the margins.' },
    { title: 'Margin notes', kind: 'Notebook', note: 'A little collection of match cuts. My favourite example here is a record spinning into a bicycle wheel.' },
  ];
  const photos = [
    { title: 'Window seat', kind: 'Train ride', note: 'The last stretch before sundown, when the whole carriage turned gold.' },
    { title: 'One more song', kind: 'Live music', note: 'The lights came back up for an encore and everyone knew the first line.' },
    { title: 'Sunday pages', kind: 'Reading break', note: 'Three books, a sunny spot and a coffee that went cold somewhere around chapter two.' },
  ];
  const facts = [
    'At 24 frames per second, one minute of film contains 1,440 frames.',
    'A J-cut lets you hear the next scene before you see it.',
    'A Foley artist recreates everyday sounds, like footsteps, in sync with the picture.',
    'A flipbook creates movement by showing a slightly different drawing on each page.',
    'In comics, the space between two panels is called the gutter.',
  ];

  const root = document.querySelector('#off-the-clock');
  const find = selector => root.querySelector(selector);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = (index, items) => (index + items.length) % items.length;
  function button(parent, action) {
    const el = document.createElement('button');
    el.type = 'button';
    el.onclick = action;
    parent.append(el);
    return el;
  }

  // The six poster scenes and three prints share one local contact sheet.
  function scene(index) {
    return `<span class="scene" style="--x:${index % 3 * 50}%;--y:${Math.floor(index / 3) * 50}%"></span>`;
  }
  function cover(record, i) {
    return `<span class="jacket look-${i}"><b>${record.title}</b><i></i><span>${record.artist}</span></span>`;
  }
  const music = {
    name: 'Record', items: records, art: cover,
    meta: r => `${r.artist} · ${r.genre} · Track — ${r.track}`,
  };
  const cinema = {
    name: 'Screening', items: films,
    art: (f, i) => `<span class="poster look-${i}">${scene(i)}<b>${f.title}</b><span>${f.genre}</span></span>`,
    meta: f => `${f.genre} · Directed by ${f.director} · ${f.rating}/5 · Watched ${f.watches}×`,
  };
  const library = {
    name: 'Bookshelf', items: books,
    art: (b, i) => `<span class="cover volume-${i}"><b>${b.title}</b><i></i>${b.author}</span>`,
    meta: b => `${b.author} · ${b.progress ? b.progress + '% read' : 'Finished'}`,
  };
  const board = {
    name: 'Nerd corner', items: souvenirs,
    art: (s, i) => `<span class="souvenir piece-${i}">${[
      '<b>ADMIT ONE</b>Screen 03 · G12<i></i>',
      '<i></i><b>POCKET QUEST</b>',
      '<b>Ink &amp; Echo</b><i></i>Vol. 01',
      '<i>“Cut on<br>motion.”</i>',
    ][i]}</span>`,
    meta: s => s.kind,
  };
  const diary = {
    name: 'Diary', items: photos,
    art: (p, i) => `<span class="print">${scene(i + 6)}<b>${p.title}</b></span>`,
    meta: p => p.kind,
  };

  const detail = document.querySelector('#keepsake');
  const itemArt = detail.querySelector('#item-art');
  let collection, position;
  function openItem(group, index) {
    stopPreview();
    collection = group;
    position = wrap(index, group.items);
    const item = group.items[position];
    detail.querySelector('#item-type').textContent = group.name + ' · Sample';
    detail.querySelector('#item-title').textContent = item.title;
    detail.querySelector('#item-meta').textContent = group.meta(item);
    detail.querySelector('#item-note').textContent = item.note;
    detail.querySelector('#item-count').textContent = (position + 1) + ' / ' + group.items.length;
    itemArt.innerHTML = group.art(item, position);
    if (!detail.open) detail.showModal();
    if (!detail.querySelector('.item-controls').contains(document.activeElement)) detail.scrollTop = 0;
    if (!reduced.matches && window.gsap) {
      gsap.from(itemArt.firstChild, {
        rotationY: group === library ? -83 : 0, transformPerspective: 800,
        scale: group === cinema ? 0.86 : 1, opacity: 0, duration: 0.42, ease: 'power2.out',
      });
    }
  }
  detail.querySelector('.item-controls button:first-child').onclick = () => openItem(collection, position - 1);
  detail.querySelector('.item-controls button:last-child').onclick = () => openItem(collection, position + 1);
  detail.onkeydown = event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      openItem(collection, position + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };

  // Short original demos, synthesized locally and only after a play gesture.
  let audio, recordIndex = 0;
  const preview = find('#preview-track');
  function stopPreview() {
    audio?.close();
    audio = null;
    preview.textContent = 'Play sample';
    find('.platter').classList.remove('playing');
  }
  function playPreview() {
    if (audio) return stopPreview();
    const ctx = audio = new AudioContext();
    const bar = [2.5, 2, 2, 3][recordIndex];
    const chords = [[50, 57, 60, 65], [43, 55, 59, 62], [48, 55, 59, 64], [45, 52, 55, 60]];
    function note(key, offset, length, level) {
      const start = ctx.currentTime + 0.05 + offset;
      const voice = ctx.createOscillator();
      voice.type = recordIndex === 3 ? 'sine' : 'triangle';
      voice.frequency.value = 440 * 2 ** ((key - 69) / 12);
      const amp = ctx.createGain();
      amp.gain.setValueAtTime(0, start);
      amp.gain.linearRampToValueAtTime(level, start + length * (recordIndex === 3 ? 0.35 : 0.06));
      amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
      voice.connect(amp).connect(ctx.destination);
      voice.start(start);
      voice.stop(start + length);
      return voice;
    }
    chords.forEach(([bass, ...triad], i) => {
      note(bass - 12, bar * i, bar, 0.12);
      if (recordIndex === 3) {
        triad.forEach(key => note(key, bar * i, bar + 0.65, 0.07));
      } else {
        const riff = [[0, 2, 1, 2], [2, 0, 1, 0, 2, 1], [0, 1, 2, 1, 0, 2, 1, 2]][recordIndex];
        riff.forEach((n, j) => note(triad[n] + 12, bar * (i + j / riff.length), 0.63, 0.065));
        triad.forEach(key => note(key, bar * (i + 0.25), bar * 0.65, 0.045));
      }
    });
    const last = note(60, bar * 4, 1.1, 0.055);
    last.onended = () => { if (audio === ctx) stopPreview(); };
    preview.textContent = 'Stop sample';
    find('.platter').classList.add('playing');
  }
  if (window.AudioContext) preview.onclick = playPreview;
  else preview.hidden = true;
  window.addEventListener('pagehide', stopPreview);
  const picks = records.map((record, index) => {
    const pick = button(find('.record-picker'), () => selectRecord(index));
    pick.textContent = record.genre;
    return pick;
  });
  function selectRecord(index) {
    stopPreview();
    recordIndex = index;
    const record = records[index];
    picks.forEach((pick, i) => pick.setAttribute('aria-pressed', i === index));
    find('.sleeve').innerHTML = cover(record, index);
    find('#track').textContent = record.track;
    find('#artist').textContent = record.artist + ' · ' + record.title;
    find('#record-note').textContent = record.note;
    find('#spotify').hidden = !record.spotify;
    if (record.spotify) find('#spotify').href = record.spotify;
    if (!root.hidden && !reduced.matches && window.gsap) {
      gsap.fromTo(find('.platter'), { xPercent: -54, rotation: -145 },
        { xPercent: 0, rotation: 0, duration: 0.85, overwrite: true, ease: 'power3.out' });
    }
  }
  selectRecord(0);
  const stage = find('.record-stage');
  const changeRecord = step => selectRecord(wrap(recordIndex + step, records));
  stage.onclick = () => changeRecord(1);

  function swipe(target, change) {
    let start;
    target.onpointerdown = event => {
      if (event.isPrimary && event.pointerType === 'touch') start = event;
    };
    target.onpointercancel = () => { start = null; };
    target.onpointerup = event => {
      if (event.pointerId !== start?.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      if (Math.abs(dx) > Math.max(35, Math.abs(dy))) change(dx < 0 ? 1 : -1);
      start = null;
    };
  }
  swipe(stage, changeRecord);
  swipe(itemArt, step => openItem(collection, position + step));

  const currentBook = books.findIndex(b => b.progress);
  const now = [
    ['Listening to', music, 0], ['Watching', cinema, 3], ['Reading', library, currentBook],
    ['Playing', board, 1], ['Learning', board, 3], ['Collecting', board, 0],
  ];
  for (const [label, group, index] of now) {
    const row = document.createElement('div');
    const title = group.items[index].title;
    row.innerHTML = `<dt>${label}</dt><dd></dd>`;
    const link = button(row.lastChild, () => openItem(group, index));
    link.setAttribute('aria-haspopup', 'dialog');
    link.textContent = title;
    find('.currently dl').append(row);
  }

  function populate(parent, group, render = group.art) {
    return group.items.map((item, i) => {
      const tile = button(parent, () => openItem(group, i));
      tile.setAttribute('aria-haspopup', 'dialog');
      tile.innerHTML = render(item, i);
      if (group === board) tile.setAttribute('aria-description', item.title);
      return tile;
    });
  }
  const rail = find('#posters');
  const posters = populate(rail, cinema);
  function moveRail(direction) {
    const step = posters[1].offsetLeft - posters[0].offsetLeft;
    const end = rail.scrollWidth - rail.clientWidth;
    let left = rail.scrollLeft + direction * step;
    if (direction > 0 && rail.scrollLeft >= end - 1) left = 0;
    if (direction < 0 && rail.scrollLeft < 1) left = end;
    rail.scrollTo({ left, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  find('.reel-controls button:first-child').onclick = () => moveRail(-1);
  find('.reel-controls button:last-child').onclick = () => moveRail(1);
  rail.onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const target = posters.indexOf(event.target) + (event.key === 'ArrowLeft' ? -1 : 1);
      posters[wrap(target, posters)].focus();
    }
  };

  populate(find('.shelf'), library, (book, i) =>
    `<span class="spine volume-${i}">${book.title}${book.progress ? '<i></i>' : ''}</span>`);
  const reading = find('.reading');
  reading.textContent = `Reading ${books[currentBook].title} · ${books[currentBook].progress}%`;
  reading.onclick = () => openItem(library, currentBook);
  populate(find('.souvenirs'), board);
  let fact = 0;
  find('.trivia').textContent = facts[fact];
  find('.shuffle').onclick = () => {
    fact = (fact + 1 + Math.floor(Math.random() * (facts.length - 1))) % facts.length;
    find('.trivia').textContent = facts[fact];
  };

  // Use native touch scrolling on the poster rail. A drag must never open the detail dialog.
  function enableDrag(target, move, mouseOnly = false) {
    let start, dragged;
    target.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0 || (mouseOnly && event.pointerType !== 'mouse')) return;
      start = event;
      dragged = false;
    };
    target.onpointermove = event => {
      if (start?.pointerId !== event.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      if (!dragged && Math.hypot(dx, dy) < 6) return;
      if (!dragged) {
        target.setPointerCapture(event.pointerId);
        target.classList.add('dragging');
        dragged = true;
      }
      move(dx, dy);
      start = event;
    };
    target.onpointerup = target.onpointercancel = () => {
      target.classList.remove('dragging');
      start = null;
    };
    target.addEventListener('click', event => {
      if (event.detail && dragged) event.stopImmediatePropagation();
      dragged = false;
    }, true);
  }
  enableDrag(rail, dx => { rail.scrollLeft -= dx; }, true);

  const desk = find('.prints');
  const prints = populate(desk, diary);
  function raise(print) {
    prints.forEach(el => el.classList.toggle('on-top', el === print));
  }
  function reset() {
    prints.forEach(print => print.removeAttribute('style'));
    raise(prints[1]);
  }
  const clamp = (n, max) => Math.max(0, Math.min(n, max));
  prints.forEach(print => {
    print.onfocus = () => raise(print);
    function move(dx, dy) {
      raise(print);
      print.style.left = clamp(print.offsetLeft + dx, desk.clientWidth - print.offsetWidth) + 'px';
      print.style.top = clamp(print.offsetTop + dy, desk.clientHeight - print.offsetHeight) + 'px';
    }
    enableDrag(print, move);
    print.onkeydown = event => {
      const delta = { ArrowUp: [0, -12], ArrowDown: [0, 12], ArrowLeft: [-12, 0], ArrowRight: [12, 0] };
      if (delta[event.key]) {
        event.preventDefault();
        move(...delta[event.key]);
      }
    };
  });
  find('#reset-prints').onclick = reset;
  new ResizeObserver(reset).observe(desk);
  root.hidden = false;
  document.querySelector('.personal-link').hidden = false;
})();
