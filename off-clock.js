(() => {
  // Apple Music India catalogue. Stream previews only when a visitor asks to play one.
  const apple = 'https://music.apple.com/in/';
  const blonde = 'Music115/v4/bb/45/68/bb4568f3-68cd-619d-fbcb-4e179916545d/BlondCover-Final.jpg';
  const keychain = 'Music221/v4/a8/a4/cf/a8a4cfa5-ac8b-922a-1f5e-7d10c7cedf49/8721465049237.jpg';
  const records = [
    {
      title: 'Headlines', artist: 'Drake', album: 'Take Care', length: '3:56',
      url: 'song/headlines/1440745890',
      art: 'Music124/v4/d2/53/62/d2536245-b94c-b3fd-7168-9512f655f6d4/00602527899091.rgb.jpg',
      clip: 'AudioPreview221/v4/c0/e4/dc/c0e4dc7c-6cfc-4609-5128-a819087bf8cc/mzaf_14095544425930775304.plus.aac.ep.m4a',
    },
    {
      title: 'Nights', artist: 'Frank Ocean', album: 'Blonde', length: '5:07',
      url: 'song/nights/1146195720', art: blonde,
      clip: 'AudioPreview211/v4/a6/8c/70/a68c700b-0c96-2eff-79a7-b4c3607a4a0f/mzaf_2373840222915014975.plus.aac.ep.m4a',
    },
    {
      title: 'All to Myself', artist: 'Future, Metro Boomin & The Weeknd', album: 'We Still Don’t Trust You', length: '4:14',
      url: 'song/all-to-myself/1740865058',
      art: 'Music211/v4/48/55/f3/4855f346-fd74-fe8c-d75d-890b52213884/196871990844.jpg',
      clip: 'AudioPreview221/v4/ee/86/1c/ee861c40-5bf1-e91a-88fa-55af71f1886d/mzaf_7440706850187424816.plus.aac.ep.m4a',
    },
    {
      title: 'Taaron Se', artist: 'Arpit Bala, A.O.D., Angad Virk & Karan Kanchan', album: 'Keychain Laalu', length: '4:27',
      url: 'song/taaron-se/1882789764', art: keychain,
      clip: 'AudioPreview211/v4/8e/64/90/8e649033-7264-2abe-4da2-f0338e15a8ad/mzaf_10647481473451824273.plus.aac.ep.m4a',
    },
    {
      title: 'RED', artist: 'Seedhe Maut & Hisab', album: 'Kshama', length: '5:03',
      url: 'song/red/1784665629',
      art: 'Music221/v4/e7/b7/56/e7b75644-d761-43f0-d688-34d8e6ab4b41/8447053264881.jpg',
      clip: 'AudioPreview221/v4/aa/67/88/aa67885b-d6da-5574-3d3c-05fae0c8a515/mzaf_17824958568593765423.plus.aac.ep.m4a',
    },
  ];
  const albums = [
    { title: 'IGOR', artist: 'Tyler, The Creator', url: 'album/igor/1463409338',
      art: 'Music125/v4/0c/06/05/0c060581-6242-6a2a-a677-20170f2cf8da/886447710180.jpg' },
    { title: 'AM', artist: 'Arctic Monkeys', url: 'album/am/663097964',
      art: 'Music211/v4/69/9c/b5/699cb5d6-115c-ff73-9d26-e57ea4350d72/887828031795.png' },
    { title: 'Keychain Laalu', artist: 'Arpit Bala', url: 'album/keychain-laalu/1882789760', art: keychain },
    { title: 'Blonde', artist: 'Frank Ocean', url: 'album/blonde/1146195596', art: blonde },
    { title: 'Currents', artist: 'Tame Impala', url: 'album/currents/1440838039',
      art: 'Music115/v4/a8/2e/b4/a82eb490-f30a-a321-461a-0383c88fec95/15UMGIM23316.rgb.jpg' },
    { title: 'The Dark Side of the Moon', artist: 'Pink Floyd', url: 'album/the-dark-side-of-the-moon/1065973699',
      art: 'Music221/v4/3e/76/b0/3e76b0e3-762b-2286-a019-8afb19cee541/886445635829.jpg' },
  ];
  const artists = [
    { title: 'Drake', url: 'artist/drake/271256',
      art: 'AMCArtistImages112/v4/1b/71/65/1b716513-b0c1-9c6b-45aa-cbb9198248cc/01607cf1-1d52-43d2-84ce-d6fc1f4a3475_ami-identity-7665599cc626d803af7956b3691905e7-2022-11-30T21-07-19.526Z_cropped.png' },
    { title: 'Tame Impala', url: 'artist/tame-impala/290242959',
      art: 'AMCArtistImages221/v4/e4/03/c3/e403c38b-184c-8366-0c31-654de82aa620/ami-identity-6fb2b215289b5ed092cabce39aada4e2-2025-07-22T16-12-31.093Z_cropped.png' },
    { title: 'Frank Ocean', url: 'artist/frank-ocean/442122051',
      art: 'Features126/v4/d8/90/47/d8904782-ec1f-d3fc-a4cb-3efb713c9ac8/mzl.vhdbrgee.jpg' },
    { title: 'Arpit Bala', url: 'artist/arpit-bala/1564248846',
      art: 'AMCArtistImages221/v4/84/06/c6/8406c6fe-5b80-79be-eed5-112176a91a10/file_cropped.png' },
    { title: 'Seedhe Maut', url: 'artist/seedhe-maut/1233336608',
      art: 'AMCArtistImages221/v4/cc/75/34/cc7534cf-7255-9711-0802-4df34b5e40b9/ami-identity-66cca7367521f1c71cddd520ba9f1380-2025-05-15T06-20-43.093Z_cropped.png' },
    { title: 'Tyler, The Creator', url: 'artist/tyler-the-creator/420368335',
      art: 'AMCArtistImages221/v4/67/28/88/672888f9-ed18-c353-8873-eabd049ae370/ami-identity-5220889b0ae102bdc4b0b3549da4382c-2025-07-21T02-00-38.393Z_cropped.png' },
  ];

  const films = [
    {
      title: 'Avengers: Endgame', year: 2019, genre: 'Superhero', credit: 'Directed by Anthony and Joe Russo',
      poster: '0/0d/Avengers_Endgame_poster.jpg', page: 'Avengers:_Endgame',
      note: 'Half the universe has disappeared. The surviving Avengers get one more chance to bring everyone back.',
    },
    {
      title: 'Dune: Part Two', year: 2024, genre: 'Sci-fi', credit: 'Directed by Denis Villeneuve',
      poster: '5/52/Dune_Part_Two_poster.jpeg', page: 'Dune:_Part_Two',
      note: 'Among the Fremen, Paul learns to cross the desert without drawing a sandworm. Escaping the prophecy that follows him is harder.',
    },
    {
      title: 'Rockstar', year: 2011, genre: 'Musical drama', credit: 'Directed by Imtiaz Ali',
      poster: '6/68/Rockstar-Movie-Poster.jpg', page: 'Rockstar_(2011_film)',
      note: 'Convinced that heartbreak will make him a better musician, Janardhan sets out to get his heart broken. Then he meets Heer.',
    },
    {
      title: 'Ae Dil Hai Mushkil', year: 2016, genre: 'Romantic drama', credit: 'Directed by Karan Johar',
      poster: 'e/ec/Ae_Dil_Hai_Mushkil.jpg', page: 'Ae_Dil_Hai_Mushkil',
      note: 'Ayan and Alizeh bond over Bollywood songs and bad breakups. Their friendship gets complicated when they want different things from it.',
    },
    {
      title: 'John Wick', year: 2014, genre: 'Action thriller', credit: 'Directed by Chad Stahelski',
      poster: '9/98/John_Wick_TeaserPoster.jpg', page: 'John_Wick_(film)',
      note: 'A stolen Mustang and a lost gift from his late wife pull a retired hitman back into New York’s criminal underworld.',
    },
  ];
  const shows = [
    {
      title: 'Loki', year: 2021, genre: 'Sci-fi', credit: 'Created by Michael Waldron',
      poster: '478/1195717', page: '41007/loki',
      note: 'Loki slips away with the Tesseract and lands in the custody of a bureaucracy that polices time itself.',
    },
    {
      title: 'Breaking Bad', year: 2008, genre: 'Crime thriller', credit: 'Created by Vince Gilligan',
      poster: '501/1253519', page: '169/breaking-bad',
      note: 'After a cancer diagnosis, a chemistry teacher in Albuquerque goes into business with a former student. Their lab is a battered RV.',
    },
    {
      title: 'Game of Thrones', year: 2011, genre: 'Fantasy', credit: 'Created by David Benioff and D. B. Weiss',
      poster: '498/1245274', page: '82/game-of-thrones',
      note: 'As the great houses of Westeros fight over the Iron Throne, an old threat stirs beyond the Wall.',
    },
    {
      title: 'FROM', year: 2022, genre: 'Mystery horror', credit: 'Created by John Griffin',
      poster: '621/1554646', page: '54723/from',
      note: 'Every road out of town leads right back in. By sunset, everyone needs to be indoors.',
    },
    {
      title: 'Suits', year: 2011, genre: 'Legal drama', credit: 'Created by Aaron Korsh',
      poster: '393/983536', page: '172/suits',
      note: 'Harvey Specter hires Mike Ross, a brilliant associate with a photographic memory and one problem. He never went to law school.',
    },
  ];
  const filmmakers = [
    {
      title: 'Christopher Nolan', page: 'Christopher_Nolan',
      file: 'b/b2/ChristopherNolan-byPhilipRomano_%28cropped%29.jpg', width: 500, photographer: 'PhilipRomano', license: '4.0',
      works: 'Memento · Inception · Interstellar',
      note: 'In Memento, the story runs backwards. In Inception, time stretches across layers of dreams. In Interstellar, a few hours cost years.',
    },
    {
      title: 'Denis Villeneuve', page: 'Denis_Villeneuve',
      file: 'd/d0/Denis_Villeneuve_at_the_Dune_Part_Three_fan_event%2C_Paris-03_%28cropped%29.jpg', width: 500, photographer: 'Elyot Boudart', license: '4.0',
      works: 'Arrival · Blade Runner 2049 · Dune: Part Two',
      note: 'A spacecraft hangs over a field. A lone figure walks through an orange haze. A sandworm breaks the surface. Villeneuve often lets scale tell the story.',
    },
    {
      title: 'Russo Brothers', page: 'Russo_brothers', framing: 'wide',
      file: 'f/f1/Joe_Russo_%26_Anthony_Russo_by_Gage_Skidmore.jpg', width: 960, photographer: 'Gage Skidmore', license: '3.0',
      works: 'Captain America: The Winter Soldier · Avengers: Infinity War · Avengers: Endgame',
      note: 'Anthony and Joe Russo went from directing episodes of Community to bringing dozens of Marvel characters together in a single battle.',
    },
    {
      title: 'Peter Jackson', page: 'Peter_Jackson', framing: 'close-up',
      file: '4/4a/Peter_Jackson_SDCC_2014.jpg', width: 330, photographer: 'Gage Skidmore', license: '2.0',
      works: 'The Lord of the Rings · King Kong · The Hobbit',
      note: 'Jackson combined New Zealand landscapes, intricate miniature sets and digital effects to build Middle-earth.',
    },
  ];

  const books = [
    {
      title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780062315007',
      note: 'A shepherd named Santiago trades his flock for a chance to follow a recurring dream all the way to the Egyptian pyramids.',
    },
    {
      title: 'The Discomfort Zone', author: 'Farrah Storr', isbn: '9780349415376',
      cover: 'https://www.hachetteindia.com/Content/images/books/Large_Cover/9780349415376.jpg',
      note: 'Storr breaks the idea of facing fear into small, everyday acts, like asking for honest feedback when you know it might sting.',
    },
    {
      title: 'The Monk Who Sold His Ferrari', author: 'Robin Sharma', isbn: '9780062515674',
      note: 'A lawyer returns from the Himalayas and tells an old colleague why he walked away from the life he spent years building.',
    },
    {
      title: 'The Almanack of Naval Ravikant', author: 'Eric Jorgenson', isbn: '9781544514215',
      note: 'Jorgenson gathers Naval Ravikant’s reflections on wealth and happiness, from choosing who to work with to deciding how to spend a free afternoon.',
    },
    {
      title: 'The Metamorphosis', author: 'Franz Kafka', isbn: '9780553213690',
      note: 'Gregor Samsa wakes up transformed into a giant insect. One of his first worries is how he’ll get to work on time.',
    },
    {
      title: '13 Things Mentally Strong People Don’t Do', author: 'Amy Morin', isbn: '9780062358301',
      note: 'Morin explores habits that can make setbacks harder to handle, including dwelling on the past and trying to please everyone.',
    },
    {
      title: 'Harry Potter and the Philosopher’s Stone', author: 'J. K. Rowling', isbn: '9781408855652',
      note: 'A letter from Hogwarts introduces Harry to a world of magic, his first real friends and a mystery hidden inside his new school.',
    },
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

  function poster(item, expanded = false) {
    let src;
    if (item.file) {
      const filename = item.file.split('/').pop();
      src = `https://upload.wikimedia.org/wikipedia/commons/thumb/${item.file}/${item.width}px-${filename}`;
    } else if (item.tv) {
      const size = expanded ? 'original_untouched' : 'medium_portrait';
      src = `https://static.tvmaze.com/uploads/images/${size}/${item.poster}.jpg`;
    } else {
      src = 'https://upload.wikimedia.org/wikipedia/en/' + item.poster;
    }
    const framing = item.file ? ' director-photo ' + (item.framing || '') : '';
    return `<span class="poster${framing}" aria-hidden="true">
      <b>${item.title}</b>
      <img src="${src}" alt="" loading="${expanded ? 'eager' : 'lazy'}" draggable="false" referrerpolicy="no-referrer">
    </span>`;
  }
  function screening(name, items) {
    return {
      name, items, art: item => poster(item, true),
      meta: item => item.works || item.credit,
    };
  }
  const cinema = screening('Movie', films);
  const series = screening('TV series', shows.map(show => ({ ...show, tv: true })));
  const directors = screening('Director', filmmakers);

  function sourceLinks(item) {
    const source = detail.querySelector('#item-source');
    source.hidden = !item.page;
    source.replaceChildren();
    if (!item.page) return;
    function link(label, url) {
      const a = document.createElement('a');
      a.href = url;
      a.textContent = label;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      source.append(a);
    }
    if (item.tv) {
      link('View on TVmaze ↗', 'https://www.tvmaze.com/shows/' + item.page);
    } else {
      link(item.file ? 'Filmography & bio ↗' : 'Film details ↗', 'https://en.wikipedia.org/wiki/' + item.page);
    }
    if (item.file) {
      source.append(document.createElement('br'), 'Photo by ');
      link(item.photographer, 'https://commons.wikimedia.org/wiki/File:' + item.file.split('/').pop());
      source.append(' · ');
      link('CC BY-SA ' + item.license, 'https://creativecommons.org/licenses/by-sa/' + item.license + '/');
      source.append(' · Cropped for display');
    }
  }

  function bookCover(book, index) {
    const src = book.cover || `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`;
    return `<span class="cover volume-${index}">
      <b>${book.title}</b> <span>by ${book.author}</span>
      <img src="${src}" loading="lazy" draggable="false" alt="" referrerpolicy="no-referrer">
    </span>`;
  }
  const library = {
    name: 'Bookshelf', items: books,
    art: bookCover,
    meta: book => book.author,
  };
  const detail = document.querySelector('#keepsake');
  const itemArt = detail.querySelector('#item-art');
  const itemControls = detail.querySelector('.item-controls');
  // Leave the printed title in place if a remote image is unavailable.
  for (const area of [find('#posters'), find('#books'), itemArt]) {
    area.addEventListener('error', event => {
      if (event.target.matches('.poster img, .cover img')) event.target.remove();
    }, true);
  }
  let collection, position;
  function openItem(group, index) {
    stopPreview();
    collection = group;
    position = wrap(index, group.items);
    const item = group.items[position];
    const label = [group.name, group === library ? 'Completed' : item.year, item.genre];
    detail.querySelector('#item-type').textContent = label.filter(Boolean).join(' · ');
    detail.querySelector('#item-title').textContent = item.title;
    detail.querySelector('#item-meta').textContent = group.meta(item);
    detail.querySelector('#item-note').textContent = item.note;
    sourceLinks(item);
    itemControls.hidden = group.items.length === 1;
    detail.querySelector('#item-count').textContent = (position + 1) + ' / ' + group.items.length;
    itemArt.innerHTML = group.art(item, position);
    if (!detail.open) detail.showModal();
    if (!itemControls.contains(document.activeElement)) detail.scrollTop = 0;
    if (!reduced.matches && window.gsap) {
      gsap.from(itemArt.firstChild, {
        rotationY: group === library ? -83 : 0, transformPerspective: 800,
        scale: item.page ? 0.94 : 1, opacity: 0, duration: 0.42, ease: 'power2.out',
      });
    }
  }
  detail.querySelector('.item-controls button:first-child').onclick = () => openItem(collection, position - 1);
  detail.querySelector('.item-controls button:last-child').onclick = () => openItem(collection, position + 1);
  detail.onkeydown = event => {
    if (!itemControls.hidden && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      event.preventDefault();
      openItem(collection, position + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };

  function artwork(path, size) {
    const img = new Image(size, size);
    img.alt = '';
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => img.remove();
    img.src = `https://is1-ssl.mzstatic.com/image/thumb/${path}/${size}x${size}bb.jpg`;
    return img;
  }

  for (const [panel, items] of [['#albums', albums], ['#artists', artists]]) {
    for (const item of items) {
      const link = document.createElement('a');
      link.href = apple + item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.innerHTML = `<span class="thumbnail" aria-hidden="true">${item.title[0]}</span>
        <strong>${item.title}</strong>${item.artist ? `<small>${item.artist}</small>` : ''}`;
      link.firstElementChild.append(artwork(item.art, 320));
      find(panel).append(link);
    }
  }
  const views = find('.record-picker').querySelectorAll('button');
  for (const view of views) {
    view.onclick = () => {
      for (const option of views) {
        option.setAttribute('aria-pressed', option === view);
        find('#' + option.getAttribute('aria-controls')).hidden = option !== view;
      }
    };
  }

  const audio = find('#preview-audio');
  const preview = find('#preview-track');
  const stage = find('.record-stage');
  const status = find('#preview-status');
  let recordIndex = 0;
  function stopPreview() {
    audio.pause();
  }
  function updatePlayer() {
    const playing = !audio.paused;
    const action = playing ? 'Pause' : 'Play';
    find('.listening').classList.toggle('playing', playing);
    preview.setAttribute('aria-label', `${action} preview of ${records[recordIndex].title}`);
    preview.querySelector('path').setAttribute('d', playing ? 'M5 4h5v16H5zm9 0h5v16h-5z' : 'M6 3v18l15-9z');
    picks.forEach((pick, i) => {
      pick.setAttribute('aria-current', i === recordIndex);
      pick.setAttribute('aria-description', `${i === recordIndex ? action : 'Play'} 90-second preview`);
    });
  }
  async function playPreview() {
    if (!audio.paused) return stopPreview();
    status.textContent = '';
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== 'AbortError') {
        status.textContent = 'Preview unavailable. Open the track in Apple Music.';
      }
    }
  }
  audio.onplay = audio.onpause = updatePlayer;
  preview.onclick = playPreview;
  window.addEventListener('pagehide', stopPreview);

  const picks = records.map((record, index) => {
    const pick = button(find('#tracks'), () => {
      if (index !== recordIndex) selectRecord(index);
      playPreview();
    });
    pick.innerHTML = `<span class="track-number">0${index + 1}</span>
      <span><strong>${record.title}</strong><small>${record.artist}</small></span>
      <span class="duration">${record.length}</span>`;
    return pick;
  });
  function selectRecord(index) {
    stopPreview();
    recordIndex = index;
    const record = records[index];
    audio.src = 'https://audio-ssl.itunes.apple.com/itunes-assets/' + record.clip;
    status.textContent = '';
    const sleeve = find('.sleeve');
    // Keep a typographic sleeve visible while the cover loads or if offline.
    sleeve.innerHTML = `<span class="jacket look-${index % 4}"><b>${record.title}</b><i></i></span>`;
    sleeve.append(artwork(record.art, 600));
    stage.setAttribute('aria-label', `Next record. Current track: ${record.title} from ${record.album}`);
    find('#track').textContent = record.title;
    find('#apple-track').href = apple + record.url;
    find('#apple-track').setAttribute('aria-label', `Open ${record.title} on Apple Music`);
    updatePlayer();
    if (!root.hidden && !reduced.matches && window.gsap) {
      gsap.fromTo(find('.platter'), { xPercent: -54, rotation: -145 },
        { xPercent: 0, rotation: 0, duration: 0.85, overwrite: true, ease: 'power3.out' });
    }
  }
  selectRecord(0);
  function changeRecord(step) {
    const resume = !audio.paused;
    selectRecord(wrap(recordIndex + step, records));
    if (resume) playPreview();
  }
  find('.transport button:first-child').onclick = () => changeRecord(-1);
  find('.transport button:last-child').onclick = () => changeRecord(1);
  stage.onclick = () => changeRecord(1);
  stage.onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      changeRecord(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };

  function swipe(target, change) {
    let start, swiped;
    target.onpointerdown = event => {
      swiped = false;
      if (event.isPrimary && event.pointerType === 'touch') start = event;
    };
    target.onpointercancel = () => { start = null; };
    target.onpointerup = event => {
      if (event.pointerId !== start?.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      swiped = Math.abs(dx) > Math.max(35, Math.abs(dy));
      if (swiped) change(dx < 0 ? 1 : -1);
      start = null;
    };
    target.addEventListener('click', event => {
      if (swiped && event.detail) event.stopImmediatePropagation();
    }, true);
  }
  swipe(stage, changeRecord);
  swipe(itemArt, step => {
    if (!itemControls.hidden) openItem(collection, position + step);
  });

  function populate(parent, group, render = group.art) {
    return group.items.map((item, i) => {
      const tile = button(parent, () => openItem(group, i));
      tile.setAttribute('aria-haspopup', 'dialog');
      tile.innerHTML = render(item, i);
      return tile;
    });
  }
  const rail = find('#posters');
  const reels = [cinema, series, directors];
  const selectors = find('.cinema-picker').querySelectorAll('button');
  const reelControls = find('.reel-controls');
  let posters;
  function syncReelControls() {
    reelControls.hidden = rail.scrollWidth <= rail.clientWidth + 1;
  }
  function selectReel(index) {
    selectors.forEach((selector, i) => selector.setAttribute('aria-pressed', i === index));
    const group = reels[index];
    rail.setAttribute('aria-label', 'Favourite ' + selectors[index].textContent);
    rail.classList.toggle('directors', group === directors);
    rail.replaceChildren();
    posters = populate(rail, group, item => `${poster(item)}
      <span class="poster-caption"><strong>${item.title}</strong><small>${item.year || '↗'}</small></span>`);
    rail.scrollLeft = 0;
    syncReelControls();
    if (!root.hidden && !reduced.matches && window.gsap) {
      gsap.from(posters, { opacity: 0, y: 10, duration: 0.36, stagger: 0.045, ease: 'power2.out', clearProps: 'opacity,transform' });
    }
  }
  selectors.forEach((selector, index) => {
    selector.onclick = () => {
      if (selector.getAttribute('aria-pressed') === 'false') selectReel(index);
    };
  });
  selectReel(0);
  new ResizeObserver(syncReelControls).observe(rail);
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

  const shelf = find('#books');
  const volumes = populate(shelf, library, (book, i) =>
    `<span class="spine volume-${i}"><span>${book.title}</span></span>${bookCover(book, i)}`);
  const bookViews = find('.book-views').querySelectorAll('button');
  bookViews.forEach((view, index) => {
    view.onclick = () => {
      if (view.getAttribute('aria-pressed') === 'true') return;
      bookViews.forEach(option => option.setAttribute('aria-pressed', option === view));
      shelf.classList.toggle('show-covers', index === 1);
      if (!reduced.matches && window.gsap) {
        gsap.fromTo(volumes, { opacity: 0, y: 8 }, {
          opacity: 1, y: 0, duration: 0.32, stagger: 0.035, overwrite: true, clearProps: 'opacity,transform',
        });
      }
    };
  });

  // Use native touch scrolling on the poster rail. A drag must never open the detail dialog.
  function enablePosterDrag(rail) {
    let start, dragged;
    rail.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0 || event.pointerType !== 'mouse') return;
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
  enablePosterDrag(rail);

  root.hidden = false;
  document.querySelector('.personal-link').hidden = false;
})();
