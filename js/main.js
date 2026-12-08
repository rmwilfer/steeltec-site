(function () {
  // menu mobile
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

  // projetos
  var data = [], current = 'all', list = [], idx = 0;
  var tabs = document.getElementById('tabs'), cards = document.getElementById('cards'),
      desc = document.getElementById('sector-desc'), extras = document.getElementById('extras');
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
  var lastFocus = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderTabs() {
    var names = [['all', 'Todos']].concat(data.map(function (s, i) { return [String(i), s.name]; }));
    tabs.innerHTML = '';
    names.forEach(function (n) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.k = n[0]; b.textContent = n[1];
      b.setAttribute('aria-selected', n[0] === current);
      b.addEventListener('click', function () { current = n[0]; renderTabs(); renderCards(); });
      tabs.appendChild(b);
    });
  }

  function renderCards() {
    list = [];
    var ex = [];
    data.forEach(function (s, i) {
      if (current === 'all' || current === String(i)) {
        s.items.forEach(function (it) { list.push(it); });
        s.extras.forEach(function (e) { ex.push(e); });
      }
    });
    if (current === 'all') list.sort(function (a, b) { return (/premiada/i.test(b.sub || '') ? 1 : 0) - (/premiada/i.test(a.sub || '') ? 1 : 0); });
    desc.textContent = current === 'all' ? '' : (data[+current].desc || '');
    extras.textContent = ex.length ? 'Também: ' + ex.join(' · ') + '.' : '';
    cards.innerHTML = '';
    list.forEach(function (it, i) {
      var award = /premiada/i.test(it.sub || '');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'card' + (award ? ' award' : '');
      b.innerHTML = '<div class="ph"><img loading="lazy" src="img/t' + it.id + '.jpg" alt="' + esc(it.title) + '">' +
        (award ? '<span class="badge">Obra premiada</span>' : '') +
        (it.illustrative ? '<span class="badge ill">Ilustrativa</span>' : '') + '</div>' +
        '<b>' + esc(it.title) + '</b>' + (it.sub ? '<span>' + esc(it.sub) + '</span>' : '');
      b.addEventListener('click', function () { open(i); });
      cards.appendChild(b);
    });
  }

  function show() {
    var it = list[idx];
    lbImg.src = 'img/p' + it.id + '.jpg'; lbImg.alt = it.title;
    lbCap.textContent = it.title + (it.sub ? ' · ' + it.sub : '');
  }
  function open(i) { idx = i; lastFocus = document.activeElement; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb-x').focus(); }
  function close() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  function step(d) { idx = (idx + d + list.length) % list.length; show(); }
  lb.querySelector('.lb-x').addEventListener('click', close);
  lb.querySelector('.prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  fetch('data/projects.json').then(function (r) { return r.json(); }).then(function (d) {
    data = d; renderTabs(); renderCards();
  }).catch(function () {
    cards.innerHTML = '<p>Não foi possível carregar os projetos. Abra o site por um servidor (veja o README).</p>';
  });
})();
