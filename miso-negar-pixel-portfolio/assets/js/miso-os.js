/* Miso — Pixel OS: boot, desktop, windows, apps, routing */
(function () {
  'use strict';
  var M = window.Miso; if (!M) return;
  var D = M.data, esc = M.esc, L = M.L, ui = M.ui;
  var OS = M.os = { built: false, booted: false, count: 0, z: 30, wins: {}, photoCat: 'all', galleryCat: 'all', bootTimer: null };

  /* ---------- shared html ---------- */
  M.projectDetailHTML = function (p) {
    var links = (p.links || []).filter(function (l) { return l.url; }).map(function (l) {
      var url = l.url.charAt(0) === '#' ? l.url : l.url;
      var ext = /^https?:/.test(url);
      return '<a class="btn btn--sm" href="' + esc(url) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(l.label)) + ' ↗</a>';
    }).join('');
    return '<article class="project-detail" data-detail="' + esc(p.id) + '">' +
      (p.image ? '<img class="pd-cover" src="' + esc(M.url(p.image)) + '" alt="' + esc(L(p.title)) + '" loading="lazy">' :
        '<div class="tile-cover" style="aspect-ratio:16/6;border:2px solid var(--ink);margin-bottom:12px;font-size:16px;--accent:' + esc(p.accent || '#7a5cff') + '">' + esc(L(p.title)) + '</div>') +
      '<h2>' + esc(L(p.title)) + '</h2>' +
      '<p class="lead">' + esc(L(p.category)) + '</p>' +
      '<div class="pd-meta">' +
        '<div><strong>' + esc(ui('status')) + '</strong>' + esc(L(p.status)) + '</div>' +
        '<div><strong>' + esc(ui('role')) + '</strong>' + esc(L(p.role)) + '</div>' +
        '<div><strong>' + esc(ui('year')) + '</strong>' + esc(p.year || '—') + '</div>' +
        (p.tech && p.tech.length ? '<div><strong>' + esc(ui('tech')) + '</strong>' + esc(p.tech.join(' · ')) + '</div>' : '') +
      '</div>' +
      '<h4>' + esc(ui('overview')) + '</h4><p>' + esc(L(p.overview)) + '</p>' +
      '<h4>' + esc(ui('process')) + '</h4><p>' + esc(L(p.process)) + '</p>' +
      (p.features && p.features.length ? '<h4>' + esc(ui('features')) + '</h4><ul class="bullets">' + p.features.map(function (f) { return '<li>' + esc(L(f)) + '</li>'; }).join('') + '</ul>' : '') +
      (links ? '<h4>' + esc(ui('links')) + '</h4><div class="row">' + links + '</div>' : '') +
      '</article>';
  };

  /* ---------- app content renderers ---------- */
  function skillGroup(g) {
    return '<div class="list-panel"><h3>' + esc(L(g.title)) + '</h3><div class="row">' +
      (g.items || []).map(function (i) { return '<span class="tag">' + esc(L(i)) + '</span>'; }).join('') + '</div></div>';
  }
  function projectGrid(list, extraBtn) {
    return '<div class="project-grid">' + list.map(M.projectCard).join('') + '</div>' + (extraBtn || '');
  }
  function photoGridHTML(appId) {
    var list = M.photos();
    var cats = ['all']; list.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    var cat = OS.photoCat;
    var shown = list.filter(function (p) { return cat === 'all' || p.cat === cat; });
    return '<div class="filter-bar" role="group" aria-label="' + esc(ui('filterCat')) + '">' + cats.map(function (c) {
        return '<button type="button" class="chip' + (c === cat ? ' is-on' : '') + '" data-filter-cat="' + esc(c) + '" data-app="' + esc(appId) + '">' + esc(c === 'all' ? ui('all') : L(M.CATS[c] || { en: c, fa: c })) + '</button>';
      }).join('') + '</div>' +
      '<div class="photo-grid">' + shown.map(function (p, i) {
        return '<button type="button" class="photo-btn" data-photo="' + esc(p.id) + '"><img src="' + esc(M.url(p.image)) + '" alt="' + esc(L(p.title)) + '" loading="lazy"><span>' + esc(L(p.title)) + '</span><small>' + esc(L(M.CATS[p.cat] || { en: p.cat, fa: p.cat })) + ' · ' + esc(p.year) + '</small></button>';
      }).join('') + '</div>' +
      '<p class="muted" style="font-size:11.5px;margin-top:10px">N GALLERY · ' + shown.length + ' / ' + list.length + ' — <a href="' + esc(D.settings.galleryUrl) + '" target="_blank" rel="noopener">negarportfolio.ir/gallery</a></p>';
  }
  function libraryTiles() {
    return '<div class="tiles">' +
      [['portfolio', 'My Portfolio'], ['projects', 'Projects'], ['photography', 'Photography'], ['resume', 'Resume'], ['graphic', 'Graphic Design'], ['ailab', 'AI Lab'], ['contact', 'Contact']].map(function (x) {
        var app = (D.apps || []).filter(function (a) { return a.id === x[0]; })[0];
        return '<button type="button" class="tile" data-open-app="' + x[0] + '" data-department="' + x[0] + '"><span class="tile-ic">' + M.icon(app ? app.icon : 'folder') + '</span><strong>' + esc(app ? L(app.name) : x[1]) + '</strong><small>' + esc(app ? L(app.desc) : '') + '</small></button>';
      }).join('') + '</div>';
  }
  function aiLabHTML() {
    var a = D.aiLab || {}, lib = D.library || {};
    return '<h2>✦ ' + esc(L(a.statement)) + '</h2><p class="lead">' + esc(L(a.text)) + '</p>' +
      '<div class="tiles">' + (a.steps || []).map(function (s, i) {
        return '<div class="tile" style="cursor:default"><span class="card-num">0' + (i + 1) + '</span><strong>' + esc(L(s.title)) + '</strong><small>' + esc(L(s.text)) + '</small></div>';
      }).join('') + '</div>' +
      '<hr><h3>Claude Academy · Anthropic</h3><p class="muted" style="font-size:12px">6 ' + (M.lang === 'fa' ? 'اعتبارنامه تأییدشده' : 'verified credentials') + '</p>' +
      M.certCards(lib.certificates);
  }
  M.renderApp = function (kind) {
    var s = D.settings, lib = D.library || {}, projects = M.publicProjects();
    switch (kind) {
      case 'portfolio': return '<h2>' + esc(ui('portfolio')) + '</h2><p class="lead">' + esc(L(s.intro)) + '</p>' + libraryTiles();
      case 'about': return '<h2>' + esc(L(s.owner)) + '</h2><p class="lead">' + esc(L(s.intro)) + '</p><p>' + esc(L(s.bio)) + '</p><hr><h3>' + esc(M.lang === 'fa' ? 'چطور کار می‌کنم' : 'How I work') + '</h3>' +
        '<ul class="bullets">' + (s.values || []).map(function (v) { return '<li><strong>' + esc(L(v.title)) + '</strong> — ' + esc(L(v.text)) + '</li>'; }).join('') + '</ul>' +
        '<hr><h3>' + esc(ui('process')) + '</h3>' +
        (s.process || []).map(function (v, i) { return '<div class="list-panel"><h3><span class="card-num">0' + (i + 1) + '</span> ' + esc(L(v.title)) + '</h3><p>' + esc(L(v.text)) + '</p></div>'; }).join('') +
        '<hr>' + translationBlock();
      case 'resume':
        return '<h2>' + esc(ui('resume')) + '</h2><p class="muted">' + esc(L(s.owner)) + ' — ' + esc(L(s.title)) + '</p><hr>' +
          '<h3>✦ ' + esc(ui('experience')) + '</h3>' + panels(lib.experience) + '<hr>' +
          '<h3>✦ ' + esc(ui('education')) + '</h3>' + panels(lib.education) + '<hr>' +
          '<h3>✦ ' + esc(ui('certificates')) + '</h3><p>' + esc(ui('issuer')) + ': Claude Academy · Anthropic</p>' + M.certCards(lib.certificates) +
          '<div class="row" style="margin-top:10px"><button type="button" class="btn btn--sm" data-open-app="contact">' + esc(ui('contactMe')) + '</button></div>';
      case 'skills': return '<h2>' + esc(ui('skills')) + '</h2>' + (D.skills || []).map(skillGroup).join('');
      case 'graphic': return '<h2>' + esc(L(D.apps.filter(function (a) { return a.kind === 'graphic'; })[0].name)) + '</h2><p class="lead">' +
        esc(M.lang === 'fa' ? 'هویت بصری، تایپوگرافی، طراحی پوستر و ترکیب‌بندی خلاق — نمونه‌هایی از پروژه‌های واقعی.' : 'Visual identity, typography, poster design and creative composition — selected pieces from real projects.') + '</p><hr>' +
        '<div class="photo-grid">' + (D.graphics || []).map(function (g, i) {
          return '<button type="button" class="photo-btn" data-graphic="' + i + '"><img src="' + esc(M.url(g.image)) + '" alt="' + esc(L(g.title)) + '" loading="lazy"><span>' + esc(L(g.title)) + '</span><small>' + esc(L(g.category)) + '</small></button>';
        }).join('') + '</div>';
      case 'photography': return '<h2>' + esc(ui('gallery')) + ' — N GALLERY</h2><p class="lead">' +
        esc(M.lang === 'fa' ? 'عکاسی پرتره، مفهومی، هنرهای زیبا و مطالعات بصری. دسته‌ای را انتخاب کن و عکس را باز کن.' : 'Portrait, conceptual, fine-art photography and visual studies. Pick a category and open a frame.') + '</p>' + photoGridHTML('photography');
      case 'painting': {
        var works = D.paintings || [];
        if (!works.length) return '<h2>' + esc(L(D.apps.filter(function (a) { return a.kind === 'painting'; })[0].name)) + '</h2>' +
          '<div class="empty-art"><span style="font-size:44px">🎨</span><p class="lead">' + esc(ui('paintingNote')) + '</p></div>';
        return '<h2>' + esc(ui('paintingsTitle') || 'Painting & Illustration') + '</h2><div class="photo-grid">' + works.map(function (p, i) { return '<button type="button" class="photo-btn" data-paint="' + i + '"><img src="' + esc(M.url(p.image)) + '" alt="' + esc(L(p.title)) + '" loading="lazy"><span>' + esc(L(p.title)) + '</span></button>'; }).join('') + '</div>';
      }
      case 'uiux': return '<h2>' + esc(L(D.apps.filter(function (a) { return a.kind === 'uiux'; })[0].name)) + '</h2>' + skillGroup(D.skills[0]) +
        '<hr><h3>' + esc(M.lang === 'fa' ? 'نمونه‌کارهای UI/UX' : 'Selected UI/UX work') + '</h3>' +
        projectGrid(projects.filter(function (p) { return ['venture-compass', 'amirali-majidi', 'o2life', 'pink-venom', 'uiux-explorations'].indexOf(p.id) >= 0; }));
      case 'webdev': return '<h2>' + esc(L(D.apps.filter(function (a) { return a.kind === 'webdev'; })[0].name)) + '</h2>' +
        '<div class="list-panel"><h3>' + esc(ui('stack')) + '</h3><div class="row">' + (lib.devStack || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></div>' +
        skillGroup(D.skills[3]) +
        '<hr><h3>' + esc(M.lang === 'fa' ? 'وب‌سایت‌های ساخته‌شده' : 'Built for the web') + '</h3>' +
        projectGrid(projects.filter(function (p) { return ['n-gallery', 'atelier-modelworks', 'negar-archive', 'amirali-majidi', 'venture-compass'].indexOf(p.id) >= 0; }));
      case 'projects': return '<h2>' + esc(ui('projectsTitle') || 'My Projects') + '</h2><p class="lead">' + esc(M.lang === 'fa' ? 'کارهای واقعی، محصول در حال توسعه و کانسپت‌هایی که ایده‌ها را در آن‌ها آزمایش می‌کنم.' : 'Live client work, an ongoing product, and the concepts where I test ideas.') + '</p>' + projectGrid(projects);
      case 'ailab': return aiLabHTML();
      case 'services': return '<h2>' + esc(L(D.apps.filter(function (a) { return a.kind === 'services'; })[0].name)) + '</h2><div class="tiles">' +
        (D.services || []).map(function (sv, i) { return '<div class="tile" style="cursor:default"><span class="card-num">0' + (i + 1) + '</span><strong>' + esc(L(sv.title)) + '</strong><small>' + esc(L(sv.text)) + '</small></div>'; }).join('') + '</div><hr>' + translationBlock() +
        '<div class="row"><button type="button" class="btn btn--sm btn--accent" data-open-app="contact">' + esc(ui('contactMe')) + '</button></div>';
      case 'contact': return M.contactHTML();
      default: return '<p>' + esc(ui('noWorks')) + '</p>';
    }
  };
  function panels(arr) {
    return (arr || []).map(function (x) {
      return '<div class="list-panel"><h3>' + esc(L(x.title)) + '</h3>' + (x.meta ? '<span class="meta">' + esc(L(x.meta)) + '</span>' : '') + (x.text ? '<p>' + esc(L(x.text)) + '</p>' : '') + '</div>';
    }).join('');
  }
  function translationBlock() {
    var t = D.translation || {};
    return '<h3>' + esc(L(t.title)) + '</h3><p>' + esc(L(t.text)) + '</p><ul class="bullets">' + (t.items || []).map(function (x) { return '<li>' + esc(L(x)) + '</li>'; }).join('') + '</ul><p class="muted" style="font-size:11.5px">' + esc(L(t.note)) + '</p>';
  }

  /* ---------- OS shell ---------- */
  function appById(id) { return (D.apps || []).filter(function (a) { return a.id === id || a.kind === id; })[0]; }
  M.openOS = function (appId) {
    var root = M.qs('#os'); if (!root) return;
    if (!OS.built) buildOS(root);
    root.classList.add('is-open');
    document.body.classList.add('miso-lock');
    M.sfx.ensure();
    var frame = M.qs('#os-frame', root);
    var screen = M.qs('#os-screen', root);
    var boot = M.qs('#os-boot', root);
    OS.pending = appId || '';
    frame.classList.remove('os-enter'); void frame.offsetWidth; frame.classList.add('os-enter');
    function reveal(openApp) {
      if (OS.booted) return;
      OS.booted = true;
      if (OS.bootTimer) { clearTimeout(OS.bootTimer); OS.bootTimer = null; }
      if (boot) boot.classList.add('is-hidden');
      screen.classList.remove('is-ready'); void screen.offsetWidth; screen.classList.add('is-ready');
      var target = appById(openApp || OS.pending);
      if (target) setTimeout(function () { openWindow(target.id); }, M.prefersReduced() ? 0 : 260);
      else { var f = M.qs('.os-icon', root); if (f) f.focus(); }
      M.sfx.play('notify');
    }
    OS.skipBoot = function () { reveal(); };
    if (!OS.booted) {
      boot.classList.remove('is-hidden');
      screen.classList.remove('is-ready');
      M.sfx.play('boot');
      OS.bootTimer = setTimeout(reveal, M.prefersReduced() ? 300 : 2100);
    } else {
      screen.classList.remove('is-ready'); void screen.offsetWidth; screen.classList.add('is-ready');
      var first = appById(appId);
      if (first) openWindow(first.id);
      M.sfx.play('open');
    }
    M.updateClock();
  };
  function closeOS(silent) {
    var root = M.qs('#os'); if (!root) return;
    root.classList.remove('is-open');
    document.body.classList.remove('miso-lock');
    var start = M.qs('#os-start', root); if (start) start.classList.remove('is-open');
    if (OS.bootTimer) { clearTimeout(OS.bootTimer); OS.bootTimer = null; }
    if (!OS.booted) {
      var boot = M.qs('#os-boot', root);
      if (boot) { boot.classList.remove('is-hidden'); }
      var frame = M.qs('#os-frame', root);
      if (frame) frame.classList.remove('os-enter');
    }
    if (!silent) M.sfx.play('close');
  }
  function buildOS(root) {
    OS.built = true; OS.wins = {}; OS.count = 0; OS.z = 30;
    var s = D.settings;
    root.innerHTML =
      '<div class="os-frame" id="os-frame">' +
        '<div class="os-menubar" role="menubar">' +
          '<span class="mb-logo" aria-hidden="true">M</span>' +
          '<button type="button" class="mb-item" data-os="start">Miso</button>' +
          '<button type="button" class="mb-item" data-os="apps">' + esc(ui('appsMenu')) + '</button>' +
          '<button type="button" class="mb-item" data-os="view">' + esc(ui('viewMenu')) + '</button>' +
          '<button type="button" class="mb-item" data-os="special">' + esc(ui('specialMenu')) + '</button>' +
          '<span class="mb-spacer"></span>' +
          '<span class="mb-status"><i></i>' + esc(ui('openToWork')) + '</span>' +
          '<span class="mb-clock" id="os-clock">--:--</span>' +
          '<button type="button" class="mb-item mb-keep" data-os="close" aria-label="' + esc(ui('close')) + '">✕</button>' +
        '</div>' +
        '<div class="os-screen" id="os-screen">' +
          '<div class="os-icons" id="os-icons"></div>' +
          '<div class="os-windows" id="os-windows"></div>' +
          '<div class="os-start" id="os-start"></div>' +
          '<div class="os-dock" id="os-dock"></div>' +
          '<div class="os-boot" id="os-boot" role="status" aria-live="polite">' +
            '<div class="os-boot-logo">MISO <span>OS</span></div>' +
            '<div class="os-boot-sub">' + esc(L(s.title).split('|')[0]) + ' · ' + esc(L(s.owner)) + '</div>' +
            '<div class="os-boot-bar"><i></i></div>' +
            '<div class="os-boot-log"><span>' + esc(ui('bootLine1')) + '</span><span>' + esc(ui('bootLine2')) + '</span><span>' + esc(ui('bootLine3')) + '</span><span class="ok">' + esc(ui('bootReady')) + ' ✦</span></div>' +
            '<button type="button" class="os-boot-skip">' + esc(ui('bootSkip')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="os-footer"><span class="of-brand">✦ MISO OS · v1.0</span><button type="button" class="os-shutdown" data-os="close">⏻ ' + esc(ui('shutdown')) + '</button></div>' +
      '</div>';
    // desktop icons
    var icons = [
      { id: 'work', label: ui('work'), icon: 'folder', act: 'work' },
      { id: 'apps', label: ui('applications'), icon: 'star', act: 'apps' },
      { id: 'projects', label: ui('projectsTitle'), icon: 'folder', act: 'app' },
      { id: 'photography', label: ui('gallery'), icon: 'camera', act: 'app' },
      { id: 'about', label: ui('about'), icon: 'note', act: 'about' },
      { id: 'contact', label: ui('contactMe'), icon: 'mail', act: 'contact' },
      { id: 'trash', label: ui('trash'), icon: 'trash', act: 'trash' }
    ];
    M.qs('#os-icons', root).innerHTML = icons.map(function (it, i) {
      return '<button type="button" class="os-icon" style="--i:' + i + '" data-os-icon="' + it.id + '" data-act="' + it.act + '"><span class="ic">' + M.icon(it.icon) + '</span><span>' + esc(it.label) + '</span></button>';
    }).join('');
    // dock
    var dock = ['portfolio', 'photography', 'resume', 'skills', 'ailab', 'contact'];
    M.qs('#os-dock', root).innerHTML = dock.map(function (id, i) {
      var a = appById(id);
      return '<button type="button" style="--i:' + i + '" data-dock="' + id + '" title="' + esc(L(a.name)) + '" aria-label="' + esc(L(a.name)) + '">' + M.icon(a.icon) + '</button>';
    }).join('') + '<button type="button" style="--i:' + dock.length + '" data-os="start" title="' + esc(ui('start')) + '" aria-label="' + esc(ui('start')) + '">' + M.icon('monitor') + '</button>';
    // start menu
    M.qs('#os-start', root).innerHTML = '<h4>✦ ' + esc(ui('start')) + '</h4>' + (D.apps || []).map(function (a) {
      return '<button type="button" data-start="' + esc(a.id) + '"><span style="width:18px;height:18px;display:inline-block">' + M.icon(a.icon) + '</span>' + esc(L(a.name)) + '</button>';
    }).join('');
    // events
    root.addEventListener('click', onOSClick);
    var winLayer = M.qs('#os-windows', root);
    winLayer.addEventListener('pointerdown', function (e) {
      var w = e.target.closest('.os-win'); if (w) focusWin(w.getAttribute('data-win'));
    });
    M.qsa('.os-win', root).forEach(bindWin);
  }
  function onOSClick(e) {
    var root = M.qs('#os'); if (!root) return;
    var t = e.target;
    var start = M.qs('#os-start', root);
    var boot = t.closest('.os-boot'); if (boot) { if (OS.skipBoot) OS.skipBoot(); return; }
    var osb = t.closest('[data-os]');
    if (osb) {
      var cmd = osb.getAttribute('data-os');
      M.sfx.play('click');
      if (cmd === 'close') { closeOS(); return; }
      if (cmd === 'start') { start.classList.toggle('is-open'); return; }
      if (cmd === 'apps') { start.classList.add('is-open'); return; }
      if (cmd === 'view') { var fr = M.qs('#os-frame', root); if (fr.requestFullscreen && !document.fullscreenElement) fr.requestFullscreen(); else if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen(); return; }
      if (cmd === 'special') { M.secret(ui('specialMsg')); return; }
    }
    var di = t.closest('[data-dock]'); if (di) { M.sfx.play('click'); openAppById(di.getAttribute('data-dock')); return; }
    var si = t.closest('[data-start]'); if (si) { M.sfx.play('click'); start.classList.remove('is-open'); openAppById(si.getAttribute('data-start')); return; }
    var oi = t.closest('[data-os-icon]');
    if (oi) {
      var act = oi.getAttribute('data-act');
      if (act === 'work') { M.sfx.play('click'); M.openWork(); }
      else if (act === 'about') { M.sfx.play('click'); M.openAbout(); }
      else if (act === 'contact') { M.sfx.play('click'); M.openContact(); }
      else if (act === 'apps') { M.sfx.play('menu'); start.classList.add('is-open'); }
      else if (act === 'trash') { M.sfx.play('secret'); M.toast(ui('trashMsg')); }
      else if (act === 'app') { M.sfx.play('click'); openAppById(oi.getAttribute('data-os-icon')); }
      return;
    }
    var tile = t.closest('[data-open-app]');
    if (tile) { M.sfx.play('click'); openAppById(tile.getAttribute('data-open-app'), true); return; }
    var pr = t.closest('[data-project]');
    if (pr) { M.sfx.play('open'); openProjectWin(pr.getAttribute('data-project')); return; }
    var fc = t.closest('[data-filter-cat]');
    if (fc) {
      OS.photoCat = fc.getAttribute('data-filter-cat'); M.sfx.play('menu');
      var body = M.qs('[data-appbody="photography"]', root);
      if (body) body.innerHTML = photoGridHTML('photography');
      return;
    }
    var ph = t.closest('[data-photo]');
    if (ph) {
      var id = ph.getAttribute('data-photo'), list = M.photos();
      var shown = list.filter(function (p) { return OS.photoCat === 'all' || p.cat === OS.photoCat; });
      var idx = shown.map(function (p) { return p.id; }).indexOf(id);
      M.openLightbox(shown, idx < 0 ? 0 : idx, 'photo'); return;
    }
    var gr = t.closest('[data-graphic]');
    if (gr) { M.openLightbox(D.graphics || [], Number(gr.getAttribute('data-graphic')), 'graphic'); return; }
    var wb = t.closest('[data-w]');
    if (wb) { var wid = wb.closest('.os-win').getAttribute('data-win'); winCmd(wid, wb.getAttribute('data-w')); return; }
  }
  function openAppById(id, prefer) {
    var a = appById(id); if (!a) return;
    if (id === 'portfolio' && !prefer) { /* open portfolio folder window */ }
    openWindow(a.id);
  }

  /* ---------- windows ---------- */
  function openWindow(appId, opts) {
    opts = opts || {};
    var root = M.qs('#os'); if (!root) return;
    var app = appById(appId); if (!app) return;
    if (OS.wins[appId] && !opts.force) {
      var ex = OS.wins[appId].el;
      if (ex.classList.contains('is-min')) { ex.classList.remove('is-min'); popWin(ex); }
      focusWin(appId); return;
    }
    var layer = M.qs('#os-windows', root), scr = M.qs('#os-screen', root);
    var sw = scr.clientWidth, sh = scr.clientHeight;
    var small = sw < 560;
    var W = Math.min(sw - 16, app.kind === 'photography' || app.kind === 'portfolio' || app.kind === 'projects' ? 620 : 480);
    var H = Math.min(sh - 70, app.kind === 'resume' || app.kind === 'ailab' || app.kind === 'about' ? 470 : 380);
    var step = OS.count++;
    var left = Math.max(8, Math.min(sw - W - 8, 92 + (step * 26) % 150));
    if (M.lang === 'fa') left = Math.max(8, Math.min(sw - W - 8, sw - W - left));
    var top = Math.max(8, Math.min(sh - H - 56, 14 + (step * 24) % 90));
    var win = document.createElement('section');
    win.className = 'os-win';
    win.setAttribute('data-win', appId);
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', L(app.name));
    win.style.cssText = 'left:' + left + 'px;top:' + top + 'px;width:' + W + 'px;height:' + H + 'px;';
    win.innerHTML =
      '<header class="os-win-bar">' +
        '<button type="button" class="os-win-btn" data-w="close" aria-label="' + esc(ui('closeWindow')) + '">✕</button>' +
        '<div class="os-win-title">' + esc(L(app.name)) + '</div>' +
        '<button type="button" class="os-win-btn" data-w="min" aria-label="' + esc(ui('minimize')) + '">▁</button>' +
        '<button type="button" class="os-win-btn" data-w="max" aria-label="' + esc(ui('maximize')) + '">□</button>' +
      '</header>' +
      '<div class="os-win-body" data-appbody="' + esc(app.id) + '">' + M.renderApp(app.kind) + '</div>' +
      '<span class="os-resize" aria-hidden="true"></span>';
    layer.appendChild(win);
    OS.wins[appId] = { el: win, app: app };
    if (small || opts.max) win.classList.add('is-max');
    bindWin(win);
    popWin(win);
    focusWin(appId);
    var ic = M.qs('[data-os-icon="' + appId + '"]', root); if (ic) ic.classList.add('is-open');
    M.sfx.play('open');
    return win;
  }
  M.openWindow = openWindow;
  function openProjectWin(id) {
    var p = (D.projects || []).filter(function (x) { return x.id === id; })[0];
    if (!p || p.draft) return;
    var key = 'project:' + id;
    if (OS.wins[key]) { focusWin(key); return; }
    var root = M.qs('#os'), layer = M.qs('#os-windows', root), scr = M.qs('#os-screen', root);
    var W = Math.min(scr.clientWidth - 16, 560), H = Math.min(scr.clientHeight - 70, 500);
    var win = document.createElement('section');
    win.className = 'os-win'; win.setAttribute('data-win', key); win.setAttribute('role', 'dialog'); win.setAttribute('aria-label', L(p.title));
    win.style.cssText = 'left:' + Math.max(8, Math.round((scr.clientWidth - W) / 2)) + 'px;top:26px;width:' + W + 'px;height:' + H + 'px;';
    win.innerHTML =
      '<header class="os-win-bar">' +
        '<button type="button" class="os-win-btn" data-w="close" aria-label="' + esc(ui('closeWindow')) + '">✕</button>' +
        '<div class="os-win-title">' + esc(L(p.title)) + ' — ' + esc(ui('project')) + '</div>' +
        '<button type="button" class="os-win-btn" data-w="min" aria-label="' + esc(ui('minimize')) + '">▁</button>' +
        '<button type="button" class="os-win-btn" data-w="max" aria-label="' + esc(ui('maximize')) + '">□</button>' +
      '</header>' +
      '<div class="os-win-body">' + M.projectDetailHTML(p) + '</div>' +
      '<span class="os-resize" aria-hidden="true"></span>';
    layer.appendChild(win);
    OS.wins[key] = { el: win, app: { name: p.title } };
    if (scr.clientWidth < 560) win.classList.add('is-max');
    bindWin(win); popWin(win); focusWin(key); M.sfx.play('open');
  }
  function focusWin(id) {
    var w = OS.wins[id]; if (!w) return;
    OS.z += 1; w.el.style.zIndex = String(OS.z);
    M.qsa('.os-win', document).forEach(function (n) { n.classList.toggle('is-focus', n === w.el); });
  }
  function popWin(el) { el.classList.remove('is-opening'); void el.offsetWidth; el.classList.add('is-opening'); }
  function focusTop() {
    var best = null, bz = -1;
    M.qsa('.os-win', document).forEach(function (n) {
      if (n.classList.contains('is-min') || n.classList.contains('is-closing')) return;
      var z = parseInt(n.style.zIndex || '0', 10);
      if (z >= bz) { bz = z; best = n; }
    });
    M.qsa('.os-win', document).forEach(function (n) { n.classList.remove('is-focus'); });
    if (best) best.classList.add('is-focus');
  }
  function toggleMax(win, id) {
    win.classList.toggle('is-max');
    popWin(win);
    if (id) focusWin(id);
  }
  function winCmd(id, cmd) {
    var w = OS.wins[id]; if (!w) return;
    var el = w.el;
    M.sfx.play(cmd === 'close' ? 'close' : 'click');
    if (cmd === 'close') {
      var iconId = id.indexOf('project:') === 0 ? null : id;
      delete OS.wins[id];
      el.classList.add('is-closing');
      setTimeout(function () { if (el.parentNode) el.remove(); }, M.prefersReduced() ? 0 : 150);
      var ic = iconId ? M.qs('[data-os-icon="' + iconId + '"]') : null; if (ic) ic.classList.remove('is-open');
      focusTop();
      return;
    }
    if (cmd === 'min') {
      if (el.classList.contains('is-min')) { el.classList.remove('is-min'); popWin(el); focusWin(id); }
      else {
        el.classList.add('is-minimizing');
        setTimeout(function () { el.classList.remove('is-minimizing'); el.classList.add('is-min'); focusTop(); }, M.prefersReduced() ? 0 : 160);
      }
    }
    if (cmd === 'max') toggleMax(el, id);
  }
  function bindWin(win) {
    var body = M.qs('.os-win-body', win);
    var bar = M.qs('.os-win-bar', win);
    var handle = M.qs('.os-resize', win);
    var id = win.getAttribute('data-win');
    if (bar && !bar._bound) {
      bar._bound = true;
      bar.addEventListener('dblclick', function (e) {
        if (e.target.closest('button')) return;
        toggleMax(win, id);
      });
      bar.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        if (win.classList.contains('is-max')) return;
        var scr = M.qs('#os-screen');
        var r = win.getBoundingClientRect(), sr = scr.getBoundingClientRect();
        var ox = e.clientX - r.left, oy = e.clientY - r.top;
        bar.setPointerCapture(e.pointerId);
        function mv(ev) {
          var nl = Math.max(0, Math.min(sr.width - r.width, ev.clientX - sr.left - ox));
          var nt = Math.max(0, Math.min(sr.height - 28, ev.clientY - sr.top - oy));
          win.style.left = nl + 'px'; win.style.top = nt + 'px';
        }
        function up(ev) { bar.releasePointerCapture(ev.pointerId); bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); }
        bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
      });
    }
    if (handle && !handle._bound) {
      handle._bound = true;
      handle.addEventListener('pointerdown', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (win.classList.contains('is-max')) return;
        var scr = M.qs('#os-screen').getBoundingClientRect(), r = win.getBoundingClientRect();
        var sx = e.clientX, sy = e.clientY, sw = r.width, sh = r.height;
        handle.setPointerCapture(e.pointerId);
        function mv(ev) {
          win.style.width = Math.max(270, Math.min(scr.width - r.left, sw + ev.clientX - sx)) + 'px';
          win.style.height = Math.max(170, Math.min(scr.height - r.top, sh + ev.clientY - sy)) + 'px';
        }
        function up(ev) { handle.releasePointerCapture(ev.pointerId); handle.removeEventListener('pointermove', mv); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); }
        handle.addEventListener('pointermove', mv); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
      });
    }
  }
  function updateClock() {
    var c = M.qs('#os-clock'); if (!c) return;
    function tick() { var d = new Date(); c.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
    tick(); clearInterval(OS.clockTimer); OS.clockTimer = setInterval(tick, 20000);
  }
  M.updateClock = updateClock;

  /* ---------- keyboard for OS ---------- */
  document.addEventListener('keydown', function (e) {
    var root = M.qs('#os'); if (!root || !root.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      if (M.qs('#lightbox').classList.contains('is-open')) return;
      if (M.qs('#miso-modal .modal-root')) return;
      if (M.qs('#drawer').classList.contains('is-open')) return;
      var pop = M.qs('#miso-pop'); if (pop && pop.firstChild) { pop.innerHTML = ''; return; }
      var start = M.qs('#os-start'); if (start && start.classList.contains('is-open')) { start.classList.remove('is-open'); return; }
      var boot = M.qs('#os-boot'); if (boot && !boot.classList.contains('is-hidden')) return;
      closeOS();
    }
  });

  /* ---------- routing & init ---------- */
  M.route = function () {
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (!h) return;
    var parts = h.split('/');
    if (parts[0] === 'os') { M.openOS(parts[1] || ''); }
    else if (parts[0] === 'gallery') { M.openOS('photography'); }
    else if (parts[0] === 'work') { M.openWork(); }
    else if (parts[0] === 'about') { M.openAbout(); }
    else if (parts[0] === 'hello') { M.openContact(); }
  };
  window.addEventListener('hashchange', function () { if (document.readyState !== 'loading') M.route(); });

  M.appsInit = function () {
    if (M._inited) return; M._inited = true;
    M.onLangChangeApps = function () {
      OS.built = false; OS.booted = false; OS.wins = {}; OS.count = 0;
      var root = M.qs('#os'); if (root) { root.classList.remove('is-open'); root.innerHTML = ''; }
      var pop = M.qs('#miso-pop'); if (pop) pop.innerHTML = '';
      var lb = M.qs('#lightbox'); if (lb) lb.classList.remove('is-open');
      document.body.classList.remove('miso-lock');
    };
    M.route();
  };
  if (M.data && document.readyState !== 'loading') { setTimeout(function () { M.appsInit(); }, 0); }
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { M.appsInit(); }, 0); });
})();
