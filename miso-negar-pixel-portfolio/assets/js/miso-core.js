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
      projectsTitle: 'My Projects', paintingsTitle: 'Painting & Illustration'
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
      projectsTitle: 'پروژه‌های من', paintingsTitle: 'نقاشی و تصویرسازی'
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
    if (!silent) Sfx.play('object');
  };

  var weatherRaf = null;
  function weatherLoop() {
    if (weatherRaf) cancelAnimationFrame(weatherRaf);
    var canvas = M.qs('#weather-canvas'); if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var room = M.qs('#room');
    function resize() { canvas.width = room.clientWidth; canvas.height = room.clientHeight; }
    resize();
    if (M.weather === 'clear' || M.prefersReduced()) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
    var parts = [];
    var n = M.weather === 'rain' ? 90 : 60;
    for (var i = 0; i < n; i++) parts.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, s: 3 + Math.random() * 5, v: 2 + Math.random() * 4 });
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (M.weather === 'rain') {
        ctx.strokeStyle = 'rgba(205,225,255,.7)'; ctx.lineWidth = 1.4;
        parts.forEach(function (p) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2, p.y + p.s * 3); ctx.stroke(); p.x -= 1.4; p.y += p.v * 3.4; if (p.y > canvas.height) { p.y = -8; p.x = Math.random() * canvas.width; } });
      } else {
        ctx.fillStyle = 'rgba(255,255,255,.92)';
        parts.forEach(function (p) { ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s > 5 ? 3 : 2, p.s > 5 ? 3 : 2); p.x -= .5; p.y += p.v * .8; if (p.y > canvas.height) { p.y = -6; p.x = Math.random() * canvas.width; } });
      }
      if (M.weather !== 'clear') weatherRaf = requestAnimationFrame(frame);
    }
    frame();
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

  /* ---------- pixel character (Negar sprite drawn on canvas) ---------- */
  var SPRITE = [
    '....hhhh....', '...hhhhhh...', '..hhhhhhhh..', '..hhsssshh..', '..ssssssss..', '..sesssses..',
    '..scsssscs..', '...ssssss...', '..pppppppp..', '.sppwwwwpps.', '.sppwwwwpps.', '..pppppppp..',
    '..dddddddd..', '..dddddddd..', '..ddd..ddd..', '..bbb..bbb..', '.bbbb..bbbb.'
  ];
  var SPAL = { h: '#3a2140', s: '#ffd2b0', e: '#2b1a4a', c: '#ff9fb4', p: '#fd5baa', w: '#fff8e8', d: '#7a5cff', b: '#2b1a4a' };
  function drawSprite(canvas) {
    var px = 6, w = 12, h = SPRITE.length;
    canvas.width = w * px; canvas.height = h * px;
    var ctx = canvas.getContext('2d');
    SPRITE.forEach(function (row, y) {
      for (var x = 0; x < w; x++) {
        var ch = row[x]; if (!SPAL[ch]) continue;
        ctx.fillStyle = SPAL[ch]; ctx.fillRect(x * px, y * px, px, px);
      }
    });
    ctx.fillStyle = '#ffd166'; ctx.fillRect(4 * px, 0, 4 * px, px);
  }
  function buildSprite() {
    var btn = M.qs('#sprite'); if (!btn) return;
    var min = M.data.settings && M.data.settings.owner ? M.data.settings.owner.en.split(' ')[0] : 'Negar';
    btn.setAttribute('aria-label', M.ui('greeting'));
    btn.innerHTML = '<span class="bubble">' + M.esc(M.ui('helloBubble')) + '</span><canvas width="72" height="102"></canvas>';
    drawSprite(M.qs('canvas', btn));
    btn.addEventListener('click', function () {
      Sfx.play('notify');
      btn.classList.remove('is-jump'); void btn.offsetWidth; btn.classList.add('is-jump');
      btn.classList.add('talk');
      setTimeout(function () { btn.classList.remove('talk'); }, 2200);
      M.toast(M.ui('greeting') + ' ✦');
      ROOM.hiCount = (ROOM.hiCount || 0) + 1;
      if (ROOM.hiCount === 3) { M.secret('Hello again! You found Miso’s little dance.'); btn.classList.add('is-jump'); }
    });
  }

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
    var hotspots = (roomCfg.objects || []).filter(function (o) { return o.enabled !== false; }).map(function (o, i) {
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
      '<canvas class="weather-canvas" id="weather-canvas" aria-hidden="true"></canvas>' +
      '<div class="hotspots" role="group" aria-label="' + M.esc(M.lang === 'fa' ? 'اشیای قابل کلیک اتاق' : 'Interactive room objects') + '">' + hotspots + '</div>' +
      '<button type="button" class="sprite" id="sprite" aria-label="' + M.esc(M.ui('greeting')) + '"></button>' +
      '<div class="phase-pill">' +
        '<span class="chip" data-phase-label>' + M.esc(M.ui(M.phase)) + '</span>' +
        '<span class="chip" data-weather-label>' + M.esc(M.ui(M.weather)) + '</span>' +
      '</div>';
    var bg = M.qs('#room-bg', room);
    bg.src = M.url(M.phase === 'night' && roomCfg.backgroundNight ? roomCfg.backgroundNight : (roomCfg.background || 'assets/img/room/room.webp'));
    buildSprite();
    M.applyPhase(M.phase, true);
    M.applyLamp(M.lampOn);
    M.applyWeather(M.weather, true);
    M.applyCurtains(ROOM.curtains, true);

    room.addEventListener('click', function (e) {
      var hs = e.target.closest('.hotspot'); if (!hs) return;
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
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', M.boot); else M.boot();
})();
