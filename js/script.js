(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Tabs (with arrow-key support)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });

  // Image lightbox
  var box = document.getElementById('lightbox');
  var boxImg = box.querySelector('img');
  document.querySelectorAll('.zoom').forEach(function (btn) {
    btn.addEventListener('click', function () {
      boxImg.src = btn.dataset.src;
      boxImg.alt = btn.dataset.alt;
      box.showModal();
    });
  });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });

  // Price estimate (prices from the business model canvas)
  var input = document.getElementById('vehicles');
  var fmt = function (n) { return '₹' + n.toLocaleString('en-IN'); };
  function update() {
    var n = Math.max(1, Math.min(1000, parseInt(input.value, 10) || 1));
    var unit = n >= 10 ? 2000 : 2500;
    var devices = unit * n, install = 300 * n, annual = 300 * n;
    document.getElementById('unitPrice').textContent = fmt(unit);
    document.getElementById('rDevices').textContent = fmt(devices);
    document.getElementById('rInstall').textContent = fmt(install);
    document.getElementById('rTotal').textContent = fmt(devices + install);
    document.getElementById('rAnnual').textContent = fmt(annual);
  }
  input.addEventListener('input', update);
  update();
})();
