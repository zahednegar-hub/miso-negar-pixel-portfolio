/* MISO STUDIO — admin interactions (media library, live color preview, presets) */
(function () {
  'use strict';
  var wrap = document.querySelector('.miso-studio'); if (!wrap) return;

  /* ---------- media library picker ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.miso-media-btn'); if (!btn) return;
    e.preventDefault();
    if (!window.wp || !wp.media) return;
    var frame = wp.media({ title: 'Choose image', button: { text: 'Use this image' }, multiple: false });
    frame.on('select', function () {
      var att = frame.state().get('selection').first().toJSON();
      var url = (att.sizes && att.sizes.large ? att.sizes.large.url : att.url);
      var field = btn.closest('.ms-field') || btn.closest('td');
      if (!field) return;
      if (btn.hasAttribute('data-image-id-target')) {
        var idInput = field.querySelector('[data-image-id]');
        var urlInput = field.querySelector('input[name="image_url"]');
        var prev = field.querySelector('[data-image-preview]');
        if (idInput) idInput.value = att.id;
        if (urlInput) urlInput.value = url;
        if (prev) { prev.src = (att.sizes && att.sizes.medium ? att.sizes.medium.url : url); prev.hidden = false; }
      } else {
        var target = document.getElementById(btn.getAttribute('data-target'));
        if (target) target.value = url;
        var img = field.querySelector('.ms-preview-img img');
        if (img) { img.src = url; img.hidden = false; }
      }
    });
    frame.open();
  });

  /* ---------- Color Studio live preview ---------- */
  var form = wrap.querySelector('[data-color-form]');
  if (form) {
    var preview = wrap.querySelector('[data-live-preview]');
    var inputs = form.querySelectorAll('input[type="color"][data-color-key]');

    function applyPreview(colors) {
      if (!preview) return;
      Object.keys(colors).forEach(function (key) {
        var el = preview.querySelector('[data-lp="' + key + '"]');
        if (!el) return;
        if (el.classList.contains('ms-lp-text') || el.parentElement && el.parentElement.classList.contains('ms-lp-foot')) el.style.color = colors[key];
        else el.style.background = colors[key];
      });
      // page tint around the preview follows --bg
      if (colors.bg) preview.style.background = colors.bg;
    }
    function currentColors() {
      var out = {};
      inputs.forEach(function (inp) { out[inp.getAttribute('data-color-key')] = inp.value; });
      return out;
    }
    function sync() {
      var colors = currentColors();
      inputs.forEach(function (inp) {
        var key = inp.getAttribute('data-color-key');
        var code = form.querySelector('[data-hex-for="' + key + '"]');
        if (code) code.textContent = inp.value;
        var mirror = document.querySelector('[data-preset-mirror="' + key + '"]');
        if (mirror) mirror.value = inp.value;
      });
      applyPreview(colors);
    }
    inputs.forEach(function (inp) { inp.addEventListener('input', sync); inp.addEventListener('change', sync); });
    sync();

    // preset buttons: apply to the inputs and preview, then user can save
    wrap.querySelectorAll('.ms-preset[data-preset-colors]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var colors;
        try { colors = JSON.parse(btn.getAttribute('data-preset-colors')); } catch (err) { return; }
        inputs.forEach(function (inp) {
          var key = inp.getAttribute('data-color-key');
          if (colors[key]) { inp.value = colors[key]; }
        });
        sync();
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  /* ---------- work form: default kind hint when editing ---------- */
  var kindSel = wrap.querySelector('[data-kind-select]');
  if (kindSel) {
    kindSel.addEventListener('change', function () {
      var formEl = kindSel.closest('form');
      var photoOnly = kindSel.value === 'photo';
      formEl.querySelectorAll('.ms-photo-only').forEach(function (n) { n.style.display = photoOnly ? '' : 'none'; });
    });
  }
})();
