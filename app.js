/* ============================================================
   EYSI CLICKS — app.js
   Object-Oriented Portfolio Architecture
   Sections:
     0. PHOTO DATA — add or remove your photos here
     1. Domain Model & Repository (PhotoAsset, PortfolioRepository)
     2. ViewTransitionCoordinator (Same-Document View Transitions API)
     3. ThemeManager (Daylight / Darkroom)
     5. CurtainController (Opening Curtain), SmoothScroll (Lenis)
     6. GalleryPresenter (Tabs, Current Photo, Plain Strip Fallback & Hero Frames)
     7. TelemetryHudController (Navbar Hide/Show, Scrollspy, Back-to-Top)
     8. Motion & WebGL Controllers:
        8.  EditorialMotionController (Kinetic Type & Scroll Reveals)
        8b. HeroFanController (5-Card Hero Fan)
        8c. ScrollMotionController (GSAP ScrollTrigger Scenes)
        8d. SpecularEdgeController (WebGL2 Rim Light on Buttons)
        8e. JellyTabsController (Spring Category Tabs)
        8f. SpotlightCardController (Pointer Spotlight on Coverage Cards)
        8h. WorksCarousel (WebGL2 Bending Row, the Selected Works View)
        8i. FilmGrainController (Living Page Film Grain)
     9. Application Bootstrap
   ============================================================ */


/* ── 0. PHOTO DATA — JUST PASTE THE FILE PATH IN ── */

const CATS = ['predebut', 'events', 'institutional'];

const photoData = {

  predebut: {
    portrait: [
      { src: "predebut/portrait/EYSI-2-22.jpg", caption: "Avegail @18", alt: "Debutante in a pink satin gown and long gloves holding pink and white roses in front of a garden fountain" },
      { src: "predebut/portrait/EYSI-5-5.jpg", caption: "Trisha @20", alt: "Young woman in a black off-shoulder top seated outdoors, gazing past the camera with trees behind her" },
      { src: "predebut/portrait/EYSI-6-3.jpg", caption: "Anne @20", alt: "Young woman in a white dress holding a small bouquet against a stone wall beside a wooden door" },
      { src: "predebut/portrait/EYSI-7-3.jpg", caption: "Anne @20", alt: "Young woman in a white dress seated on garden rocks beside a weathered wooden fence" },
      { src: "predebut/portrait/EYSI-8-3.jpg", caption: "Anne @20", alt: "Candid outdoor portrait of a young woman bathed in soft daylight" }
    ],
    landscape: [
      { src: "predebut/landscape/EYSI-1-62.jpg", caption: "Avegail @18", alt: "Debutante in a pink satin gown and long gloves resting a hand on a railing among leafy trees" },
      { src: "predebut/landscape/EYSI-3-16.jpg", caption: "Avegail @18", alt: "Debutante in a pink satin dress spreading her gloved arms along a railing above a pool and garden" },
      { src: "predebut/landscape/EYSI-4-9.jpg", caption: "Trisha @20", alt: "Young woman in a black off-shoulder top framed by soft out-of-focus leaves" }
    ],
  },

  events: {
    portrait: [
      { src: "events/portrait/EYSI-7-3.jpg", caption: "Eddie @75", alt: "Eddie in a light blue shirt standing beside his blue birthday cake and the Eddie @75 sign" },
      { src: "events/portrait/EYSI-8-3.jpg", caption: "Eddie @75", alt: "Eddie embraced by a smiling woman in front of a gold, white and navy balloon wall" }
    ],
    landscape: [
      { src: "events/landscape/EYSI-1-62.jpg", caption: "Pulo Ati-Atihan", alt: "Young man with face paint and blackened hands touching a red-painted sign during the street festival" },
      { src: "events/landscape/EYSI-1.jpg", caption: "Khel Pangilinan", alt: "Singer in sunglasses and a denim jacket singing with a hand on his chest under pink and green stage lights" },
      { src: "events/landscape/EYSI-2-22.jpg", caption: "Pulo Ati-Atihan", alt: "Black-and-white street scene of smiling festival-goers with face paint as a Santo Niño statue is raised above the crowd" },
      { src: "events/landscape/EYSI-3-16.jpg", caption: "Pulo Ati-Atihan", alt: "Festival performer in white body paint with a black spider design and a fringed skirt walking through the crowd" },
      { src: "events/landscape/EYSI-4-9.jpg", caption: "Pulo Ati-Atihan", alt: "Woman in white photographing the procession with her phone while holding a Santo Niño statue in a green robe" },
      { src: "events/landscape/EYSI-5-5.jpg", caption: "Eddie @75", alt: "Three young women in light blue dresses posing on a tufted armchair before the Eddie @75 backdrop" },
      { src: "events/landscape/EYSI-5.jpg", caption: "Khel Pangilinan", alt: "Singer in a denim jacket and sunglasses performing beside a guitarist under bright stage lights" },
      { src: "events/landscape/EYSI-6-3.jpg", caption: "Eddie @75", alt: "Eddie seated in a tufted armchair in front of the glowing Eddie @75 sign" },
      { src: "events/landscape/EYSI-9.jpg", caption: "Khel Pangilinan", alt: "Singer in sunglasses and a denim jacket raising both arms to the crowd under bright yellow stage lights" },
      { src: "events/landscape/EYSI-12.jpg", caption: "Khel Pangilinan", alt: "Singer in sunglasses and a denim jacket performing into a microphone under purple and green stage lights" },
      { src: "events/landscape/EYSI-19.jpg", caption: "Eddie @75", alt: "Illuminated neon Happy Birthday sign behind a blue milestone cake with gold candles" },
      { src: "events/landscape/EYSI-5-e75.jpg", caption: "Eddie @75", alt: "Matriarch in white lace seated gracefully in a tufted armchair surrounded by balloons" },
      { src: "events/landscape/EYSI-45.jpg", caption: "Eddie @75", alt: "Celebrant Eddie waving joyfully to cheering guests upon his grand entrance" },
      { src: "events/landscape/EYSI-53.jpg", caption: "Eddie @75", alt: "Daughter tenderly cupping Eddie's cheek during an affectionate embrace" },
      { src: "events/landscape/EYSI-57.jpg", caption: "Eddie @75", alt: "Eddie in a blue cap standing arm in arm with an older woman in white lace near the buffet" },
      { src: "events/landscape/EYSI-77.jpg", caption: "Eddie @75", alt: "Eddie blowing out his birthday candles as delicate smoke drifts before a glowing neon sign" },
      { src: "events/landscape/EYSI-78.jpg", caption: "Eddie @75", alt: "Celebrant Eddie addressing his family and guests with a microphone from his armchair" },
      { src: "events/landscape/EYSI-100.jpg", caption: "Eddie @75", alt: "Eddie smiling joyfully as he opens a lucky red envelope during the celebration" },
      { src: "events/landscape/EYSI-114.jpg", caption: "Eddie @75", alt: "Daughter wiping away tears of joy during a heartfelt speech for her father" },
      { src: "events/landscape/EYSI-165.jpg", caption: "Eddie @75", alt: "Eddie smiling warmly while watching video messages from overseas family on an iPad" }
    ],
  },

  institutional: {
    landscape: [
      { src: "institutional/EYSI-32.jpg", caption: "Baccalaureate Mass", alt: "Minister in white holding up a communion host over a gold ciborium during the mass" },
      { src: "institutional/EYSI-37.jpg", caption: "Baccalaureate Mass", alt: "Students in Filipiniana attire talking at red-draped banquet tables" },
      { src: "institutional/EYSI-41.jpg", caption: "Baccalaureate Mass", alt: "Students laughing and clapping at a banquet table set with red cloths and glassware" },
      { src: "institutional/EYSI-55.jpg", caption: "Baccalaureate Mass", alt: "Smiling student holding certificates of recognition beside a classmate in a barong" },
      { src: "institutional/EYSI-109.jpg", caption: "UC - PNC Foundation Week 2026", alt: "Black-and-white photo of a dancer lying back on the floor with one fist raised as another dancer stretches behind" },
      { src: "institutional/EYSI-145.jpg", caption: "UC - PNC Foundation Week 2026", alt: "Folk dancer in a blue gown dipped by her partner in a vest and hat as the crowd watches from the stands" },
      { src: "institutional/EYSI-152.jpg", caption: "UC - PNC Foundation Week 2026", alt: "Black-and-white photo of a dancer in a white suit kicking high during a performance in the gym" },
      { src: "institutional/EYSI-189.jpg", caption: "UC - PNC Foundation Week 2026", alt: "Black-and-white photo of a cheerleader mid-air in a toe-touch jump before a packed gym" },
      { src: "institutional/EYSI-1.jpg", caption: "Academic Excellence Award", alt: "Wide view of an awards hall with a lit stage, banner and decorated banquet tables" },
      { src: "institutional/EYSI-21.jpg", caption: "Academic Excellence Award", alt: "Guest raising a phone to photograph the awards ceremony in a softly lit hall" },
      { src: "institutional/EYSI-26.jpg", caption: "Academic Excellence Award", alt: "Live band in matching mint outfits performing on stage during the awards night" },
      { src: "institutional/EYSI-35.jpg", caption: "Academic Excellence Award", alt: "Guests in barong shirts smiling and applauding at a banquet table" },
      { src: "institutional/EYSI-36.jpg", caption: "Academic Excellence Award", alt: "Man in a white barong standing near the stage as colorful beams of light fan out" },
      { src: "institutional/EYSI-42.jpg", caption: "Academic Excellence Award", alt: "Graduates wearing yellow sashes standing together at the awards dinner" },
      { src: "institutional/EYSI-5.jpg", caption: "Academic Excellence Award", alt: "Table number card glowing among crystal glasses and warm candlelight" },
      { src: "institutional/EYSI-57.jpg", caption: "Academic Excellence Award", alt: "Three awardees on stage holding framed plaques beneath the Academic Excellence Award banner" },
      { src: "institutional/EYSI-63.jpg", caption: "Academic Excellence Award", alt: "Host presenting an awardee on stage under bright pink stage lighting" },
      { src: "institutional/EYSI-7.jpg", caption: "Academic Excellence Award", alt: "Two guests taking a selfie amid golden stage light at the venue" }
    ],
  },

};

// Lite mode, set in index.html before first paint for phones with 2 GB of memory or less, two
// cores or fewer, or data saver on: the film grain and velocity band hold still, the rim
// lights stay off, and the centred photo in Selected Works stops at the 960px file.
// Everything else, including the carousel itself, is the same.
const LITE_DEVICE = typeof document !== 'undefined'
  && Boolean(document.documentElement?.classList?.contains?.('is-lite'));


/* ── 1. DOMAIN MODEL & REPOSITORY ── */

class PhotoAsset {
  #src;
  #webpSrc;
  #caption;
  #alt;
  #category;
  #orientation;
  #index;

  static #OPTICAL_PROFILES = {
    predebut:      'NATURAL LIGHT',
    events:        'NATURAL LIGHT',
    institutional: 'NATURAL LIGHT',
  };

  constructor(entry, category, orientation, index) {
    const normalized = PhotoAsset.#normalizeEntry(entry);
    this.#src         = normalized.src;
    this.#webpSrc     = normalized.src.replace(/\.jpe?g$/i, '.webp');
    this.#caption     = normalized.caption;
    this.#alt         = normalized.alt || '';
    this.#category    = category;
    this.#orientation = orientation;
    this.#index       = index;
  }

  static #normalizeEntry(entry) {
    if (!entry || (typeof entry !== 'object' && typeof entry !== 'string')) {
      return { src: '', caption: 'Cherished Moment', alt: '' };
    }
    if (typeof entry !== 'string') {
      return {
        src: (entry && entry.src) || '',
        caption: (entry && entry.caption) || 'Untitled Moment',
        alt: (entry && entry.alt) || ''
      };
    }
    const filename = entry.split('/').pop().split('.')[0];
    const caption = filename
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
    return { src: entry, caption: caption || 'Cherished Moment', alt: '' };
  }

  get src()         { return this.#src; }
  get webpSrc()     { return this.#webpSrc; }
  // The 960px derivative next to the full WebP (see CLAUDE.md "How to add a photo")
  get gridSrc()     { return this.#webpSrc.replace(/\.webp$/i, '.grid.webp'); }
  get caption()     { return this.#caption; }
  get alt()         { return this.#alt; }
  get category()    { return this.#category; }
  get orientation() { return this.#orientation; }
  get index()       { return this.#index; }

  get visualAlt() {
    if (this.#alt) {
      return `${this.#caption} — ${this.#alt} (${this.plateNumber})`;
    }
    return `${this.#caption} — ${this.categoryLabel} (${this.plateNumber})`;
  }

  get plateNumber() {
    return `PLATE ${String(this.#index + 1).padStart(2, '0')}`;
  }

  get categoryLabel() {
    const labels = {
      predebut:      'Pre-Debut',
      events:        'Events',
      institutional: 'Institutional',
    };
    return labels[this.#category] || 'Portfolio';
  }
}


class PortfolioRepository {
  #rawStore;
  #categories;

  constructor(rawStore, categories = CATS) {
    this.#rawStore   = rawStore;
    this.#categories = [...categories];
  }

  getCategories() {
    return [...this.#categories];
  }

  isValidCategory(cat) {
    return this.#categories.includes(cat);
  }

  hasOrientation(cat, orientation) {
    const list = this.#rawStore[cat]?.[orientation];
    return Array.isArray(list) && list.length > 0;
  }

  getOrientationCount(cat, orientation) {
    const list = this.#rawStore[cat]?.[orientation];
    return Array.isArray(list) ? list.length : 0;
  }

  getCategoryTotalCount(cat) {
    return this.getOrientationCount(cat, 'portrait') + this.getOrientationCount(cat, 'landscape');
  }

  getTotalArchivalPlates() {
    return this.#categories.reduce((sum, cat) => sum + this.getCategoryTotalCount(cat), 0);
  }

  getPhotos(cat, orientation = null) {
    if (!this.#rawStore[cat]) return [];
    if (orientation) {
      const rawList = this.#rawStore[cat][orientation] || [];
      return rawList.map((entry, idx) => new PhotoAsset(entry, cat, orientation, idx));
    }
    const portraits = (this.#rawStore[cat].portrait || []).map(entry => ({ entry, orient: 'portrait' }));
    const landscapes = (this.#rawStore[cat].landscape || []).map(entry => ({ entry, orient: 'landscape' }));
    const merged = PortfolioRepository.#groupByStory([...portraits, ...landscapes]);
    return merged.map(({ entry, orient }, idx) => new PhotoAsset(entry, cat, orient, idx));
  }

  // A "story" is one shoot, identified by its caption. Stories keep the order in which
  // they first appear in photoData; photos inside a story keep portraits-then-landscapes.
  static #groupByStory(items) {
    const order = [];
    const groups = new Map();
    items.forEach(item => {
      const key = PortfolioRepository.storyKey(item.entry);
      if (!groups.has(key)) {
        groups.set(key, []);
        order.push(key);
      }
      groups.get(key).push(item);
    });
    return order.flatMap(key => groups.get(key));
  }

  static storyKey(entryOrAsset) {
    const caption = typeof entryOrAsset === 'string' ? '' : (entryOrAsset?.caption || '');
    return caption.trim().toLowerCase();
  }
}


/* ── 2. VIEW TRANSITION COORDINATOR ── */

class ViewTransitionCoordinator {
  #reducedMotionQuery;

  constructor() {
    this.#reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  }

  get prefersReducedMotion() {
    return this.#reducedMotionQuery.matches;
  }

  run(mutationCallback, afterCallback = null) {
    if (!document.startViewTransition || this.prefersReducedMotion) {
      mutationCallback();
      if (typeof afterCallback === 'function') afterCallback();
      return;
    }

    try {
      const transition = document.startViewTransition(() => {
        mutationCallback();
      });
      // Always handle AbortError when rapid interactions supersede a transition,
      // even when no afterCallback is provided (e.g. rapid ThemeManager toggles).
      transition.ready?.catch(() => {});
      const settled = transition.finished?.catch(() => {});
      if (typeof afterCallback === 'function') {
        if (settled) {
          settled.finally(() => {
            afterCallback();
          });
        } else {
          afterCallback();
        }
      }
    } catch {
      mutationCallback();
      if (typeof afterCallback === 'function') afterCallback();
    }
  }
}


/* ── 3. THEME MANAGER (DAYLIGHT / DARKROOM) ── */

class ThemeManager {
  #storageKey = 'eysiclicks-theme';
  #toggleBtn;
  #toggleLabel;
  #metaThemeColor;
  #transitionCoordinator;

  constructor(transitionCoordinator) {
    this.#transitionCoordinator = transitionCoordinator;
    this.#toggleBtn      = document.getElementById('theme-toggle');
    this.#toggleLabel    = document.getElementById('theme-toggle-label');
    this.#metaThemeColor = document.getElementById('meta-theme-color');
    this.#init();
  }

  #init() {
    // Blocked site data makes localStorage throw; that must not stop the rest of app.js
    let saved = null;
    try { saved = localStorage.getItem(this.#storageKey); } catch {}
    const initial = saved === 'dark' ? 'dark' : 'light';
    this.#applyTheme(initial, false);

    if (this.#toggleBtn) {
      this.#toggleBtn.addEventListener('click', () => {
        const next = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.#transitionCoordinator.run(() => {
          this.#applyTheme(next, true);
        });
      });
    }
  }

  get currentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  #applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem(this.#storageKey, theme); } catch {}
    }

    const isDark = theme === 'dark';
    if (this.#toggleLabel) {
      this.#toggleLabel.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    }
    if (this.#toggleBtn) {
      this.#toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
      );
    }
    if (this.#metaThemeColor) {
      this.#metaThemeColor.setAttribute('content', isDark ? '#0a0a0b' : '#faf8f5');
    }
  }
}


/* ── 5. CURTAIN & SMOOTH SCROLL ── */

// The opening curtain: the name rises out of a mask, a bronze line fills with what is really
// loading (the fonts and the five hero photos), and the curtain lifts into the hero's own
// entrance. index.html decides before first paint whether it plays (once per visit).
class CurtainController {
  static #SHORTEST = 1100; // ms, so the name can be read
  static #LONGEST = 2600;  // ms: slow photos never hold the page back
  static #LIFT = 950;

  #root = document.documentElement;
  #el = document.querySelector('.curtain');
  #waiting = [];
  #lifted = false;

  constructor() {
    const playing = this.#root.classList?.contains?.('is-curtained') && this.#el
      && typeof this.#el.animate === 'function' && typeof requestAnimationFrame === 'function';
    if (!playing) {
      this.#lifted = true;
      this.#root.classList?.remove?.('is-curtained');
      return;
    }
    this.#play();
  }

  // Runs now, or as the curtain starts to lift
  whenLifting(callback) {
    if (this.#lifted) callback();
    else this.#waiting.push(callback);
  }

  #play() {
    const bar = this.#el.querySelector('.curtain-line i');
    const count = this.#el.querySelector('.curtain-count');
    const photos = Array.from(document.querySelectorAll('.hero-card img'));
    const parts = [document.fonts?.ready, ...photos.map(img => img.decode?.())].map(p => Promise.resolve(p));
    let loaded = 0;
    parts.forEach(part => part.catch(() => {}).then(() => { loaded += 1; }));

    const started = performance.now();
    let shown = 0;
    const tick = now => {
      if (this.#lifted) return;
      const time = Math.max(0, now - started);
      const goal = time > CurtainController.#LONGEST ? 1
        : Math.min(loaded / parts.length, time / CurtainController.#SHORTEST);
      shown += (goal - shown) * 0.16;
      if (goal === 1 && shown > 0.985) shown = 1;
      bar.style.transform = `scaleX(${shown.toFixed(4)})`;
      count.textContent = String(Math.round(shown * 100));
      if (shown === 1) this.#lift();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    // A hidden tab runs no frames; it must not come back to a closed curtain
    setTimeout(() => this.#lift(), CurtainController.#LONGEST + 1200);
  }

  #lift() {
    if (this.#lifted) return;
    this.#lifted = true;
    const timing = { duration: CurtainController.#LIFT, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' };
    // The name sinks as the curtain rises, so the two part instead of sliding off together
    this.#el.querySelector('.curtain-inner')?.animate(
      [{ transform: 'none', opacity: 1 }, { transform: 'translateY(42vh)', opacity: 0 }], timing);
    const rise = this.#el.animate([{ transform: 'none' }, { transform: 'translateY(-101%)' }], timing);
    rise.onfinish = () => this.#el.remove();
    this.#root.classList.replace('is-curtained', 'is-lifting');
    setTimeout(() => this.#root.classList.remove('is-lifting'), CurtainController.#LIFT);
    this.#waiting.splice(0).forEach(callback => callback());
  }
}


// Lenis glides the page under a mouse wheel or trackpad and carries the nav links; the GSAP
// ticker drives it, so scroll and scenes move on the same frame. Touch screens keep their own
// scrolling (it is already smooth, and Lenis' listeners would only slow it), and so do reduced
// motion and lite mode: there, to() uses the browser's own scrolling.
class SmoothScroll {
  #lenis = null;
  #travelling = 0;

  constructor(transitionCoordinator) {
    const { Lenis, gsap, ScrollTrigger } = typeof window !== 'undefined' ? window : {};
    if (typeof Lenis !== 'function' || !gsap || !ScrollTrigger || LITE_DEVICE
      || transitionCoordinator?.prefersReducedMotion
      || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    this.#lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, anchors: { lerp: 0.075 } });
    this.#lenis.on('scroll', () => ScrollTrigger.update());
    gsap.ticker.add(time => this.#lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // True while the page is on its way to a chosen place, so scenes that answer to the
  // visitor's own scrolling can hold still
  get travelling() {
    return Date.now() < this.#travelling;
  }

  // Brings an element's top to the top of the window, or its middle to the middle
  to(el, { block = 'start', immediate = false } = {}) {
    if (!el || typeof el.getBoundingClientRect !== 'function') return;
    const rect = el.getBoundingClientRect();
    const free = block === 'center' ? Math.max(0, (window.innerHeight - rect.height) / 2) : 0;
    this.toY(Math.max(0, rect.top + (window.scrollY || 0) - free), immediate);
  }

  toY(top, immediate = false) {
    this.#travelling = Date.now() + (immediate ? 300 : 2500);
    const arrived = () => { this.#travelling = Date.now() + 80; };
    if (this.#lenis) {
      this.#lenis.scrollTo(top, { immediate, duration: 1.4, easing: t => 1 - (1 - t) ** 4, onComplete: arrived });
      return;
    }
    if (typeof window.scrollTo !== 'function') return;
    window.addEventListener('scrollend', arrived, { once: true });
    window.scrollTo(immediate ? { top, behavior: 'instant' } : { top });
  }
}


/* ── 6. GALLERY PRESENTER ── */

// "Selected Works": the tabs pick a category and one shared view (#works-view: the stage, the
// caption, the counter and the arrows) shows it, moving into the open tab's panel. This class
// owns which photo is current; WorksCarousel (section 8h) draws the row and reports where it
// lands. Without WebGL2, or after a lost GPU context, each panel's .works-row takes the
// stage's place: the same photos as a plain sideways-scrolling strip.
class GalleryPresenter {
  #repository;
  #galleryEl;
  #viewEl;
  #stageEl;
  #titleEl;
  #counterEl;
  #altEl;
  #announcerEl;
  #photos = [];
  #index = 0;
  #shownCategory = null;
  // Each category reopens on the photo it was left on
  #lastIndex = new Map();
  #carousel = null;
  #rowFrame = 0;
  #smoothScroll;

  constructor(repository, smoothScroll) {
    this.#repository  = repository;
    this.#smoothScroll = smoothScroll;
    this.#galleryEl   = document.getElementById('gallery');
    this.#viewEl      = document.getElementById('works-view');
    this.#stageEl     = document.getElementById('works-stage');
    this.#titleEl     = document.getElementById('works-title');
    this.#counterEl   = document.getElementById('works-counter');
    this.#altEl       = document.getElementById('works-alt');
    this.#announcerEl = document.getElementById('gallery-announcer');

    // The carousel starts a moment after first paint; until then its empty stage holds the
    // place, so the plain strip never flashes first
    if (typeof WebGL2RenderingContext !== 'undefined') this.#galleryEl?.classList.add('has-carousel');

    this.#populateStaticCounts();
    this.#bindControls();
    this.#bindView();
    this.#bindHeroFrames();
    this.#initDefaultView();
  }

  get activeCategory() {
    const activeTab = document.querySelector('.cat-tab.active');
    return activeTab ? activeTab.dataset.tab : 'events';
  }

  get currentIndex() {
    return this.#index;
  }

  get #carouselView() {
    return Boolean(this.#galleryEl?.classList.contains('has-carousel'));
  }

  switchTab(cat, updateHistory = true, index = null) {
    if (!this.#repository.isValidCategory(cat)) return;

    document.querySelectorAll('.cat-tab').forEach(tab => {
      const isActive = tab.dataset.tab === cat;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
    document.querySelectorAll('.cat-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === 'panel-' + cat);
    });

    this.#showCategory(cat, index);

    if (window.location && typeof history !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.get('tab') !== cat) {
        url.searchParams.set('tab', cat);
        // The hash names a photo of the category being left
        url.hash = '';
        if (updateHistory && typeof history.pushState === 'function') {
          history.pushState({ tab: cat }, '', url);
        } else if (typeof history.replaceState === 'function') {
          history.replaceState({ tab: cat }, '', url);
        }
      }
    }
  }

  // Steps through the open category, wrapping round at both ends
  step(dir) {
    const n = this.#photos.length;
    if (n) this.select((this.#index + dir + n) % n);
  }

  select(index, { move = true, announce = true } = {}) {
    if (!this.#photos.length) return;
    this.#index = Math.max(0, Math.min(index, this.#photos.length - 1));
    this.#lastIndex.set(this.#shownCategory, this.#index);
    const photo = this.#photos[this.#index];
    const position = `${this.#index + 1} of ${this.#photos.length}`;

    if (this.#titleEl) this.#titleEl.textContent = photo.caption;
    if (this.#counterEl) {
      const pad = n => String(n).padStart(2, '0');
      this.#counterEl.textContent = `${pad(this.#index + 1)} / ${pad(this.#photos.length)}`;
    }
    const description = photo.alt ? `${photo.caption}: ${photo.alt}` : photo.caption;
    if (this.#altEl) this.#altEl.textContent = `${description} (${position})`;
    if (announce && this.#announcerEl) this.#announcerEl.textContent = `${description} (${position})`;

    if (!move) return;
    if (this.#carouselView) this.#carousel?.show(this.#index);
    else this.#scrollRowTo(this.#index);
  }

  // The row takes over as the view. An inactive carousel (no WebGL2) leaves the strip.
  attachCarousel(carousel) {
    if (!carousel?.active) {
      this.#fallBackToRow();
      return;
    }
    this.#carousel = carousel;
    carousel.onPass = index => this.select(index, { move: false, announce: false });
    carousel.onSettle = index => this.select(index, { move: false });
    carousel.onLost = () => this.#fallBackToRow();
    carousel.open(this.#photos, this.#index);
  }

  // The page scrolled this far past the held frame (ScrollMotionController)
  driveByScroll(delta) {
    this.#carousel?.drive(delta);
  }

  #reveal(immediate = false) {
    // While the frame can hold still, its start is the place to be: the whole view fits there
    const held = document.documentElement.classList.contains('has-scenes') && this.#carouselView;
    if (held) this.#smoothScroll?.to(this.#galleryEl, { immediate });
    else this.#smoothScroll?.to(this.#viewEl?.parentElement, { block: 'center', immediate });
  }

  #fallBackToRow() {
    this.#carousel = null;
    this.#galleryEl?.classList.remove('has-carousel');
    this.#buildRow(this.#shownCategory, this.#photos);
    this.#scrollRowTo(this.#index, 'instant');
    // The frame no longer holds still, so the page is shorter
    window.ScrollTrigger?.refresh();
  }

  #showCategory(cat, index) {
    const target = index ?? this.#lastIndex.get(cat) ?? 0;
    if (cat === this.#shownCategory) {
      if (index !== null) this.select(target);
      return;
    }
    this.#shownCategory = cat;
    this.#photos = this.#repository.getPhotos(cat);
    const panel = document.getElementById('panel-' + cat);
    if (panel && this.#viewEl) panel.appendChild(this.#viewEl);
    const label = this.#photos[0]?.categoryLabel;
    if (label) {
      this.#stageEl?.setAttribute('aria-label',
        `${label} photos. Left and right arrow keys move between them, Enter enlarges.`);
    }
    if (!this.#carouselView) this.#buildRow(cat, this.#photos);
    this.select(target, { move: false, announce: false });
    if (this.#carouselView) this.#carousel?.open(this.#photos, this.#index);
    else this.#scrollRowTo(this.#index, 'instant');
  }

  #populateStaticCounts() {
    this.#repository.getCategories().forEach(cat => {
      const badge = document.getElementById('count-' + cat);
      if (badge) {
        const count = this.#repository.getCategoryTotalCount(cat);
        badge.textContent = String(count).padStart(2, '0');
      }
    });
  }

  // ── The plain strip (no WebGL2) ──

  #buildRow(cat, photos) {
    const row = document.getElementById('row-' + cat);
    if (!row || row.dataset.built === 'true') return;
    row.dataset.built = 'true';
    row.innerHTML = '';
    row.tabIndex = 0;
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', `${photos[0]?.categoryLabel || 'Category'} photos`);

    photos.forEach(asset => {
      const figure = document.createElement('figure');
      figure.className = 'works-print';
      const picture = document.createElement('picture');
      const source = document.createElement('source');
      source.srcset = asset.gridSrc;
      source.type = 'image/webp';
      const img = document.createElement('img');
      img.src = asset.src;
      img.alt = asset.visualAlt;
      img.width = asset.orientation === 'portrait' ? 800 : 1200;
      img.height = asset.orientation === 'portrait' ? 1200 : 800;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.onerror = () => {
        // The 960px derivative is missing: use the full-size WebP once
        if (source.srcset !== asset.webpSrc) source.srcset = asset.webpSrc;
      };
      picture.appendChild(source);
      picture.appendChild(img);
      figure.appendChild(picture);
      row.appendChild(figure);
    });

    row.addEventListener('scroll', () => {
      if (this.#rowFrame || cat !== this.#shownCategory) return;
      this.#rowFrame = requestAnimationFrame(() => {
        this.#rowFrame = 0;
        this.#readRow(row);
      });
    }, { passive: true });
  }

  #readRow(row) {
    const middle = row.scrollLeft + row.clientWidth / 2;
    let best = this.#index;
    let bestDistance = Infinity;
    Array.from(row.children).forEach((figure, i) => {
      const distance = Math.abs(figure.offsetLeft + figure.offsetWidth / 2 - middle);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    if (best !== this.#index) this.select(best, { move: false, announce: false });
  }

  #scrollRowTo(index, behavior) {
    const row = document.getElementById('row-' + this.#shownCategory);
    const figure = row?.children[index];
    if (!figure || typeof row.scrollTo !== 'function') return;
    const left = figure.offsetLeft + figure.offsetWidth / 2 - row.clientWidth / 2;
    row.scrollTo(behavior ? { left, behavior } : { left });
  }

  // ── Controls ──

  #bindControls() {
    document.querySelectorAll('.cat-tab[data-tab]').forEach(tab => {
      tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
    });

    const tabListEl = document.querySelector('.cat-tabs');
    if (tabListEl) {
      tabListEl.addEventListener('keydown', e => {
        const tabs = Array.from(tabListEl.querySelectorAll('.cat-tab'));
        const currentIndex = tabs.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        let newIndex = null;
        if (e.key === 'ArrowRight') newIndex = (currentIndex + 1) % tabs.length;
        if (e.key === 'ArrowLeft')  newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home')       newIndex = 0;
        if (e.key === 'End')        newIndex = tabs.length - 1;

        if (newIndex !== null) {
          e.preventDefault();
          tabs[newIndex].focus();
          this.switchTab(tabs[newIndex].dataset.tab);
        }
      });
    }

    window.addEventListener('popstate', e => {
      const tab = e?.state?.tab || new URLSearchParams(window.location?.search || '').get('tab');
      if (tab && this.#repository.isValidCategory(tab) && tab !== this.activeCategory) {
        this.switchTab(tab, false);
      }
    });
    window.addEventListener('hashchange', () => this.#openHashPhoto());
  }

  #bindView() {
    document.getElementById('works-prev')?.addEventListener('click', () => this.step(-1));
    document.getElementById('works-next')?.addEventListener('click', () => this.step(1));

    // Keys work anywhere inside a panel: on the stage, the strip or the arrow buttons
    document.querySelectorAll('.cat-panel').forEach(panel => {
      panel.addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        const onStage = e.target === this.#stageEl;
        if (e.key === 'ArrowRight') this.step(1);
        else if (e.key === 'ArrowLeft') this.step(-1);
        else if (e.key === 'Home') this.select(0);
        else if (e.key === 'End') this.select(this.#photos.length - 1);
        else if (onStage && (e.key === 'Enter' || e.key === ' ')) this.#carousel?.toggleFocus();
        else if (e.key !== 'Escape' || !this.#carousel?.closeFocus()) return;
        e.preventDefault();
      });
    });
  }

  // A hero card opens its category on that photo and brings the row into view
  #bindHeroFrames() {
    document.querySelectorAll('.hero-frame').forEach(frame => {
      const handler = () => {
        const cat = frame.dataset.cat;
        const index = this.#findBySlug(cat, frame.dataset.slug);
        if (index === -1) return;
        this.switchTab(cat, false, index);
        this.#reveal();
        this.#stageEl?.focus({ preventScroll: true });
      };

      frame.addEventListener('click', handler);
      frame.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });
  }

  #findBySlug(cat, slug) {
    const wanted = (slug || '').toLowerCase();
    return this.#repository.getPhotos(cat).findIndex(photo =>
      photo.src.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase() === wanted);
  }

  #initDefaultView() {
    const requestedTab = new URLSearchParams(window.location?.search || '').get('tab');
    const startCat = (requestedTab && this.#repository.isValidCategory(requestedTab))
      ? requestedTab
      : this.activeCategory;
    const hash = window.location?.hash || '';
    this.switchTab(startCat, false);
    if (window.location && history?.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', startCat);
      url.hash = hash;
      history.replaceState({ tab: startCat }, '', url);
    }
    this.#openHashPhoto();
  }

  // Links shared from the old photo viewer (#photo-<file name>) land on the same photo here
  #openHashPhoto() {
    const hash = window.location?.hash || '';
    if (!hash.startsWith('#photo-')) return;
    const slug = hash.replace(/^#photo-/, '');

    // File names repeat across categories (Pre-Debut and Events share EYSI-7-3, 8-3, …), so
    // the open category, which ?tab= chose, is searched first
    const categories = this.#repository.getCategories();
    const ordered = [this.activeCategory, ...categories.filter(cat => cat !== this.activeCategory)];
    for (const cat of ordered) {
      const index = this.#findBySlug(cat, slug);
      if (index === -1) continue;
      this.switchTab(cat, false, index);
      this.#reveal(true);
      return;
    }
  }
}


/* ── 7. TELEMETRY HUD & SCROLL CONTINUUM CONTROLLER ── */

class TelemetryHudController {
  #navEl;
  #navLinks;
  #sections;
  #bttBtn;
  #currentSectionId = null;
  #lastScrollY = 0;
  #smoothScroll;

  constructor(smoothScroll) {
    this.#smoothScroll = smoothScroll;
    this.#navEl      = document.getElementById('navbar');
    this.#navLinks   = Array.from(document.querySelectorAll('.nav-link[data-section]'));
    this.#sections   = this.#navLinks
      .map(link => document.getElementById(link.dataset.section))
      .filter(Boolean);
    this.#bttBtn     = document.getElementById('back-to-top');

    this.#bindScroll();
    this.#setupScrollspy();
    this.updateOnScroll();
  }

  updateOnScroll() {
    const scrollY = window.scrollY || 0;
    if (this.#navEl) {
      this.#navEl.classList.toggle('is-scrolled', scrollY > 50);

      // Smart hide-on-scroll-down / show-on-scroll-up
      if (scrollY > 120 && scrollY > this.#lastScrollY + 6) {
        this.#navEl.classList.add('nav-hidden');
      } else if (scrollY < this.#lastScrollY - 6 || scrollY <= 50) {
        this.#navEl.classList.remove('nav-hidden');
      }
      // Lets the reading line move up into the nav's place
      document.documentElement.classList.toggle('nav-away', this.#navEl.classList.contains('nav-hidden'));
    }
    if (this.#bttBtn) {
      this.#bttBtn.classList.toggle('visible', scrollY > 480);
    }
    if (scrollY <= 80 && this.#currentSectionId !== 'hero') {
      this.#setActiveSection('hero');
    }
    // A glide moves a few pixels per frame, so small steps add up until they mean something
    if (Math.abs(scrollY - this.#lastScrollY) > 6) this.#lastScrollY = scrollY;
  }

  #setupScrollspy() {
    if (!this.#sections.length) return;
    if (typeof IntersectionObserver !== 'undefined') {
      // The held hero stays put under About, so several sections can be in the band at once:
      // the furthest one down the page is the one on top
      const inBand = new Set();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) inBand.add(entry.target);
          else inBand.delete(entry.target);
        });
        const top = this.#sections.filter(section => inBand.has(section)).pop();
        if (top) this.#setActiveSection(top.id);
      }, {
        rootMargin: '-20% 0px -60% 0px'
      });
      this.#sections.forEach(sec => observer.observe(sec));
    }
  }

  #setActiveSection(id) {
    if (!id || this.#currentSectionId === id) return;
    this.#currentSectionId = id;
    this.#navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  }

  #bindScroll() {
    if (this.#bttBtn) {
      this.#bttBtn.addEventListener('click', () => {
        this.#smoothScroll?.toY(0);
      });
    }

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          this.updateOnScroll();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    }, { passive: true });
  }
}


/* ── 8. EDITORIAL MONOGRAPH MOTION CONTROLLER ── */

class EditorialMotionController {
  #curtain;
  #aboutSection;
  #aboutWrap;
  #gallerySection;
  #packagesSection;
  #closingSection;
  #footerSection;
  #transitionCoordinator;

  constructor(transitionCoordinator, curtain) {
    this.#curtain = curtain;
    this.#transitionCoordinator = transitionCoordinator;
    this.#aboutSection   = document.getElementById('about');
    this.#aboutWrap      = document.querySelector('.about-wrap');
    this.#gallerySection = document.getElementById('gallery');
    this.#packagesSection = document.getElementById('packages');
    this.#closingSection = document.getElementById('closing');
    this.#footerSection  = document.getElementById('footer');

    this.#initKineticTypography();
    this.#initScrollObservers();
    this.#initEntranceCleanup();
  }

  #initKineticTypography() {
    if (this.#transitionCoordinator?.prefersReducedMotion) return;

    let heroCharIdx = 0;
    document.querySelectorAll('.hero-title-word').forEach(wordEl => {
      heroCharIdx = this.#splitCharacters(wordEl, heroCharIdx);
    });

    const taglineEl = document.querySelector('.hero-tagline');
    if (taglineEl) {
      this.#splitWordsPreservingHighlights(taglineEl);
    }

    const aboutTitle = document.querySelector('#about .section-title');
    if (aboutTitle) {
      this.#splitCharacters(aboutTitle, 0);
    }

    const galleryTitle = document.querySelector('#gallery .section-title');
    if (galleryTitle) {
      this.#splitCharacters(galleryTitle, 0);
    }

    const packagesTitle = document.querySelector('#packages .section-title');
    if (packagesTitle) {
      this.#splitCharacters(packagesTitle, 0);
    }
  }

  #splitCharacters(el, startIdx = 0) {
    const rawText = el.textContent || '';
    if (!rawText.trim()) return startIdx;

    if (!el.hasAttribute('aria-label')) {
      el.setAttribute('aria-label', rawText.trim());
    }
    el.innerHTML = '';

    let charIdx = startIdx;
    const tokens = rawText.split(/(\s+)/);
    tokens.forEach(token => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        const spaceSpan = document.createElement('span');
        spaceSpan.className = 'bm-space';
        spaceSpan.setAttribute('aria-hidden', 'true');
        spaceSpan.textContent = token;
        el.appendChild(spaceSpan);
        return;
      }
      const wordWrap = document.createElement('span');
      wordWrap.className = 'bm-char-wrap';
      wordWrap.setAttribute('aria-hidden', 'true');

      for (const ch of token) {
        const span = document.createElement('span');
        span.className = 'bm-char';
        span.setAttribute('style', `--char-idx:${charIdx}`);
        span.setAttribute('aria-hidden', 'true');
        span.textContent = ch;
        wordWrap.appendChild(span);
        charIdx++;
      }
      el.appendChild(wordWrap);
    });

    return charIdx;
  }

  #splitWordsPreservingHighlights(container) {
    const originalNodes = [...container.childNodes];
    container.innerHTML = '';
    let wordIdx = 0;

    originalNodes.forEach(node => {
      if (node.nodeType === 3) {
        const parts = (node.textContent || '').split(/(\s+)/);
        parts.forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            const spaceSpan = document.createElement('span');
            spaceSpan.className = 'bm-space';
            spaceSpan.textContent = part;
            container.appendChild(spaceSpan);
          } else {
            const span = document.createElement('span');
            span.className = 'bm-word';
            span.setAttribute('style', `--word-idx:${wordIdx++}`);
            span.textContent = part;
            container.appendChild(span);
          }
        });
      } else {
        container.appendChild(node);
        wordIdx += 2;
      }
    });
  }

  #initScrollObservers() {
    if (this.#transitionCoordinator?.prefersReducedMotion) {
      if (this.#aboutWrap) this.#aboutWrap.classList.add('is-in-view');
      if (this.#gallerySection) this.#gallerySection.classList.add('is-in-view');
      if (this.#packagesSection) this.#packagesSection.classList.add('is-in-view');
      if (this.#closingSection) this.#closingSection.classList.add('is-in-view');
      if (this.#footerSection) this.#footerSection.classList.add('is-in-view');
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      if (this.#aboutWrap) this.#aboutWrap.classList.add('is-in-view');
      if (this.#gallerySection) this.#gallerySection.classList.add('is-in-view');
      if (this.#packagesSection) this.#packagesSection.classList.add('is-in-view');
      if (this.#closingSection) this.#closingSection.classList.add('is-in-view');
      if (this.#footerSection) this.#footerSection.classList.add('is-in-view');
      return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === this.#aboutSection) {
            if (this.#aboutWrap) this.#aboutWrap.classList.add('is-in-view');
          } else if (entry.target === this.#gallerySection) {
            entry.target.classList.add('is-in-view');
          } else if (entry.target === this.#packagesSection || entry.target === this.#closingSection) {
            entry.target.classList.add('is-in-view');
          } else if (entry.target === this.#footerSection) {
            entry.target.classList.add('is-in-view');
          }
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    if (this.#aboutSection) revealObserver.observe(this.#aboutSection);
    if (this.#gallerySection) revealObserver.observe(this.#gallerySection);
    if (this.#packagesSection) revealObserver.observe(this.#packagesSection);
    if (this.#closingSection) revealObserver.observe(this.#closingSection);
    if (this.#footerSection) revealObserver.observe(this.#footerSection);
  }

  #initEntranceCleanup() {
    const settle = () => document.documentElement.classList.add('hero-settled');
    if (this.#transitionCoordinator?.prefersReducedMotion) {
      settle();
      return;
    }
    // Every hero entrance keyframe has finished by then (the fan cards are placed by
    // HeroFanController and have none)
    this.#curtain.whenLifting(() => setTimeout(settle, 1650));
  }
}


/* ── 8b. HERO FAN (cards dealt onto a curve; hover lifts one and parts the fan) ── */

// A vanilla port of ReactDrops' "Fan Gallery" (drop 29, v2.0.1): its fan geometry, hover
// clearance, spring maths and "deal" entrance. ReactDrops Component License 1.0 (royalty-free
// for finished websites); the full text is in vendor/reactdrops/LICENSE.txt.
class HeroFanController {
  // The owner's configuration (2026-11-19). Distances are in layout pixels before fitting.
  // From 960px the hero has two columns: cards are larger there, and the deck is dealt from
  // the right so the cards never cross the headline (see #currentConfig).
  static #OPTIONS = Object.freeze({
    cardWidth: 162,
    wideCardWidth: 200,
    aspectRatio: 0.8,
    spacing: 0.69,     // distance between card centres, as a fraction of the card width
    curve: 0.2,        // how far the outer cards drop, as a fraction of the card height
    tilt: 14.5,        // degrees the outer cards lean outward
    lift: 42,          // pixels the hovered card rises
    spread: 0.2,       // extra gap opened beside the hovered card, in card widths
    stackFrom: 'left', // this side lies in front at rest
    speed: 0.7,        // seconds for one card to settle
    stagger: 0.09,     // seconds between cards
    bounce: 0.45,      // 0 lands softly, 1 overshoots and wobbles
    hoverSpeed: 0.28,  // seconds for a card to glide to its hover position
    radius: 18,
    viewportStart: 75, // play once the stage's top passes 75% down the viewport
  });
  static #PADDING = 16;
  static #RAD = Math.PI / 180;

  #transitionCoordinator;
  #stage;
  #cards = [];
  #count = 0;
  #layout = null;
  #measuredWidth = -1;
  // Entrance clock in seconds: null before play, Infinity once finished
  #time = null;
  #started = null;
  #length = 0;
  #last = 0;
  #frame = 0;
  #animating = false;
  #active = -1;
  #offsets = [];
  #written = [];
  #fullRepaint = true;
  #shifts = null;
  #partLeft = 0;
  #partRight = 0;
  #wideQuery = null;
  #config = HeroFanController.#OPTIONS;
  #motif = null;
  #motifToken = 0;
  #scatter = 0;
  #curtain;

  constructor(transitionCoordinator, curtain) {
    this.#curtain = curtain;
    this.#transitionCoordinator = transitionCoordinator;
    this.#stage = document.querySelector('.hero-deck');
    if (!this.#stage || typeof requestAnimationFrame !== 'function') return;
    this.#cards = Array.from(this.#stage.querySelectorAll('.hero-card'));
    this.#count = this.#cards.length;
    if (!this.#count) return;

    const o = HeroFanController.#OPTIONS;
    this.#wideQuery = typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 960px)') : null;
    this.#motif = document.querySelector('.memory-motif .motif-text');
    this.#offsets = this.#cards.map(() => ({
      x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, r: { x: 0, v: 0 }, tx: 0, ty: 0, tr: 0,
    }));
    this.#written = this.#cards.map(() => ({ transform: '', z: -1 }));
    this.#length = (this.#count - 1) * o.stagger + HeroFanController.#settleTime(o.speed, o.bounce);

    this.#measure();
    this.#stage.dataset.ready = 'true';
    this.#bindInput();
    this.#watchSize();
    if (this.#reduced) this.#finish();
    else this.#armTrigger();
  }

  get #reduced() {
    return Boolean(this.#transitionCoordinator?.prefersReducedMotion);
  }

  // Scroll-linked, from ScrollMotionController: 0 is the resting fan, 1 has the cards thrown
  // apart as the hero scrolls away. It rides on top of the entrance and hover, and is scaled
  // by the entrance progress, so cards not yet dealt stay in the deck.
  setScatter(amount) {
    const next = Math.min(1, Math.max(0, amount));
    if (!this.#stage || next === this.#scatter) return;
    this.#scatter = next;
    this.#stage.classList.toggle('is-scattered', next > 0);
    if (this.#layout && this.#time !== null) this.#render();
  }

  // ── Geometry (ported) ──

  // Resting pose of card `index`, relative to the middle of the fan (y grows downward)
  static #restPose(index, count, o) {
    const width = o.cardWidth;
    const height = width / o.aspectRatio;
    const middle = (count - 1) / 2;
    const offset = index - middle;
    const share = offset / Math.max(1, middle);
    return {
      x: offset * Math.max(0, o.spacing) * width,
      y: Math.max(0, o.curve) * height * share * share,
      rotation: o.tilt * share,
    };
  }

  static #corners(pose, width, height) {
    const cos = Math.cos(pose.rotation * HeroFanController.#RAD);
    const sin = Math.sin(pose.rotation * HeroFanController.#RAD);
    const xs = [];
    const ys = [];
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
      const dx = (sx * width) / 2;
      const dy = (sy * height) / 2;
      xs.push(pose.x + dx * cos - dy * sin);
      ys.push(pose.y + dx * sin + dy * cos);
    });
    return { xs, ys };
  }

  // Rightmost (side 1) or leftmost (side -1) point of a quad on the line y
  static #edgeAt(q, y, side) {
    let best = side > 0 ? -Infinity : Infinity;
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) & 3;
      const ay = q.ys[k];
      const by = q.ys[j];
      if ((ay - y) * (by - y) > 0 || ay === by) continue;
      const x = q.xs[k] + ((y - ay) / (by - ay)) * (q.xs[j] - q.xs[k]);
      best = side > 0 ? Math.max(best, x) : Math.min(best, x);
    }
    return best;
  }

  // How far the right card reaches into the left one, over every height both share. Both
  // edges are piecewise linear in y, so checking the vertex heights is exact.
  static #overlapWidth(left, right, width, height) {
    const a = HeroFanController.#corners(left, width, height);
    const b = HeroFanController.#corners(right, width, height);
    const top = Math.max(Math.min(...a.ys), Math.min(...b.ys));
    const bottom = Math.min(Math.max(...a.ys), Math.max(...b.ys));
    if (top >= bottom) return -Infinity;
    let overlap = -Infinity;
    const check = y => {
      if (y < top || y > bottom) return;
      const l = HeroFanController.#edgeAt(a, y, 1);
      const r = HeroFanController.#edgeAt(b, y, -1);
      if (Number.isFinite(l) && Number.isFinite(r)) overlap = Math.max(overlap, l - r);
    };
    check(top);
    check(bottom);
    for (let k = 0; k < 4; k++) {
      check(a.ys[k]);
      check(b.ys[k]);
    }
    return overlap;
  }

  // For every card that can be lifted: how far each side of the fan slides, as one piece, so
  // the lifted card overlaps nothing, plus the spread gap
  static #sideShifts(count, o) {
    const width = o.cardWidth;
    const height = width / o.aspectRatio;
    const gap = Math.max(0, o.spread) * width;
    const left = [];
    const right = [];
    for (let active = 0; active < count; active++) {
      const lifted = { ...HeroFanController.#restPose(active, count, o), rotation: 0 };
      lifted.y -= o.lift;
      let l = 0;
      let r = 0;
      for (let i = 0; i < count; i++) {
        if (i === active) continue;
        const pose = HeroFanController.#restPose(i, count, o);
        if (i > active) r = Math.max(r, HeroFanController.#overlapWidth(lifted, pose, width, height));
        else l = Math.max(l, HeroFanController.#overlapWidth(pose, lifted, width, height));
      }
      left.push(l + gap);
      right.push(r + gap);
    }
    return { left, right };
  }

  #pose(index, active = -1) {
    const o = this.#layout.options;
    const pose = HeroFanController.#restPose(index, this.#count, o);
    if (active < 0 || active >= this.#count) return pose;
    if (index === active) return { x: pose.x, y: pose.y - o.lift, rotation: 0 };
    pose.x += index > active ? this.#partRight : -this.#partLeft;
    return pose;
  }

  // The original lets a parted fan run past its own edges. In the hero that would cover the
  // headline beside it (two columns) or run off the screen, so each side parts only as far as
  // the room it has; when cramped, the neighbours tuck partly behind the lifted card.
  #limitParting(active) {
    this.#partLeft = 0;
    this.#partRight = 0;
    if (active < 0) return;
    const L = this.#layout;
    const o = L.options;
    const n = this.#count;
    const height = o.cardWidth / o.aspectRatio;
    const box = this.#stage.getBoundingClientRect();
    const viewport = document.documentElement.clientWidth || window.innerWidth;
    let left = 8 - box.left;
    const right = viewport - 8 - box.left;
    const text = document.querySelector('.hero-content')?.getBoundingClientRect();
    if (text && text.right <= box.left + 1 && text.bottom > box.top && text.top < box.bottom) {
      left = Math.max(left, text.right + 16 - box.left);
    }
    const edge = (i, side) => {
      const pose = HeroFanController.#restPose(i, n, o);
      const reach = HeroFanController.#extents(pose.rotation, o.cardWidth, height).x;
      return L.originX + (pose.x + side * reach) * L.fit;
    };
    this.#partLeft = Math.max(0, Math.min(this.#shifts.left[active], (edge(0, -1) - left) / L.fit));
    this.#partRight = Math.max(0, Math.min(this.#shifts.right[active], (right - edge(n - 1, 1)) / L.fit));
  }

  static #extents(rotation, width, height) {
    const c = Math.abs(Math.cos(rotation * HeroFanController.#RAD));
    const s = Math.abs(Math.sin(rotation * HeroFanController.#RAD));
    return { x: (c * width + s * height) / 2, y: (s * width + c * height) / 2 };
  }

  // Fits the resting fan to the stage width: spacing compresses first (down to 40%), then the
  // cards scale down. Height reserves the hovered card's rise.
  static #fit(availableWidth, count, input) {
    const width = Math.max(40, input.cardWidth);
    const height = width / input.aspectRatio;
    const padding = HeroFanController.#PADDING;
    const available = Math.max(1, availableWidth - padding * 2);
    const middle = (count - 1) / 2;
    const requested = Math.max(0, input.spacing);
    let spacing = requested;
    for (let i = 0; i < count; i++) {
      const offset = Math.abs(i - middle);
      if (!offset) continue;
      const edge = HeroFanController.#extents(input.tilt * ((i - middle) / Math.max(1, middle)), width, height).x;
      spacing = Math.min(spacing, (available / 2 - edge) / (offset * width));
    }
    spacing = Math.min(requested, Math.max(requested * 0.4, spacing));
    const options = { ...input, cardWidth: width, spacing };
    let half = 1;
    let top = 0;
    let restTop = Infinity;
    let bottom = 0;
    for (let i = 0; i < count; i++) {
      const pose = HeroFanController.#restPose(i, count, options);
      const e = HeroFanController.#extents(pose.rotation, width, height);
      half = Math.max(half, Math.abs(pose.x) + e.x);
      restTop = Math.min(restTop, pose.y - e.y);
      top = Math.min(top, pose.y - e.y, pose.y - options.lift - height / 2);
      bottom = Math.max(bottom, pose.y + e.y);
    }
    const fit = Math.min(1, available / (half * 2));
    return {
      fit,
      width: width * fit,
      height: height * fit,
      originX: availableWidth / 2,
      originY: -top * fit + padding,
      stageHeight: (bottom - top) * fit + padding * 2,
      bandTop: padding + (restTop - top) * fit,
      bandBottom: padding + (bottom - top) * fit,
      options,
    };
  }

  // ── Springs (ported) ──

  // Exact step response of a damped spring from 0 to 1; bounce lowers the damping ratio
  static #spring(time, speed, bounce) {
    if (time <= 0) return 0;
    const zeta = 1 - 0.68 * Math.max(0, Math.min(1, bounce));
    const omega = 6.6 / Math.max(0.05, speed);
    if (zeta >= 0.999) return 1 - (1 + omega * time) * Math.exp(-omega * time);
    const damped = omega * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega * time)
      * (Math.cos(damped * time) + ((zeta * omega) / damped) * Math.sin(damped * time));
  }

  // Time after which that spring stays within 0.1% of its target
  static #settleTime(speed, bounce) {
    const zeta = 1 - 0.68 * Math.max(0, Math.min(1, bounce));
    const omega = 6.6 / Math.max(0.05, speed);
    const tolerance = 1e-3;
    if (zeta >= 0.999) {
      let t = Math.log(1 / tolerance) / omega;
      for (let i = 0; i < 8; i++) t = (Math.log(1 + omega * t) + Math.log(1 / tolerance)) / omega;
      return t;
    }
    return Math.log(1 / (tolerance * Math.sqrt(1 - zeta * zeta))) / (zeta * omega);
  }

  // Critically damped follow, frame-rate independent (each card has its own hover spring)
  static #follow(state, target, omega, dt) {
    const decay = Math.exp(-omega * dt);
    const change = state.x - target;
    const lag = (state.v + omega * change) * dt;
    state.x = target + (change + lag) * decay;
    state.v = (state.v - omega * lag) * decay;
  }

  // ── Layout and painting ──

  // The options for the current screen: the owner's values, with the wide-screen card size and
  // deal side from 960px
  #currentConfig() {
    const o = HeroFanController.#OPTIONS;
    const wide = Boolean(this.#wideQuery?.matches);
    return {
      ...o,
      cardWidth: wide ? o.wideCardWidth : o.cardWidth,
      dealFrom: wide ? 'right' : o.stackFrom,
    };
  }

  #measure() {
    const width = this.#stage.clientWidth || 0;
    const config = this.#currentConfig();
    if (width === this.#measuredWidth && config.cardWidth === this.#config.cardWidth
      && config.dealFrom === this.#config.dealFrom) return false;
    this.#measuredWidth = width;
    this.#config = config;
    this.#layout = HeroFanController.#fit(width, this.#count, config);
    this.#shifts = HeroFanController.#sideShifts(this.#count, this.#layout.options);
    this.#retarget();
    this.#stage.style.height = `${this.#layout.stageHeight.toFixed(1)}px`;
    // The CSS aspect ratio only approximates the height until now
    this.#stage.style.maxHeight = 'none';
    this.#stage.style.aspectRatio = 'auto';
    const radius = `${(config.radius * this.#layout.fit).toFixed(2)}px`;
    this.#cards.forEach(card => {
      card.style.width = `${this.#layout.width.toFixed(2)}px`;
      card.style.height = `${this.#layout.height.toFixed(2)}px`;
      card.style.borderRadius = radius;
    });
    this.#snap();
    this.#render();
    return true;
  }

  #retarget() {
    this.#limitParting(this.#active);
    const fit = this.#layout.fit;
    this.#offsets.forEach((o, i) => {
      const rest = this.#pose(i);
      const target = this.#pose(i, this.#active);
      o.tx = (target.x - rest.x) * fit;
      o.ty = (target.y - rest.y) * fit;
      o.tr = target.rotation - rest.rotation;
    });
  }

  #snap() {
    this.#offsets.forEach(o => {
      o.x.x = o.tx;
      o.y.x = o.ty;
      o.r.x = o.tr;
      o.x.v = o.y.v = o.r.v = 0;
    });
  }

  // Dealing order: the card nearest the deck goes first. Dealt from the right, the back cards
  // land first and the front card lands last, on top.
  #rank(i) {
    return this.#config.dealFrom === 'right' ? this.#count - 1 - i : i;
  }

  #layer(i) {
    return HeroFanController.#OPTIONS.stackFrom === 'right' ? i : this.#count - 1 - i;
  }

  // Pose of card i at entrance progress p: thrown from a deck beside the stage along an arc,
  // with a spin. Hover offsets ride on top, so hover responds even while cards arrive.
  #place(i, p) {
    const L = this.#layout;
    const fit = L.fit;
    const final = this.#pose(i);
    let x = final.x * fit;
    let y = final.y * fit;
    let rotation = final.rotation;
    if (p !== 1) {
      const h = L.height;
      const side = this.#config.dealFrom === 'right' ? 1 : -1;
      const startX = side * (L.originX + L.width * 1.2);
      const startY = L.stageHeight - L.originY + h * 0.4;
      const controlX = (startX + x) / 2;
      const controlY = Math.min(startY, y) - h * 0.9;
      const q = 1 - p;
      x = q * q * startX + 2 * q * p * controlX + p * p * x;
      y = q * q * startY + 2 * q * p * controlY + p * p * y;
      rotation = side * -75 + (rotation - side * -75) * p;
    }
    const off = this.#offsets[i];
    let scale = 1;
    const s = this.#scatter * p;
    if (s > 0) {
      // In card widths from the middle of the fan: outer cards travel furthest
      const lean = (final.x * fit) / L.width;
      x += lean * L.width * 0.85 * s;
      y -= (0.3 + Math.abs(lean) * 0.25) * L.height * s;
      rotation += lean * 9 * s;
      // Depth: the front card comes forward, the back ones fall away
      scale = 1 + (this.#layer(i) / Math.max(1, this.#count - 1) - 0.5) * 0.18 * s;
    }
    return { x: x + off.x.x, y: y + off.y.x, rotation: rotation + off.r.x, scale };
  }

  #render(only) {
    const o = HeroFanController.#OPTIONS;
    const L = this.#layout;
    const now = this.#time;
    for (let i = 0; i < this.#count; i++) {
      if (only && !only[i]) continue;
      const progress = now === null ? 0
        : now === Infinity ? 1
        : HeroFanController.#spring(now - this.#rank(i) * o.stagger, o.speed, o.bounce);
      const pose = this.#place(i, progress);
      const left = L.originX + pose.x - L.width / 2;
      const top = L.originY + pose.y - L.height / 2;
      const scale = pose.scale === 1 ? '' : ` scale(${pose.scale.toFixed(4)})`;
      const transform = `translate(${left.toFixed(2)}px,${top.toFixed(2)}px) rotate(${pose.rotation.toFixed(3)}deg)${scale}`;
      // The lifted card comes to the front; the rest keep their resting order
      const z = 1 + this.#layer(i) + (i === this.#active ? this.#count : 0);
      const cache = this.#written[i];
      const style = this.#cards[i].style;
      if (cache.transform !== transform) style.transform = cache.transform = transform;
      if (cache.z !== z) style.zIndex = String(cache.z = z);
    }
  }

  // ── Frame loop ──

  static #settled(state, target) {
    return Math.abs(state.x - target) < 0.02 && Math.abs(state.v) < 0.05;
  }

  static #cardMoving(o) {
    const settled = HeroFanController.#settled;
    return !settled(o.x, o.tx) || !settled(o.y, o.ty) || !settled(o.r, o.tr);
  }

  #entering() {
    return this.#time !== null && this.#time !== Infinity;
  }

  #tick(now) {
    this.#frame = 0;
    const dt = this.#last ? Math.min(0.05, (now - this.#last) / 1000) : 1 / 60;
    this.#last = now;
    const omega = 6.6 / Math.max(0.05, HeroFanController.#OPTIONS.hoverSpeed);
    const changed = new Uint8Array(this.#count);
    this.#offsets.forEach((o, i) => {
      if (!HeroFanController.#cardMoving(o)) return;
      HeroFanController.#follow(o.x, o.tx, omega, dt);
      HeroFanController.#follow(o.y, o.ty, omega, dt);
      HeroFanController.#follow(o.r, o.tr, omega, dt);
      if (!HeroFanController.#cardMoving(o)) {
        o.x.x = o.tx;
        o.y.x = o.ty;
        o.r.x = o.tr;
        o.x.v = o.y.v = o.r.v = 0;
      }
      changed[i] = 1;
    });
    if (this.#entering()) {
      if (this.#started === null) this.#started = now;
      this.#time = (now - this.#started) / 1000;
      if (this.#time >= this.#length) this.#time = Infinity;
      this.#fullRepaint = true;
    }
    this.#render(this.#fullRepaint ? undefined : changed);
    this.#fullRepaint = false;
    const moving = this.#entering() || this.#offsets.some(HeroFanController.#cardMoving);
    this.#setAnimating(moving);
    if (moving) this.#frame = requestAnimationFrame(t => this.#tick(t));
    else this.#last = 0;
  }

  // While anything moves, cards may travel past the stage edges and are never cut
  #setAnimating(on) {
    if (on === this.#animating) return;
    this.#animating = on;
    this.#stage.classList.toggle('is-moving', on);
    this.#stage.classList.toggle('is-animating', on);
  }

  #wake() {
    this.#setAnimating(true);
    if (!this.#frame) this.#frame = requestAnimationFrame(t => this.#tick(t));
  }

  #play() {
    if (this.#time !== null) return;
    if (this.#reduced) {
      this.#finish();
      return;
    }
    this.#time = 0;
    this.#started = null;
    this.#last = 0;
    this.#render();
    this.#wake();
  }

  #finish() {
    cancelAnimationFrame(this.#frame);
    this.#frame = 0;
    this.#last = 0;
    this.#time = Infinity;
    this.#setAnimating(false);
    this.#snap();
    this.#render();
  }

  // Deals the cards once the stage's top is 75% down the viewport, after the headline and
  // tagline have begun (the old deck's slot in the entrance choreography)
  #armTrigger() {
    const delay = typeof getComputedStyle === 'function'
      ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--motion-delay-deck')) || 380
      : 380;
    this.#curtain.whenLifting(() => setTimeout(() => {
      if (typeof IntersectionObserver !== 'function') {
        this.#play();
        return;
      }
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        observer.disconnect();
        this.#play();
      }, { rootMargin: `0px 0px -${100 - HeroFanController.#OPTIONS.viewportStart}% 0px` });
      observer.observe(this.#stage);
    }, delay));
  }

  #watchSize() {
    let pending = 0;
    const remeasure = () => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        this.#measure();
      });
    };
    if (typeof ResizeObserver === 'function') new ResizeObserver(remeasure).observe(this.#stage);
    else window.addEventListener('resize', remeasure, { passive: true });
    // Crossing 960px changes the card size even when the stage keeps its width
    this.#wideQuery?.addEventListener?.('change', remeasure);
  }

  // ── Hover and keyboard ──

  #activate(index) {
    if (this.#time === null) return;
    const next = index < 0 ? -1 : index;
    if (next === this.#active) return;
    this.#active = next;
    this.#stage.classList.toggle('is-active', next >= 0);
    this.#showName(next);
    this.#retarget();
    this.#fullRepaint = true;
    if (this.#reduced) {
      this.#snap();
      this.#render();
    } else {
      this.#wake();
    }
  }

  // The line under the fan names the lifted card, and goes back to the place name after
  #showName(index) {
    const motif = this.#motif;
    if (!motif) return;
    const text = index >= 0 ? this.#cards[index].dataset.name : motif.dataset.default;
    if (!text) return;
    const token = ++this.#motifToken;
    if (this.#reduced) {
      motif.textContent = text;
      return;
    }
    motif.classList.add('is-swapping');
    setTimeout(() => {
      if (token !== this.#motifToken) return;
      motif.textContent = text;
      motif.classList.remove('is-swapping');
    }, 150);
  }

  // Stable slots, one per card and centred on its resting place, so a card that moves never
  // steals the pointer; only inside the band the cards occupy (plus the lifted card's rise)
  #point(clientX, clientY) {
    const L = this.#layout;
    const box = this.#stage.getBoundingClientRect();
    const y = clientY - box.top;
    const rise = this.#active >= 0 ? HeroFanController.#OPTIONS.lift * L.fit : 0;
    if (y < L.bandTop - rise - 8 || y > L.bandBottom + 8) {
      this.#activate(-1);
      return;
    }
    const slot = Math.max(1e-3, L.options.spacing * L.options.cardWidth * L.fit);
    const first = L.originX + this.#pose(0).x * L.fit - slot / 2;
    const t = (clientX - box.left - first) / (slot * this.#count);
    this.#activate(Math.min(this.#count - 1, Math.max(0, Math.floor(Math.min(0.9999, Math.max(0, t)) * this.#count))));
  }

  #bindInput() {
    const stage = this.#stage;
    stage.addEventListener('pointermove', e => {
      if (e.pointerType !== 'touch') this.#point(e.clientX, e.clientY);
    });
    stage.addEventListener('pointerleave', () => this.#activate(this.#cards.indexOf(document.activeElement)));
    stage.addEventListener('focusout', e => {
      if (!stage.contains(e.relatedTarget)) this.#activate(-1);
    });
    // The space a lifted card left below itself still belongs to it
    stage.addEventListener('click', e => {
      if (e.target === stage && this.#active >= 0) this.#cards[this.#active].click();
    });
    this.#cards.forEach((card, i) => {
      // Tabbing onto a card before the scroll trigger has dealt the fan deals it straight away
      card.addEventListener('focus', () => {
        this.#play();
        this.#activate(i);
      });
      card.addEventListener('keydown', e => {
        const n = this.#count;
        const next = e.key === 'ArrowRight' ? (i + 1) % n
          : e.key === 'ArrowLeft' ? (i - 1 + n) % n
          : e.key === 'Home' ? 0
          : e.key === 'End' ? n - 1
          : -1;
        if (next >= 0) {
          e.preventDefault();
          this.#cards[next].focus({ preventScroll: true });
        } else if (e.key === 'Escape') {
          this.#activate(-1);
          card.blur();
        }
      });
    });
  }
}


/* ── 8c. SCROLL SCENES (GSAP ScrollTrigger) ── */

// The page as one continuous take (owner request, 2026-12-27: the cinematic-scroll-storytelling
// skill at full strength). Every scene is tied to the scroll position and runs backwards too.
//   Opening   the hero holds still, its lines leave upwards and its fan is thrown apart while
//             About slides over it like a sheet
//   Portrait  About holds still: the portrait straightens and settles, then the bio lights up
//   Gallery   the frame holds still while the page scrolls the row of photos past
//   Coverage  three cards stack; each one recedes as the next arrives, its price still showing
//   Closing   the tagline comes forward word by word, then the button; the footer rises last
// Holding still is plain CSS position: sticky under html.has-scenes, never a GSAP pin, so
// nothing is re-parented and phones keep their native scrolling. Narrow or short windows drop
// the opening, portrait and closing holds and keep the rest. Without GSAP, or with reduced
// motion, html.has-scenes is never set and the page is an ordinary one.
class ScrollMotionController {
  static #WIDE = '(min-width: 960px) and (min-height: 640px)';
  static #MOTION = '(prefers-reduced-motion: no-preference)';

  #gsap = (typeof window !== 'undefined' && window.gsap) || null;
  #heroFan;
  #gallery;
  #smoothScroll;

  // Called before first paint, so the taller scenes never make a loaded page jump
  static prepare() {
    const ready = typeof window !== 'undefined' && window.gsap && window.ScrollTrigger
      && window.matchMedia(ScrollMotionController.#MOTION).matches;
    if (ready) document.documentElement.classList.add('has-scenes');
  }

  constructor(heroFan = null, gallery = null, smoothScroll = null) {
    this.#heroFan = heroFan;
    this.#gallery = gallery;
    this.#smoothScroll = smoothScroll;
    const ScrollTrigger = typeof window !== 'undefined' ? window.ScrollTrigger : null;
    if (!this.#gsap || !ScrollTrigger) return;
    this.#gsap.registerPlugin(ScrollTrigger);

    this.#readingLine();
    this.#gsap.matchMedia().add({
      wide: `${ScrollMotionController.#MOTION} and ${ScrollMotionController.#WIDE}`,
      moving: ScrollMotionController.#MOTION,
    }, context => {
      const { wide, moving } = context.conditions;
      if (!moving) return undefined;
      document.documentElement.classList.add('has-scenes');
      const undo = [
        wide ? this.#opening() : this.#fanScatter(),
        wide ? this.#portrait() : this.#portraitDrift(),
        this.#galleryRun(),
        this.#coverage(),
        wide ? this.#closing() : this.#closingWords(),
        this.#footerRise(),
      ];
      return () => {
        document.documentElement.classList.remove('has-scenes');
        undo.forEach(fn => fn?.());
      };
    });
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());
  }

  // A 2px bronze line across the top of the window, as long as the page read so far. It sits
  // under the nav while the nav shows and moves up into its place when the nav slides away.
  #readingLine() {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    const line = document.createElement('div');
    line.className = 'reading-line';
    line.setAttribute('aria-hidden', 'true');
    const bar = document.createElement('div');
    bar.className = 'reading-line-bar';
    line.appendChild(bar);
    document.body.appendChild(line);
    const root = document.documentElement;
    const place = () => root.style.setProperty?.('--nav-height', `${Math.round(nav.getBoundingClientRect().height)}px`);
    place();
    window.addEventListener('resize', place, { passive: true });
    this.#gsap.fromTo(bar, { scaleX: 0 }, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'max', scrub: true }
    });
  }

  // ── Opening ──

  #opening() {
    const about = document.getElementById('about');
    const hero = document.getElementById('hero');
    if (!about || !hero) return undefined;
    const q = this.#gsap.utils.selector(hero);
    const timeline = this.#gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: about, start: 'top bottom+=60%', end: 'top 8%', scrub: 0.8,
        onUpdate: self => this.#heroFan?.setScatter?.(self.progress),
      }
    });
    timeline
      .to(q('.hero-scroll-hint'), { opacity: 0, duration: 0.12 }, 0)
      // From the top line down, so nothing slides over what is still there. The title's box is
      // a mask: its letters leave through the top edge one by one.
      .to(q('.hero-title .bm-char'), { yPercent: -125, duration: 0.18, stagger: 0.012, ease: 'power2.in' }, 0.02)
      .to(q('.hero-tagline'), { y: -70, opacity: 0, duration: 0.2 }, 0.16)
      .to(q('.hero-categories'), { y: -80, opacity: 0, duration: 0.2 }, 0.24)
      .to(q('.hero-cta-group'), { y: -90, opacity: 0, duration: 0.2 }, 0.32)
      .to(q('.memory-motif'), { opacity: 0, duration: 0.15 }, 0.1)
      .to(q('.hero-glow'), { scale: 1.5, opacity: 0, duration: 0.6 }, 0.3)
      .to(q('.hero-showcase'), { scale: 0.86, y: 40, duration: 0.6 }, 0.4);
    return () => this.#heroFan?.setScatter?.(0);
  }

  // Narrow windows: the hero scrolls away normally and only its fan opens.
  // HeroFanController owns the cards' transforms, so the scroll only hands it an amount.
  #fanScatter() {
    const stage = document.querySelector('.hero-deck');
    if (!stage || !this.#heroFan?.setScatter) return undefined;
    const trigger = window.ScrollTrigger.create({
      trigger: stage,
      start: 'clamp(center 55%)',
      end: 'clamp(bottom top)',
      scrub: 0.5,
      onUpdate: self => this.#heroFan.setScatter(self.progress)
    });
    return () => { trigger.kill(); this.#heroFan.setScatter(0); };
  }

  // ── Portrait ──

  #portrait() {
    const about = document.getElementById('about');
    const wrap = about?.querySelector('.about-wrap');
    if (!wrap) return undefined;
    const q = this.#gsap.utils.selector(about);
    const bio = q('.about-bio')[0];
    const words = this.#splitWords(bio);
    const undo = this.#takeOver(wrap, 'has-scrub', 'has-title-scrub');

    // Arriving: the print rises, turns upright and stops leaning towards you
    this.#gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: about, start: 'top 85%', end: 'top top', scrub: 1 }
    })
      .fromTo(q('.about-img'), { y: 150, rotation: -7, scale: 1.14 }, { y: 0, rotation: -1.5, scale: 1.04 })
      .fromTo(q('.about-img img'), { scale: 1.3 }, { scale: 1.1 }, 0);

    // Holding: it settles flat and uncropped while the words are read
    this.#gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: about, start: 'top top', end: 'bottom bottom', scrub: 1 }
    })
      .to(q('.about-img'), { rotation: 0, scale: 1, duration: 0.45 }, 0)
      .to(q('.about-img img'), { scale: 1, duration: 0.45 }, 0)
      .fromTo(q('.section-title .bm-char'), ScrollMotionController.#LETTER_DOWN,
        { ...ScrollMotionController.#LETTER_UP, duration: 0.14, stagger: 0.012 }, 0)
      .fromTo(q('.about-role'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.12 }, 0.18)
      .fromTo(words, { opacity: 0.14 }, { opacity: 1, duration: 0.08, stagger: 0.02 }, 0.26)
      .fromTo(q('.about-bio .bm-hl.under i'), { scaleX: 0 }, { scaleX: 1, duration: 0.12 }, '>-0.04')
      .to({}, { duration: 0.12 });
    return undo;
  }

  #portraitDrift() {
    const about = document.getElementById('about');
    const wrap = about?.querySelector('.about-wrap');
    if (!wrap) return undefined;
    this.#gsap.fromTo(about.querySelector('.about-img'), { y: 60, rotation: -3 }, {
      y: 0, rotation: 0, ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'top 35%', scrub: 0.6 }
    });
    this.#gsap.fromTo(about.querySelector('.about-img img'), { scale: 1.18 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'top 15%', scrub: 0.6 }
    });
    const undoTitle = this.#letters(wrap, about.querySelector('.section-title'));
    const undoBio = this.#wordReveal(about.querySelector('.about-bio'), wrap, 'clamp(top 88%)', 'clamp(top 52%)');
    return () => { undoTitle?.(); undoBio?.(); };
  }

  // ── Gallery ──

  // Every pixel the page scrolls past the frame moves the row, both ways. The visitor can
  // still drag, swipe or use the arrows at any moment; the row carries on from there.
  #galleryRun() {
    const section = document.getElementById('gallery');
    const frame = section?.querySelector('.gallery-frame');
    const title = section?.querySelector('.section-title');
    if (!frame) return undefined;
    let last = null;
    const run = window.ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom 55%',
      onUpdate: self => {
        const y = self.scroll();
        const delta = last === null ? 0 : y - last;
        last = y;
        if (delta && !this.#smoothScroll?.travelling) this.#gallery?.driveByScroll?.(delta);
      },
      onToggle: self => { last = self.isActive ? self.scroll() : null; }
    });
    const undoTitle = this.#letters(section, title);
    this.#gsap.fromTo(title, { scale: 1.7, transformOrigin: '50% 100%' }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top 90%', end: 'top 12%', scrub: 0.8 }
    });
    // Leaving: the frame falls back as Coverage comes up
    this.#gsap.fromTo(frame, { scale: 1, opacity: 1 }, {
      scale: 0.93, opacity: 0.25, transformOrigin: '50% 100%', ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: section, start: 'bottom 88%', end: 'bottom 12%', scrub: true }
    });
    return () => { run.kill(); undoTitle?.(); };
  }

  // ── Coverage ──

  #coverage() {
    const section = document.getElementById('packages');
    if (!section) return undefined;
    const undoTitle = this.#letters(section, section.querySelector('.section-title'));
    const cards = Array.from(section.querySelectorAll('.packages-grid > *'));
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (next) {
        // Prices must stay readable, so a covered card only shrinks; it never fades
        this.#gsap.to(card, {
          scale: 0.92 + i * 0.03, ease: 'none',
          scrollTrigger: { trigger: next, start: 'top 92%', end: 'top 30%', scrub: true }
        });
      }
      const lines = card.querySelectorAll('li');
      this.#riseIn(lines, card, 'top 72%');
    });
    this.#priceCount();
    return undoTitle;
  }

  // ── Closing ──

  #closing() {
    const section = document.getElementById('closing');
    const line = section?.querySelector('.closing-line');
    if (!line) return undefined;
    const q = this.#gsap.utils.selector(section);
    const words = this.#splitWords(line);
    const undo = this.#takeOver(section, 'has-scrub');
    this.#gsap.fromTo(q('.closing-band'), { y: 140 }, {
      y: 0, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: 0.8 }
    });
    this.#gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: section, start: 'top 45%', end: 'bottom bottom', scrub: 0.8 }
    })
      .fromTo(line, { scale: 0.72 }, { scale: 1, duration: 0.7 }, 0)
      .fromTo(words, { opacity: 0.1 }, { opacity: 1, duration: 0.14, stagger: 0.05 }, 0.04)
      .fromTo(q('.closing-line .bm-hl.under i'), { scaleX: 0 }, { scaleX: 1, duration: 0.14 }, '>-0.06')
      .fromTo(q('.closing-cta, .closing-note'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.14, stagger: 0.05 }, '>-0.1')
      .to({}, { duration: 0.08 });
    return undo;
  }

  #closingWords() {
    const section = document.getElementById('closing');
    return this.#wordReveal(section?.querySelector('.closing-line'), section, 'clamp(top 88%)', 'clamp(top 48%)');
  }

  #footerRise() {
    const footer = document.getElementById('footer');
    const inner = footer?.querySelector('.footer-colophon');
    if (!inner) return;
    this.#gsap.fromTo(inner, { y: -90, opacity: 0.2 }, {
      y: 0, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: footer, start: 'top bottom', end: 'clamp(bottom bottom)', scrub: true }
    });
  }

  // ── Shared pieces ──

  static #LETTER_DOWN = Object.freeze({ yPercent: 70, rotationX: -70, opacity: 0, transformPerspective: 600 });
  static #LETTER_UP = Object.freeze({ yPercent: 0, rotationX: 0, opacity: 1 });

  // Turns off the timed CSS entrance of whatever a scene animates itself
  #takeOver(host, ...classes) {
    host.classList.add(...classes);
    return () => host.classList.remove(...classes);
  }

  // A heading's letters (split by EditorialMotionController) rise into place with the scroll
  #letters(host, title) {
    const chars = title ? title.querySelectorAll('.bm-char') : [];
    if (!host || !chars.length) return undefined;
    this.#gsap.fromTo(chars, ScrollMotionController.#LETTER_DOWN, {
      ...ScrollMotionController.#LETTER_UP, ease: 'power2.out', stagger: 0.06,
      scrollTrigger: { trigger: title, start: 'clamp(top 94%)', end: 'clamp(top 64%)', scrub: 0.5 }
    });
    return this.#takeOver(host, 'has-title-scrub');
  }

  // Lines rise out of a blur, once. The blur is short and small, and lite mode goes without.
  #riseIn(targets, trigger, start) {
    if (!targets.length) return;
    const blur = LITE_DEVICE ? {} : { filter: 'blur(8px)' };
    this.#gsap.fromTo(targets, { y: 30, opacity: 0, ...blur }, {
      y: 0, opacity: 1, ...(LITE_DEVICE ? {} : { filter: 'blur(0px)' }),
      duration: 0.95, ease: 'power4.out', stagger: 0.08, clearProps: 'filter,transform,opacity',
      scrollTrigger: { trigger, start, once: true }
    });
  }

  // Word by word, then the bronze underline under the highlighted phrase
  #wordReveal(line, host, start, end) {
    if (!line || !host) return undefined;
    const units = this.#splitWords(line);
    const underline = line.querySelector('.bm-hl.under i');
    const undo = this.#takeOver(host, 'has-scrub');
    const timeline = this.#gsap.timeline({
      defaults: { ease: 'none' },
      // clamp(): near the ends of the page the range must finish within the scroll that exists
      scrollTrigger: { trigger: line, start, end, scrub: 0.4 }
    });
    timeline.fromTo(units, { opacity: 0.16 }, { opacity: 1, duration: 0.3, stagger: 0.08 });
    if (underline) timeline.fromTo(underline, { scaleX: 0 }, { scaleX: 1, duration: 0.35 }, '>-0.15');
    return undo;
  }

  // React Bits' Count Up, once: each price runs up from zero as the Coverage cards rise
  #priceCount() {
    const prices = Array.from(document.querySelectorAll('#packages .package-price'));
    const tweens = [];
    prices.forEach((price, i) => {
      const amount = this.#amountNode(price);
      const target = Number((amount?.textContent || '').replace(/[^0-9]/g, ''));
      if (!amount || !target) return;
      const format = value => Math.round(value).toLocaleString('en-US');
      const state = { value: 0 };
      tweens.push(this.#gsap.to(state, {
        value: target,
        duration: 1.6,
        delay: 0.25 + i * 0.15,
        ease: 'power3.out',
        onStart: () => price.classList.add('is-counting'),
        onUpdate: () => { amount.textContent = format(Math.round(state.value / 10) * 10); },
        onComplete: () => { amount.textContent = format(target); price.classList.remove('is-counting'); },
        scrollTrigger: { trigger: price, start: 'top 88%', once: true }
      }));
      amount.textContent = '0';
    });
    return () => tweens.forEach(tween => tween.progress(1));
  }

  // The figure after the peso sign, in a span of its own so only the digits change
  #amountNode(price) {
    const existing = price.querySelector('.package-amount');
    if (existing) return existing;
    const text = Array.from(price.childNodes).find(node => node.nodeType === 3 && node.textContent.trim());
    if (!text) return null;
    const amount = document.createElement('span');
    amount.className = 'package-amount';
    amount.textContent = text.textContent.trim();
    price.replaceChild(amount, text);
    return amount;
  }

  // Wraps each word in a span once; the highlighted phrase stays one unit. Words stay
  // inline with real spaces between them, so wrapping and screen readers are unchanged.
  #splitWords(line) {
    if (line.dataset.split === 'true') return Array.from(line.querySelectorAll('.scroll-word'));
    Array.from(line.childNodes).forEach(node => {
      if (node.nodeType === 1) {
        node.classList.add('scroll-word');
        return;
      }
      if (node.nodeType !== 3) return;
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
          return;
        }
        const word = document.createElement('span');
        word.className = 'scroll-word';
        word.textContent = part;
        fragment.appendChild(word);
      });
      line.replaceChild(fragment, node);
    });
    line.dataset.split = 'true';
    return Array.from(line.querySelectorAll('.scroll-word'));
  }
}


/* ── 8d. SPECULAR EDGE (a light that runs along every button's rim) ── */

// A vanilla port of React Bits' SpecularButton (WebGL2 rim light). React Bits is
// MIT + Commons Clause: free to use inside a website; the notice is in
// vendor/reactbits/LICENSE.md. Only the light is ported: each button keeps the site's own
// fill, type and hover. Every `.btn-specular` gets its own 2D canvas, and one shared WebGL2
// context draws each light and copies it in, because a page only gets a handful of WebGL
// contexts. Colours come from --specular-line and --specular-base on each button, which the
// CSS sets per theme, per fill and per state (hover, active tab, pressed).

// One button's light: its geometry, where the light sits and how bright it is
class SpecularLight {
  // Owner's configuration (2026-11-19), the component's defaults
  static #OPTIONS = Object.freeze({
    radius: 9999,       // pills and circles: clamped to half the height
    intensity: 1,
    idleIntensity: 0.35,
    shineSize: 10,      // degrees of rim at full strength
    shineFade: 34,      // degrees over which it fades out
    thickness: 1.2,
    glow: 1,
    followMouse: true,
    proximity: 250,
  });
  // The canvas reaches this far past the button so the glow is never cut
  static PAD = 24;

  #button;
  #canvas;
  #context;
  #view = { width: 1, height: 1, ratio: 1 };
  #state = { spot: 0, level: 0, press: 0, ready: false };
  #colors = { line: [1, 1, 1], base: [0.5, 0.5, 0.5] };
  #colorsStale = true;
  #needsDraw = true;
  visible = false;

  constructor(button, canvas, context) {
    this.#button = button;
    this.#canvas = canvas;
    this.#context = context;
  }

  get button() { return this.#button; }
  get canvas() { return this.#canvas; }
  get context() { return this.#context; }
  get needsDraw() { return this.#needsDraw; }
  get colorsStale() { return this.#colorsStale; }

  static get followsPointer() {
    return SpecularLight.#OPTIONS.followMouse;
  }

  // ── Rim geometry (ported) ──

  static #wrap(value) {
    return value - Math.floor(value);
  }

  // Where along the rim (0 … 1, counter-clockwise from the right middle) a point lies
  static #loopPosition(x, y, halfX, halfY, r) {
    const innerX = halfX - r;
    const innerY = halfY - r;
    const arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc;
    const ax = Math.abs(x);
    const ay = Math.abs(y);
    const qx = ax - innerX;
    const qy = ay - innerY;
    let s;
    if (qx > 0 && qy > 0) s = innerY + Math.atan2(qy, qx) * r;
    else if (qx > qy) s = Math.min(ay, innerY);
    else s = innerY + arc + innerX - Math.min(ax, innerX);
    if (x < 0) s = y >= 0 ? 2 * quarter - s : 2 * quarter + s;
    else if (y < 0) s = 4 * quarter - s;
    return SpecularLight.#wrap(s / Math.max(4 * quarter, 0.0001));
  }

  // The rim point at a given position
  static #rimPoint(position, halfX, halfY, r) {
    const innerX = halfX - r;
    const innerY = halfY - r;
    const arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc;
    let s = SpecularLight.#wrap(position) * 4 * quarter;
    let signX = 1;
    let signY = 1;
    if (s > 3 * quarter) {
      s = 4 * quarter - s;
      signY = -1;
    } else if (s > 2 * quarter) {
      s -= 2 * quarter;
      signX = -1;
      signY = -1;
    } else if (s > quarter) {
      s = 2 * quarter - s;
      signX = -1;
    }
    let x = innerX - (s - innerY - arc);
    let y = halfY;
    if (s <= innerY) {
      x = halfX;
      y = s;
    } else if (s <= innerY + arc) {
      const angle = (s - innerY) / Math.max(r, 0.0001);
      x = innerX + Math.cos(angle) * r;
      y = innerY + Math.sin(angle) * r;
    }
    return [x * signX, y * signY];
  }

  // ── State ──

  measure(width, height, ratio) {
    const pad = SpecularLight.PAD;
    this.#view.width = Math.max(1, width);
    this.#view.height = Math.max(1, height);
    this.#view.ratio = ratio;
    this.#canvas.width = Math.max(1, Math.round((this.#view.width + pad * 2) * ratio));
    this.#canvas.height = Math.max(1, Math.round((this.#view.height + pad * 2) * ratio));
    this.#needsDraw = true;
  }

  markColors() {
    this.#colorsStale = true;
  }

  // A press flares the light
  flare() {
    this.#state.press = 1;
  }

  // Theme and state colours, resolved to RGB through a 1px 2D canvas (any CSS colour syntax)
  readColors(probe) {
    const style = getComputedStyle(this.#button);
    const toRgb = (value, fallback) => {
      if (!probe || !value) return fallback;
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = '#000000';
      probe.fillStyle = value;
      probe.fillRect(0, 0, 1, 1);
      const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
      return [r / 255, g / 255, b / 255];
    };
    this.#colors.line = toRgb(style.getPropertyValue('--specular-line').trim(), [1, 1, 1]);
    this.#colors.base = toRgb(style.getPropertyValue('--specular-base').trim(), [0.5, 0.5, 0.5]);
    this.#colorsStale = false;
    this.#needsDraw = true;
  }

  #cornerRadius() {
    return Math.min(SpecularLight.#OPTIONS.radius, this.#view.width / 2, this.#view.height / 2);
  }

  // At rest the light sits on the upper-left curve
  #restSpot() {
    const r = this.#cornerRadius();
    const inset = r * (1 - Math.SQRT1_2);
    const { width, height } = this.#view;
    return SpecularLight.#loopPosition(inset - width / 2, height / 2 - inset, width / 2, height / 2, r);
  }

  // The rim point nearest the pointer and how close the pointer is (0 … 1). Measured on the
  // canvas, not the button, so a button that scales or turns on hover is still read right.
  #aim(pointer) {
    if (!pointer.known) return null;
    const o = SpecularLight.#OPTIONS;
    const rect = this.#canvas.getBoundingClientRect();
    const scale = rect.width / (this.#view.width + SpecularLight.PAD * 2) || 1;
    const halfX = this.#view.width / 2;
    const halfY = this.#view.height / 2;
    const x = (pointer.x - rect.left - rect.width / 2) / scale;
    const y = (rect.top + rect.height / 2 - pointer.y) / scale;
    const distance = Math.hypot(Math.max(Math.abs(x) - halfX, 0), Math.max(Math.abs(y) - halfY, 0));
    if (distance >= o.proximity) return { spot: 0, near: 0 };
    const t = 1 - distance / o.proximity;
    const near = t * t * (3 - 2 * t);
    const nearest = SpecularLight.#loopPosition(x, y, halfX, halfY, this.#cornerRadius());
    if (distance > 0) return { spot: nearest, near };
    // Over the button the light sways gently from its rest spot instead of jumping around
    const depth = Math.min(1, Math.max(0, Math.min(halfX - Math.abs(x), halfY - Math.abs(y)) / (halfY * 0.8)));
    const sway = this.#restSpot() - (x / halfX) * 0.06 - (y / halfY) * 0.02;
    const offset = sway - nearest - Math.round(sway - nearest);
    return { spot: SpecularLight.#wrap(nearest + offset * depth * depth * (3 - 2 * depth)), near };
  }

  // Moves the light one frame towards where it wants to be; true while it is still moving
  step(dt, pointer, follow) {
    const o = SpecularLight.#OPTIONS;
    const state = this.#state;
    const target = follow ? this.#aim(pointer) : null;
    const steering = Boolean(target) && target.near > 0;
    if (!state.ready) {
      state.spot = this.#restSpot();
      state.level = o.idleIntensity;
      state.ready = true;
      this.#needsDraw = true;
    }
    let diff = (steering ? target.spot : this.#restSpot()) - state.spot;
    diff -= Math.round(diff);
    state.spot = SpecularLight.#wrap(state.spot + diff * (1 - Math.exp(-dt * 8)));
    const level = o.idleIntensity + (1 - o.idleIntensity) * (target ? target.near : 0);
    state.level += (level - state.level) * (1 - Math.exp(-dt * 7));
    state.press *= Math.exp(-dt * 5);
    const moving = Math.abs(diff) > 0.0002 || Math.abs(level - state.level) > 0.001 || state.press > 0.002;
    if (moving) this.#needsDraw = true;
    return moving;
  }

  // Shader inputs, in canvas pixels
  uniforms() {
    const o = SpecularLight.#OPTIONS;
    const pad = SpecularLight.PAD;
    const { width, height, ratio } = this.#view;
    const scaleX = this.#canvas.width / (width + pad * 2);
    const scaleY = this.#canvas.height / (height + pad * 2);
    const r = this.#cornerRadius();
    const [rimX, rimY] = SpecularLight.#rimPoint(this.#state.spot, width / 2, height / 2, r);
    const reach = Math.max(Math.hypot(rimX, rimY), 0.0001);
    const pull = 1 - Math.min(0.35 * (height / 2), reach) / reach;
    return {
      center: [(pad + width / 2) * scaleX, (pad + height / 2) * scaleY],
      half: [(width / 2) * scaleX, (height / 2) * scaleY],
      radius: r * scaleX,
      px: ratio,
      spot: this.#state.spot,
      entry: [rimX * pull * scaleX, rimY * pull * scaleY],
      line: this.#colors.line,
      base: this.#colors.base,
      intensity: o.intensity * (this.#state.level + this.#state.press * 0.8),
      window: [o.shineSize / 360 + this.#state.press * 0.06, o.shineFade / 360 + 0.0001],
      thickness: o.thickness,
      glow: o.glow,
    };
  }

  drawn() {
    this.#needsDraw = false;
  }
}

// Finds every `.btn-specular`, owns the shared WebGL2 context and runs one frame loop for all
class SpecularEdgeController {
  static #VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;
  static #FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform float uPx;
uniform float uSpot;
uniform vec2 uEntry;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
uniform float uIntensity;
uniform vec2 uWindow;
uniform float uThickness;
uniform float uGlow;
out vec4 outColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float loopPosition(vec2 p, vec2 b, float r) {
  vec2 inner = b - r;
  float arc = 1.5707963 * r;
  float quarter = inner.x + inner.y + arc;
  vec2 a = abs(p);
  vec2 q = a - inner;
  float s = q.x > 0.0 && q.y > 0.0
    ? inner.y + atan(q.y, q.x) * r
    : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));
  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
  else if (p.y < 0.0) s = 4.0 * quarter - s;
  return s / max(4.0 * quarter, 0.0001);
}

float lobe(float position, float center) {
  float gap = abs(fract(position - center + 0.5) - 0.5);
  return 1.0 - smoothstep(uWindow.x, uWindow.x + uWindow.y, gap);
}

void main() {
  vec2 p = gl_FragCoord.xy - uCenter;
  float d = roundedBox(p, uHalf, uRadius);
  float position = loopPosition(p, uHalf, uRadius);
  float key = lobe(position, uSpot);
  float back = lobe(position, uSpot + 0.5);
  float streak = key + back * 0.45;
  float width = max(uThickness * uPx * mix(1.0, max(key, back), 0.6), 0.35);
  float band = smoothstep(-width - 0.6, -width + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float hair = smoothstep(-uPx - 0.6, -uPx + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float inside = 1.0 - smoothstep(-0.6, 0.6, d);
  vec2 pool = (p - uEntry) / (uHalf.y * vec2(1.6, 1.1));
  float glow = streak * 0.2 * exp(-abs(d + width * 0.5) / (5.0 * uPx)) + inside * 0.08 * exp(-dot(pool, pool));
  float light = clamp((band * streak + glow * uGlow) * uIntensity, 0.0, 1.0);
  vec4 base = vec4(uBaseColor, 1.0) * hair * 0.6;
  outColor = vec4(uLineColor, 1.0) * light + base * (1.0 - light);
}`;

  #transitionCoordinator;
  #gl = null;
  #glCanvas = null;
  #program = null;
  #vao = null;
  #uniforms = {};
  #probe = null;
  #lights = new Map();
  #pointer = { x: 0, y: 0, known: false };
  #raf = 0;
  #last = 0;
  #observers = [];
  #resizeObserver = null;
  #viewObserver = null;
  #stateObserver = null;

  constructor(transitionCoordinator) {
    this.#transitionCoordinator = transitionCoordinator;
    if (!document.querySelector('.btn-specular') || typeof requestAnimationFrame !== 'function'
      || typeof ResizeObserver !== 'function') return;
    const glCanvas = document.createElement('canvas');
    if (typeof glCanvas.getContext !== 'function') return;
    // preserveDrawingBuffer keeps each light readable until it has been copied to its button
    const gl = glCanvas.getContext('webgl2', {
      alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
      preserveDrawingBuffer: true,
    });
    if (!gl || !this.#link(gl)) return;
    // If the browser reclaims the GPU context, every button simply goes back to its plain look
    glCanvas.addEventListener('webglcontextlost', () => this.#teardown());
    this.#gl = gl;
    this.#glCanvas = glCanvas;
    this.#probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    this.#observe();
    this.#bindPointer();
    this.#adopt(document);
  }

  // ── WebGL setup ──

  static #compile(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  #link(gl) {
    const vertex = SpecularEdgeController.#compile(gl, gl.VERTEX_SHADER, SpecularEdgeController.#VERTEX);
    const fragment = SpecularEdgeController.#compile(gl, gl.FRAGMENT_SHADER, SpecularEdgeController.#FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return false;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'aPosition');
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return false;
    }
    ['uCenter', 'uHalf', 'uRadius', 'uPx', 'uSpot', 'uEntry', 'uLineColor', 'uBaseColor',
      'uIntensity', 'uWindow', 'uThickness', 'uGlow'].forEach(name => {
      this.#uniforms[name] = gl.getUniformLocation(program, name);
    });
    // One triangle that covers the whole canvas
    const buffer = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    this.#program = program;
    this.#vao = vao;
    return true;
  }

  // ── Buttons ──

  #observe() {
    this.#resizeObserver = new ResizeObserver(entries => {
      entries.forEach(entry => this.#measure(entry));
      this.#wake();
    });
    if (typeof IntersectionObserver === 'function') {
      this.#viewObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const light = this.#lights.get(entry.target);
          if (light) light.visible = entry.isIntersecting;
        });
        this.#last = 0;
        this.#wake();
      });
    }
    if (typeof MutationObserver !== 'function') return;
    // An active tab or a pressed control changes fill, so it needs the other colours
    this.#stateObserver = new MutationObserver(records => {
      records.forEach(record => this.#lights.get(record.target)?.markColors());
      this.#wake();
    });
    // Daylight / Darkroom swap every light's colours
    const theme = new MutationObserver(() => {
      this.#lights.forEach(light => light.markColors());
      this.#wake();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    this.#observers.push(theme);
  }

  #adopt(root) {
    this.#lights.forEach((light, button) => {
      if (button.isConnected) return;
      this.#resizeObserver.unobserve(button);
      this.#viewObserver?.unobserve(button);
      this.#lights.delete(button);
    });
    root.querySelectorAll('.btn-specular').forEach(button => {
      if (!this.#lights.has(button)) this.#attach(button);
    });
  }

  #attach(button) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;
    canvas.className = 'specular-light';
    canvas.setAttribute('aria-hidden', 'true');
    button.prepend(canvas);
    const light = new SpecularLight(button, canvas, context);
    light.visible = !this.#viewObserver;
    this.#lights.set(button, light);
    button.addEventListener('pointerdown', event => {
      this.#track(event);
      if (!this.#transitionCoordinator?.prefersReducedMotion) light.flare();
      this.#wake();
    });
    // Some buttons fill in on hover, which needs the other colours
    const restyle = () => {
      light.markColors();
      this.#wake();
    };
    button.addEventListener('pointerenter', restyle);
    button.addEventListener('pointerleave', restyle);
    this.#resizeObserver.observe(button);
    this.#viewObserver?.observe(button);
    this.#stateObserver?.observe(button, { attributes: true, attributeFilter: ['class', 'aria-pressed'] });
  }

  #measure(entry) {
    const light = this.#lights.get(entry.target);
    if (!light) return;
    const box = entry.borderBoxSize?.[0];
    const ratio = Math.min(window.devicePixelRatio || 1, 3);
    light.measure(box ? box.inlineSize : entry.target.offsetWidth,
      box ? box.blockSize : entry.target.offsetHeight, ratio);
    // The shared canvas only ever grows to fit the largest light
    const glCanvas = this.#glCanvas;
    if (light.canvas.width > glCanvas.width) glCanvas.width = light.canvas.width;
    if (light.canvas.height > glCanvas.height) glCanvas.height = light.canvas.height;
  }

  // ── Pointer and frame loop ──

  #track(event) {
    this.#pointer.x = event.clientX;
    this.#pointer.y = event.clientY;
    this.#pointer.known = true;
  }

  #bindPointer() {
    window.addEventListener('pointermove', event => {
      this.#track(event);
      this.#wake();
    }, { passive: true });
    const release = event => {
      if (event.pointerType === 'mouse') return;
      this.#pointer.known = false;
      this.#wake();
    };
    window.addEventListener('pointerup', release, { passive: true });
    window.addEventListener('pointercancel', release, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      this.#pointer.known = false;
      this.#wake();
    });
  }

  #wake() {
    if (!this.#raf && this.#gl && this.#lights.size) this.#raf = requestAnimationFrame(t => this.#frame(t));
  }

  #frame(now) {
    this.#raf = 0;
    if (!this.#gl) return;
    const dt = this.#last ? Math.min(0.05, (now - this.#last) / 1000) : 1 / 60;
    this.#last = now;
    const follow = SpecularLight.followsPointer && !this.#transitionCoordinator?.prefersReducedMotion;
    let moving = false;
    this.#lights.forEach(light => {
      if (!light.visible || !light.canvas.isConnected) return;
      if (light.colorsStale) light.readColors(this.#probe);
      if (light.step(dt, this.#pointer, follow)) moving = true;
      if (light.needsDraw) this.#draw(light);
    });
    if (moving) this.#raf = requestAnimationFrame(t => this.#frame(t));
    else this.#last = 0;
  }

  #draw(light) {
    const gl = this.#gl;
    const u = this.#uniforms;
    const v = light.uniforms();
    const { width, height } = light.canvas;
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.#program);
    gl.uniform2f(u.uCenter, v.center[0], v.center[1]);
    gl.uniform2f(u.uHalf, v.half[0], v.half[1]);
    gl.uniform1f(u.uRadius, v.radius);
    gl.uniform1f(u.uPx, v.px);
    gl.uniform1f(u.uSpot, v.spot);
    gl.uniform2f(u.uEntry, v.entry[0], v.entry[1]);
    gl.uniform3fv(u.uLineColor, v.line);
    gl.uniform3fv(u.uBaseColor, v.base);
    gl.uniform1f(u.uIntensity, v.intensity);
    gl.uniform2f(u.uWindow, v.window[0], v.window[1]);
    gl.uniform1f(u.uThickness, v.thickness);
    gl.uniform1f(u.uGlow, v.glow);
    gl.bindVertexArray(this.#vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
    // WebGL draws from the bottom-left corner; copy that corner into the button's canvas
    light.context.clearRect(0, 0, width, height);
    light.context.drawImage(this.#glCanvas, 0, this.#glCanvas.height - height, width, height, 0, 0, width, height);
    light.drawn();
  }

  #teardown() {
    cancelAnimationFrame(this.#raf);
    this.#raf = 0;
    this.#gl = null;
    this.#resizeObserver?.disconnect();
    this.#viewObserver?.disconnect();
    this.#stateObserver?.disconnect();
    this.#observers.forEach(observer => observer.disconnect());
    this.#lights.forEach(light => light.canvas.remove());
    this.#lights.clear();
  }
}

/* ── 8e. JELLY TABS (the chosen category tab swells and its neighbours make room) ── */

// A vanilla port of React Bits' JellyRadio (MIT + Commons Clause, notice in
// vendor/reactbits/LICENSE.md). Only the motion is ported: the tabs keep their ARIA tab
// pattern, look and switching (GalleryPresenter). The chosen tab grows, every other tab
// gives up a little, and the tabs beside it are shoved aside, each on its own spring and
// wide before tall. As in the component, a click animates and everything else (arrow keys,
// Back / Forward, opening a hero card) jumps. Changes from the original: when the tabs wrap
// (phones) only the chosen tab's own row parts, and the parting never pushes a tab past the
// edge of the controls bar.
class JellyTabsController {
  // The component's defaults, which the owner's integration used (2026-11-19)
  static #OPTIONS = Object.freeze({
    swell: 0.2,       // how much the chosen tab grows
    barge: 6,         // extra px every neighbour is shoved beyond the room it makes
    shrink: 0.05,     // how much every other tab gives up
    jelly: 1,         // wide-before-tall split
    bounce: 0.25,     // one minus the damping ratio
    stagger: 22,      // ms per step before a neighbour moves
    stiffness: 580,
  });
  static #EDGE = 4;   // px kept clear at the edges of the controls bar

  #transitionCoordinator;
  #list = null;
  #tabs = [];
  #springs = [];
  #layout = [];       // per tab: untransformed left, width and row
  #bounds = { left: 0, right: 0 };
  #selected = -1;
  #fromPointer = false;
  #raf = 0;
  #last = 0;

  constructor(transitionCoordinator) {
    this.#transitionCoordinator = transitionCoordinator;
    this.#list = document.querySelector('.cat-tabs');
    if (!this.#list || typeof requestAnimationFrame !== 'function'
      || typeof MutationObserver !== 'function') return;
    this.#tabs = Array.from(this.#list.querySelectorAll('.cat-tab'));
    if (this.#tabs.length < 2) return;
    const value = rest => ({ pos: rest, vel: 0, target: rest, k: 1, c: 1, m: 1, wait: 0 });
    this.#springs = this.#tabs.map(() => ({ x: value(0), sx: value(1), sy: value(1) }));
    this.#list.classList.add('is-jelly');
    this.#selected = this.#current();
    this.#bind();
    this.#settle();
  }

  #current() {
    return Math.max(0, this.#tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));
  }

  #bind() {
    // Capture runs before the tab's own handler switches it; a keyboard "click" has detail 0
    this.#list.addEventListener('click', event => {
      this.#fromPointer = event.detail !== 0;
      setTimeout(() => { this.#fromPointer = false; }, 0);
    }, true);
    new MutationObserver(() => {
      const next = this.#current();
      if (next === this.#selected) return;
      this.#selected = next;
      this.#apply(next, !this.#fromPointer);
    }).observe(this.#list, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
    const settle = () => this.#settle();
    if (typeof ResizeObserver === 'function') new ResizeObserver(settle).observe(this.#list.parentElement || this.#list);
    document.fonts?.ready?.then(settle);
  }

  // Reads where each tab sits without its transform, then snaps to the chosen state
  #settle() {
    this.#tabs.forEach(tab => { tab.style.transform = ''; });
    const bar = (this.#list.parentElement || this.#list).getBoundingClientRect();
    this.#bounds = { left: bar.left + JellyTabsController.#EDGE, right: bar.right - JellyTabsController.#EDGE };
    this.#layout = this.#tabs.map(tab => {
      const rect = tab.getBoundingClientRect();
      return { left: rect.left, right: rect.right, width: rect.width, row: Math.round(rect.top) };
    });
    this.#apply(this.#selected, true);
  }

  // Room the neighbours make on each side, cut short where the bar ends
  #parting(sel) {
    const o = JellyTabsController.#OPTIONS;
    const push = this.#layout[sel].width * o.swell / 2 + o.barge;
    const row = this.#layout.filter(box => box.row === this.#layout[sel].row);
    const first = row[0];
    const last = row[row.length - 1];
    const roomLeft = first.left - this.#bounds.left + first.width * o.shrink / 2;
    const roomRight = this.#bounds.right - last.right + last.width * o.shrink / 2;
    return {
      left: first === this.#layout[sel] ? 0 : Math.max(0, Math.min(push, roomLeft)),
      right: last === this.#layout[sel] ? 0 : Math.max(0, Math.min(push, roomRight)),
    };
  }

  static #moving(value) {
    return value.wait > 0 || Math.abs(value.pos - value.target) > 0.0005 || Math.abs(value.vel) > 0.005;
  }

  static #aim(value, target, k, m, bounce, wait) {
    value.target = target;
    value.k = k;
    value.m = m;
    value.c = 2 * Math.sqrt(k * m) * (1 - bounce);
    value.wait = wait;
  }

  #apply(sel, instant) {
    if (!this.#layout.length || sel < 0) return;
    const o = JellyTabsController.#OPTIONS;
    const jump = instant || this.#transitionCoordinator?.prefersReducedMotion;
    const row = this.#layout[sel].row;
    const parting = this.#parting(sel);
    this.#tabs.forEach((tab, i) => {
      const spring = this.#springs[i];
      const sameRow = this.#layout[i].row === row;
      const x = !sameRow || i === sel ? 0 : (i < sel ? -parting.left : parting.right);
      const s = i === sel ? 1 + o.swell : 1 - o.shrink;
      if (jump) {
        [spring.x, spring.sx, spring.sy].forEach((value, n) => {
          value.pos = value.target = n ? s : x;
          value.vel = 0;
          value.wait = 0;
        });
        this.#write(i);
        return;
      }
      const far = Math.abs(i - sel);
      const k = o.stiffness * (1 - 0.12 * Math.min(far, 3));
      const inFlight = JellyTabsController.#moving(spring.x) || JellyTabsController.#moving(spring.sx)
        || JellyTabsController.#moving(spring.sy);
      const delay = inFlight ? 0 : (far * o.stagger) / 1000;
      const j = o.jelly;
      JellyTabsController.#aim(spring.x, x, k, 0.9, o.bounce, delay);
      JellyTabsController.#aim(spring.sx, s, k * (1 + 0.24 * j), 0.9 - 0.1 * j, Math.min(0.85, o.bounce + 0.3 * j), delay);
      JellyTabsController.#aim(spring.sy, s, k * (1 - 0.14 * j), 0.9 + 0.05 * j, o.bounce, delay + 0.05 * j);
    });
    if (jump) {
      cancelAnimationFrame(this.#raf);
      this.#raf = 0;
      return;
    }
    if (!this.#raf) {
      this.#last = 0;
      this.#raf = requestAnimationFrame(t => this.#frame(t));
    }
  }

  #write(i) {
    const { x, sx, sy } = this.#springs[i];
    this.#tabs[i].style.transform = `translateX(${x.pos.toFixed(2)}px) scale(${sx.pos.toFixed(4)}, ${sy.pos.toFixed(4)})`;
  }

  #frame(now) {
    this.#raf = 0;
    const dt = this.#last ? Math.min(0.05, (now - this.#last) / 1000) : 1 / 60;
    this.#last = now;
    let moving = false;
    this.#springs.forEach((spring, i) => {
      [spring.x, spring.sx, spring.sy].forEach(value => {
        let left = dt;
        if (value.wait > 0) {
          const waited = Math.min(value.wait, left);
          value.wait -= waited;
          left -= waited;
        }
        // Small fixed steps keep the stiff springs stable
        while (left > 0) {
          const h = Math.min(left, 1 / 240);
          value.vel += ((-value.k * (value.pos - value.target) - value.c * value.vel) / value.m) * h;
          value.pos += value.vel * h;
          left -= h;
        }
        if (JellyTabsController.#moving(value)) moving = true;
        else {
          value.pos = value.target;
          value.vel = 0;
        }
      });
      this.#write(i);
    });
    if (moving) this.#raf = requestAnimationFrame(t => this.#frame(t));
  }
}

/* ── 8f. SPOTLIGHT CARDS (a soft light that follows the pointer across the Coverage cards) ── */

// A vanilla port of React Bits' Spotlight Card (MIT + Commons Clause, notice in
// vendor/reactbits/LICENSE.md). Each card gets a pool of light under its content and a
// brighter one clipped to its 1px edge; both are plain layers moved with transform and
// faded with opacity, so nothing repaints. The light reaches a card from 80px away, so
// two cards side by side share it. Colours are --spotlight-fill / --spotlight-edge
// (Daylight: a white pool and bronze edge on the cream card; Darkroom: champagne).
// Not ported: the press flare (the cards are not buttons), the idle drift and the grain.
class SpotlightCardController {
  // The component's defaults (2026-11-19); intensity and edge strength live in the colours
  static #OPTIONS = Object.freeze({
    size: 240,        // radius of the light, px
    proximity: 80,    // px outside a card at which the light starts to reach it
    smoothing: 0.3,   // how far the light floats behind the pointer, s
  });

  #transitionCoordinator;
  #cards = [];
  #pointer = { x: 0, y: 0, known: false };
  #raf = 0;
  #last = 0;
  #visible = false;

  constructor(transitionCoordinator) {
    this.#transitionCoordinator = transitionCoordinator;
    const cards = Array.from(document.querySelectorAll('.package-card'));
    if (!cards.length || typeof requestAnimationFrame !== 'function'
      || typeof cards[0].prepend !== 'function') return;
    this.#cards = cards.map(card => this.#dress(card));
    this.#bind();
  }

  #dress(card) {
    const layer = className => {
      const outer = document.createElement('span');
      outer.className = className;
      outer.setAttribute('aria-hidden', 'true');
      const pool = document.createElement('span');
      pool.className = 'spotlight-pool';
      outer.appendChild(pool);
      card.prepend(outer);
      return { outer, pool };
    };
    const edge = layer('spotlight-edge');
    const light = layer('spotlight-light');
    card.classList.add('has-spotlight');
    return { card, light, edge, x: 0, y: 0, near: 0, placed: false };
  }

  #bind() {
    const track = event => {
      this.#pointer.x = event.clientX;
      this.#pointer.y = event.clientY;
      this.#pointer.known = true;
      this.#wake();
    };
    const forget = event => {
      if (event && event.pointerType === 'mouse') return;
      this.#pointer.known = false;
      this.#wake();
    };
    window.addEventListener('pointermove', track, { passive: true });
    window.addEventListener('pointerdown', track, { passive: true });
    window.addEventListener('pointerup', forget, { passive: true });
    window.addEventListener('pointercancel', forget, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => forget());
    // Only work while the cards are on screen
    if (typeof IntersectionObserver === 'function') {
      const seen = new Set();
      new IntersectionObserver(entries => {
        entries.forEach(entry => (entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)));
        this.#visible = seen.size > 0;
        this.#wake();
      }).observe(this.#cards[0].card.parentElement || this.#cards[0].card);
    } else {
      this.#visible = true;
    }
  }

  #wake() {
    if (!this.#raf && this.#visible) this.#raf = requestAnimationFrame(t => this.#frame(t));
  }

  #frame(now) {
    this.#raf = 0;
    const o = SpotlightCardController.#OPTIONS;
    const dt = this.#last ? Math.min(0.05, (now - this.#last) / 1000) : 1 / 60;
    this.#last = now;
    const follow = this.#transitionCoordinator?.prefersReducedMotion ? 1 : 1 - Math.exp(-dt * (4 / o.smoothing));
    let moving = false;
    this.#cards.forEach(entry => {
      const rect = entry.card.getBoundingClientRect();
      const x = this.#pointer.x - rect.left;
      const y = this.#pointer.y - rect.top;
      let near = 0;
      if (this.#pointer.known) {
        const dx = Math.max(-x, 0, x - rect.width);
        const dy = Math.max(-y, 0, y - rect.height);
        const t = Math.min(1, Math.max(0, 1 - Math.hypot(dx, dy) / o.proximity));
        near = t * t * (3 - 2 * t);
      }
      // A light that is off jumps to the pointer, so it fades in where the pointer is
      if (!entry.placed || entry.near < 0.01) {
        entry.x = x;
        entry.y = y;
        entry.placed = true;
      } else {
        entry.x += (x - entry.x) * follow;
        entry.y += (y - entry.y) * follow;
      }
      entry.near += (near - entry.near) * follow;
      if (Math.abs(near - entry.near) > 0.002 || Math.hypot(x - entry.x, y - entry.y) > 0.3) moving = true;
      else entry.near = near;
      const shift = `translate3d(${(entry.x - o.size).toFixed(1)}px, ${(entry.y - o.size).toFixed(1)}px, 0)`;
      entry.light.pool.style.transform = shift;
      entry.edge.pool.style.transform = shift;
      const opacity = entry.near.toFixed(3);
      entry.light.outer.style.opacity = opacity;
      entry.edge.outer.style.opacity = opacity;
    });
    if (moving) this.#raf = requestAnimationFrame(t => this.#frame(t));
    else this.#last = 0;
  }
}

/* ── 8h. WORKS CAROUSEL ("Selected Works" as a row of photographs bending through glass) ── */

// A vanilla port of React Bits' FlexCarousel (MIT + Commons Clause, notice in
// vendor/reactbits/LICENSE.md), written against WebGL2 directly instead of the `ogl` library.
// It draws the open category as a row of photographs across the full width of the page; past
// the edge of an invisible lens the row bends away (the "liquid" preset). GalleryPresenter
// owns which photo is current, the caption, the counter, the keys and the arrows; dragging,
// flicking, scrolling sideways or clicking a side photo moves the row, which then reports the
// photo it lands on. Vertical scrolling and vertical swipes always belong to the page; the
// scroll scenes pass some of that on through drive().
// Clicking the centred photo enlarges it inside the stage (the others part and the bend
// melts); Escape or another click lowers it. Changes from the original: photos are never
// cropped (no 8% overscan, no in-card parallax), the "bloom" intro waits until the stage is
// in view and replays on every category, only the centred photo loads its full-size file, a
// side photo is centred on click rather than also opened, and the caption, counter, keyboard
// and autoplay are left out. Reduced motion: no bloom or squeeze, moves land without gliding.
// It draws only while something moves and the stage is on screen.
class WorksCarousel {
  static #OPTIONS = Object.freeze({
    // "liquid" preset, with the bend and the rainbow split toned down: across a full screen
    // the preset curled the outer photos right off the stage and fringed photos with colour
    lensWidth: 0.74,
    lensHeight: 1.18,
    tilt: 62,
    roundness: 1,
    bend: 0.22,         // preset 0.34
    reach: 0.38,
    dispersion: 0.18,   // preset 0.45
    // component props from the owner's integration
    gap: 12,
    squeeze: 0.2,
    // fitted to the stage
    cardHeight: 0.76,   // share of the stage height; the rest is room for the bend
    radius: 4,          // --radius-photo
    introSeconds: 1.6,  // "bloom"
    scrollRatio: 1.15,  // row px per page px, for a window as wide as it is tall
  });
  // The canvas reaches past the stage by this much (.works-canvas uses the same numbers), so a
  // bent photo is never cut off flat and the glass never samples beyond the drawn scene
  static #BLEED = Object.freeze({ x: 40, y: 88 });
  static #TAPS = 12;
  static #PIXEL_BUDGET = 4.5e6;
  // Photos fetched on each side of the centred one; the rest load as the row moves, so a phone
  // never downloads and holds a whole category at once
  static #LOAD_REACH = 4;

  static #CARD_VERTEX = `#version 300 es
in vec2 aPosition;
uniform vec4 uRect;
uniform vec2 uResolution;
out vec2 vLocal;
void main() {
  vLocal = vec2(aPosition.x, -aPosition.y) * uRect.zw;
  vec2 px = uRect.xy + vLocal;
  gl_Position = vec4(px.x / uResolution.x * 2.0 - 1.0, 1.0 - px.y / uResolution.y * 2.0, 0.0, 1.0);
}`;

  // The photo fills its card at its own aspect ratio, never cropped
  static #CARD_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D tMap;
uniform vec2 uSize;
uniform float uRadius;
uniform float uAlpha;
uniform float uReady;
uniform float uDpr;
uniform vec3 uPlaceholder;
in vec2 vLocal;
out vec4 fragColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 hs = uSize * 0.5;
  float sd = roundedBox(vLocal, hs, min(uRadius, min(hs.x, hs.y)));
  float mask = clamp(0.5 - sd * uDpr, 0.0, 1.0);
  vec2 uv = clamp(vLocal / uSize + 0.5, 0.0, 1.0);
  vec3 color = mix(uPlaceholder, texture(tMap, uv).rgb, uReady);
  float alpha = mask * uAlpha;
  fragColor = vec4(color * alpha, alpha);
}`;

  static #LENS_VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

  static #LENS_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D tScene;
uniform vec2 uResolution;
uniform float uDpr;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uAngle;
uniform float uExponent;
uniform float uInner;
uniform float uOuter;
uniform float uFlow;
uniform float uDispersion;
uniform float uStrength;
uniform float uSceneAlpha;
out vec4 fragColor;

void main() {
  vec2 frag = gl_FragCoord.xy / uDpr;
  vec2 uv = frag / uResolution;
  vec2 rel = frag - vec2(uCenter.x, uResolution.y - uCenter.y);
  float ca = cos(uAngle);
  float sa = sin(uAngle);
  vec2 local = vec2(ca * rel.x + sa * rel.y, -sa * rel.x + ca * rel.y);
  vec2 k = max(abs(local) / uHalf, vec2(1e-5));
  float nd = pow(pow(k.x, uExponent) + pow(k.y, uExponent), 1.0 / uExponent);
  vec2 grad = pow(k, vec2(uExponent - 1.0)) * sign(local) / uHalf * pow(nd, 1.0 - uExponent);
  float glen = max(length(grad), 1e-6);
  float edge = (nd - 1.0) / glen;
  vec2 outward = grad / glen;
  vec2 normal = vec2(ca * outward.x - sa * outward.y, sa * outward.x + ca * outward.y);
  vec2 along = vec2(-normal.y, normal.x);

  float t = clamp((edge + uInner) / (uInner + uOuter), 0.0, 1.0);
  float ramp = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float slope = 16.0 * t * t * (1.0 - t) * (1.0 - t);
  float reachX = rel.x / (uResolution.x * 0.5);
  float side = smoothstep(0.02, 0.3, abs(reachX)) * sign(reachX);
  float lift = ramp * side * uFlow * uStrength;
  vec2 swirl = along * along.y * side * slope * uFlow * uStrength * 0.35;
  vec2 drift = vec2(0.0, -lift) - swirl;
  vec2 shifted = uv + drift / uResolution;

  vec2 texels = uResolution * uDpr;
  vec2 gx = dFdx(shifted);
  vec2 gy = dFdy(shifted);
  gx *= min(1.0, 3.0 / max(length(gx * texels), 1e-4));
  gy *= min(1.0, 3.0 / max(length(gy * texels), 1e-4));

  vec4 color = textureGrad(tScene, shifted, gx, gy);
  vec2 spread = vec2(0.0, side * slope * uFlow * uStrength) / uResolution * uDispersion;
  float spreadPx = length(spread * texels);
  if (color.a > 0.002 && spreadPx > 0.25) {
    vec3 base = color.rgb / color.a;
    vec3 sumColor = vec3(0.0);
    vec3 sumWeight = vec3(0.0);
    for (int i = 0; i < ${WorksCarousel.#TAPS}; i++) {
      float s = (float(i) + 0.5) / float(${WorksCarousel.#TAPS});
      vec4 c = textureGrad(tScene, shifted + spread * (s - 0.5), gx, gy);
      vec3 w = max(1.0 - abs(vec3(s) - vec3(0.15, 0.5, 0.85)) * 2.6, 0.0) * c.a;
      sumColor += c.rgb * (w / max(c.a, 0.002));
      sumWeight += w;
    }
    vec3 split = mix(base, sumColor / max(sumWeight, vec3(1e-4)), clamp(sumWeight * 2.0, 0.0, 1.0));
    color.rgb = mix(color.rgb, clamp(split, 0.0, 1.0) * color.a, smoothstep(0.25, 1.5, spreadPx));
  }

  fragColor = color * uSceneAlpha;
}`;

  #transitionCoordinator;
  #stage;
  #canvas = null;
  #gl = null;
  #card = null;
  #lens = null;
  #quad = null;
  #triangle = null;
  #target = { texture: null, fbo: null, width: 0, height: 0 };
  #anisotropy = null;
  #probe = null;

  #slots = [];
  #key = '';
  // The canvas, bleed included; stageW and stageH are the stage itself
  #view = { width: 1, height: 1, stageW: 1, stageH: 1, dpr: 1 };
  #pos = 0;
  #vel = 0;
  #goal = 0;
  #mode = 'spring';
  #wheelAt = 0;
  // Page-driven travel: where the row would be without snapping (null when something else
  // moved it), and which way the page was going
  #carry = null;
  #lean = 0;
  #raf = 0;
  #last = 0;
  #dirty = true;
  #resizePending = true;
  #open = false;
  #near = false;       // close enough to the window to start loading photos
  #inView = false;
  #arrived = false;    // enough of the stage has been seen to play the intro
  #empty = [0.5, 0.5, 0.5];
  #activeIndex = -1;
  #reported = -1;
  #pendingIndex = -1;
  #resnap = false;
  #layout = null;
  #energy = 0;
  #lastPos = 0;
  #lensBase = 0;
  #hiSlot = null;
  #handover = Promise.resolve();
  #instances = [];
  #hover = '';
  #focus = { index: -1, t: 0, v: 0, target: 0 };
  #intro = { t: 0, running: false, done: false, since: 0 };
  #pointer = {
    x: 0, y: 0, over: false, down: false, id: -1, startX: 0, startY: 0, startPos: 0,
    dragging: false, dragged: false, touch: false, samples: [],
  };

  onPass = null;       // (index) => void: another photo is passing the middle
  onSettle = null;     // (index) => void: the row came to rest on another photo
  onLost = null;       // () => void: the GPU context went away

  constructor(stage, transitionCoordinator) {
    this.#stage = stage;
    this.#transitionCoordinator = transitionCoordinator;
    if (!stage || typeof requestAnimationFrame !== 'function' || typeof ResizeObserver !== 'function'
      || typeof IntersectionObserver !== 'function') return;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext?.('webgl2', {
      alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
    });
    if (!gl || !this.#setup(gl)) return;
    canvas.className = 'works-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.addEventListener('webglcontextlost', () => this.#teardown());
    stage.appendChild(canvas);
    this.#canvas = canvas;
    this.#gl = gl;
    this.#probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    this.#readEmptyColor();
    this.#bind();
  }

  get active() {
    return Boolean(this.#gl);
  }

  get #reduced() {
    return Boolean(this.#transitionCoordinator?.prefersReducedMotion);
  }

  // ── WebGL setup ──

  static #program(gl, vertexSource, fragmentSource) {
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
      gl.deleteShader(shader);
      return null;
    };
    const vertex = compile(gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'aPosition');
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i);
      if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    return { program, uniforms };
  }

  static #geometry(gl, points) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    return vao;
  }

  #setup(gl) {
    this.#card = WorksCarousel.#program(gl, WorksCarousel.#CARD_VERTEX, WorksCarousel.#CARD_FRAGMENT);
    this.#lens = WorksCarousel.#program(gl, WorksCarousel.#LENS_VERTEX, WorksCarousel.#LENS_FRAGMENT);
    if (!this.#card || !this.#lens) return false;
    this.#quad = WorksCarousel.#geometry(gl, [-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]);
    this.#triangle = WorksCarousel.#geometry(gl, [-1, -1, 3, -1, -1, 3]);
    this.#anisotropy = gl.getExtension('EXT_texture_filter_anisotropic');
    this.#target.texture = gl.createTexture();
    this.#target.fbo = gl.createFramebuffer();
    return true;
  }

  #newTexture() {
    const gl = this.#gl;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  #upload(texture, image) {
    const gl = this.#gl;
    if (!gl) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (this.#anisotropy) {
      gl.texParameterf(gl.TEXTURE_2D, this.#anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    }
    this.#dirty = true;
  }

  // ── Photos ──

  #loadSlot(asset, index) {
    const slot = {
      asset,
      index,
      texture: this.#newTexture(),
      // A first guess from the photo's orientation, so the row has its shape before loading
      aspect: asset.orientation === 'portrait' ? 0.8 : 1.5,
      loaded: false,
      failed: false,
      ready: 0,
      color: null,
      grid: null,
      full: null,
      fullLoading: false,
      image: null,
      requested: false,
    };
    const image = new Image();
    slot.image = image;
    image.decoding = 'async';
    image.onload = () => this.#whenDecoded(image, picture => {
      if (!this.#slots.includes(slot) || !this.#gl) return;
      slot.grid = image; // the browser may drop its decoded copy; a bitmap would stay in memory
      slot.aspect = (image.naturalWidth || 1) / (image.naturalHeight || 1);
      slot.color = this.#averageColor(picture);
      this.#upload(slot.texture, picture);
      picture.close?.();
      slot.loaded = true;
      this.#start();
    });
    image.onerror = () => {
      // The small derivative is missing: use the full WebP once
      if (!slot.failed && image.src.indexOf('.grid.webp') !== -1 && asset.webpSrc) {
        slot.failed = true;
        image.src = asset.webpSrc;
        return;
      }
      slot.failed = true;
      this.#dirty = true;
      this.#start();
    };
    return slot;
  }

  // Decodes off the main thread, then hands photos over one per frame: nine arriving at once
  // froze a slow phone for a moment just as the gallery came into view
  #whenDecoded(image, use) {
    const decoded = typeof createImageBitmap === 'function'
      ? createImageBitmap(image).catch(() => image)
      : Promise.resolve(image);
    this.#handover = Promise.all([decoded, this.#handover]).then(([picture]) => new Promise(done => {
      requestAnimationFrame(() => {
        use(picture);
        done();
      });
    }));
  }

  #loadAround(index) {
    const n = this.#slots.length;
    if (!n || index < 0 || !this.#near) return;
    const reach = Math.min(WorksCarousel.#LOAD_REACH, Math.floor(n / 2));
    for (let d = 0; d <= reach; d++) {
      this.#request(this.#slots[(index + d) % n]);
      this.#request(this.#slots[(index - d + n) % n]);
    }
  }

  #request(slot) {
    if (!slot || slot.requested) return;
    slot.requested = true;
    slot.image.src = slot.asset.gridSrc || slot.asset.webpSrc || slot.asset.src;
  }

  // The tone a photo's place holds until it has loaded: the theme's mat colour
  #readEmptyColor() {
    const value = getComputedStyle(document.documentElement).getPropertyValue('--surface-mat').trim();
    const hex = /^#([0-9a-f]{6})$/i.exec(value)?.[1];
    if (hex) this.#empty = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    this.#dirty = true;
  }

  #averageColor(image) {
    try {
      const ctx = this.#probe;
      if (!ctx) return null;
      ctx.canvas.width = 8;
      ctx.canvas.height = 8;
      ctx.drawImage(image, 0, 0, 8, 8);
      const data = ctx.getImageData(0, 0, 8, 8).data;
      const sum = [0, 0, 0];
      for (let i = 0; i < data.length; i += 4) {
        sum[0] += data[i];
        sum[1] += data[i + 1];
        sum[2] += data[i + 2];
      }
      return sum.map(v => v / 64 / 255);
    } catch {
      return null;
    }
  }

  #setItems(images) {
    const key = images.map(asset => asset.src).join('|');
    if (key === this.#key && this.#slots.length) return;
    this.#key = key;
    this.#slots.forEach(slot => this.#gl?.deleteTexture(slot.texture));
    this.#hiSlot = null;
    this.#layout = null;
    this.#slots = images.map((asset, i) => this.#loadSlot(asset, i));
  }

  // The centred photo swaps its 960px texture for the full-size file; the one
  // it replaces goes back to the small one, so only one large texture is held.
  #sharpen(index) {
    const slot = this.#slots[index];
    if (!slot || slot === this.#hiSlot) return;
    if (this.#hiSlot?.grid) this.#upload(this.#hiSlot.texture, this.#hiSlot.grid);
    this.#hiSlot = null;
    if (!slot.loaded) return;
    if (slot.full) {
      this.#upload(slot.texture, slot.full);
      // About 11 MB decoded; the file itself stays in the browser's cache for the next visit
      slot.full.close?.();
      slot.full = null;
      this.#hiSlot = slot;
      return;
    }
    if (LITE_DEVICE || slot.fullLoading || !slot.asset.webpSrc) return;
    slot.fullLoading = true;
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => this.#whenDecoded(image, picture => {
      slot.fullLoading = false;
      const wanted = this.#gl && this.#slots.includes(slot) && this.#activeIndex === slot.index;
      if (!wanted) {
        picture.close?.();
        return;
      }
      slot.full = picture;
      if (this.#settled) this.#sharpen(slot.index);
    });
    image.onerror = () => { slot.fullLoading = false; };
    image.src = slot.asset.webpSrc;
  }

  // ── GalleryPresenter API ──

  open(images, index) {
    if (!this.#gl || !images?.length) return;
    this.#setItems(images);
    this.#open = true;
    this.#focus.target = 0;
    this.#focus.t = 0;
    this.#focus.v = 0;
    this.#intro.t = 0;
    this.#intro.running = false;
    this.#intro.done = false;
    this.#intro.since = 0;
    this.#jumpTo(index);
    this.#loadAround(index);
    this.#reported = index;
    this.#energy = 0;
    this.#resizePending = true;
    this.#start();
  }

  // Another photo was chosen (arrows, keys, a hero card, a link)
  show(index) {
    if (!this.#gl || !this.#open || index < 0 || index >= this.#slots.length) return;
    this.#carry = null;
    this.#reported = index;
    this.#loadAround(index);
    this.closeFocus();
    if (!this.#intro.done || this.#reduced) {
      this.#jumpTo(index);
    } else if (!this.#layout) {
      this.#jumpTo(index);
    } else {
      const m = this.#layout;
      this.#goal += WorksCarousel.#wrap(m.centers[index] - this.#goal, m.loop);
      this.#mode = 'spring';
    }
    this.#dirty = true;
    this.#start();
  }

  // The page scrolled `delta` px past the held stage. A full run of the frame carries the row
  // about two and a half windows sideways, whatever the screen.
  drive(delta) {
    if (!this.#gl || !this.#open || !this.#inView || !this.#layout || this.#pointer.dragging) return;
    this.closeFocus();
    // Carry on from the unsnapped position: otherwise short scrolls with a pause between them
    // would each snap back and the row would never get anywhere
    const travel = delta * WorksCarousel.#OPTIONS.scrollRatio * Math.max(0.8, this.#view.stageW / window.innerHeight);
    this.#carry = (this.#carry ?? this.#goal) + travel;
    this.#lean = Math.sign(delta);
    this.#goal = this.#carry;
    this.#mode = 'wheel';
    this.#wheelAt = performance.now();
    this.#start();
  }

  // Enlarges the centred photo, or lowers it again
  toggleFocus() {
    if (!this.closeFocus() && this.#intro.done && this.#activeIndex >= 0) this.#openFocus(this.#activeIndex);
  }

  // Lowers an enlarged photo; true when there was one
  closeFocus() {
    if (this.#focus.target === 0) return false;
    this.#focus.target = 0;
    if (this.#reduced) {
      this.#focus.t = 0;
      this.#focus.v = 0;
    }
    this.#dirty = true;
    this.#start();
    return true;
  }

  #openFocus(index) {
    this.#focus.index = index;
    this.#focus.target = 1;
    if (this.#reduced) {
      this.#focus.t = 1;
      this.#focus.v = 0;
    }
    this.#dirty = true;
    this.#start();
  }

  #jumpTo(index) {
    this.#carry = null;
    this.#pendingIndex = index;
    this.#resnap = true;
  }

  // ── Layout (ported) ──

  static #wrap(value, size) {
    return ((((value + size / 2) % size) + size) % size) - size / 2;
  }

  static #clamp01(value) {
    return Math.min(Math.max(value, 0), 1);
  }

  static #easeOut(value) {
    return 1 - Math.pow(1 - WorksCarousel.#clamp01(value), 3);
  }

  static #easeInOut(value) {
    const t = WorksCarousel.#clamp01(value);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  #metrics() {
    const o = WorksCarousel.#OPTIONS;
    // Photos share one height, so cap it where a 3:2 frame (most of the set) still fits
    // within 92% of the width
    const cardH = Math.max(40, Math.min(o.cardHeight * this.#view.stageH, (this.#view.stageW * 0.92) / 1.5));
    const widths = this.#slots.map(slot => slot.aspect * cardH);
    const centers = [];
    let cursor = 0;
    widths.forEach(w => {
      centers.push(cursor + w / 2);
      cursor += w + o.gap;
    });
    return {
      cardH, widths, centers, gap: o.gap,
      loop: Math.max(cursor, 1), homeY: this.#view.height / 2,
    };
  }

  #nearest(m, at) {
    let best = 0;
    let bestDist = Infinity;
    m.centers.forEach((center, i) => {
      const dist = Math.abs(WorksCarousel.#wrap(center - at, m.loop));
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  }

  #snapPoint(m, at) {
    const i = this.#nearest(m, at);
    return at + WorksCarousel.#wrap(m.centers[i] - at, m.loop);
  }

  #remap(from, to, at) {
    const i = this.#nearest(from, at);
    const offset = WorksCarousel.#wrap(at - from.centers[i], from.loop);
    const cycles = Math.round((at - offset - from.centers[i]) / from.loop);
    return cycles * to.loop + to.centers[i] + offset * (to.widths[i] / from.widths[i]);
  }

  #step(m, delta) {
    let at = this.#snapPoint(m, this.#goal);
    let index = this.#nearest(m, at);
    const n = m.centers.length;
    for (let k = 0; k < Math.abs(delta); k++) {
      const next = (index + (delta > 0 ? 1 : n - 1)) % n;
      at += delta > 0
        ? m.widths[index] / 2 + m.gap + m.widths[next] / 2
        : -(m.widths[next] / 2 + m.gap + m.widths[index] / 2);
      index = next;
    }
    this.#goal = at;
    this.#mode = 'spring';
  }

  get #settled() {
    return this.#mode === 'spring' && !this.#pointer.dragging
      && Math.abs(this.#goal - this.#pos) < 1.5 && Math.abs(this.#vel) < 30;
  }

  // ── Size ──

  #applyResize() {
    const stageW = Math.max(1, this.#stage.clientWidth);
    const stageH = Math.max(1, this.#stage.clientHeight);
    const width = stageW + WorksCarousel.#BLEED.x * 2;
    const height = stageH + WorksCarousel.#BLEED.y * 2;
    const budget = Math.sqrt(WorksCarousel.#PIXEL_BUDGET / (width * height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2, budget);
    this.#view.width = width;
    this.#view.height = height;
    this.#view.stageW = stageW;
    this.#view.stageH = stageH;
    this.#view.dpr = dpr;
    this.#canvas.width = Math.max(2, Math.round(width * dpr));
    this.#canvas.height = Math.max(2, Math.round(height * dpr));
    const gl = this.#gl;
    const t = this.#target;
    if (t.width !== this.#canvas.width || t.height !== this.#canvas.height) {
      t.width = this.#canvas.width;
      t.height = this.#canvas.height;
      gl.bindTexture(gl.TEXTURE_2D, t.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, t.width, t.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.texture, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    this.#dirty = true;
  }

  // ── Input ──

  #bind() {
    const canvas = this.#canvas;
    canvas.addEventListener('pointerdown', e => this.#onPointerDown(e));
    canvas.addEventListener('pointermove', e => this.#onPointerMove(e));
    canvas.addEventListener('pointerup', e => this.#onPointerUp(e));
    canvas.addEventListener('pointercancel', () => this.#onPointerCancel());
    canvas.addEventListener('pointerleave', () => {
      this.#pointer.over = false;
      this.#setHover('');
    });
    canvas.addEventListener('wheel', e => this.#onWheel(e), { passive: false });
    // Taps act on click; the click that ends a drag is ignored in #onClick
    canvas.addEventListener('click', e => this.#onClick(e));
    new ResizeObserver(() => {
      this.#resizePending = true;
      this.#start();
    }).observe(this.#stage);
    new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      this.#near = true;
      this.#loadAround(this.#pendingIndex >= 0 ? this.#pendingIndex : this.#activeIndex);
    }, { rootMargin: '600px 0px' }).observe(this.#stage);
    new IntersectionObserver(entries => {
      // A busy page delivers several reports at once: only the last one is still true
      this.#inView = entries[entries.length - 1].isIntersecting;
      if (entries.some(entry => entry.intersectionRatio >= 0.35)) this.#arrived = true;
      if (this.#inView) this.#start();
    }, { threshold: [0, 0.35] }).observe(this.#stage);
    new MutationObserver(() => {
      this.#readEmptyColor();
      this.#start();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) this.#start();
    });
  }

  #local(e) {
    const rect = this.#canvas.getBoundingClientRect();
    return [e.clientX - rect.left, e.clientY - rect.top];
  }

  #skipIntro() {
    if (this.#intro.running) this.#intro.t = 1;
  }

  #onPointerDown(e) {
    if (e.button !== undefined && e.button > 0) return;
    this.#skipIntro();
    const [x, y] = this.#local(e);
    const p = this.#pointer;
    p.down = true;
    p.id = e.pointerId;
    p.touch = e.pointerType === 'touch';
    p.startX = x;
    p.startY = y;
    p.x = x;
    p.y = y;
    p.startPos = this.#pos;
    this.#carry = null;
    p.dragging = false;
    p.dragged = false;
    p.samples = [{ x, t: e.timeStamp }];
    if (Math.abs(this.#vel) > 40) {
      this.#goal = this.#pos;
      this.#vel = 0;
    }
    this.#dirty = true;
    this.#start();
  }

  #onPointerMove(e) {
    const [x, y] = this.#local(e);
    const p = this.#pointer;
    p.x = x;
    p.y = y;
    p.over = true;
    if (p.down && e.pointerId === p.id) {
      const dx = x - p.startX;
      const dy = y - p.startY;
      const slop = p.touch ? 10 : 5;
      if (!p.dragging) {
        // A mostly vertical touch drag scrolls the page
        if (p.touch && Math.abs(dy) > slop && Math.abs(dy) > Math.abs(dx)) {
          p.down = false;
          return;
        }
        if (Math.abs(dx) > slop) {
          p.dragging = true;
          p.dragged = true;
          p.startX = x;
          p.startPos = this.#pos;
          this.closeFocus();
          try {
            this.#canvas.setPointerCapture(e.pointerId);
          } catch {
            // capture is only a nicety: the drag still follows inside the canvas
          }
          this.#canvas.setAttribute('data-dragging', '');
        }
      }
      if (p.dragging) {
        this.#pos = p.startPos - (x - p.startX);
        this.#goal = this.#pos;
        this.#vel = 0;
        p.samples.push({ x, t: e.timeStamp });
        while (p.samples.length > 2 && e.timeStamp - p.samples[0].t > 100) p.samples.shift();
      }
    }
    this.#updateHover();
    this.#dirty = true;
    this.#start();
  }

  #onPointerUp(e) {
    const p = this.#pointer;
    if (!p.down || e.pointerId !== p.id) return;
    p.down = false;
    this.#canvas.removeAttribute('data-dragging');
    if (!p.dragging || !this.#layout) return;
    p.dragging = false;
    const m = this.#layout;
    const first = p.samples[0];
    const last = p.samples[p.samples.length - 1];
    let velocity = 0;
    if (first && last && last.t > first.t && e.timeStamp - last.t < 70) {
      velocity = -((last.x - first.x) / (last.t - first.t)) * 1000;
    }
    this.#vel = this.#reduced ? 0 : velocity;
    const landing = this.#snapPoint(m, this.#pos + velocity * 0.32);
    this.#goal = landing;
    if (Math.abs(velocity) > 400 && Math.abs(landing - this.#pos) < 1) this.#step(m, velocity > 0 ? 1 : -1);
    this.#mode = 'spring';
    this.#start();
  }

  #onPointerCancel() {
    const p = this.#pointer;
    p.down = false;
    p.dragging = false;
    this.#canvas.removeAttribute('data-dragging');
    if (this.#layout) this.#goal = this.#snapPoint(this.#layout, this.#pos);
    this.#mode = 'spring';
    this.#start();
  }

  #onClick(e) {
    if (this.#pointer.dragged) {
      this.#pointer.dragged = false;
      return;
    }
    if (!this.#open || (!this.#intro.done && !this.#intro.running)) return;
    if (this.closeFocus()) return;
    const [x, y] = this.#local(e);
    const hit = this.#hit(x, y);
    if (!hit) return;
    if (hit.index === this.#activeIndex && Math.abs(this.#goal - this.#pos) < 2) {
      this.#openFocus(hit.index);
    } else if (this.#layout) {
      // A side photo comes to the centre; a second click enlarges it
      const rel = (hit.x0 + hit.x1) / 2 - this.#view.width / 2;
      this.#goal = this.#snapPoint(this.#layout, this.#pos + rel);
      this.#mode = 'spring';
      this.#start();
    }
  }

  // Only sideways scrolling (a trackpad swipe, or Shift + wheel) moves the row
  #onWheel(e) {
    if (e.ctrlKey || !this.#open) return;
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!sideways && !e.shiftKey) return;
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? this.#view.stageW : 1;
    e.preventDefault();
    e.stopPropagation(); // not Lenis' business
    this.#carry = null;
    this.#skipIntro();
    if (this.closeFocus()) return;
    const delta = Math.max(-120, Math.min(120, (sideways ? e.deltaX : e.deltaY) * unit));
    this.#goal += delta * 1.25;
    this.#mode = 'wheel';
    this.#wheelAt = e.timeStamp;
    this.#start();
  }

  #hit(x, y) {
    for (let i = this.#instances.length - 1; i >= 0; i--) {
      const inst = this.#instances[i];
      if (x >= inst.x0 && x <= inst.x1 && y >= inst.y0 && y <= inst.y1) return inst;
    }
    return null;
  }

  #updateHover() {
    const p = this.#pointer;
    let next = '';
    if (p.over && !p.touch && !p.dragging && this.#intro.done) {
      const hit = this.#hit(p.x, p.y);
      if (this.#focus.target > 0) next = 'close';
      else if (hit) next = hit.index === this.#activeIndex ? 'open' : 'side';
    }
    this.#setHover(next);
  }

  #setHover(value) {
    if (value === this.#hover || !this.#canvas) return;
    this.#hover = value;
    if (value) this.#canvas.setAttribute('data-hover', value);
    else this.#canvas.removeAttribute('data-hover');
  }

  // ── Frame loop (ported) ──

  #start() {
    if (this.#raf || !this.#gl || !this.#open || !this.#inView || document.hidden) return;
    this.#last = 0;
    this.#raf = requestAnimationFrame(t => this.#frame(t));
  }

  #introEffects() {
    const intro = this.#intro;
    const e = { sceneAlpha: 1, strength: 1, card: null };
    if (!intro.done && !intro.running) {
      e.sceneAlpha = 0;
      e.strength = 0;
      return e;
    }
    const t = intro.running ? intro.t : 1;
    if (t >= 1) return e;
    if (this.#reduced) {
      e.sceneAlpha = WorksCarousel.#easeOut(t);
      e.strength = WorksCarousel.#easeOut(t);
      return e;
    }
    // "bloom": photos fade in from the centre outwards while the bend forms
    const width = this.#view.width;
    e.strength = WorksCarousel.#easeInOut((t - 0.2) / 0.8);
    e.card = rel => {
      const delay = Math.min(Math.abs(rel) / (width * 0.6), 1) * 0.25;
      const local = WorksCarousel.#easeOut((t - delay) / 0.55);
      return { alpha: local, scale: 0.92 + 0.08 * local };
    };
    return e;
  }

  #frame(now) {
    this.#raf = 0;
    if (!this.#gl || !this.#open || !this.#inView || document.hidden) return;
    if (this.#resizePending) {
      this.#resizePending = false;
      this.#applyResize();
    }
    const n = this.#slots.length;
    if (!n) return;
    const o = WorksCarousel.#OPTIONS;
    const reduced = this.#reduced;
    const elapsed = this.#last ? (now - this.#last) / 1000 : 1 / 60;
    const dt = Math.min(0.05, Math.max(0.001, elapsed));
    this.#last = now;
    const m = this.#metrics();
    let animating = false;

    if (this.#resnap) {
      const i = this.#pendingIndex >= 0 && this.#pendingIndex < n ? this.#pendingIndex : this.#nearest(m, this.#goal);
      this.#goal = m.centers[i];
      this.#pos = this.#goal;
      this.#vel = 0;
      this.#resnap = false;
      this.#pendingIndex = -1;
      this.#lastPos = this.#pos;
    } else if (this.#layout && this.#layout.loop !== m.loop) {
      // A photo finished loading and changed its width: keep the same photo centred
      this.#pos = this.#remap(this.#layout, m, this.#pos);
      this.#goal = this.#remap(this.#layout, m, this.#goal);
      if (this.#carry !== null) this.#carry = this.#remap(this.#layout, m, this.#carry);
      this.#pointer.startPos = this.#pos + (this.#pointer.x - this.#pointer.startX);
      this.#lastPos = this.#pos;
      animating = true;
    }
    this.#layout = m;

    // The intro starts once the stage is well in view and the centred photo and its
    // neighbours are in, or after a moment
    const intro = this.#intro;
    if (!intro.running && !intro.done && this.#arrived) {
      if (!intro.since) intro.since = now;
      const c = this.#nearest(m, this.#goal);
      const near = [c, (c + 1) % n, (c + n - 1) % n].every(i => this.#slots[i].loaded || this.#slots[i].failed);
      if (near || now - intro.since > 700) intro.running = true;
      animating = true;
    }
    if (intro.running) {
      // Real time, not the capped step: a slow phone must not wait longer for its photos
      intro.t = Math.min(1, intro.t + Math.min(0.25, elapsed) / (reduced ? 0.35 : o.introSeconds));
      if (intro.t >= 1) {
        intro.running = false;
        intro.done = true;
      }
      animating = true;
    }

    if (this.#mode === 'wheel' && now - this.#wheelAt > 150) {
      const lean = this.#carry === null ? 0 : this.#lean * m.widths[this.#nearest(m, this.#goal)] * 0.2;
      this.#goal = this.#snapPoint(m, this.#goal + lean);
      this.#mode = 'spring';
    }
    if (!this.#pointer.dragging) {
      if (reduced) {
        this.#pos = this.#goal;
        this.#vel = 0;
      } else {
        const stiffness = this.#mode === 'wheel' ? 80 : 55;
        const damping = 2 * Math.sqrt(stiffness);
        const steps = Math.ceil(dt / (1 / 240));
        const h = dt / steps;
        for (let i = 0; i < steps; i++) {
          this.#vel += (stiffness * (this.#goal - this.#pos) - damping * this.#vel) * h;
          this.#pos += this.#vel * h;
        }
        if (Math.abs(this.#goal - this.#pos) < 0.05 && Math.abs(this.#vel) < 0.5) {
          this.#pos = this.#goal;
          this.#vel = 0;
        } else {
          animating = true;
        }
      }
    } else {
      animating = true;
    }

    if (Math.abs(this.#pos) > m.loop * 8) {
      const shift = Math.round(this.#pos / m.loop) * m.loop;
      this.#pos -= shift;
      this.#goal -= shift;
      if (this.#carry !== null) this.#carry -= shift;
      this.#pointer.startPos -= shift;
      this.#lastPos -= shift;
    }

    const nearest = this.#nearest(m, this.#pos);
    if (nearest !== this.#activeIndex) {
      this.#loadAround(nearest);
      if (this.#mode === 'wheel' || this.#carry !== null || this.#pointer.dragging) this.onPass?.(nearest);
    }
    this.#activeIndex = nearest;
    if (this.#settled && intro.done) {
      if (this.#activeIndex !== this.#reported) {
        this.#reported = this.#activeIndex;
        this.onSettle?.(this.#activeIndex);
      }
      this.#sharpen(this.#activeIndex);
    }

    // Photos shrink a little while the row travels fast
    const travel = Math.abs(this.#pos - this.#lastPos) / dt;
    this.#lastPos = this.#pos;
    const energyTarget = reduced ? 0 : Math.min(travel / 2600, 1);
    this.#energy += (energyTarget - this.#energy)
      * (1 - Math.exp(-dt / (energyTarget > this.#energy ? 0.07 : 0.35)));
    if (this.#energy > 0.001) animating = true;

    const focus = this.#focus;
    if (!reduced) {
      const k = 64;
      focus.v += (k * (focus.target - focus.t) - 2 * Math.sqrt(k) * focus.v) * dt;
      focus.t += focus.v * dt;
    }
    if (Math.abs(focus.target - focus.t) < 0.0005 && Math.abs(focus.v) < 0.001) {
      focus.t = focus.target;
      focus.v = 0;
    } else {
      animating = true;
    }
    const focusAmount = WorksCarousel.#clamp01(focus.t);
    const focusEase = WorksCarousel.#easeInOut(focusAmount);
    const { stageW, stageH } = this.#view;
    const focusW = focus.index >= 0 && focus.index < n ? m.widths[focus.index] : m.cardH;
    // Enlarged, a photo fills the stage or 92% of the width, whichever comes first. The
    // component stops at 1.3x; on phones, where the shared height keeps portraits small,
    // this lets a tapped photo fill the stage.
    const focusScale = Math.max(1, Math.min((stageH * 0.98) / m.cardH, (stageW * 0.92) / focusW));

    // The glass is sized from the width, as in the component, but never so small that its
    // bending edge reaches the centred photo: on narrow screens it grows, so the photo being
    // viewed stays flat and only the neighbours bend. Its flat middle is about 0.29 of its size.
    const centred = m.widths[this.#activeIndex] || m.cardH;
    const lensTarget = Math.max(stageW, (centred / 2 + 16) / 0.29);
    if (!this.#lensBase || reduced) this.#lensBase = lensTarget;
    else this.#lensBase += (lensTarget - this.#lensBase) * (1 - Math.exp(-dt / 0.25));
    if (Math.abs(lensTarget - this.#lensBase) > 0.5) animating = true;

    for (const slot of this.#slots) {
      if (slot.loaded && slot.ready < 1) {
        slot.ready = reduced ? 1 : Math.min(1, slot.ready + dt / 0.45);
        animating = true;
      }
    }

    if (this.#dirty || animating) {
      this.#dirty = false;
      this.#draw(m, focusAmount, focusEase, focusScale);
    }
    this.#updateHover();

    if (animating || this.#pointer.down) this.#raf = requestAnimationFrame(t => this.#frame(t));
  }

  #draw(m, focusAmount, focusEase, focusScale) {
    const gl = this.#gl;
    const o = WorksCarousel.#OPTIONS;
    const { width, height, dpr } = this.#view;
    const effects = this.#introEffects();
    const homeX = width / 2;
    const n = this.#slots.length;
    const shrink = 1 - WorksCarousel.#clamp01(o.squeeze) * this.#energy;
    const draws = [];
    for (let i = 0; i < n; i++) {
      const w = m.widths[i];
      const baseRel = WorksCarousel.#wrap(m.centers[i] - this.#pos, m.loop);
      for (let k = -3; k <= 3; k++) {
        const rel = baseRel + k * m.loop;
        if (Math.abs(rel) - w / 2 > width + 40) continue;
        const fx = effects.card ? effects.card(rel) : null;
        const x = homeX + rel;
        let scale = shrink * (fx ? fx.scale : 1);
        let alpha = fx ? fx.alpha : 1;
        let px = x;
        if (focusAmount > 0) {
          if (i === this.#focus.index && Math.abs(rel) < w) {
            scale *= 1 + (focusScale - 1) * focusEase;
          } else {
            const order = Math.min(Math.abs(rel) / width, 1) * 0.25;
            const part = WorksCarousel.#easeInOut(focusAmount * 1.25 - order);
            px += Math.sign(rel) * part * width * 0.7;
            alpha *= 1 - part;
          }
        }
        const cw = w * scale;
        if (alpha <= 0.001 || px + cw / 2 < -40 || px - cw / 2 > width + 40) continue;
        draws.push({ i, rel, x: px, y: m.homeY, cw, ch: m.cardH * scale, scale, alpha });
      }
    }
    draws.sort((a, b) => Math.abs(b.rel) - Math.abs(a.rel));

    // Photos into the off-screen scene
    const t = this.#target;
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo);
    gl.viewport(0, 0, t.width, t.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const cu = this.#card.uniforms;
    gl.useProgram(this.#card.program);
    gl.bindVertexArray(this.#quad);
    gl.uniform2f(cu.uResolution, width, height);
    gl.uniform1f(cu.uDpr, dpr);
    gl.uniform1f(cu.uRadius, o.radius);
    gl.uniform1i(cu.tMap, 0);
    gl.activeTexture(gl.TEXTURE0);
    this.#instances = [];
    for (const d of draws) {
      const slot = this.#slots[d.i];
      gl.bindTexture(gl.TEXTURE_2D, slot.texture);
      gl.uniform4f(cu.uRect, d.x, d.y, d.cw + 2, d.ch + 2);
      gl.uniform2f(cu.uSize, d.cw, d.ch);
      gl.uniform1f(cu.uAlpha, d.alpha);
      gl.uniform1f(cu.uReady, slot.ready);
      gl.uniform3fv(cu.uPlaceholder, slot.color || this.#empty);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      this.#instances.push({
        index: d.i, x0: d.x - d.cw / 2, x1: d.x + d.cw / 2, y0: d.y - d.ch / 2, y1: d.y + d.ch / 2,
      });
    }
    gl.disable(gl.BLEND);
    gl.bindTexture(gl.TEXTURE_2D, t.texture);
    gl.generateMipmap(gl.TEXTURE_2D);

    // The invisible glass bends the scene onto the canvas
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.#canvas.width, this.#canvas.height);
    const lu = this.#lens.uniforms;
    gl.useProgram(this.#lens.program);
    gl.bindVertexArray(this.#triangle);
    gl.uniform1i(lu.tScene, 0);
    gl.uniform2f(lu.uResolution, width, height);
    gl.uniform1f(lu.uDpr, dpr);
    gl.uniform2f(lu.uCenter, homeX, m.homeY);
    const base = this.#lensBase || this.#view.stageW;
    const halfW = Math.max((o.lensWidth * base) / 2, 1);
    const halfH = Math.max((o.lensHeight * base) / 2, 1);
    gl.uniform2f(lu.uHalf, halfW, halfH);
    gl.uniform1f(lu.uAngle, (o.tilt * Math.PI) / 180);
    gl.uniform1f(lu.uExponent, 2 + Math.pow(1 - WorksCarousel.#clamp01(o.roundness), 1.5) * 10);
    const inner = Math.max(4, o.reach * (halfW + halfH) * 0.5);
    gl.uniform1f(lu.uInner, inner);
    gl.uniform1f(lu.uOuter, inner * 1.6);
    // On very wide windows the bend stops where the canvas does
    const room = (height - m.cardH) / 2 - 8;
    gl.uniform1f(lu.uFlow, Math.min(o.bend * (halfW + halfH) * 0.45, room));
    gl.uniform1f(lu.uDispersion, o.dispersion * 0.12);
    gl.uniform1f(lu.uStrength, effects.strength * (1 - focusEase));
    gl.uniform1f(lu.uSceneAlpha, effects.sceneAlpha);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  #teardown() {
    cancelAnimationFrame(this.#raf);
    this.#raf = 0;
    this.#gl = null;
    this.#open = false;
    this.#slots = [];
    this.#canvas?.remove();
    this.onLost?.();
  }
}

/* ── 8i. FILM GRAIN (a fine, living grain behind the whole page) ── */

// A vanilla port of React Bits' Noise (MIT + Commons Clause, notice in
// vendor/reactbits/LICENSE.md), "Film" preset: grey grain, contrast 0.6, size 1, overlay
// blend; the owner set opacity 0.10 and 30 fps. The component moves its tile by rewriting
// background-position; here the CSS keyframe filmGrainShift moves each layer by transform,
// so nothing repaints. The grain sits behind the page, never over a photograph, so overlay
// mixes it only with the page fill. Hosts: the fixed .grain behind the page, plus the nav,
// About while it is a sheet over the hero, and the footer: their solid fills would hide it. Reduced motion: still grain,
// like the component's fps 0. Not ported: dust, scratches, scanlines, flicker, coloured grain (all
// off in the Film preset).
class FilmGrainController {
  // The Film preset (2026-11-20); opacity is --film-grain-opacity, fps is filmGrainShift
  static #OPTIONS = Object.freeze({
    tile: 256,        // px; filmGrainShift in styles.css moves within one tile
    contrast: 0.6,    // 0 soft and fine, 1 harsh
    seed: 1013904223,
  });

  static #HOSTS = ['.grain', '#navbar', '.about-wrap', '#footer'];

  constructor() {
    const tile = FilmGrainController.#paintTile();
    if (!tile?.toBlob || typeof URL === 'undefined' || !URL.createObjectURL) return;
    tile.toBlob(blob => {
      if (!blob) return;
      const root = document.documentElement;
      root.style.setProperty?.('--film-grain-tile', `url("${URL.createObjectURL(blob)}")`);
      FilmGrainController.#HOSTS.forEach(selector => {
        const host = document.querySelector(selector);
        if (host) FilmGrainController.#attach(host, selector === '.grain');
      });
      root.classList.add('has-film-grain');
    });
  }

  static #attach(host, isPageLayer) {
    const layer = document.createElement('div');
    layer.className = 'film-grain-layer';
    if (isPageLayer) {
      host.appendChild(layer);
      return;
    }
    if (typeof host.prepend !== 'function') return;
    const frame = document.createElement('div');
    frame.className = 'film-grain';
    frame.setAttribute('aria-hidden', 'true');
    frame.appendChild(layer);
    host.prepend(frame);
  }

  // The component's paintTile: its generator and triangular sample, as an opaque grey tile
  static #paintTile() {
    const { tile, contrast, seed } = FilmGrainController.#OPTIONS;
    const canvas = document.createElement('canvas');
    canvas.width = tile;
    canvas.height = tile;
    const ctx = canvas.getContext?.('2d');
    if (!ctx?.createImageData) return null;
    const image = ctx.createImageData(tile, tile);
    const data = image.data;
    let state = seed >>> 0;
    const random = () => {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const range = 0.5 + contrast * 1.1;
    for (let i = 0; i < data.length; i += 4) {
      const value = Math.min(1, Math.max(0, 0.5 + (random() + random() - 1) * range)) * 255;
      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
      data[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  }
}


/* ── 8j. VELOCITY BAND (the categories looping above the closing tagline, pushed by the scroll) ── */

// A vanilla port of React Bits' Scroll Velocity (MIT + Commons Clause, notice in
// vendor/reactbits/LICENSE.md). The band drifts on its own and speeds up with the scroll,
// up to six times at 1000 px/s, and turns round when the scroll does. The drift is one
// endless Web Animation on the band's transform, so the browser's compositor runs it and
// the page does no work while nobody scrolls; scrolling only changes its playback rate,
// eased back to the resting speed afterwards. The text is the hero's category line, set
// once in index.html and cloned to fill the width. Paused off screen. Reduced motion: still.
class VelocityBandController {
  static #OPTIONS = Object.freeze({
    speed: 36,          // px per second at rest
    maxBoost: 5,        // extra multiples of speed at full scroll velocity
    fullVelocity: 1000, // scroll px per second that gives the full boost
    smoothing: 8,       // how quickly the speed follows the scroll, per second
  });

  #transitionCoordinator;
  #band;
  #track;
  #item;
  #width = 0;
  #animation = null;
  #visible = false;
  #rate = 1;
  #direction = 1;
  #velocity = 0;
  #lastY = 0;
  #last = 0;
  #frame = 0;

  constructor(transitionCoordinator) {
    this.#transitionCoordinator = transitionCoordinator;
    this.#band = document.querySelector('.closing-band');
    this.#track = this.#band?.querySelector('.closing-band-track');
    this.#item = this.#track?.querySelector('.closing-band-item');
    if (!this.#item || typeof this.#item.cloneNode !== 'function') return;
    const moving = !this.#transitionCoordinator?.prefersReducedMotion
      && !LITE_DEVICE
      && typeof this.#track.animate === 'function'
      && typeof requestAnimationFrame === 'function'
      && typeof IntersectionObserver !== 'undefined';
    const refit = () => { if (this.#fill() && moving) this.#build(); };
    refit();
    window.addEventListener('resize', refit, { passive: true });
    document.fonts?.ready?.then(refit);
    if (!moving) return;
    new IntersectionObserver(entries => {
      this.#visible = entries.some(entry => entry.isIntersecting);
      this.#band.classList.toggle('is-running', this.#visible);
      if (!this.#animation) return;
      if (this.#visible) this.#animation.play();
      else this.#animation.pause();
    }).observe(this.#band);
    window.addEventListener('scroll', () => this.#steer(), { passive: true });
  }

  // Enough copies to cover the band plus one, so the loop never shows a gap. True when the
  // width of one copy changed.
  #fill() {
    const width = this.#item.getBoundingClientRect().width;
    const span = this.#band.getBoundingClientRect().width;
    if (!width || !span) return false;
    const needed = Math.ceil(span / width) + 1;
    const copies = this.#track.querySelectorAll('.closing-band-item').length;
    for (let i = copies; i < needed; i++) this.#track.appendChild(this.#item.cloneNode(true));
    const changed = Math.abs(width - this.#width) > 0.5;
    this.#width = width;
    return changed;
  }

  #build() {
    const o = VelocityBandController.#OPTIONS;
    const old = this.#animation;
    const oldDuration = old?.effect?.getTiming?.().duration;
    const phase = old && oldDuration ? (old.currentTime % oldDuration) / oldDuration : 0;
    old?.cancel();
    const duration = (this.#width / o.speed) * 1000;
    this.#animation = this.#track.animate(
      [{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${(-this.#width).toFixed(2)}px,0,0)` }],
      { duration, iterations: Infinity, easing: 'linear' }
    );
    // Far from zero, so it can run backwards for days when the scroll turns it round
    this.#animation.currentTime = duration * (100000 + phase);
    this.#animation.playbackRate = this.#rate;
    if (!this.#visible) this.#animation.pause();
  }

  #steer() {
    if (!this.#visible || !this.#animation || this.#frame) return;
    this.#last = 0;
    this.#lastY = window.scrollY;
    this.#frame = requestAnimationFrame(t => this.#tick(t));
  }

  // Runs only while the scroll is moving the band, then hands it back to the compositor
  #tick(now) {
    this.#frame = 0;
    const o = VelocityBandController.#OPTIONS;
    const dt = this.#last ? Math.min(0.05, (now - this.#last) / 1000) : 1 / 60;
    this.#last = now;
    const y = window.scrollY;
    const raw = (y - this.#lastY) / dt;
    this.#lastY = y;
    const ease = 1 - Math.exp(-o.smoothing * dt);
    this.#velocity += (raw - this.#velocity) * ease;
    if (this.#velocity > 5) this.#direction = 1;
    else if (this.#velocity < -5) this.#direction = -1;
    const boost = Math.min(o.maxBoost, (Math.abs(this.#velocity) / o.fullVelocity) * o.maxBoost);
    const target = this.#direction * (1 + boost);
    this.#rate += (target - this.#rate) * ease;
    const settled = Math.abs(this.#velocity) < 2 && Math.abs(this.#rate - this.#direction) < 0.01;
    if (settled) this.#rate = this.#direction;
    this.#animation.playbackRate = this.#rate;
    if (!settled && this.#visible) this.#frame = requestAnimationFrame(t => this.#tick(t));
  }
}


/* ── 9. APPLICATION BOOTSTRAP ── */

const repository            = new PortfolioRepository(photoData, CATS);
const transitionCoordinator = new ViewTransitionCoordinator();
const themeManager          = new ThemeManager(transitionCoordinator);
ScrollMotionController.prepare();
const curtain               = new CurtainController();
const smoothScroll          = new SmoothScroll(transitionCoordinator);
const galleryPresenter      = new GalleryPresenter(repository, smoothScroll);
const telemetryHud          = new TelemetryHudController(smoothScroll);
const editorialMotion       = new EditorialMotionController(transitionCoordinator, curtain);
const heroFan               = new HeroFanController(transitionCoordinator, curtain);
const jellyTabs             = new JellyTabsController(transitionCoordinator);

// Scroll motion and the decorative layers start after the first paint, one per idle moment,
// so a slow phone never runs them all in one long task (measured on a 6x slowed phone: one
// 477 ms task before this). The gallery's carousel goes first; the tabs, arrows and links
// already work before it, and it opens on whichever photo they chose.
const whenIdle = typeof requestIdleCallback === 'function'
  ? task => requestIdleCallback(task, { timeout: 1000 })
  : task => setTimeout(task, 50);
const deferredStart = [
  () => galleryPresenter.attachCarousel(new WorksCarousel(document.getElementById('works-stage'), transitionCoordinator)),
  () => new ScrollMotionController(heroFan, galleryPresenter, smoothScroll),
  () => new FilmGrainController(),
  () => LITE_DEVICE || new SpecularEdgeController(transitionCoordinator),
  () => new SpotlightCardController(transitionCoordinator),
  () => new VelocityBandController(transitionCoordinator),
];
const startNext = () => {
  const task = deferredStart.shift();
  if (!task) return;
  task();
  if (deferredStart.length) whenIdle(startNext);
};
whenIdle(startNext);

// Keep the footer copyright year current without a yearly edit
const footerYearEl = document.getElementById('ft-year');
if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());
