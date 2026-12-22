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
  root.hidden = false;
  document.querySelector('.personal-link').hidden = false;
})();
