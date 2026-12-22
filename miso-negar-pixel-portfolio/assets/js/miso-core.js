/* Miso — core: state, i18n, sound, room, character, weather, dialogs */
(function () {
  'use strict';
  var D = window.MISO_DATA || {};
  var M = window.Miso = { data: D };
  var UI = {
    en: {
      enter: 'Click a glowing marker to explore the room.', index: 'Index', sound: 'Sound', lang: 'فارسی',
      work: 'Work', about: 'About', hello: 'Hello', close: 'Close', min: 'Minimize', max: 'Maximize', back: 'Back',
      open: 'Open', visit: 'Open link', all: 'All', hint: 'Click the glowing markers. The computer opens Miso OS.',
      closeLabel: 'Close dialog', timeOfDay: 'Time of day', day: 'Day', sunset: 'Sunset', night: 'Night',
      weather: 'Weather', clear: 'Clear', rain: 'Rain', snow: 'Snow', lampOn: 'Lamp on', lampOff: 'Lamp off',
      curtains: 'Curtains', openCurtains: 'Open curtains', closeCurtains: 'Close curtains', soundTitle: 'Sound Studio',
      master: 'Master volume', music: 'Background music', fx: 'Effects', musicOn: 'Music on', musicOff: 'Music off',
      muteAll: 'Mute all', unmute: 'Turn sound on', soundSettings: 'Sound settings', musicToggled: 'Radio: ',
      cat1: 'Purr... Miso likes you.', cat5: 'Secret found: Miso the cat has a tiny crown. ✦',
      plant1: 'The plant grew a little!', plant5: 'The plant is blooming. Green thumb!',
      coffee: 'Fresh coffee. What I am open to:', deskHint: 'Open to work & scholarship',
      frameHint: 'A photograph from N GALLERY', viewGallery: 'Open full gallery', viewProject: 'View case study',
      tech: 'Technologies', features: 'Features', role: 'My role', overview: 'Overview', process: 'Design process',
      status: 'Status', links: 'Links', gallery: 'Gallery', previous: 'Previous', next: 'Next', fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit fullscreen', verify: 'Verify credential', issuer: 'Issuer', credentialId: 'Credential ID',
      tools: 'Design tools', stack: 'Development stack', interests: 'Creative interests', roadmap: 'Learning roadmap',
      education: 'Education', experience: 'Experience', certificates: 'Certificates', roadmapTab: 'Roadmap',
      bootSkip: 'Press any key to skip', openToWork: 'Open to work', shutdown: 'Shut down', start: 'Start',
      closed: 'Miso OS is shutting down...', desktop: 'Desktop', libTitle: 'Library', filterCat: 'Filter by category',
      noWorks: 'Nothing published here yet.', addInStudio: 'New works can be added from MISO STUDIO in WordPress.',
      paintingNote: 'Painting, illustration and sketch work will live here. Add images from MISO STUDIO → Portfolio Manager and they appear in this window.',
      translation: 'Translation & Language', greeting: 'Hi, I am Negar!', helloBubble: 'Hi! Click the computer.', project: 'Project',
      ongoing: 'Ongoing', live: 'Live', concept: 'Concept', personal: 'Personal', draftsNote: 'Draft projects stay private until details are confirmed.',
      closeWindow: 'Close window', minimize: 'Minimize', maximize: 'Maximize', folder: 'Folder', loading: 'Loading...',
      contactMe: 'Contact Me', aiLab: 'AI & Creative Lab', portfolio: 'My Portfolio', resume: 'My Resume', skills: 'My Skills',
      email: 'Email', phone: 'Phone', website: 'Website', github: 'GitHub', galleryLink: 'N GALLERY', at: 'at', year: 'Year',
      projectsTitle: 'My Projects', paintingsTitle: 'Painting & Illustration',
      appsMenu: 'Apps', viewMenu: 'View', specialMenu: 'Special', applications: 'Applications', trash: 'Trash',
      bootLine1: 'Starting Miso OS', bootLine2: 'Loading portfolio', bootLine3: 'Waking up the cat', bootReady: 'Ready',
      trashMsg: 'Trash is empty — except a few old ideas and one sleepy cat.', specialMsg: 'Miso secret: pet the cat in the room 5 times!',
      meow: 'Meow!', catHint: 'Pet Miso the cat'
    },
    fa: {
      enter: 'روی یکی از نشانه‌های درخشان کلیک کن و اتاق را کشف کن.', index: 'فهرست', sound: 'صدا', lang: 'English',
      work: 'کارها', about: 'درباره', hello: 'سلام', close: 'بستن', min: 'کوچک', max: 'بزرگ', back: 'بازگشت',
      open: 'باز کردن', visit: 'باز کردن لینک', all: 'همه', hint: 'روی نشانه‌های درخشان کلیک کن. کامپیوتر سیستم‌عامل میسو را باز می‌کند.',
      closeLabel: 'بستن پنجره', timeOfDay: 'زمان روز', day: 'روز', sunset: 'غروب', night: 'شب',
      weather: 'آب‌وهوا', clear: 'صاف', rain: 'بارانی', snow: 'برفی', lampOn: 'چراغ روشن', lampOff: 'چراغ خاموش',
      curtains: 'پرده‌ها', openCurtains: 'باز کردن پرده', closeCurtains: 'بستن پرده', soundTitle: 'استودیو صدا',
      master: 'صدای اصلی', music: 'موسیقی پس‌زمینه', fx: 'افکت‌ها', musicOn: 'موسیقی روشن', musicOff: 'موسیقی خاموش',
      muteAll: 'بی‌صدا', unmute: 'روشن کردن صدا', soundSettings: 'تنظیمات صدا', musicToggled: 'رادیو: ',
      cat1: 'خرخر... میسو دوستت دارد.', cat5: 'راز پیدا شد: میسو گربه یک تاج کوچک دارد. ✦',
      plant1: 'گیاه کمی رشد کرد!', plant5: 'گیاه گل داد. دست سبز!',
      coffee: 'قهوه تازه. چه فرصت‌هایی را می‌پذیرم:', deskHint: 'آماده همکاری و بورس',
      frameHint: 'عکسی از گالری N', viewGallery: 'باز کردن گالری کامل', viewProject: 'مشاهده مطالعه موردی',
      tech: 'فناوری‌ها', features: 'قابلیت‌ها', role: 'نقش من', overview: 'معرفی', process: 'فرایند طراحی',
      status: 'وضعیت', links: 'لینک‌ها', gallery: 'گالری', previous: 'قبلی', next: 'بعدی', fullscreen: 'تمام‌صفحه',
      exitFullscreen: 'خروج از تمام‌صفحه', verify: 'تأیید مدرک', issuer: 'صادرکننده', credentialId: 'شناسه مدرک',
      tools: 'ابزارهای طراحی', stack: 'پشته توسعه', interests: 'علاقه‌های خلاق', roadmap: 'مسیر یادگیری',
      education: 'تحصیلات', experience: 'تجربه', certificates: 'مدارک', roadmapTab: 'مسیر یادگیری',
      bootSkip: 'برای رد شدن کلیدی بزنید', openToWork: 'آماده همکاری', shutdown: 'خاموش کردن', start: 'شروع',
      closed: 'سیستم‌عامل میسو خاموش می‌شود...', desktop: 'میزکار', libTitle: 'کتابخانه', filterCat: 'فیلتر دسته‌بندی',
      noWorks: 'هنوز اثری در این بخش منتشر نشده است.', addInStudio: 'آثار جدید از MISO STUDIO در وردپرس اضافه می‌شوند.',
      paintingNote: 'نقاشی، تصویرسازی و طراحی‌های آزاد اینجا نمایش داده می‌شوند. تصاویر را از MISO STUDIO → مدیریت پورتفولیو اضافه کن.',
      translation: 'ترجمه و زبان', greeting: 'سلام، من نگار هستم!', helloBubble: 'سلام! روی کامپیوتر کلیک کن.', project: 'پروژه',
      ongoing: 'در حال توسعه', live: 'منتشرشده', concept: 'کانسپت', personal: 'شخصی', draftsNote: 'پروژه‌های پیش‌نویس تا تأیید جزئیات خصوصی می‌مانند.',
      closeWindow: 'بستن پنجره', minimize: 'کوچک کردن', maximize: 'بزرگ کردن', folder: 'پوشه', loading: 'در حال بارگذاری...',
      contactMe: 'ارتباط با من', aiLab: 'آزمایشگاه هوش مصنوعی', portfolio: 'پورتفولیوی من', resume: 'رزومه من', skills: 'مهارت‌های من',
      email: 'ایمیل', phone: 'تلفن', website: 'وب‌سایت', github: 'گیت‌هاب', galleryLink: 'گالری N', at: 'در', year: 'سال',
      projectsTitle: 'پروژه‌های من', paintingsTitle: 'نقاشی و تصویرسازی',
      appsMenu: 'برنامه‌ها', viewMenu: 'نمایش', specialMenu: 'ویژه', applications: 'برنامه‌ها', trash: 'سطل زباله',
      bootLine1: 'راه‌اندازی میسو او‌اس', bootLine2: 'بارگذاری نمونه‌کارها', bootLine3: 'بیدار کردن گربه', bootReady: 'آماده',
      trashMsg: 'سطل خالی است — جز چند ایده‌ی قدیمی و یک گربه‌ی خواب‌آلود.', specialMsg: 'راز میسو: گربه‌ی اتاق را ۵ بار نوازش کن!',
      meow: 'میو!', catHint: 'نوازش گربه‌ی میسو'
    }
  };
  var CATS = {
    'fine-art': { en: 'Fine Art', fa: 'هنرهای زیبا' }, portrait: { en: 'Portrait', fa: 'پرتره' },
    fashion: { en: 'Fashion Editorial', fa: 'فشن ادیتوریال' }, architecture: { en: 'Architecture', fa: 'معماری' },
    landscape: { en: 'Landscape', fa: 'منظره' }, 'still-life': { en: 'Still Life', fa: 'طبیعت بی‌جان' },
    product: { en: 'Product', fa: 'محصول' }, 'creative-direction': { en: 'Creative Direction', fa: 'هدایت خلاقیت' },
    commercial: { en: 'Commercial', fa: 'تجاری' }, artistic: { en: 'Artistic', fa: 'تجربی و هنری' }
  };
  M.CATS = CATS;
  M.replacements = {};

  M.L = function (v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[M.lang] || v.en || v.fa || '';
  };
  M.ui = function (k) { return (UI[M.lang] && UI[M.lang][k]) || UI.en[k] || k; };
  M.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  M.base = D.base || '';
  M.url = function (p) {
    if (!p) return '';
    if (/^(https?:|mailto:|tel:|#)/i.test(p)) return p;
    return M.base + p.replace(/^\/+/, '');
  };
  M.el = function (html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  M.qs = function (s, r) { return (r || document).querySelector(s); };
  M.qsa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  M.prefersReduced = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* ---------- persistent preferences ---------- */
  function loadJSON(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function saveJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  M.prefs = loadJSON('miso-prefs', {});
  M.savePrefs = function () { saveJSON('miso-prefs', M.prefs); };

  /* ---------- palette & language ---------- */
  M.paletteVars = {
    bg: '--bg', wall: '--wall', wallLeft: '--wall-left', floor: '--floor', furniture: '--furniture',
    furnitureDark: '--furniture-dark', window: '--window', windowSky: '--window-sky', curtain: '--curtain',
    osBg: '--os-bg', osFrame: '--os-frame', osTitle: '--os-title', ink: '--ink', accent: '--accent', accent2: '--accent2', text: '--text', icon: '--icon'
  };
  M.applyTypography = function () {
    var t = (D.typography || {});
    var root = document.documentElement;
    root.style.setProperty('--scale', String(t.scale || 1));
    root.style.setProperty('--room-zoom', String(t.roomScale || 1));
    if (t.font === 'sans') root.style.setProperty('--font-display', '"Miso Sans","Miso Fa",system-ui,sans-serif');
    else root.style.removeProperty('--font-display');
  };
  M.applyPalette = function (pal) {
    var root = document.documentElement;
    var p = pal || D.palette || {};
    Object.keys(M.paletteVars).forEach(function (k) { if (p[k]) root.style.setProperty(M.paletteVars[k], p[k]); });
    var meta = M.qs('meta[name="theme-color"]');
    if (meta && p.bg) meta.setAttribute('content', p.bg);
  };
  M.setLang = function (lang) {
    M.lang = lang === 'fa' ? 'fa' : 'en';
    M.prefs.lang = M.lang; M.savePrefs();
    var html = document.documentElement;
    html.lang = M.lang; html.dir = M.lang === 'fa' ? 'rtl' : 'ltr';
    M.applyStaticText();
    if (M.onLangChange) M.onLangChange();
  };
  M.applyStaticText = function () {
    M.qsa('[data-ui]').forEach(function (n) {
      var k = n.getAttribute('data-ui');
      if (n.hasAttribute('aria-label') && n.getAttribute('data-ui-aria')) n.setAttribute('aria-label', M.ui(k));
      else n.textContent = M.ui(k);
    });
    var lb = M.qs('#lang-btn'); if (lb) { lb.textContent = M.ui('lang'); lb.setAttribute('aria-label', M.lang === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی'); }
  };

  /* ---------- sound engine (Web Audio, original synthesized effects) ---------- */
  var Sfx = M.sfx = {
    ctx: null, master: null, musicTimer: null, musicStep: 0,
    cfg: (function () {
      var base = JSON.parse(JSON.stringify(D.sound || {}));
      var saved = M.prefs.sound || {};
      Object.keys(saved).forEach(function (k) {
        if (k === 'fx' && typeof saved.fx === 'object') Object.keys(saved.fx).forEach(function (f) { base.fx[f] = saved.fx[f]; });
        else base[k] = saved[k];
      });
      return base;
    })(),
    ensure: function () {
      if (!this.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { this.ctx = new AC(); } catch (e) { return null; }
        this.master = this.ctx.createGain();
        this.master.gain.value = this.cfg.master;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    },
    save: function () { M.prefs.sound = JSON.parse(JSON.stringify(this.cfg)); M.savePrefs(); },
    setMaster: function (v) { this.cfg.master = Math.max(0, Math.min(1, Number(v) || 0)); if (this.master) this.master.gain.value = this.cfg.master; this.save(); },
    setFx: function (k, v) { this.cfg.fx[k] = Math.max(0, Math.min(1, Number(v) || 0)); this.save(); },
    tone: function (freq, dur, type, vol, slideTo, delay) {
      var ctx = this.ensure(); if (!ctx) return;
      var t = ctx.currentTime + (delay || 0);
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'square';
      o.frequency.setValueAtTime(freq, t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.1), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + 0.03);
    },
    play: function (name) {
      var c = this.cfg;
      if (!c.enabled) return;
      var v = (c.fx && c.fx[name] != null) ? c.fx[name] : 1;
      if (!v) return;
      var a = 0.16 * v;
      switch (name) {
        case 'click': this.tone(620, 0.055, 'square', a * 0.7, 780); break;
        case 'menu': this.tone(520, 0.04, 'square', a * 0.5, 660); break;
        case 'object': this.tone(392, 0.09, 'triangle', a, 523); this.tone(784, 0.07, 'triangle', a * 0.5, 0, 0.06); break;
        case 'open': this.tone(440, 0.06, 'square', a * 0.7); this.tone(660, 0.08, 'square', a * 0.7, 0, 0.055); break;
        case 'close': this.tone(520, 0.07, 'square', a * 0.7, 300); break;
        case 'notify': this.tone(880, 0.07, 'square', a * 0.6); this.tone(1175, 0.1, 'square', a * 0.6, 0, 0.08); break;
        case 'success': [523, 659, 784, 1046].forEach(function (f, i) { Sfx.tone(f, 0.1, 'triangle', a * 0.8, 0, i * 0.075); }); break;
        case 'secret': [784, 988, 1175, 1568].forEach(function (f, i) { Sfx.tone(f, 0.12, 'square', a * 0.55, 0, i * 0.07); }); break;
        case 'boot': [262, 330, 392, 523, 659, 784].forEach(function (f, i) { Sfx.tone(f, 0.14, 'triangle', a * 0.8, 0, i * 0.1); }); break;
      }
    },
    toggle: function () {
      this.cfg.enabled = !this.cfg.enabled; this.save();
      if (this.cfg.enabled) { this.ensure(); this.play('click'); if (this.cfg.music) this.startMusic(); }
      else this.stopMusic();
      if (M.onSoundChange) M.onSoundChange();
      return this.cfg.enabled;
    },
    setEnabled: function (on) { this.cfg.enabled = !!on; this.save(); if (!on) this.stopMusic(); else if (this.cfg.music) this.startMusic(); if (M.onSoundChange) M.onSoundChange(); },
    setMusic: function (on) {
      this.cfg.music = !!on; this.save();
      if (on) { this.cfg.enabled = true; this.ensure(); this.startMusic(); } else this.stopMusic();
      if (M.onSoundChange) M.onSoundChange();
    },
    startMusic: function () {
      var self = this; if (this.musicTimer) return;
      var notes = [261.63, 329.63, 392, 523.25, 440, 392, 293.66, 349.23, 440, 587.33, 523.25, 392];
      this.musicTimer = setInterval(function () {
        if (!self.cfg.music || !self.cfg.enabled) return;
        var n = notes[self.musicStep % notes.length];
        var vol = 0.06 * (self.cfg.musicVolume == null ? 0.25 : self.cfg.musicVolume) * 4;
        self.tone(n, 0.22, 'triangle', Math.max(0.005, vol));
        if (self.musicStep % 4 === 0) self.tone(n / 2, 0.34, 'sine', Math.max(0.004, vol * 0.7));
        self.musicStep++;
      }, 260);
    },
    stopMusic: function () { if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; } }
  };

  /* ---------- toasts ---------- */
  M.toast = function (msg, ms) {
    var box = M.qs('#miso-toasts'); if (!box) return;
    var t = M.el('<div class="toast" role="status">' + M.esc(msg) + '</div>');
    box.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 320); }, ms || 2600);
    while (box.children.length > 3) box.firstElementChild.remove();
  };

  /* ---------- icons (crisp inline SVG) ---------- */
  var ICONS = {
    folder: '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="#ffd166" d="M1 3h5l2 2h7v9H1z"/><path fill="#2b1a4a" d="M1 2h5l2 2h7v1H7L5 3H1zM1 2H0v12h1zM15 4h1v10h-1zM1 14h14v1H1z"/></svg>',
    note: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="1" width="10" height="14" fill="#fff8e8" stroke="#2b1a4a" stroke-width="1"/><path d="M5 4h6M5 7h6M5 10h4" stroke="#2b1a4a"/><path d="M10 11h3v3" fill="#fd5baa"/></svg>',
    doc: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="10" height="12" fill="#ffc8e0" stroke="#2b1a4a"/><path d="M5 5h6M5 8h6M5 11h4" stroke="#2b1a4a"/></svg>',
    chart: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" fill="#fff8e8" stroke="#2b1a4a"/><rect x="4" y="8" width="2" height="4" fill="#fd5baa"/><rect x="7" y="5" width="2" height="7" fill="#61ae94"/><rect x="10" y="7" width="2" height="5" fill="#ffd166"/></svg>',
    palette: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" fill="#fff8e8" stroke="#2b1a4a"/><rect x="4" y="4" width="3" height="3" fill="#fd5baa"/><rect x="9" y="4" width="3" height="3" fill="#ffd166"/><rect x="4" y="9" width="3" height="3" fill="#61ae94"/><rect x="9" y="9" width="3" height="3" fill="#7a5cff"/></svg>',
    camera: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="4" width="14" height="10" fill="#2b1a4a"/><rect x="5" y="2" width="6" height="3" fill="#2b1a4a"/><rect x="3" y="6" width="10" height="6" fill="#ffc8e0"/><circle cx="8" cy="9" r="2" fill="#2b1a4a"/><rect x="11" y="5" width="1" height="1" fill="#fff8e8"/></svg>',
    brush: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12 1l3 3-7 7-3-3z" fill="#fd5baa" stroke="#2b1a4a"/><path d="M4 9l3 3c-1 2-3 3-6 3 1-2 0-3 1-5z" fill="#ffd166" stroke="#2b1a4a"/></svg>',
    layout: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="2" width="14" height="12" fill="#fff8e8" stroke="#2b1a4a"/><rect x="3" y="4" width="3" height="8" fill="#d9a7c7"/><rect x="7" y="4" width="6" height="3" fill="#afd4a5"/><rect x="7" y="8" width="6" height="4" fill="#ffc8e0"/></svg>',
    code: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="2" width="14" height="12" fill="#2b1a4a"/><path d="M5 6L3 8l2 2M11 6l2 2-2 2M9 5L7 11" stroke="#9be3a8" fill="none" stroke-width="1.4"/></svg>',
    chip: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="3" width="10" height="10" fill="#fd5baa" stroke="#2b1a4a"/><rect x="6" y="6" width="4" height="4" fill="#fff8e8"/><path d="M5 1v2M8 1v2M11 1v2M5 13v2M8 13v2M11 13v2M1 5h2M1 8h2M1 11h2M13 5h2M13 8h2M13 11h2" stroke="#2b1a4a"/></svg>',
    star: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1l2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1z" fill="#ffd166" stroke="#2b1a4a"/></svg>',
    mail: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="3" width="14" height="10" fill="#fff8e8" stroke="#2b1a4a"/><path d="M1 4l7 5 7-5" fill="none" stroke="#2b1a4a"/></svg>',
    trash: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="5" width="8" height="9" fill="#fff8e8" stroke="#2b1a4a"/><rect x="3" y="3" width="10" height="2" fill="#2b1a4a"/><path d="M6 7v5M8 7v5M10 7v5" stroke="#2b1a4a"/></svg>',
    hd: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="4" width="14" height="8" fill="#fff8e8" stroke="#2b1a4a"/><rect x="2" y="7" width="12" height="2" fill="#2b1a4a"/></svg>',
    monitor: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="2" width="14" height="9" fill="#fff8e8" stroke="#2b1a4a"/><rect x="3" y="4" width="10" height="5" fill="#ffc8e0"/><rect x="6" y="11" width="4" height="2" fill="#2b1a4a"/><rect x="4" y="13" width="8" height="1" fill="#2b1a4a"/></svg>',
    power: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1v6" stroke="#2b1a4a" stroke-width="2"/><path d="M4 4a6 6 0 108 0" fill="none" stroke="#2b1a4a" stroke-width="2"/></svg>'
  };
  M.icon = function (name) { return ICONS[name] || ICONS.folder; };

  /* ---------- room ---------- */
  var ROOM = { cat: 0, plant: 0, curtains: false, sparkleTimer: null };
  M.roomState = ROOM;
  M.phase = M.prefs.phase || D.phase || 'sunset';
  M.weather = M.prefs.weather || D.weather || 'clear';
  M.lampOn = M.prefs.lampOn != null ? M.prefs.lampOn : (D.lampOn != null ? D.lampOn : true);

  M.applyPhase = function (phase, silent) {
    M.phase = phase; M.prefs.phase = phase; M.savePrefs();
    var room = M.qs('#room'); if (room) room.setAttribute('data-phase', phase);
    M.qsa('[data-phase-btn]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-phase-btn') === phase); });
    var pl = M.qs('[data-phase-label]'); if (pl) pl.textContent = M.ui(M.phase);
    if (!silent) Sfx.play('object');
  };
  M.applyLamp = function (on) {
    M.lampOn = !!on; M.prefs.lampOn = M.lampOn; M.savePrefs();
    var room = M.qs('#room'); if (room) room.classList.toggle('lamp-on', M.lampOn);
    var btn = M.qs('[data-act="lamp-toggle"]'); if (btn) btn.textContent = M.ui(M.lampOn ? 'lampOn' : 'lampOff');
  };
  M.applyWeather = function (w, silent) {
    M.weather = w; M.prefs.weather = w; M.savePrefs();
    var room = M.qs('#room'); if (!room) return;
    room.classList.remove('weather-rain', 'weather-snow');
    if (w === 'rain') room.classList.add('weather-rain');
    if (w === 'snow') room.classList.add('weather-snow');
    M.qsa('[data-weather-btn]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-weather-btn') === w); });
    var wl = M.qs('[data-weather-label]'); if (wl) wl.textContent = M.ui(M.weather);
    weatherLoop();
    if (!silent) Sfx.play('object');
  };
  M.applyCurtains = function (closed, silent) {
    ROOM.curtains = !!closed; M.prefs.curtains = ROOM.curtains; M.savePrefs();
    var room = M.qs('#room'); if (room) room.classList.toggle('curtains-closed', ROOM.curtains);
    var btn = M.qs('[data-act="curtain-toggle"]'); if (btn) btn.textContent = M.ui(ROOM.curtains ? 'openCurtains' : 'closeCurtains');
    if (M.weather && M.weather !== 'clear') weatherLoop();
    if (!silent) Sfx.play('object');
  };

  /* weather lives only inside the window glass panes (two small pixel canvases) */
  var weatherRaf = null;
  function weatherLoop() {
    if (weatherRaf) { cancelAnimationFrame(weatherRaf); weatherRaf = null; }
    var room = M.qs('#room'); if (!room) return;
    var panes = M.qsa('.weather-pane', room);
    if (!panes.length) return;
    var states = [];
    panes.forEach(function (pane) {
      var cv = M.qs('canvas', pane);
      var w = Math.max(8, Math.ceil(pane.clientWidth / 3)), h = Math.max(8, Math.ceil(pane.clientHeight / 3));
      if (cv.width !== w) cv.width = w;
      if (cv.height !== h) cv.height = h;
      states.push({ cv: cv, ctx: cv.getContext('2d'), w: w, h: h, parts: [] });
    });
    var rain = M.weather === 'rain', snow = M.weather === 'snow';
    function clearAll() { states.forEach(function (s) { s.ctx.clearRect(0, 0, s.w, s.h); }); }
    if ((!rain && !snow) || M.prefersReduced() || ROOM.curtains) { clearAll(); return; }
    states.forEach(function (s) {
      var n = Math.max(5, Math.round(s.w * s.h / (rain ? 40 : 60)));
      for (var i = 0; i < n; i++) s.parts.push({ x: Math.random() * s.w, y: Math.random() * s.h, len: 2 + Math.floor(Math.random() * 2), big: Math.random() > .55, v: 0.75 + Math.random() * 0.8 });
    });
    var last = 0;
    function frame(now) {
      var dt = Math.min(50, last ? now - last : 16); last = now;
      states.forEach(function (s) {
        var c = s.ctx; c.clearRect(0, 0, s.w, s.h);
        if (rain) {
          c.fillStyle = 'rgba(205,228,255,.85)';
          s.parts.forEach(function (p) {
            c.fillRect(Math.round(p.x), Math.round(p.y), 1, p.len);
            c.fillRect(Math.round(p.x) - 1, Math.round(p.y) + p.len, 1, 1);
            p.y += p.v * dt * 0.085; p.x -= p.v * dt * 0.018;
            if (p.y > s.h) { p.y = -p.len; p.x = Math.random() * (s.w + 3); }
          });
        } else {
          c.fillStyle = 'rgba(255,255,255,.95)';
          s.parts.forEach(function (p) {
            c.fillRect(Math.round(p.x), Math.round(p.y), p.big ? 2 : 1, p.big ? 2 : 1);
            p.y += p.v * dt * 0.032; p.x += Math.sin((p.y + p.x) * 0.35) * dt * 0.002;
            if (p.y > s.h) { p.y = -2; p.x = Math.random() * s.w; }
          });
        }
      });
      weatherRaf = requestAnimationFrame(frame);
    }
    weatherRaf = requestAnimationFrame(frame);
  }
  M.weatherLoop = weatherLoop;

  var SPARK = ['✦', '✧', '·'];
  function sparkleLoop() {
    if (M.prefersReduced()) return;
    var layer = M.qs('#room-fx'); if (!layer) return;
    var s = document.createElement('span');
    s.textContent = SPARK[Math.floor(Math.random() * SPARK.length)];
    s.style.cssText = 'position:absolute;z-index:6;pointer-events:none;color:#fff;font-size:' + (8 + Math.random() * 10) + 'px;left:' + (8 + Math.random() * 84) + '%;top:' + (8 + Math.random() * 70) + '%;opacity:0;transition:opacity 1s,transform 1.8s;text-shadow:0 0 6px #ffd166';
    layer.appendChild(s);
    requestAnimationFrame(function () { s.style.opacity = '.9'; s.style.transform = 'translateY(-14px)'; });
    setTimeout(function () { s.style.opacity = '0'; }, 1100);
    setTimeout(function () { s.remove(); }, 2100);
  }

  /* ---------- Miso the cat: original pixel cat that wanders the room ---------- */
  var CAT = { x: 62, y: 67, tx: 62, ty: 67, dir: 1, state: 'sit', frame: -1, t: 0, raf: 0, last: 0, frames: null, btn: null, cv: null, timer: 0, flick: 0, meowTimer: 0, paused: false, ro: null, left: 0, top: 0, size: 0 };
  M.catState = CAT;
  var CAT_W = 7.2, CAT_ASPECT = 64 / 72;
  var CATC = { o: '#3a2140', b: '#f6a55e', d: '#dd7f3e', l: '#ffe3bd', p: '#ff9fb4', e: '#2b1a4a', w: '#fff8e8' };
  /* original pixel-art cat drawn cell by cell on an 18 × 16 grid (unit = 4px) */
  function catCell(c, x, y, col, w, h) { c.fillStyle = col; c.fillRect(Math.round(x * 4), Math.round(y * 4), Math.round((w || 1) * 4), Math.round((h || 1) * 4)); }
  function catEll(c, cx, cy, rx, ry, col) {
    c.fillStyle = col;
    for (var y = 0; y < 16; y++) for (var x = 0; x < 18; x++) {
      var dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry;
      if (dx * dx + dy * dy <= 1) c.fillRect(x * 4, y * 4, 4, 4);
    }
  }
  function catTri(c, tipx, tipy, half, height, col) {
    c.fillStyle = col;
    for (var i = 0; i < height * 2; i++) {
      var yy = tipy + i * .5, hw = half * (i * .5 + .5) / height;
      c.fillRect(Math.round((tipx - hw) * 4), Math.round(yy * 4), Math.round(hw * 8), 2);
    }
  }
  var CAT_TAILS = [
    [[3.0, 9.4], [2.1, 8.9], [1.5, 7.9], [1.3, 6.7], [1.8, 5.6]],
    [[3.0, 9.4], [2.1, 8.9], [1.4, 8.1], [1.1, 7.0], [1.4, 6.0]],
    [[3.0, 9.4], [2.1, 9.2], [1.3, 8.7], [0.9, 7.7], [1.1, 6.6]],
    [[3.0, 9.4], [2.1, 9.1], [1.4, 8.5], [1.1, 7.5], [1.4, 6.4]]
  ];
  function catFrame(kind, v) {
    var cv = document.createElement('canvas'); cv.width = 72; cv.height = 64;
    var c = cv.getContext('2d'), K = CATC;
    if (kind === 'sit') {
      var st = v ? [[3.2, 13.4], [2.2, 13.4], [1.4, 12.8], [1.2, 11.4], [1.8, 10.2], [2.8, 9.4]] : [[3.2, 13.4], [2.2, 13.4], [1.2, 12.6], [0.6, 11.4], [0.8, 10.2], [1.6, 9.4]];
      st.forEach(function (t, i) { catCell(c, t[0], t[1], i === st.length - 1 ? K.d : K.b, 1.6, 1.2); });
      catEll(c, 9, 11, 4.6, 4.6, K.o); catEll(c, 9, 11.1, 3.7, 3.7, K.b); catEll(c, 9, 12.2, 2.3, 2.4, K.l);
      catCell(c, 5.9, 9.4, K.d, 0.9, 2.2); catCell(c, 7.6, 8.6, K.d, 0.9, 1.8);
      catCell(c, 8.2, 14.4, K.b, 1.6, 1.4); catCell(c, 10.2, 14.4, K.b, 1.6, 1.4);
      catCell(c, 8.2, 15.5, K.o, 1.6, 0.5); catCell(c, 10.2, 15.5, K.o, 1.6, 0.5);
      catTri(c, 6.6, 1.2, 1.9, 3.6, K.o); catTri(c, 12.4, 1.2, 1.9, 3.6, K.o);
      catTri(c, 6.6, 1.9, 1.2, 2.6, K.p); catTri(c, 12.4, 1.9, 1.2, 2.6, K.p);
      catEll(c, 9.5, 6.0, 5.0, 4.6, K.o); catEll(c, 9.5, 6.1, 4.1, 3.7, K.b);
      catCell(c, 9.1, 2.4, K.d, 0.8, 1.4); catCell(c, 7.4, 2.8, K.d, 0.7, 1.1); catCell(c, 10.8, 2.8, K.d, 0.7, 1.1);
      catEll(c, 9.5, 7.6, 2.4, 1.8, K.l);
      catCell(c, 7.5, 5.4, K.e, 1.1, 1.5); catCell(c, 10.6, 5.4, K.e, 1.1, 1.5);
      catCell(c, 7.5, 5.4, K.w, 0.5, 0.5); catCell(c, 10.6, 5.4, K.w, 0.5, 0.5);
      catCell(c, 9.2, 7.0, K.p, 0.8, 0.6); catCell(c, 6.3, 7.6, K.p, 1.0, 0.6); catCell(c, 12.0, 7.6, K.p, 1.0, 0.6);
      return cv;
    }
    CAT_TAILS[v % 4].forEach(function (t, i) { catCell(c, t[0] - 0.5, t[1], i === 4 ? K.d : K.b, 1.4, 1.3); });
    var legs = v % 2 === 0 ? [[4.0, 1.9], [6.3, 1.9], [9.2, 1.9], [11.2, 1.9]] : [[3.4, 1.9], [6.6, 1.9], [8.7, 1.9], [11.6, 1.9]];
    legs.forEach(function (l) { catCell(c, l[0], 11.4, K.b, l[1], 2.8); });
    legs.forEach(function (l) { catCell(c, l[0], 14.2, K.o, l[1], 0.8); });
    catEll(c, 8.0, 9.9, 4.1, 3.2, K.o); catEll(c, 8.0, 10.0, 3.3, 2.4, K.b); catEll(c, 8.4, 11.1, 2.4, 1.2, K.l);
    catCell(c, 5.5, 7.5, K.d, 0.9, 2.0); catCell(c, 7.2, 7.1, K.d, 0.9, 1.8);
    catTri(c, 9.6, 1.4, 1.6, 2.8, K.o); catTri(c, 13.0, 1.4, 1.6, 2.8, K.o);
    catTri(c, 9.6, 2.0, 0.95, 1.9, K.p); catTri(c, 13.0, 2.0, 0.95, 1.9, K.p);
    catEll(c, 11.4, 6.3, 4.2, 4.0, K.o); catEll(c, 11.4, 6.4, 3.4, 3.2, K.b);
    catCell(c, 10.8, 3.0, K.d, 0.8, 1.3);
    catEll(c, 12.6, 7.6, 1.7, 1.4, K.l);
    catCell(c, 11.8, 5.6, K.e, 1.0, 1.4); catCell(c, 11.8, 5.6, K.w, 0.45, 0.45);
    catCell(c, 13.6, 7.1, K.p, 0.7, 0.6); catCell(c, 9.5, 7.6, K.p, 0.9, 0.6);
    return cv;
  }
  /* a plush cat bed sits where the old illustration had a painted cat; Miso now walks around the room instead */
  function buildCatBed(room) {
    var wrap = document.createElement('span');
    wrap.className = 'cat-bed'; wrap.setAttribute('aria-hidden', 'true');
    var cv = document.createElement('canvas'); cv.width = 117; cv.height = 96;
    wrap.appendChild(cv);
    room.appendChild(wrap);
    if (!cv.getContext) return;
    var c = cv.getContext('2d'), U = 3;
    function ell(cx, cy, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(cx * U, cy * U, rx * U, ry * U, 0, 0, Math.PI * 2); c.fill(); }
    ell(19.5, 27, 16, 4, 'rgba(43,26,74,.24)');
    ell(19.5, 18, 18.5, 13, '#3a2140');
    ell(19.5, 18, 17.4, 12, '#ff9fb4');
    ell(19.5, 20.5, 15.5, 9.5, '#ffc1c9');
    ell(19.5, 18, 17.4, 12, '#ff9fb4');
    ell(19.5, 17.4, 14.5, 8.6, '#3a2140');
    ell(19.5, 17.4, 13.7, 7.8, '#fff1d2');
    ell(19.5, 19.2, 12.5, 5.4, '#f3d9b0');
    ell(19.5, 18.2, 12, 5.2, '#fff1d2');
    ell(19.5, 18.4, 9.6, 5.4, '#3a2140');
    ell(19.5, 18.4, 8.8, 4.6, '#cfe8c4');
    ell(19.5, 20.2, 7.4, 2.6, '#b0d4aa');
    ell(19.5, 18.0, 8.8, 4.6, '#cfe8c4');
    ell(19.5, 19.3, 2.2, 1.6, '#fd5baa');
    ell(17.1, 17.4, 1.0, 1.1, '#fd5baa'); ell(19.2, 16.6, 1.0, 1.1, '#fd5baa'); ell(21.4, 17.0, 1.0, 1.1, '#fd5baa');
    c.fillStyle = '#fff1d2';
    for (var i = 0; i < 6; i++) c.fillRect((6 + i * 5) * U, (12 + (i === 0 || i === 5 ? 1 : 0)) * U, 2 * U, 2);
  }

  var CAT_OBSTACLES = [
    [36, 55, 62, 74], [53, 40, 75, 65], [68, 44, 80, 67], [19, 51, 31, 72], [24, 35, 40, 55], [33, 43, 37, 51]
  ];
  function catTarget() {
    for (var tries = 0; tries < 40; tries++) {
      var x = 27 + Math.random() * 46, y = 66 + Math.random() * 21;
      var ok = Math.abs(x - CAT.x) + Math.abs(y - CAT.y) > 11;
      for (var i = 0; ok && i < CAT_OBSTACLES.length; i++) {
        var o = CAT_OBSTACLES[i];
        if (x > o[0] - 3 && x < o[2] + 3 && y > o[1] - 4 && y < o[3] + 2) ok = false;
      }
      if (ok) return { x: x, y: y };
    }
    return { x: 62, y: 72 };
  }
  function catShow(frame) {
    if (!CAT.cv || CAT.frame === frame) return;
    CAT.frame = frame;
    var c = CAT.cv.getContext('2d');
    c.clearRect(0, 0, 72, 64);
    c.drawImage(CAT.frames[frame], 0, 0);
  }
  function catPlace() {
    if (!CAT.btn) return;
    var room = M.qs('#room'); if (!room) return;
    var rw = room.clientWidth, rh = room.clientHeight; if (!rw || !rh) return;
    var w = rw * CAT_W / 100, h = w * CAT_ASPECT;
    CAT.size = h;
    CAT.left = Math.round(CAT.x / 100 * rw - w / 2);
    CAT.top = Math.round(CAT.y / 100 * rh - h * 0.95);
    CAT.btn.style.transform = 'translate3d(' + CAT.left + 'px,' + CAT.top + 'px,0)';
  }
  M.catRelayout = catPlace;
  function catFace() { if (CAT.btn) CAT.btn.classList.toggle('is-flip', CAT.dir < 0); }
  function catIdle(ms) {
    CAT.state = 'sit';
    catShow(0);
    clearTimeout(CAT.timer);
    if (M.prefersReduced() || document.hidden) return;
    catFlick();
    CAT.timer = setTimeout(catWalk, ms);
  }
  function catFlick() {
    clearTimeout(CAT.flick);
    if (CAT.state !== 'sit') return;
    CAT.flick = setTimeout(function () {
      if (CAT.state !== 'sit') return;
      catShow(1);
      setTimeout(function () { if (CAT.state === 'sit') catShow(0); catFlick(); }, 520);
    }, 900 + Math.random() * 2200);
  }
  function catWalk() {
    if (document.hidden || M.prefersReduced()) { catIdle(2600); return; }
    var t = catTarget();
    CAT.tx = t.x; CAT.ty = t.y;
    CAT.dir = CAT.tx >= CAT.x ? 1 : -1; catFace();
    CAT.state = 'walk';
    clearTimeout(CAT.timer); clearTimeout(CAT.flick);
    CAT.last = 0;
    if (!CAT.raf) CAT.raf = requestAnimationFrame(catTick);
  }
  function catTick(now) {
    if (CAT.state !== 'walk' || CAT.paused || document.hidden) { CAT.raf = 0; return; }
    var room = M.qs('#room'); if (!room) { CAT.raf = 0; return; }
    var dt = Math.min(60, CAT.last ? now - CAT.last : 16); CAT.last = now;
    var dx = CAT.tx - CAT.x, dy = CAT.ty - CAT.y, dist = Math.sqrt(dx * dx + dy * dy);
    var step = 6.5 * dt / 1000; /* percent of room width per second */
    if (dist <= step || dist < 0.15) {
      CAT.x = CAT.tx; CAT.y = CAT.ty;
      catPlace(); CAT.raf = 0;
      catIdle(1400 + Math.random() * 2800);
      return;
    }
    CAT.x += dx / dist * step; CAT.y += dy / dist * step;
    catPlace();
    CAT.t += dt;
    catShow(2 + (Math.floor(CAT.t / 120) % 4));
    CAT.raf = requestAnimationFrame(catTick);
  }
  function catPause(on) {
    CAT.paused = !!on;
    if (!on && CAT.state === 'walk' && !CAT.raf) { CAT.last = 0; CAT.raf = requestAnimationFrame(catTick); }
  }
  function buildCat(room) {
    CAT.frames = [catFrame('sit', 0), catFrame('sit', 1), catFrame('walk', 0), catFrame('walk', 1), catFrame('walk', 2), catFrame('walk', 3)];
    var cfg = ((D.room || {}).objects || []).filter(function (o) { return o.action === 'cat'; })[0] || {};
    var label = (cfg.label ? M.L(cfg.label) : 'Miso') + ' — ' + (cfg.hint ? M.L(cfg.hint) : M.ui('catHint'));
    var btn = M.el('<button type="button" class="cat" id="cat" data-action="cat" aria-label="' + M.esc(label) + '"><span class="cat-body"><canvas width="72" height="64" aria-hidden="true"></canvas></span><span class="cat-meow" aria-hidden="true"></span></button>');
    room.appendChild(btn);
    CAT.btn = btn; CAT.cv = M.qs('canvas', btn); CAT.frame = -1;
    if (CAT.ro) { CAT.ro.disconnect(); CAT.ro = null; }
    CAT.x = 62; CAT.y = 67; CAT.dir = 1;
    catShow(0); catFace(); catPlace();
    if (typeof ResizeObserver !== 'undefined') {
      CAT.ro = new ResizeObserver(function () { catPlace(); });
      CAT.ro.observe(room);
    }
    /* start wandering after a short pause; no continuous timers while sitting */
    clearTimeout(CAT.timer); clearTimeout(CAT.flick);
    if (M.prefersReduced()) return;
    CAT.state = 'sit';
    CAT.timer = setTimeout(catWalk, 1600 + Math.random() * 1200);
    catFlick();
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) catPause(true); else catPause(false);
  });
  M.catReact = function () {
    var btn = CAT.btn; if (!btn) return;
    btn.classList.remove('is-hop'); void btn.offsetWidth; btn.classList.add('is-hop');
    var meow = M.qs('.cat-meow', btn);
    if (meow) {
      meow.textContent = M.ui('meow');
      btn.classList.add('talk');
      clearTimeout(CAT.meowTimer);
      CAT.meowTimer = setTimeout(function () { btn.classList.remove('talk'); }, 900);
    }
    /* the cat stops, looks at the visitor, then goes back to wandering */
    if (CAT.state === 'walk') { CAT.tx = CAT.x; CAT.ty = CAT.y; catIdle(1600 + Math.random() * 1200); }
  };

  /* ---------- secret helper ---------- */
  M.secret = function (msg) {
    Sfx.play('secret');
    M.toast('✦ ' + msg, 3400);
    var layer = M.qs('#room-fx');
    if (layer && !M.prefersReduced()) {
      for (var i = 0; i < 10; i++) setTimeout(sparkleLoop, i * 70);
    }
    document.body.classList.add('miso-secret');
  };

  /* ---------- dialogs ---------- */
  M.modal = function (opts) {
    var root = M.qs('#miso-modal'); if (!root) return { close: function () {} };
    var prevFocus = document.activeElement;
    root.innerHTML = '';
    var title = M.esc(opts.title || '');
    var sizeClass = opts.size === 'sm' ? 'modal--sm' : opts.size === 'md' ? 'modal--md' : opts.size === 'wide' ? 'modal--wide' : '';
    var wrap = M.el(
      '<div class="modal-root is-open" role="presentation">' +
        '<div class="modal-backdrop" data-close></div>' +
        '<div class="modal-pos">' +
          '<section class="modal ' + sizeClass + '" role="dialog" aria-modal="true" aria-label="' + title + '" tabindex="-1">' +
            '<header class="modal-bar">' +
              '<button type="button" class="win-btn win-btn--close" data-close aria-label="' + M.esc(M.ui('closeLabel')) + '">✕</button>' +
              '<h2 class="modal-title">' + title + '</h2>' +
              '<span style="width:30px"></span>' +
            '</header>' +
            '<div class="modal-body">' + (opts.body || '') + '</div>' +
            (opts.foot ? '<footer class="modal-foot">' + opts.foot + '</footer>' : '') +
          '</section>' +
        '</div>' +
      '</div>'
    );
    root.appendChild(wrap);
    if (opts.mount) try { opts.mount(wrap, api); } catch (e) { console.error(e); }
    var section = M.qs('.modal', wrap);
    setTimeout(function () { section.focus(); }, 30);
    document.body.classList.add('miso-lock');

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); api.close(); }
      if (e.key === 'Tab') {
        var f = M.qsa('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', section).filter(function (n) { return n.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    function close() {
      document.removeEventListener('keydown', onKey);
      wrap.remove();
      document.body.classList.remove('miso-lock');
      if (prevFocus && prevFocus.focus) { try { prevFocus.focus(); } catch (e) {} }
      if (opts.onClose) opts.onClose();
    }
    var api = { close: close, root: wrap, section: section };
    wrap.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', onKey);
    Sfx.play('open');
    return api;
  };
  M.closeModal = function () { var root = M.qs('#miso-modal'); if (root) { var m = M.qs('.modal-root', root); if (m) { var c = M.qs('.win-btn--close', m); if (c) c.click(); } } };

  /* ---------- small shared pieces ---------- */
  M.projectCard = function (p) {
    var cover = p.image ? '<img src="' + M.esc(M.url(p.image)) + '" alt="' + M.esc(M.L(p.title)) + '" loading="lazy">' : '<span class="pc-fallback">' + M.esc(M.L(p.title)) + '</span>';
    return '<button type="button" class="project-card" data-project="' + M.esc(p.id) + '" style="--accent:' + M.esc(p.accent || '#d9a7c7') + '">' +
      '<span class="pc-cover">' + cover + '</span>' +
      '<span class="pc-body"><span class="pc-status" data-s="' + M.esc(p.statusKey || 'live') + '">' + M.esc(M.L(p.status)) + '</span>' +
      '<h3>' + M.esc(M.L(p.title)) + '</h3><p>' + M.esc(M.L(p.category)) + '</p></span></button>';
  };
  M.publicProjects = function () { return (M.data.projects || []).filter(function (p) { return !p.draft; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); };
  M.photos = function () { return (M.data.photos || []).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); };

  /* ---------- room construction ---------- */
  M.buildRoom = function () {
    var root = M.qs('#miso-app'); if (!root) return;
    var roomCfg = D.room || {};
    var hotspots = (roomCfg.objects || []).filter(function (o) { return o.enabled !== false && o.action !== 'cat'; }).map(function (o, i) {
      var low = (o.y + o.h / 2) > 58 ? ' is-low' : '';
      var marker = o.sprite ? '<img class="hotspot-sprite" src="' + M.esc(M.url(o.sprite)) + '" alt="" aria-hidden="true">' : '<span class="dot" aria-hidden="true"></span>';
      return '<button type="button" class="hotspot' + low + '" data-action="' + M.esc(o.action) + '" data-id="' + M.esc(o.id) + '" ' +
        'style="left:' + o.x + '%;top:' + o.y + '%;width:' + o.w + '%;height:' + o.h + '%" ' +
        'aria-label="' + M.esc(M.L(o.label)) + ': ' + M.esc(M.L(o.hint)) + '">' +
        marker +
        '<span class="tip" role="tooltip">' + M.esc(M.L(o.label)) + '<small>' + M.esc(M.L(o.hint)) + '</small></span></button>';
    }).join('');
    var room = M.qs('#room');
    room.innerHTML =
      '<div class="room-art"><img id="room-bg" alt="" decoding="async"></div>' +
      '<div class="room-tint"></div>' +
      '<div class="room-env" id="room-fx"></div>' +
      '<div class="lamp-glow"></div>' +
      '<div class="curtain curtain--l"></div><div class="curtain curtain--r"></div>' +
      '<div class="room-mood"></div>' +
      '<div class="weather-pane weather-pane--l" aria-hidden="true"><span class="weather-glass"></span><canvas></canvas></div>' +
      '<div class="weather-pane weather-pane--r" aria-hidden="true"><span class="weather-glass"></span><canvas></canvas></div>' +
      '<div class="hotspots" role="group" aria-label="' + M.esc(M.lang === 'fa' ? 'اشیای قابل کلیک اتاق' : 'Interactive room objects') + '">' + hotspots + '</div>' +
      '<div class="phase-pill">' +
        '<span class="chip" data-phase-label>' + M.esc(M.ui(M.phase)) + '</span>' +
        '<span class="chip" data-weather-label>' + M.esc(M.ui(M.weather)) + '</span>' +
      '</div>';
    var bg = M.qs('#room-bg', room);
    bg.src = M.url(M.phase === 'night' && roomCfg.backgroundNight ? roomCfg.backgroundNight : (roomCfg.background || 'assets/img/room/room.webp'));
    buildCatBed(room);
    buildCat(room);
    M.applyPhase(M.phase, true);
    M.applyLamp(M.lampOn);
    M.applyWeather(M.weather, true);
    M.applyCurtains(ROOM.curtains, true);

    room.addEventListener('click', function (e) {
      var hs = e.target.closest('.hotspot, .cat'); if (!hs) return;
      var action = hs.getAttribute('data-action');
      if (action === 'music') { M.toggleMusic(); return; }
      Sfx.play('object');
      if (M.actions && M.actions[action]) M.actions[action](hs);
    });
    M.qsa('.hotspot', room).forEach(function (h) {
      h.addEventListener('focus', function () { h.classList.add('is-active'); });
      h.addEventListener('blur', function () { h.classList.remove('is-active'); });
    });
    // subtle sparkle in the room
    if (ROOM.sparkleTimer) clearInterval(ROOM.sparkleTimer);
    ROOM.sparkleTimer = setInterval(sparkleLoop, 2600);
  };
  M.toggleMusic = function () {
    Sfx.setMusic(!Sfx.cfg.music);
    M.toast(M.ui('musicToggled') + (Sfx.cfg.music ? 'ON ♪' : 'OFF'));
    if (Sfx.cfg.music) Sfx.play('notify');
  };

  /* ---------- header / dock wiring ---------- */
  M.buildChrome = function () {
    var root = M.qs('#miso-app'); if (!root) return;
    root.innerHTML =
      '<a class="skip" href="#room">' + (M.lang === 'fa' ? 'رفتن به اتاق' : 'Skip to the room') + '</a>' +
      '<header class="topbar">' +
        '<a class="brand" href="#room" aria-label="Miso — ' + M.esc(M.L(D.settings.owner)) + '">' +
          '<span class="brand-logo">MISO</span>' +
          '<span class="brand-sub">' + M.esc(M.L(D.settings.owner)) + '<span class="brand-owner">' + M.esc(M.L(D.settings.title).split('|').slice(0, 3).join(' · ')) + '</span></span>' +
        '</a>' +
        '<div class="top-actions">' +
          '<button type="button" class="btn btn--sm" id="lang-btn" data-act="lang">' + M.esc(M.ui('lang')) + '</button>' +
          '<button type="button" class="btn btn--sm" id="sound-btn" data-act="sound" aria-label="' + M.esc(M.ui('sound')) + '">' + (Sfx.cfg.enabled ? '♪ ' + M.esc(M.ui('sound')) : '✕ ' + M.esc(M.ui('sound'))) + '</button>' +
          '<button type="button" class="btn btn--sm" data-act="sound-prefs" aria-label="' + M.esc(M.ui('soundSettings')) + '">AUDIO</button>' +
          '<button type="button" class="btn btn--sm" data-act="index">☰ ' + M.esc(M.ui('index')) + '</button>' +
        '</div>' +
      '</header>' +
      '<main class="stage-wrap" id="main">' +
        '<section class="room" id="room" data-phase="' + M.esc(M.phase) + '" aria-label="Miso — ' + M.esc(M.lang === 'fa' ? 'اتاق پیکسلی تعاملی' : 'interactive pixel room') + '"></section>' +
      '</main>' +
      '<p class="room-hint"><span class="pixel">TIP</span>' + M.esc(M.ui('hint')) + '</p>' +
      '<nav class="dock" aria-label="' + M.esc(M.lang === 'fa' ? 'بخش‌های اصلی' : 'Main sections') + '">' +
        '<button type="button" class="btn" data-act="work">' + M.esc(M.ui('work')) + '</button>' +
        '<button type="button" class="btn" data-act="about">' + M.esc(M.ui('about')) + '</button>' +
        '<button type="button" class="btn" data-act="hello">' + M.esc(M.ui('hello')) + '</button>' +
      '</nav>' +
      '<div class="toasts" id="miso-toasts" aria-live="polite"></div>' +
      '<div id="miso-modal"></div>' +
      '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="' + M.esc(M.ui('gallery')) + '"></div>' +
      '<div class="drawer" id="drawer" role="dialog" aria-modal="true"></div>' +
      '<div id="miso-pop"></div>' +
      '<div class="os" id="os" role="dialog" aria-modal="true" aria-label="Miso OS"></div>' +
      (M._noEntrance ? '' : '<div class="entrance" id="entrance" aria-hidden="true"><div class="entrance-logo">MISO</div><div class="entrance-sub">' + M.esc(M.L(D.settings.owner)) + ' · Pixel Portfolio</div><div class="entrance-bar"><i></i></div><small>' + M.esc(M.ui('loading')) + '</small></div>');
    M.buildRoom();
  };
  M.onLangChange = function () {
    if (M._booting) return;
    /* close every open overlay so nothing stays in the old language */
    if (M.qs('#miso-modal .modal-root')) M.closeModal();
    var lbx = M.qs('#lightbox'); if (lbx) { lbx.classList.remove('is-open'); lbx.innerHTML = ''; }
    var drw = M.qs('#drawer'); if (drw) { drw.classList.remove('is-open'); drw.innerHTML = ''; }
    var osx = M.qs('#os'); if (osx) { osx.classList.remove('is-open'); }
    var popx = M.qs('#miso-pop'); if (popx) popx.innerHTML = '';
    document.body.classList.remove('miso-lock');
    if (CAT.raf) { cancelAnimationFrame(CAT.raf); CAT.raf = 0; }
    clearTimeout(CAT.timer); clearTimeout(CAT.flick); clearTimeout(CAT.meowTimer);
    if (CAT.ro) { CAT.ro.disconnect(); CAT.ro = null; }
    M._noEntrance = true;
    M.buildChrome();
    M._noEntrance = false;
    M.updateSoundBtn();
    if (M.onLangChangeApps) M.onLangChangeApps();
    window.dispatchEvent(new Event('resize'));
  };

  /* ---------- global delegated actions ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var act = b.getAttribute('data-act');
    if (!['lang', 'sound', 'sound-prefs', 'index', 'work', 'about', 'hello'].includes(act)) return;
    if (act === 'lang') { Sfx.play('menu'); M.setLang(M.lang === 'en' ? 'fa' : 'en'); }
    if (act === 'sound') { Sfx.play('click'); var on = Sfx.toggle(); M.toast(M.ui('sound') + ': ' + (on ? 'ON' : 'OFF')); M.updateSoundBtn(); }
    if (act === 'sound-prefs') { M.openSoundPrefs(); }
    if (act === 'index') { Sfx.play('menu'); M.openIndex(); }
    if (act === 'work') { Sfx.play('menu'); M.actions.work(); }
    if (act === 'about') { Sfx.play('menu'); M.actions.about(); }
    if (act === 'hello') { Sfx.play('menu'); M.actions.hello(); }
  });
  M.updateSoundBtn = function () {
    var sb = M.qs('#sound-btn'); if (sb) sb.textContent = Sfx.cfg.enabled ? '♪ ' + M.ui('sound') : '✕ ' + M.ui('sound');
  };

  /* ---------- boot ---------- */
  M.boot = function () {
    M.lang = M.prefs.lang || D.defaultLang || 'en';
    M.applyPalette();
    M.applyTypography();
    M._booting = true;
    M.buildChrome();
    M.setLang(M.lang);
    M._booting = false;
    if (M.appsInit) M.appsInit();
    var root = M.qs('#miso-app');
    root.classList.add('is-entering');
    function enter() {
      var e = M.qs('#entrance');
      if (e) e.classList.add('is-done');
      root.classList.remove('is-entering');
      if (e) setTimeout(function () { if (e.parentNode) e.remove(); }, 500);
    }
    var delay = M.prefersReduced() ? 150 : 1250;
    setTimeout(enter, delay);
    // first user gesture unlocks audio; nothing plays before it
    var first = function () { Sfx.ensure(); if (Sfx.cfg.enabled === false) {} document.removeEventListener('pointerdown', first); document.removeEventListener('keydown', first); };
    document.addEventListener('pointerdown', first); document.addEventListener('keydown', first);
    // hash deep links (#os, #os/photography, #work, #about, #hello, #gallery)
    if (M.route) setTimeout(function () { M.route(); }, 60);
    if (!M._resizeBound) {
      M._resizeBound = true;
      var rz;
      window.addEventListener('resize', function () {
        clearTimeout(rz);
        rz = setTimeout(function () { if (M.weather && M.weather !== 'clear' && M.weatherLoop) M.weatherLoop(); }, 160);
      });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', M.boot); else M.boot();
})();
