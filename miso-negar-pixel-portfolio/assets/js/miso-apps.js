/* Miso — room actions, lightbox, library, contact, drawer, sound panel */
(function () {
  'use strict';
  var M = window.Miso; if (!M) return;
  var D = M.data;
  var esc = M.esc, L = M.L, ui = M.ui;

  /* ================= lightbox ================= */
  var LB = { items: [], i: 0, prevFocus: null, kind: 'photo' };
  M.openLightbox = function (items, index, kind) {
    if (!items || !items.length) return;
    LB.items = items; LB.i = Math.max(0, Math.min(items.length - 1, index || 0)); LB.kind = kind || 'photo';
    LB.prevFocus = document.activeElement;
    var box = M.qs('#lightbox'); if (!box) return;
    box.classList.add('is-open');
    document.body.classList.add('miso-lock');
    renderLB();
    M.sfx.play('open');
    var closeBtn = M.qs('.lightbox-close', box); if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 30);
  };
  function renderLB() {
    var box = M.qs('#lightbox'); if (!box) return;
    var it = LB.items[LB.i];
    var img = it.image || it.thumb || '';
    var cat = it.cat ? (M.CATS[it.cat] ? L(M.CATS[it.cat]) : it.cat) : (it.category ? L(it.category) : '');
    var meta = [cat, it.year || '', it.client || '', it.place ? L(it.place) : ''].filter(Boolean).map(esc).join(' · ');
    var link = it.link ? '<a class="btn btn--sm" href="' + esc(it.link) + '" target="_blank" rel="noopener">' + esc(ui('visit')) + ' ↗</a>' : '';
    var desc = it.desc ? '<p>' + esc(L(it.desc)) + '</p>' : '';
    box.innerHTML =
      '<div class="lightbox-inner">' +
        '<div class="lightbox-top"><span class="pixel">MISO ▸ ' + esc(LB.kind === 'graphic' ? 'GRAPHIC' : 'N GALLERY') + ' · ' + (LB.i + 1) + ' / ' + LB.items.length + '</span>' +
          '<button type="button" class="btn btn--sm lightbox-close" data-lb="close">✕ ' + esc(ui('close')) + '</button></div>' +
        '<div class="lightbox-stage">' +
          '<button type="button" class="lightbox-nav" data-lb="prev" aria-label="' + esc(ui('previous')) + '">◀</button>' +
          '<img id="lb-img" src="' + esc(M.url(img)) + '" alt="' + esc(L(it.title)) + '">' +
          '<button type="button" class="lightbox-nav" data-lb="next" aria-label="' + esc(ui('next')) + '">▶</button>' +
        '</div>' +
        '<div class="lightbox-cap"><div><h3>' + esc(L(it.title)) + '</h3><p>' + meta + '</p>' + desc + '</div>' +
          '<div class="row">' + link + '<button type="button" class="btn btn--sm" data-lb="full">⛶ ' + esc(ui('fullscreen')) + '</button></div></div>' +
      '</div>';
  }
  function stepLB(d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; renderLB(); M.sfx.play('menu'); }
  function closeLB() {
    var box = M.qs('#lightbox'); if (!box) return;
    box.classList.remove('is-open'); box.innerHTML = '';
    document.body.classList.remove('miso-lock');
    if (LB.prevFocus && LB.prevFocus.focus) { try { LB.prevFocus.focus(); } catch (e) {} }
    M.sfx.play('close');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    var a = b.getAttribute('data-lb');
    if (a === 'close') closeLB();
    if (a === 'prev') stepLB(-1);
    if (a === 'next') stepLB(1);
    if (a === 'full') {
      var st = M.qs('.lightbox-stage');
      if (!document.fullscreenElement) { if (st && st.requestFullscreen) st.requestFullscreen(); }
      else if (document.exitFullscreen) document.exitFullscreen();
    }
  });
  document.addEventListener('keydown', function (e) {
    var box = M.qs('#lightbox'); if (!box || !box.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLB(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepLB(M.lang === 'fa' ? 1 : -1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepLB(M.lang === 'fa' ? -1 : 1); }
  });

  /* ================= shared html builders ================= */
  function listPanels(arr) {
    return (arr || []).map(function (x) {
      return '<div class="list-panel"><h3>' + esc(L(x.title)) + '</h3>' +
        (x.meta ? '<span class="meta">' + esc(L(x.meta)) + '</span>' : '') +
        (x.text ? '<p>' + esc(L(x.text)) + '</p>' : '') + '</div>';
    }).join('');
  }
  function certCards(certs) {
    return '<div class="cert-grid">' + (certs || []).map(function (c) {
      return '<div class="cert"><span class="pixel">✦ ' + esc(c.issuer || 'Claude Academy') + '</span>' +
        '<h3>' + esc(L(c.title)) + '</h3>' +
        '<small>' + esc(ui('credentialId')) + '</small><code>' + esc(c.id) + '</code>' +
        '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(ui('verify')) + ' ↗</a></div>';
    }).join('') + '</div>';
  }
  function valuesHTML() {
    return '<div class="grid-cards">' + (D.settings.values || []).map(function (v, i) {
      return '<div class="card"><span class="card-num">0' + (i + 1) + '</span><h3>' + esc(L(v.title)) + '</h3><p>' + esc(L(v.text)) + '</p></div>';
    }).join('') + '</div>';
  }
  function processHTML() {
    return '<div class="grid-cards">' + (D.settings.process || []).map(function (v, i) {
      return '<div class="card"><span class="card-num">0' + (i + 1) + '</span><h3>' + esc(L(v.title)) + '</h3><p>' + esc(L(v.text)) + '</p></div>';
    }).join('') + '</div>';
  }
  function translationHTML() {
    var t = D.translation || {};
    return '<div class="list-panel"><h3>' + esc(L(t.title)) + '</h3><p>' + esc(L(t.text)) + '</p><ul class="bullets">' +
      (t.items || []).map(function (x) { return '<li>' + esc(L(x)) + '</li>'; }).join('') +
      '</ul><p class="muted" style="margin-top:8px;font-size:12px">' + esc(L(t.note)) + '</p></div>';
  }
  function contactHTML() {
    var s = D.settings, c = D.contact || {};
    var items = [
      { k: ui('email'), v: s.email, href: 'mailto:' + s.email },
      { k: ui('phone'), v: s.phone, href: 'tel:' + s.phone },
      { k: ui('website'), v: s.website.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: s.website },
      { k: ui('github'), v: s.github.replace(/^https?:\/\//, ''), href: s.github },
      { k: ui('galleryLink'), v: 'negarportfolio.ir/gallery', href: s.galleryUrl }
    ];
    return '<h2>' + esc(L(c.heading)) + '</h2><p class="lead">' + esc(L(c.text)) + '</p>' +
      '<div class="contact-grid">' + items.map(function (it) {
        return '<a class="contact-card" href="' + esc(it.href) + '"' + (/^https?:/.test(it.href) ? ' target="_blank" rel="noopener"' : '') + '><strong>' + esc(it.k) + '</strong><span>' + esc(it.v) + '</span></a>';
      }).join('') + '</div>';
  }
  M.contactHTML = contactHTML;
  M.certCards = certCards;

  /* ================= library modal ================= */
  var LIB_TABS = ['education', 'experience', 'certificates', 'tools', 'roadmap'];
  M.openLibrary = function (tab) {
    if (LIB_TABS.indexOf(tab) < 0) tab = 'education';
    function tabLabel(k) {
      return { education: ui('education'), experience: ui('experience'), certificates: ui('certificates'), tools: ui('tools'), roadmap: ui('roadmapTab') }[k];
    }
    function bodyFor(k) {
      var lib = D.library || {};
      if (k === 'education') return listPanels(lib.education);
      if (k === 'experience') return listPanels(lib.experience);
      if (k === 'certificates') return '<p class="muted" style="font-size:12.5px">' + esc(ui('issuer')) + ': Claude Academy · Anthropic — 6 ' + (M.lang === 'fa' ? 'مدرک تأییدشده' : 'verified credentials') + '</p>' + certCards(lib.certificates) + '<hr class="divider">' + translationHTML();
      if (k === 'tools') return '<div class="two-col"><div><h3>' + esc(ui('tools')) + '</h3><div class="row">' + (lib.designTools || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></div>' +
        '<div><h3>' + esc(ui('stack')) + '</h3><div class="row">' + (lib.devStack || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></div></div>' +
        '<hr class="divider"><h3>' + esc(ui('interests')) + '</h3><ul class="bullets">' + (lib.interests || []).map(function (t) { return '<li>' + esc(L(t)) + '</li>'; }).join('') + '</ul>';
      var rm = (lib.roadmap || []).map(function (x) { return '<div class="list-panel"><h3>' + esc(L(x.title)) + '</h3><p>' + esc(L(x.text)) + '</p></div>'; }).join('');
      return '<h3>' + esc(ui('roadmap')) + '</h3>' + rm + '<hr class="divider">' + translationHTML();
    }
    var modal = M.modal({
      title: ui('libTitle') + ' — ' + M.L(D.settings.owner),
      size: 'md',
      body: '<div class="lib-tabs" role="tablist">' + LIB_TABS.map(function (k) {
          return '<button type="button" role="tab" class="lib-tab' + (k === tab ? ' is-on' : '') + '" data-lib-tab="' + k + '" aria-selected="' + (k === tab) + '">' + esc(tabLabel(k)) + '</button>';
        }).join('') + '</div><div id="lib-body">' + bodyFor(tab) + '</div>',
      mount: function (wrap, api) {
        wrap.addEventListener('click', function (e) {
          var t = e.target.closest('[data-lib-tab]'); if (!t) return;
          var k = t.getAttribute('data-lib-tab');
          M.qsa('.lib-tab', wrap).forEach(function (b) { var on = b === t; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', String(on)); });
          M.qs('#lib-body', wrap).innerHTML = bodyFor(k);
          M.sfx.play('menu');
        });
      }
    });
    return modal;
  };

  /* ================= contact modal ================= */
  M.openContact = function () {
    return M.modal({ title: ui('hello') + ' — ' + ui('contactMe'), size: 'md', body: contactHTML() });
  };

  /* ================= work / about modals (dock) ================= */
  M.openWork = function () {
    var body = '<p class="lead">' + esc(L(D.settings.intro)) + '</p>' +
      '<p class="panel-label">' + esc(M.lang === 'fa' ? 'پروژه‌ها و مطالعات موردی' : 'Projects & case studies') + '</p>' +
      '<div class="project-grid" style="margin:8px 0 14px">' + M.publicProjects().map(M.projectCard).join('') + '</div>' +
      '<div class="row"><button type="button" class="btn btn--accent" data-act="open-gallery">📷 ' + esc(ui('gallery')) + '</button>' +
      '<a class="btn" href="' + esc(D.settings.galleryUrl) + '" target="_blank" rel="noopener">N GALLERY ↗</a>' +
      '<button type="button" class="btn" data-act="open-os">🖥 ' + esc(ui('portfolio')) + '</button></div>';
    return M.modal({
      title: ui('work') + ' — ' + L(D.settings.owner), size: 'wide', body: body,
      mount: function (wrap) {
        wrap.addEventListener('click', function (e) {
          var p = e.target.closest('[data-project]'); if (p) { M.openProjectModal(p.getAttribute('data-project')); return; }
          var a = e.target.closest('[data-act]'); if (!a) return;
          var act = a.getAttribute('data-act');
          if (act === 'open-gallery') { M.openGalleryModal(); }
          if (act === 'open-os') { M.closeModal(); M.openOS(); }
        });
      }
    });
  };
  M.openAbout = function () {
    var s = D.settings;
    var body = '<h2>' + esc(L(s.owner)) + '</h2><p class="lead">' + esc(L(s.intro)) + '</p><p>' + esc(L(s.bio)) + '</p>' +
      '<p class="panel-label">' + esc(M.lang === 'fa' ? 'چطور کار می‌کنم' : 'How I work') + '</p>' + valuesHTML() +
      '<hr class="divider"><h3>' + esc(M.lang === 'fa' ? 'فرایند پروژه' : 'Process') + '</h3>' + processHTML() +
      '<hr class="divider">' + translationHTML() +
      '<div class="row" style="margin-top:12px"><button type="button" class="btn btn--accent" data-act="about-contact">' + esc(ui('contactMe')) + '</button>' +
      '<button type="button" class="btn" data-act="about-gallery">' + esc(ui('gallery')) + '</button></div>';
    return M.modal({
      title: ui('about') + ' — ' + L(s.owner), size: 'wide', body: body,
      mount: function (wrap) {
        wrap.addEventListener('click', function (e) {
          var a = e.target.closest('[data-act]'); if (!a) return;
          if (a.getAttribute('data-act') === 'about-contact') { M.closeModal(); M.openContact(); }
          if (a.getAttribute('data-act') === 'about-gallery') { M.openGalleryModal(); }
        });
      }
    });
  };
  M.openGalleryModal = function () {
    var api = M.modal({
      title: ui('gallery') + ' — N GALLERY', size: 'wide',
      body: '<p class="lead">' + esc(M.lang === 'fa' ? 'گزیده‌ای از عکاسی نگار زاهد؛ پرتره، نور غروب، مطالعه پارچه و تصویرهای مفهومی.' : 'A selection of photographs by Negar Zahed — portraits, dusk light, fabric studies and conceptual images.') + '</p>' +
        '<div class="filter-bar" id="gal-filters"></div><div class="photo-grid" id="gal-grid"></div>',
      mount: function (wrap) {
        var list = M.photos(), cat = 'all';
        function paint() {
          var cats = ['all']; list.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
          M.qs('#gal-filters', wrap).innerHTML = cats.map(function (c) {
            return '<button type="button" class="chip' + (c === cat ? ' is-on' : '') + '" data-cat="' + esc(c) + '">' + esc(c === 'all' ? ui('all') : L(M.CATS[c] || { en: c, fa: c })) + '</button>';
          }).join('');
          var shown = list.filter(function (p) { return cat === 'all' || p.cat === cat; });
          M.qs('#gal-grid', wrap).innerHTML = shown.map(function (p, i) {
            return '<button type="button" class="photo-btn" data-shot="' + list.indexOf(p) + '"><img src="' + esc(M.url(p.thumb || p.image)) + '" alt="' + esc(L(p.title)) + '" loading="lazy"><span>' + esc(L(p.title)) + '</span><small>' + esc(L(M.CATS[p.cat] || { en: p.cat, fa: p.cat })) + ' · ' + esc(p.year) + '</small></button>';
          }).join('');
        }
        paint();
        wrap.addEventListener('click', function (e) {
          var c = e.target.closest('[data-cat]'); if (c) { cat = c.getAttribute('data-cat'); M.sfx.play('menu'); paint(); return; }
          var s = e.target.closest('[data-shot]'); if (s) {
            var idx = Number(s.getAttribute('data-shot'));
            var shown = list.filter(function (p, i) { return cat === 'all' || p.cat === cat; });
            M.openLightbox(shown, shown.indexOf(list[idx]), 'photo');
          }
        });
      }
    });
    return api;
  };

  /* ================= small room modals ================= */
  M.openLamp = function () {
    M.modal({
      title: ui('lamp'), size: 'sm',
      body: '<p class="lead">' + esc(ui('timeOfDay')) + '</p>' +
        '<div class="row" style="margin-bottom:12px">' +
          '<button type="button" class="chip' + (M.phase === 'day' ? ' is-on' : '') + '" data-phase-btn="day">☀ ' + esc(ui('day')) + '</button>' +
          '<button type="button" class="chip' + (M.phase === 'sunset' ? ' is-on' : '') + '" data-phase-btn="sunset">🌇 ' + esc(ui('sunset')) + '</button>' +
          '<button type="button" class="chip' + (M.phase === 'night' ? ' is-on' : '') + '" data-phase-btn="night">🌙 ' + esc(ui('night')) + '</button>' +
        '</div>' +
        '<div class="row"><button type="button" class="btn" data-act="lamp-toggle">' + esc(ui(M.lampOn ? 'lampOn' : 'lampOff')) + '</button></div>' +
        '<p class="muted" style="font-size:12px;margin-top:10px">' + esc(M.lang === 'fa' ? 'نور چراغ و زمان روز روی دیوارها و وسایل اثر می‌گذارد.' : 'Lamp light and time of day change the light on the walls and furniture.') + '</p>',
      mount: function (wrap) {
        wrap.addEventListener('click', function (e) {
          var p = e.target.closest('[data-phase-btn]'); if (p) { M.applyPhase(p.getAttribute('data-phase-btn')); return; }
          var t = e.target.closest('[data-act="lamp-toggle"]'); if (t) { M.applyLamp(!M.lampOn); }
        });
      },
      onClose: function () { M.applyLamp(M.lampOn); }
    });
  };
  M.openWindowCtl = function () {
    M.modal({
      title: ui('curtains') + ' & ' + ui('weather'), size: 'sm',
      body: '<p class="lead">' + esc(ui('weather')) + '</p>' +
        '<div class="row" style="margin-bottom:12px">' +
          '<button type="button" class="chip' + (M.weather === 'clear' ? ' is-on' : '') + '" data-weather-btn="clear">☀ ' + esc(ui('clear')) + '</button>' +
          '<button type="button" class="chip' + (M.weather === 'rain' ? ' is-on' : '') + '" data-weather-btn="rain">☂ ' + esc(ui('rain')) + '</button>' +
          '<button type="button" class="chip' + (M.weather === 'snow' ? ' is-on' : '') + '" data-weather-btn="snow">❄ ' + esc(ui('snow')) + '</button>' +
        '</div>' +
        '<div class="row"><button type="button" class="btn" data-act="curtain-toggle">' + esc(ui(M.roomState.curtains ? 'openCurtains' : 'closeCurtains')) + '</button></div>',
      mount: function (wrap) {
        wrap.addEventListener('click', function (e) {
          var w = e.target.closest('[data-weather-btn]'); if (w) { M.applyWeather(w.getAttribute('data-weather-btn')); return; }
          var c = e.target.closest('[data-act="curtain-toggle"]'); if (c) { M.applyCurtains(!M.roomState.curtains); }
        });
      },
      onClose: function () { M.applyCurtains(M.roomState.curtains); }
    });
  };
  M.openMoodboard = function () {
    var lib = D.library || {};
    M.modal({
      title: ui('about') + ' — ' + (M.lang === 'fa' ? 'تخته ایده' : 'Mood board'), size: 'md',
      body: '<p class="lead">' + esc(L(D.settings.intro)) + '</p>' + valuesHTML() +
        '<hr class="divider"><h3>' + esc(ui('process')) + '</h3>' + processHTML() +
        '<hr class="divider"><h3>' + esc(ui('interests')) + '</h3><div class="row">' + (lib.interests || []).map(function (t) { return '<span class="tag">' + esc(L(t)) + '</span>'; }).join('') + '</div>',
      mount: function (wrap) {
        wrap.addEventListener('click', function (e) {
          var p = e.target.closest('[data-project]'); if (p) M.openProjectModal(p.getAttribute('data-project'));
        });
      }
    });
  };
  M.openCoffee = function () {
    var s = D.settings;
    M.modal({
      title: ui('coffee'), size: 'sm',
      body: '<p class="lead">' + esc(L(s.availability)) + '</p>' +
        '<p class="muted">' + esc(L(s.location)) + '</p>' +
        '<ul class="bullets"><li>' + esc(M.lang === 'fa' ? 'طراحی UI/UX و طراحی وب' : 'UI/UX & web design') + '</li>' +
        '<li>' + esc(M.lang === 'fa' ? 'ساخت فرانت‌اند و تجربه‌های تعاملی' : 'Front-end & interactive builds') + '</li>' +
        '<li>' + esc(M.lang === 'fa' ? 'همکاری فریلنس و پروژه‌های مشترک' : 'Freelance & collaborative projects') + '</li>' +
        '<li>' + esc(M.lang === 'fa' ? 'بورس تحصیلی طراحی تعامل در خارج' : 'Scholarship in Interaction Design abroad') + '</li></ul>' +
        '<div class="row" style="margin-top:12px"><a class="btn btn--accent" href="mailto:' + esc(s.email) + '">' + esc(ui('email')) + ' ↗</a>' +
        '<button type="button" class="btn" data-act="coffee-contact">' + esc(ui('hello')) + '</button></div>',
      mount: function (wrap) {
        wrap.addEventListener('click', function (e) {
          if (e.target.closest('[data-act="coffee-contact"]')) { M.closeModal(); M.openContact(); }
        });
      }
    });
  };
  M.openFrame = function () {
    var list = M.photos();
    var frames = ((D.room && D.room.frames) || []).map(function (id) { return list.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    M.openLightbox(frames.length ? frames : list.slice(0, 4), 0, 'photo');
  };

  /* ================= sound preferences popover ================= */
  M.openSoundPrefs = function () {
    var pop = M.qs('#miso-pop'); if (!pop) return;
    var s = M.sfx.cfg;
    if (pop.firstChild) { pop.innerHTML = ''; return; }
    var fxList = [['click', 'Click'], ['open', 'Open'], ['close', 'Close'], ['boot', 'Boot'], ['notify', 'Notify'], ['success', 'Success'], ['secret', 'Secret'], ['object', 'Objects'], ['menu', 'Menu']];
    var el = M.el('<div class="pop" style="top:62px;inset-inline-end:14px" role="dialog" aria-label="' + esc(ui('soundTitle')) + '">' +
      '<h3>♪ ' + esc(ui('soundTitle')) + '</h3>' +
      '<div class="row"><label><input type="checkbox" data-s="enabled"' + (s.enabled ? ' checked' : '') + '> ' + esc(M.lang === 'fa' ? 'صدا روشن' : 'Sound on') + '</label>' +
      '<label><input type="checkbox" data-s="music"' + (s.music ? ' checked' : '') + '> ' + esc(ui('music')) + '</label></div>' +
      '<div class="row"><label for="s-master">' + esc(ui('master')) + '</label><input id="s-master" type="range" min="0" max="1" step="0.05" value="' + s.master + '"></div>' +
      '<div class="row"><label for="s-music">' + esc(ui('music')) + '</label><input id="s-music" type="range" min="0" max="1" step="0.05" value="' + (s.musicVolume || 0.25) + '"></div>' +
      '<hr class="divider">' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 8px">' + fxList.map(function (f) {
        return '<label style="font-size:11px;font-weight:600"><input type="checkbox" data-fx="' + f[0] + '"' + ((s.fx[f[0]] || 0) > 0 ? ' checked' : '') + '> ' + f[1] + '</label>';
      }).join('') + '</div>' +
      '<div class="row" style="margin-top:8px"><button type="button" class="btn" data-s="close">' + esc(ui('close')) + '</button></div>' +
      '</div>');
    pop.appendChild(el);
    el.addEventListener('change', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-s') && t.type === 'checkbox') {
        if (t.getAttribute('data-s') === 'enabled') M.sfx.setEnabled(t.checked);
        if (t.getAttribute('data-s') === 'music') M.sfx.setMusic(t.checked);
      }
      if (t.hasAttribute('data-fx')) {
        var f = t.getAttribute('data-fx');
        M.sfx.setFx(f, t.checked ? 1 : 0);
        if (t.checked) M.sfx.play(f);
      }
    });
    el.addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 's-master') M.sfx.setMaster(t.value);
      if (t.id === 's-music') { M.sfx.cfg.musicVolume = Number(t.value); M.sfx.save(); }
    });
    el.addEventListener('click', function (e) {
      if (e.target.closest('[data-s="close"]')) { pop.innerHTML = ''; }
    });
  };

  /* ================= index drawer ================= */
  M.openIndex = function () {
    var drawer = M.qs('#drawer'); if (!drawer) return;
    var apps = D.apps || [];
    var objs = (D.room.objects || []).filter(function (o) { return o.enabled !== false; });
    var prev = document.activeElement;
    drawer.innerHTML =
      '<div class="modal-backdrop" data-dclose></div>' +
      '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="' + esc(ui('index')) + '">' +
        '<div class="drawer-head"><h2>☰ ' + esc(ui('index')) + '</h2><button type="button" class="win-btn win-btn--close" data-dclose aria-label="' + esc(ui('closeLabel')) + '">✕</button></div>' +
        '<div class="drawer-body">' +
          '<div><h3>' + esc(M.lang === 'fa' ? 'بخش‌ها' : 'Sections') + '</h3><div class="drawer-links">' +
            '<button type="button" class="btn" data-i="work">' + esc(ui('work')) + '</button>' +
            '<button type="button" class="btn" data-i="about">' + esc(ui('about')) + '</button>' +
            '<button type="button" class="btn" data-i="hello">' + esc(ui('hello')) + '</button>' +
            '<button type="button" class="btn" data-i="gallery">' + esc(ui('gallery')) + '</button>' +
          '</div></div>' +
          '<div><h3>' + esc(M.lang === 'fa' ? 'برنامه‌های میسو' : 'Miso OS apps') + '</h3><div class="drawer-links">' +
            apps.map(function (a) { return '<button type="button" class="btn" data-i="app" data-app="' + esc(a.id) + '">' + esc(L(a.name)) + '</button>'; }).join('') +
          '</div></div>' +
          '<div><h3>' + esc(M.lang === 'fa' ? 'اشیای اتاق' : 'Room objects') + '</h3><div class="drawer-links">' +
            objs.map(function (o) { return '<button type="button" class="btn" data-i="obj" data-act="' + esc(o.action) + '">' + esc(L(o.label)) + '</button>'; }).join('') +
          '</div></div>' +
          '<div><h3>' + esc(ui('contactMe')) + '</h3><div class="row"><a class="btn btn--sm" href="mailto:' + esc(D.settings.email) + '">' + esc(ui('email')) + '</a>' +
            '<a class="btn btn--sm" href="' + esc(D.settings.github) + '" target="_blank" rel="noopener">' + esc(ui('github')) + '</a>' +
            '<a class="btn btn--sm" href="' + esc(D.settings.website) + '" target="_blank" rel="noopener">' + esc(ui('website')) + '</a></div></div>' +
        '</div>' +
      '</aside>';
    drawer.classList.add('is-open');
    function close() {
      drawer.classList.remove('is-open'); drawer.innerHTML = '';
      document.removeEventListener('keydown', onKey);
      if (prev && prev.focus) { try { prev.focus(); } catch (e) {} }
      M.sfx.play('close');
    }
    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }
    document.addEventListener('keydown', onKey);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-dclose]')) { close(); return; }
      var b = e.target.closest('[data-i]'); if (!b) return;
      var kind = b.getAttribute('data-i');
      M.sfx.play('click');
      if (kind === 'obj') { M.closeIndex(); var a = b.getAttribute('data-act'); if (M.actions[a]) M.actions[a](); return; }
      close();
      if (kind === 'work') { M.openWork(); }
      if (kind === 'about') { M.openAbout(); }
      if (kind === 'hello') { M.openContact(); }
      if (kind === 'gallery') { M.openGalleryModal(); }
      if (kind === 'app') { M.openOS(b.getAttribute('data-app')); }
    });
    var f = M.qs('.win-btn--close', drawer); if (f) setTimeout(function () { f.focus(); }, 30);
  };
  M.closeIndex = function () { var d = M.qs('#drawer'); if (d) { var c = M.qs('[data-dclose]', d); if (c) c.click(); } };

  /* ================= new-project modal (from work modal) ================= */
  M.openProjectModal = function (id) {
    var p = (D.projects || []).filter(function (x) { return x.id === id; })[0];
    if (!p || p.draft) return;
    return M.modal({
      title: L(p.title) + ' — ' + ui('project'), size: 'md', body: M.projectDetailHTML(p),
      mount: function (wrap) {
        wrap.addEventListener('click', function (e) {
          var o = e.target.closest('[data-open-app]'); if (!o) return;
          M.closeModal(); M.openOS(o.getAttribute('data-open-app'));
        });
      }
    });
  };

  /* ================= room actions ================= */
  M.actions = {
    computer: function () { M.openOS(); },
    library: function () { M.openLibrary('education'); },
    moodboard: function () { M.openMoodboard(); },
    lamp: function () { M.openLamp(); },
    window: function () { M.openWindowCtl(); },
    frame: function () { M.openFrame(); },
    sofa: function () { M.openContact(); },
    contact: function () { M.openContact(); },
    coffee: function () { M.openCoffee(); },
    work: function () { M.openWork(); },
    about: function () { M.openAbout(); },
    hello: function () { M.openContact(); },
    plant: function () {
      M.roomState.plant++;
      M.sfx.play('success');
      M.toast(M.roomState.plant >= 5 ? ui('plant5') : ui('plant1'), 2200);
      var room = M.qs('#room');
      if (room && !M.prefersReduced()) {
        var hs = M.qs('[data-action="plant"]', room);
        if (hs) { hs.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08) translateY(-3px)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'steps(3,end)' }); }
      }
      if (M.roomState.plant === 5) M.secret(M.lang === 'fa' ? 'گیاه گل داد!' : 'The plant is blooming!');
    },
    cat: function () {
      M.roomState.cat++;
      if (M.roomState.cat >= 5 && !M.roomState.catSecret) {
        M.roomState.catSecret = true; M.secret(M.ui('cat5'));
        M.toast(ui('cat5'), 3600);
      } else {
        M.sfx.play('notify'); M.toast(M.ui('cat1'), 1800);
      }
      var room = M.qs('#room');
      if (room && !M.prefersReduced()) {
        var hs = M.qs('[data-action="cat"]', room);
        if (hs) hs.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }], { duration: 360, easing: 'steps(3,end)' });
      }
    },
    music: function () { M.toggleMusic(); }
  };

  /* ================= project detail html ================= */
  M.openSoundPrefs = M.openSoundPrefs;
})();
