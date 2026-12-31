(() => {
  'use strict';

  const STORAGE_KEYS = {
    name: 'ny2027_gf_name',
    favorites: 'ny2027_favorites',
    reasons: 'ny2027_reasons_open',
    promises: 'ny2027_promises_done',
    lanterns: 'ny2027_custom_lanterns'
  };

  const PAGE_ORDER = ['home', 'memories', 'highlights', 'letter', 'wishes'];

  const RAW_PHOTOS = [
    { file: 'WhatsApp Image 2026-12-31 at 11.42.32 PM.jpeg', category: 'golden', title: 'My Favorite Smile of 2026', caption: 'The smile that turned ordinary days into my favorite memories.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.33 PM.jpeg', category: 'cozy', title: 'Soft Light, Brightest Heart', caption: 'Every quiet second next to you felt like magic.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.34 PM.jpeg', category: 'candid', title: 'Caught in Pure Joy', caption: 'I could watch you laugh like this for a thousand years.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.34 PM (1).jpeg', category: 'golden', title: 'Golden Hour Glow', caption: 'Even the sunlight looked warmer when it landed on you.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.35 PM.jpeg', category: 'candid', title: 'Unfiltered Happiness', caption: 'My favorite frame from a day I never wanted to end.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.37 PM.jpeg', category: 'golden', title: 'Wide-Screen Memories', caption: 'A big, bright memory from our best chapter of 2026.', landscape: true },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.37 PM (1).jpeg', category: 'cozy', title: 'Warmth in Every Glance', caption: 'Home is not a place—it is wherever you are looking at me.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.38 PM.jpeg', category: 'candid', title: 'Spontaneous & Sweet', caption: 'You make even the tiniest detours feel like an adventure.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.38 PM (1).jpeg', category: 'cozy', title: 'Velvet Evening Mood', caption: 'Cozy vibes, warm talks, and my favorite person in frame.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.38 PM (2).jpeg', category: 'golden', title: 'Starlight Eyes', caption: 'One look at this photo and I fall for you all over again.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.39 PM.jpeg', category: 'candid', title: 'Little Moments, Big Love', caption: 'The kind of candid moment I will treasure forever.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.39 PM (1).jpeg', category: 'golden', title: 'Main Character Energy', caption: 'Effortlessly glowing in every single season of 2026.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.40 PM.jpeg', category: 'cozy', title: 'Peaceful With You', caption: 'Thank you for being my calmest place all year long.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.41 PM.jpeg', category: 'candid', title: 'Best Laugh of the Year', caption: 'If happiness had a sound, it would be your laugh.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.41 PM (1).jpeg', category: 'golden', title: 'Champagne Glow', caption: 'Radiant, timeless, and completely unforgettable.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.41 PM (2).jpeg', category: 'cozy', title: 'Dreamy Afternoon', caption: 'Slow hours and sweet memories worth keeping close.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.41 PM (3).jpeg', category: 'candid', title: 'Sweetest Snapshot', caption: 'A pocketful of sunshine saved right here in 2026.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.42 PM.jpeg', category: 'golden', title: 'Our Best Panorama', caption: 'Wide horizons ahead of us as we walk into 2027 together.', landscape: true },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.42 PM (1).jpeg', category: 'cozy', title: 'Forever Kind of Vibe', caption: 'Every detail of this moment feels like a love song.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.42.42 PM (2).jpeg', category: 'golden', title: 'Crystal Clear Beauty', caption: 'High-definition proof that you made 2026 extraordinary.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.44.36 PM.jpeg', category: 'candid', title: 'Sparkle in the Air', caption: 'No filter could ever compete with your real-life glow.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.44.36 PM (1).jpeg', category: 'cozy', title: 'Late Night Magic', caption: 'Staying up talking to you was my favorite hobby in 2026.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.44.37 PM.jpeg', category: 'golden', title: 'Sunlit Memories', caption: 'Keeping every bit of this warmth with us into 2027.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.44.37 PM (1).jpeg', category: 'candid', title: 'Just Being Us', caption: 'My favorite version of life is simply being beside you.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.44.38 PM.jpeg', category: 'cozy', title: 'Picture-Perfect Grace', caption: 'Elegant, sweet, and endlessly special to me.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.44.42 PM.jpeg', category: 'golden', title: 'End-of-Year Crown', caption: 'Closing 2026 grateful for every memory we created.' },
    { file: 'WhatsApp Image 2026-12-31 at 11.44.43 PM.jpeg', category: 'candid', title: 'Ready for 2027 Together', caption: 'The best is still ahead of us—Happy New Year, my love!' }
  ];

  const PHOTOS = RAW_PHOTOS.map((item, idx) => ({
    id: idx,
    src: `assests/${encodeURIComponent(item.file)}`,
    category: item.category,
    title: item.title,
    caption: item.caption,
    landscape: Boolean(item.landscape)
  }));

  const WRAPPED_CHAPTERS = [
    {
      chapter: 'Chapter 01 • Glow',
      title: 'The Smiles That Lit Up 2026',
      photoIndex: 0,
      tease: 'Tap to reveal the highlight behind our brightest smiles.',
      secret: 'No matter how busy or tiring a week got in 2026, seeing your smile immediately reset my whole world.'
    },
    {
      chapter: 'Chapter 02 • Comfort',
      title: 'Cozy Conversations & Calm',
      photoIndex: 6,
      tease: 'Tap to reveal what made our quiet moments unforgettable.',
      secret: 'Our late-night talks, shared jokes, and quiet comfort made 2026 feel softer, warmer, and truly ours.'
    },
    {
      chapter: 'Chapter 03 • Adventure',
      title: 'Wide Horizons Together',
      photoIndex: 5,
      tease: 'Tap to unlock our favorite adventure memory.',
      secret: 'Every trip, walk, and spontaneous plan turned into a story I still brag about when I think of this year.'
    },
    {
      chapter: 'Chapter 04 • Candid',
      title: 'Unscripted Laughs',
      photoIndex: 13,
      tease: 'Tap to see why candid moments won 2026.',
      secret: 'The best moments were never posed—just you laughing mid-sentence and me silently wishing time would slow down.'
    },
    {
      chapter: 'Chapter 05 • Pride',
      title: 'Growing Stronger Side by Side',
      photoIndex: 17,
      tease: 'Tap to read my proudest note about us.',
      secret: 'Watching you shine, chase your goals, and stay so kind-hearted in 2026 made me fall even deeper in love with you.'
    },
    {
      chapter: 'Chapter 06 • Finale',
      title: 'Stepping Into 2027 With You',
      photoIndex: 26,
      tease: 'Tap to reveal our New Year headline.',
      secret: '2026 was extraordinary because you were in it. My favorite resolution for 2027 is simply loving you even better.'
    }
  ];

  const REASONS_2026 = [
    'The way your eyes light up when you talk about something you love.',
    'How you turned ordinary weekdays into memories I still replay.',
    'Your kindness, warmth, and the gentle way you care for people.',
    'Every inside joke only the two of us understand.',
    'How safe, calm, and understood I feel whenever I am with you.',
    'Your laugh—hands down my favorite sound of all of 2026.',
    'The strength and grace you showed through every challenge this year.',
    'How effortlessly beautiful you look in every single photo in our vault.',
    'Your late-night messages that always arrived right when I needed them.',
    'The little ways you support my dreams and cheer me on.',
    'How every date with you feels like my favorite movie.',
    'Because with you, 2026 felt like home—and 2027 already feels magical.'
  ];

  const PROMISES_2027 = [
    'Go on a golden-hour picnic and take way too many cute photos',
    'Plan a spontaneous weekend getaway with zero alarms',
    'Cook a midnight dinner together from scratch with music playing',
    'Have a stargazing & late-night drive date',
    'Celebrate every small win of yours like a national holiday',
    'Write each other handwritten notes on random Sundays',
    'Try a brand-new cafe or dessert spot every month',
    'Keep choosing patience, laughter, and each other all year long'
  ];

  const DEFAULT_LANTERNS = [
    { id: 'd1', text: '365 more days of laughing until our cheeks hurt together.', by: 'For Us' },
    { id: 'd2', text: 'May 2027 bring you peace, big wins, and endless reasons to smile.', by: 'For You' },
    { id: 'd3', text: 'More golden sunsets, cozy hugs, and unforgettable trips in 2027.', by: 'Always' }
  ];

  const FORTUNES_2027 = [
    'In 2027, one spontaneous weekend with you will become your favorite memory of the decade.',
    'A very cozy date night, extra forehead kisses, and nonstop laughter are heading your way.',
    '2027 has a surprise adventure waiting for the two of us—keep your camera ready!',
    'Every wish you make tonight has someone beside you determined to help make it real.',
    'This year brings softer mornings, brighter wins for you, and deeper love for us.',
    'Spoiler alert for 2027: you are still going to be my favorite person every single day.'
  ];

  const LETTER_TEXT = `As the final minutes of 2026 turn into 2027, I wanted to build a little corner of the internet that belongs completely to you.

Looking back through every photo in this album, I realized the best part of my 2026 wasn't a place or an event—it was you. It was your smile in every frame, your voice on late nights, and the quiet magic you bring into my life just by being yourself.

Thank you for every moment you shared with me in 2026—the big celebrations, the silly candids, and even the ordinary days you made extraordinary.

Here is to 2027: more adventures, softer mornings, louder laughs, and a thousand more photos to add to our story. Happy New Year, my favorite person.`;

  // ==================== STATE ====================
  const state = {
    currentPage: 'home',
    gfName: loadStorage(STORAGE_KEYS.name, 'My Love'),
    deckIndex: 0,
    galleryFilter: 'all',
    galleryMode: 'grid',
    storyIndex: 0,
    storyTimer: null,
    lightboxList: PHOTOS,
    lightboxIndex: 0,
    favorites: new Set(loadStorage(STORAGE_KEYS.favorites, [])),
    openReasons: new Set(loadStorage(STORAGE_KEYS.reasons, [])),
    donePromises: new Set(loadStorage(STORAGE_KEYS.promises, [])),
    lanterns: loadStorage(STORAGE_KEYS.lanterns, DEFAULT_LANTERNS),
    flippedWrapped: new Set(),
    letterOpened: false,
    typingTimer: null,
    motionPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    soundOn: false,
    audioCtx: null
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }

  // ==================== AUDIO CHIMES ====================
  function playChime(freq = 660, duration = 0.22) {
    if (!state.soundOn) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!state.audioCtx) state.audioCtx = new AudioCtx();
    if (state.audioCtx.state === 'suspended') state.audioCtx.resume();

    const now = state.audioCtx.currentTime;
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + duration);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function playSparkleChord() {
    if (!state.soundOn) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      setTimeout(() => playChime(freq, 0.28), i * 65);
    });
  }

  // ==================== SKY CANVAS (STARS + FIREWORKS) ====================
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
    if (state.motionPaused) drawStaticSky();
  }

  function initStars() {
    const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 15000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.7 + Math.random() * 1.7,
      alpha: 0.25 + Math.random() * 0.65,
      twinkle: 0.006 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function spawnFirework(x = window.innerWidth * (0.2 + Math.random() * 0.6), y = window.innerHeight * (0.16 + Math.random() * 0.36)) {
    if (state.motionPaused) return;
    const palette = ['#ffe6b3', '#f5d08a', '#ff8fab', '#ffd6e2', '#b8f2e6', '#ffffff'];
    const color = palette[Math.floor(Math.random() * palette.length)];
    const count = 34;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 1.6 + Math.random() * 3.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.014 + Math.random() * 0.015,
        size: 1.5 + Math.random() * 2.2,
        color
      });
    }
  }

  function launchFireworkShow(bursts = 5) {
    playSparkleChord();
    if (state.motionPaused) return;
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => spawnFirework(), i * 220);
    }
  }

  function drawStaticSky() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    stars.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 240, 210, ${s.alpha})`;
      ctx.fill();
    });
  }

  function tickSky() {
    if (state.motionPaused) {
      drawStaticSky();
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const s of stars) {
      s.phase += s.twinkle;
      const a = Math.max(0.15, Math.min(0.95, s.alpha + Math.sin(s.phase) * 0.28));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 240, 210, ${a})`;
      ctx.fill();
    }

    if (Math.random() < 0.016 && particles.length < 180) {
      spawnFirework();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04; // gentle gravity
      p.vx *= 0.985;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    rafId = requestAnimationFrame(tickSky);
  }

  function updateMotionControls() {
    const btn = document.getElementById('toggle-motion-btn');
    const icon = document.getElementById('motion-icon');
    const label = document.getElementById('motion-label');
    if (state.motionPaused) {
      icon.textContent = '▶';
      label.textContent = 'Play Sky';
      btn.setAttribute('aria-pressed', 'true');
      particles = [];
      drawStaticSky();
    } else {
      icon.textContent = '⏸';
      label.textContent = 'Pause Sky';
      btn.setAttribute('aria-pressed', 'false');
      if (!rafId) tickSky();
    }
  }

  // ==================== NAVIGATION & VIEW TRANSITIONS ====================
  function applyPageDOM(pageId) {
    state.currentPage = pageId;
    document.querySelectorAll('.page-view').forEach((section) => {
      const match = section.dataset.page === pageId;
      section.hidden = !match;
      section.classList.toggle('is-active', match);
    });

    document.querySelectorAll('.nav-pill').forEach((btn) => {
      const active = btn.dataset.nav === pageId;
      btn.classList.toggle('is-active', active);
      if (active) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (pageId !== 'memories') {
      stopStoryAutoplay();
    }

    if (window.location.hash !== `#${pageId}`) {
      history.replaceState(null, '', `#${pageId}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function focusPageHeading(pageId) {
    const heading = document.querySelector(`#page-${pageId} h1`);
    if (heading) heading.focus({ preventScroll: true });
  }

  function navigateTo(pageId) {
    if (!PAGE_ORDER.includes(pageId)) pageId = 'home';
    if (pageId === state.currentPage) return;

    playChime(587.33, 0.16);

    if (!document.startViewTransition) {
      applyPageDOM(pageId);
      focusPageHeading(pageId);
      return;
    }

    const transition = document.startViewTransition(() => {
      applyPageDOM(pageId);
    });

    transition.finished.finally(() => {
      focusPageHeading(pageId);
    });
  }

  // ==================== NAME PERSONALIZATION & COUNTDOWN ====================
  function syncHerName() {
    document.getElementById('gf-name-display').textContent = state.gfName;
    document.getElementById('letter-recipient').textContent = state.gfName;
    document.getElementById('letter-name-inline').textContent = state.gfName;
  }

  function updateCountdown() {
    const now = new Date();
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-minutes');
    const secsEl = document.getElementById('cd-seconds');
    const statusEl = document.getElementById('cd-status');
    const pillEl = document.getElementById('countdown-pill');

    const target2027 = new Date(2027, 0, 1, 0, 0, 0);
    const diff = target2027.getTime() - now.getTime();

    if (diff <= 0) {
      hoursEl.textContent = '20';
      minsEl.textContent = '27';
      secsEl.textContent = '✨';
      statusEl.textContent = 'Happy New Year 2027!';
      pillEl.textContent = '2027 is here with you';
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
    statusEl.textContent = 'Until 2027 ✨';
  }

  // ==================== PAGE 1: POLAROID DECK ====================
  function renderPolaroidDeck() {
    const photo = PHOTOS[state.deckIndex];
    const img = document.getElementById('deck-photo');
    img.src = photo.src;
    img.alt = photo.title;
    document.getElementById('deck-caption').textContent = photo.title;
    document.getElementById('deck-counter').textContent = `${state.deckIndex + 1} / ${PHOTOS.length} • Tap photo to shuffle`;
  }

  function stepPolaroidDeck(delta) {
    state.deckIndex = (state.deckIndex + delta + PHOTOS.length) % PHOTOS.length;
    renderPolaroidDeck();
    playChime(698.46, 0.14);
  }

  // ==================== PAGE 2: GALLERY & STORY ====================
  function getFilteredPhotos() {
    if (state.galleryFilter === 'all') return PHOTOS;
    if (state.galleryFilter === 'favorites') {
      return PHOTOS.filter((p) => state.favorites.has(p.id));
    }
    return PHOTOS.filter((p) => p.category === state.galleryFilter);
  }

  function updateFavCountBadge() {
    document.getElementById('fav-count-badge').textContent = String(state.favorites.size);
  }

  function toggleFavorite(photoId) {
    if (state.favorites.has(photoId)) {
      state.favorites.delete(photoId);
    } else {
      state.favorites.add(photoId);
      playChime(880, 0.18);
      spawnFirework();
    }
    saveStorage(STORAGE_KEYS.favorites, Array.from(state.favorites));
    updateFavCountBadge();
    renderGallery();
    renderStoryPlayer();
    syncDialogControls();
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    const empty = document.getElementById('gallery-empty');
    const list = getFilteredPhotos();

    grid.innerHTML = '';

    if (list.length === 0) {
      grid.hidden = true;
      empty.hidden = state.galleryMode !== 'grid';
      return;
    }

    empty.hidden = true;
    grid.hidden = state.galleryMode !== 'grid';

    const frag = document.createDocumentFragment();
    list.forEach((photo, idx) => {
      const card = document.createElement('article');
      card.className = `photo-card${photo.landscape ? ' is-landscape' : ''}`;

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'photo-open-btn';
      openBtn.setAttribute('aria-label', `Open ${photo.title} in full view`);
      openBtn.addEventListener('click', () => openLightbox(list, idx));

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      openBtn.appendChild(img);

      const footer = document.createElement('div');
      footer.className = 'photo-card-footer';

      const textBox = document.createElement('div');
      textBox.style.minWidth = '0';
      const title = document.createElement('p');
      title.className = 'photo-card-title';
      title.textContent = photo.title;
      const sub = document.createElement('span');
      sub.className = 'photo-card-sub';
      sub.textContent = `Memory #${photo.id + 1}`;
      textBox.append(title, sub);

      const faved = state.favorites.has(photo.id);
      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = `fav-heart-btn${faved ? ' is-faved' : ''}`;
      favBtn.setAttribute('aria-label', faved ? `Remove ${photo.title} from favorites` : `Add ${photo.title} to favorites`);
      favBtn.textContent = faved ? '♥' : '♡';
      favBtn.addEventListener('click', () => toggleFavorite(photo.id));

      footer.append(textBox, favBtn);
      card.append(openBtn, footer);
      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  function renderStoryPlayer() {
    const player = document.getElementById('story-player');
    const list = getFilteredPhotos();
    if (state.galleryMode !== 'story') {
      player.hidden = true;
      return;
    }

    if (list.length === 0) {
      player.hidden = true;
      document.getElementById('gallery-empty').hidden = false;
      return;
    }

    document.getElementById('gallery-empty').hidden = true;
    player.hidden = false;

    if (state.storyIndex >= list.length) state.storyIndex = 0;
    const photo = list[state.storyIndex];

    const img = document.getElementById('story-image');
    img.src = photo.src;
    img.alt = photo.title;
    document.getElementById('story-tag').textContent = photo.category.toUpperCase();
    document.getElementById('story-caption').textContent = `${photo.title} — ${photo.caption}`;
    document.getElementById('story-progress').textContent = `${state.storyIndex + 1} / ${list.length}`;

    const favBtn = document.getElementById('story-fav-btn');
    const faved = state.favorites.has(photo.id);
    favBtn.textContent = faved ? '♥ Favorited' : '♡ Favorite';

    const thumbs = document.getElementById('story-thumbs');
    thumbs.innerHTML = '';
    list.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `story-thumb-btn${idx === state.storyIndex ? ' is-active' : ''}`;
      btn.setAttribute('aria-label', `Jump to ${p.title}`);
      btn.addEventListener('click', () => {
        state.storyIndex = idx;
        renderStoryPlayer();
      });
      const tImg = document.createElement('img');
      tImg.src = p.src;
      tImg.alt = '';
      tImg.loading = 'lazy';
      btn.appendChild(tImg);
      thumbs.appendChild(btn);
    });
  }

  function stepStory(delta) {
    const list = getFilteredPhotos();
    if (!list.length) return;
    state.storyIndex = (state.storyIndex + delta + list.length) % list.length;
    renderStoryPlayer();
  }

  function stopStoryAutoplay() {
    if (state.storyTimer) {
      clearInterval(state.storyTimer);
      state.storyTimer = null;
    }
    const btn = document.getElementById('story-autoplay-btn');
    if (btn) btn.textContent = '▶ Start Auto-Play';
  }

  function toggleStoryAutoplay() {
    if (state.storyTimer) {
      stopStoryAutoplay();
      return;
    }
    document.getElementById('story-autoplay-btn').textContent = '⏸ Pause Slideshow';
    state.storyTimer = setInterval(() => stepStory(1), 3200);
  }

  // ==================== LIGHTBOX DIALOG WITH TOP-LAYER EXIT FALLBACK ====================
  const photoDialog = document.getElementById('photo-dialog');
  let supportsDisplayTransition;

  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closePhotoDialog() {
    if (!photoDialog.open) return;
    if (!supportsTopLayerExit()) {
      photoDialog.setAttribute('data-closing', '');
      const animations = photoDialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 1200))
        ]);
      }
      if (!photoDialog.hasAttribute('data-closing')) return;
      photoDialog.removeAttribute('data-closing');
    }
    photoDialog.close();
  }

  function syncDialogControls() {
    const photo = state.lightboxList[state.lightboxIndex];
    if (!photo) return;
    const img = document.getElementById('dialog-img');
    img.src = photo.src;
    img.alt = photo.title;
    document.getElementById('dialog-badge').textContent = `Best of 2026 • ${photo.category}`;
    document.getElementById('dialog-caption').textContent = `${photo.title} — ${photo.caption}`;
    document.getElementById('dialog-counter').textContent = `${state.lightboxIndex + 1} / ${state.lightboxList.length}`;

    const favBtn = document.getElementById('dialog-fav-btn');
    const faved = state.favorites.has(photo.id);
    favBtn.classList.toggle('is-faved', faved);
    favBtn.textContent = faved ? '♥ Favorited' : '♡ Favorite';
  }

  function openLightbox(list, index) {
    state.lightboxList = list;
    state.lightboxIndex = index;
    syncDialogControls();
    if (!photoDialog.open) {
      photoDialog.showModal();
    }
  }

  function stepLightbox(delta) {
    if (!state.lightboxList.length) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxList.length) % state.lightboxList.length;
    syncDialogControls();
    playChime(659.25, 0.12);
  }

  // ==================== PAGE 3: 2026 WRAPPED ====================
  function renderWrappedCards() {
    const grid = document.getElementById('wrapped-cards-grid');
    grid.innerHTML = '';

    WRAPPED_CHAPTERS.forEach((item, idx) => {
      const photo = PHOTOS[item.photoIndex];
      const isFlipped = state.flippedWrapped.has(idx);

      const card = document.createElement('article');
      card.className = `wrapped-card${isFlipped ? ' is-flipped' : ''}`;

      const top = document.createElement('div');
      top.className = 'wrapped-card-top';
      const chapter = document.createElement('span');
      chapter.className = 'wrapped-chapter';
      chapter.textContent = item.chapter;
      top.appendChild(chapter);

      const thumb = document.createElement('div');
      thumb.className = 'wrapped-thumb';
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.title;
      img.loading = 'lazy';
      thumb.appendChild(img);

      const h3 = document.createElement('h3');
      h3.textContent = item.title;

      const body = document.createElement('div');
      if (isFlipped) {
        body.className = 'wrapped-secret';
        body.textContent = item.secret;
      } else {
        body.style.color = 'var(--muted)';
        body.style.fontSize = '0.9rem';
        body.textContent = item.tease;
      }

      const actions = document.createElement('div');
      actions.className = 'wrapped-card-actions';

      const flipBtn = document.createElement('button');
      flipBtn.type = 'button';
      flipBtn.className = isFlipped ? 'btn-ghost-sm' : 'btn-secondary';
      flipBtn.textContent = isFlipped ? 'Hide Note' : 'Reveal Story ✨';
      flipBtn.addEventListener('click', () => {
        if (state.flippedWrapped.has(idx)) {
          state.flippedWrapped.delete(idx);
        } else {
          state.flippedWrapped.add(idx);
          playChime(783.99, 0.2);
          spawnFirework();
        }
        renderWrappedCards();
      });

      const viewPhotoBtn = document.createElement('button');
      viewPhotoBtn.type = 'button';
      viewPhotoBtn.className = 'btn-ghost-sm';
      viewPhotoBtn.textContent = 'Open Photo';
      viewPhotoBtn.addEventListener('click', () => openLightbox(PHOTOS, item.photoIndex));

      actions.append(flipBtn, viewPhotoBtn);
      card.append(top, thumb, h3, body, actions);
      grid.appendChild(card);
    });
  }

  let currentRouletteIndex = 0;
  function spinMemoryRoulette() {
    currentRouletteIndex = Math.floor(Math.random() * PHOTOS.length);
    const photo = PHOTOS[currentRouletteIndex];
    const box = document.getElementById('memory-roulette-box');
    box.hidden = false;
    document.getElementById('roulette-img').src = photo.src;
    document.getElementById('roulette-img').alt = photo.title;
    document.getElementById('roulette-title').textContent = photo.title;
    document.getElementById('roulette-note').textContent = photo.caption;
    launchFireworkShow(2);
  }

  // ==================== PAGE 4: LOVE LETTER & 12 REASONS ====================
  function openWaxSealLetter() {
    if (state.letterOpened) return;
    state.letterOpened = true;
    document.getElementById('envelope-closed').hidden = true;
    document.getElementById('letter-paper').hidden = false;
    launchFireworkShow(3);

    const target = document.getElementById('letter-typed-body');
    const sig = document.getElementById('letter-signature');
    target.textContent = '';
    sig.hidden = true;

    if (state.motionPaused) {
      target.textContent = LETTER_TEXT;
      sig.hidden = false;
      return;
    }

    let pos = 0;
    clearInterval(state.typingTimer);
    state.typingTimer = setInterval(() => {
      pos += 2;
      target.textContent = LETTER_TEXT.slice(0, pos);
      if (pos >= LETTER_TEXT.length) {
        clearInterval(state.typingTimer);
        state.typingTimer = null;
        sig.hidden = false;
      }
    }, 24);
  }

  function revealFullLetterNow() {
    clearInterval(state.typingTimer);
    state.typingTimer = null;
    document.getElementById('letter-typed-body').textContent = LETTER_TEXT;
    document.getElementById('letter-signature').hidden = false;
  }

  function resealLetter() {
    clearInterval(state.typingTimer);
    state.typingTimer = null;
    state.letterOpened = false;
    document.getElementById('letter-paper').hidden = true;
    document.getElementById('envelope-closed').hidden = false;
  }

  function renderReasons() {
    const grid = document.getElementById('reasons-grid');
    grid.innerHTML = '';
    document.getElementById('reasons-unlocked-count').textContent = String(state.openReasons.size);

    REASONS_2026.forEach((reason, idx) => {
      const isOpen = state.openReasons.has(idx);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `reason-card${isOpen ? ' is-open' : ''}`;

      const num = document.createElement('span');
      num.className = 'reason-num';
      num.textContent = `#${String(idx + 1).padStart(2, '0')}`;

      const text = document.createElement('span');
      if (isOpen) {
        text.className = 'reason-text';
        text.textContent = reason;
      } else {
        text.className = 'reason-locked';
        text.textContent = 'Tap golden seal to unlock reason ✨';
      }

      card.append(num, text);
      card.addEventListener('click', () => {
        if (!state.openReasons.has(idx)) {
          state.openReasons.add(idx);
          saveStorage(STORAGE_KEYS.reasons, Array.from(state.openReasons));
          playChime(659.25 + idx * 24, 0.16);
          renderReasons();
        }
      });

      grid.appendChild(card);
    });
  }

  // ==================== PAGE 5: 2027 WISHES & LANTERNS ====================
  function renderPromises() {
    const list = document.getElementById('promises-list');
    list.innerHTML = '';
    document.getElementById('promises-done-count').textContent = String(state.donePromises.size);

    PROMISES_2027.forEach((text, idx) => {
      const checked = state.donePromises.has(idx);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `promise-item${checked ? ' is-checked' : ''}`;
      btn.setAttribute('aria-pressed', String(checked));

      const box = document.createElement('span');
      box.className = 'promise-check';
      box.textContent = checked ? '✓' : '';

      const label = document.createElement('span');
      label.textContent = text;

      btn.append(box, label);
      btn.addEventListener('click', () => {
        if (state.donePromises.has(idx)) {
          state.donePromises.delete(idx);
        } else {
          state.donePromises.add(idx);
          playChime(783.99, 0.2);
          spawnFirework();
        }
        saveStorage(STORAGE_KEYS.promises, Array.from(state.donePromises));
        renderPromises();
      });

      list.appendChild(btn);
    });
  }

  function renderLanterns() {
    const sky = document.getElementById('lantern-sky');
    sky.innerHTML = '';
    document.getElementById('lantern-count-pill').textContent = `${state.lanterns.length} Floating`;

    state.lanterns.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'lantern-card';

      const wish = document.createElement('p');
      wish.className = 'lantern-wish';
      wish.textContent = `“${item.text}”`;

      const footer = document.createElement('div');
      footer.className = 'lantern-footer';

      const tag = document.createElement('span');
      tag.textContent = `🏮 ${item.by || '2027 Wish'}`;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'lantern-remove-btn';
      removeBtn.setAttribute('aria-label', 'Remove wish lantern');
      removeBtn.textContent = '✕';
      removeBtn.addEventListener('click', () => {
        state.lanterns = state.lanterns.filter((l) => l.id !== item.id);
        saveStorage(STORAGE_KEYS.lanterns, state.lanterns);
        renderLanterns();
      });

      footer.append(tag, removeBtn);
      card.append(wish, footer);
      sky.appendChild(card);
    });
  }

  function drawFortune() {
    const banner = document.getElementById('fortune-banner');
    const textEl = document.getElementById('fortune-text');
    const pick = FORTUNES_2027[Math.floor(Math.random() * FORTUNES_2027.length)];
    textEl.textContent = pick;
    banner.hidden = false;
    launchFireworkShow(2);
  }

  // ==================== WIRE EVENTS & INIT ====================
  function bindEvents() {
    // Nav & portal buttons
    document.addEventListener('click', (e) => {
      const navTrigger = e.target.closest('[data-nav]');
      if (navTrigger) {
        navigateTo(navTrigger.dataset.nav);
      }
    });

    // Footer Prev/Next page buttons
    document.getElementById('footer-prev-page').addEventListener('click', () => {
      const idx = PAGE_ORDER.indexOf(state.currentPage);
      navigateTo(PAGE_ORDER[(idx - 1 + PAGE_ORDER.length) % PAGE_ORDER.length]);
    });
    document.getElementById('footer-next-page').addEventListener('click', () => {
      const idx = PAGE_ORDER.indexOf(state.currentPage);
      navigateTo(PAGE_ORDER[(idx + 1) % PAGE_ORDER.length]);
    });

    // Header Motion & Sound controls
    document.getElementById('toggle-motion-btn').addEventListener('click', () => {
      state.motionPaused = !state.motionPaused;
      updateMotionControls();
    });

    document.getElementById('toggle-sound-btn').addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      const btn = document.getElementById('toggle-sound-btn');
      btn.classList.toggle('is-on', state.soundOn);
      document.getElementById('sound-icon').textContent = state.soundOn ? '🔊' : '🔇';
      document.getElementById('sound-label').textContent = state.soundOn ? 'Chimes On' : 'Chimes Off';
      if (state.soundOn) playSparkleChord();
    });

    // Home Page actions
    document.getElementById('launch-fireworks-btn').addEventListener('click', () => {
      if (state.motionPaused) {
        state.motionPaused = false;
        updateMotionControls();
      }
      launchFireworkShow(7);
    });

    document.getElementById('name-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('gf-name-input');
      const val = input.value.trim();
      if (!val) return;
      state.gfName = val;
      saveStorage(STORAGE_KEYS.name, val);
      syncHerName();
      input.value = '';
      launchFireworkShow(3);
    });

    document.getElementById('polaroid-deck-btn').addEventListener('click', () => stepPolaroidDeck(1));
    document.getElementById('deck-prev-btn').addEventListener('click', () => stepPolaroidDeck(-1));
    document.getElementById('deck-next-btn').addEventListener('click', () => stepPolaroidDeck(1));
    document.getElementById('deck-open-lightbox-btn').addEventListener('click', () => openLightbox(PHOTOS, state.deckIndex));

    // Gallery Filters & Mode Switch
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.galleryFilter = pill.dataset.filter;
        state.storyIndex = 0;
        document.querySelectorAll('.filter-pill').forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderGallery();
        renderStoryPlayer();
      });
    });

    document.getElementById('reset-filter-btn').addEventListener('click', () => {
      document.querySelector('.filter-pill[data-filter="all"]').click();
    });

    document.getElementById('mode-grid-btn').addEventListener('click', () => {
      state.galleryMode = 'grid';
      stopStoryAutoplay();
      document.getElementById('mode-grid-btn').classList.add('is-active');
      document.getElementById('mode-grid-btn').setAttribute('aria-pressed', 'true');
      document.getElementById('mode-story-btn').classList.remove('is-active');
      document.getElementById('mode-story-btn').setAttribute('aria-pressed', 'false');
      renderGallery();
      renderStoryPlayer();
    });

    document.getElementById('mode-story-btn').addEventListener('click', () => {
      state.galleryMode = 'story';
      document.getElementById('mode-story-btn').classList.add('is-active');
      document.getElementById('mode-story-btn').setAttribute('aria-pressed', 'true');
      document.getElementById('mode-grid-btn').classList.remove('is-active');
      document.getElementById('mode-grid-btn').setAttribute('aria-pressed', 'false');
      renderGallery();
      renderStoryPlayer();
    });

    document.getElementById('story-prev-btn').addEventListener('click', () => stepStory(-1));
    document.getElementById('story-next-btn').addEventListener('click', () => stepStory(1));
    document.getElementById('story-autoplay-btn').addEventListener('click', toggleStoryAutoplay);
    document.getElementById('story-fav-btn').addEventListener('click', () => {
      const list = getFilteredPhotos();
      if (list[state.storyIndex]) toggleFavorite(list[state.storyIndex].id);
    });
    document.getElementById('story-open-modal-btn').addEventListener('click', () => {
      const list = getFilteredPhotos();
      if (list[state.storyIndex]) openLightbox(list, state.storyIndex);
    });

    // Lightbox Dialog Controls
    document.getElementById('dialog-close-btn').addEventListener('click', closePhotoDialog);
    document.getElementById('dialog-prev-btn').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('dialog-next-btn').addEventListener('click', () => stepLightbox(1));
    document.getElementById('dialog-fav-btn').addEventListener('click', () => {
      const photo = state.lightboxList[state.lightboxIndex];
      if (photo) toggleFavorite(photo.id);
    });
    document.getElementById('dialog-celebrate-btn').addEventListener('click', () => launchFireworkShow(4));

    photoDialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closePhotoDialog();
    });

    photoDialog.addEventListener('click', (event) => {
      if (event.target === photoDialog) closePhotoDialog();
    });

    document.addEventListener('keydown', (e) => {
      if (photoDialog.open) {
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      } else if (state.currentPage === 'memories' && state.galleryMode === 'story') {
        if (e.key === 'ArrowLeft') stepStory(-1);
        if (e.key === 'ArrowRight') stepStory(1);
      }
    });

    // Page 3: Wrapped & Roulette
    document.getElementById('spin-memory-btn').addEventListener('click', spinMemoryRoulette);
    document.getElementById('roulette-respin-btn').addEventListener('click', spinMemoryRoulette);
    document.getElementById('roulette-zoom-btn').addEventListener('click', () => openLightbox(PHOTOS, currentRouletteIndex));

    // Page 4: Letter & Reasons
    document.getElementById('break-seal-btn').addEventListener('click', openWaxSealLetter);
    document.getElementById('reveal-all-letter-btn').addEventListener('click', revealFullLetterNow);
    document.getElementById('reseal-letter-btn').addEventListener('click', resealLetter);
    document.getElementById('unlock-all-reasons-btn').addEventListener('click', () => {
      REASONS_2026.forEach((_, idx) => state.openReasons.add(idx));
      saveStorage(STORAGE_KEYS.reasons, Array.from(state.openReasons));
      renderReasons();
      launchFireworkShow(3);
    });

    // Page 5: Wishes & Lanterns
    document.getElementById('draw-fortune-btn').addEventListener('click', drawFortune);
    document.getElementById('another-fortune-btn').addEventListener('click', drawFortune);
    document.getElementById('lantern-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('lantern-input');
      const text = input.value.trim();
      if (!text) return;
      state.lanterns.unshift({
        id: `u_${Date.now()}`,
        text,
        by: state.gfName
      });
      saveStorage(STORAGE_KEYS.lanterns, state.lanterns);
      input.value = '';
      renderLanterns();
      launchFireworkShow(3);
    });

    window.addEventListener('resize', resizeCanvas);
  }

  function init() {
    resizeCanvas();
    updateMotionControls();
    syncHerName();
    updateCountdown();
    setInterval(updateCountdown, 1000);

    renderPolaroidDeck();
    updateFavCountBadge();
    renderGallery();
    renderWrappedCards();
    renderReasons();
    renderPromises();
    renderLanterns();
    bindEvents();

    const initialHash = window.location.hash.replace('#', '');
    if (PAGE_ORDER.includes(initialHash) && initialHash !== 'home') {
      applyPageDOM(initialHash);
    }

    if (!state.motionPaused) {
      setTimeout(() => spawnFirework(), 500);
    }
  }

  init();
})();
