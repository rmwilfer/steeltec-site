/* STEELTEC – página de projetos: filtro por setor e visualizador de imagens */
(function () {
  var data = [], current = 'all', list = [], idx = 0, lastFocus = null;
  var tabs = document.getElementById('tabs'), cards = document.getElementById('cards'),
      desc = document.getElementById('sector-desc'), extras = document.getElementById('extras'), countEl = document.getElementById('count');
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbT = lb.querySelector('figcaption b'), lbS = lb.querySelector('figcaption span');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function award(it) { return /premiada/i.test(it.sub || ''); }

  function fromHash() {
    var m = location.hash.match(/setor-(\d+)/);
    current = m && data[+m[1]] ? m[1] : 'all';
  }

  function renderTabs() {
    var names = [['all', 'Todos']].concat(data.map(function (s, i) { return [String(i), s.name]; }));
    tabs.innerHTML = '';
    names.forEach(function (n) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = n[1];
      b.setAttribute('aria-selected', n[0] === current);
      b.addEventListener('click', function () {
        history.replaceState(null, '', n[0] === 'all' ? location.pathname : '#setor-' + n[0]);
        current = n[0]; renderTabs(); renderCards();
      });
      tabs.appendChild(b);
      if (n[0] === current && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
  }

  function renderCards() {
    list = []; var ex = [];
    data.forEach(function (s, i) {
      if (current === 'all' || current === String(i)) {
        s.items.forEach(function (it) { list.push(it); });
        s.extras.forEach(function (e) { ex.push(e); });
      }
    });
    if (current === 'all') list.sort(function (a, b) { return award(b) - award(a); });
    desc.textContent = current === 'all' ? 'Clique em uma obra para ampliar a foto.' : (data[+current].desc || '');
    extras.textContent = ex.length ? 'Também: ' + ex.join(' · ') + '.' : '';
    countEl.textContent = list.length + (list.length === 1 ? ' foto' : ' fotos');
    cards.innerHTML = '';
    list.forEach(function (it, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'card';
      b.style.animationDelay = Math.min(i * 0.04, 0.6) + 's';
      b.innerHTML = '<div class="ph"><img loading="lazy" src="img/t' + it.id + '.jpg" alt="' + esc(it.title) + '">' +
        (award(it) ? '<span class="badge">Obra premiada</span>' : '') +
        (it.illustrative ? '<span class="badge ill">Ilustrativa</span>' : '') + '</div>' +
        '<b>' + esc(it.title) + '</b>' + (it.sub ? '<span class="sub">' + esc(it.sub) + '</span>' : '');
      b.addEventListener('click', function () { open(i); });
      cards.appendChild(b);
    });
  }

  function show() {
    var it = list[idx];
    lbImg.src = 'img/p' + it.id + '.jpg'; lbImg.alt = it.title;
    lbT.textContent = it.title; lbS.textContent = it.sub || '';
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
    if (e.key === 'Tab') { // mantém o foco dentro do visualizador
      var f = lb.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('hashchange', function () { fromHash(); renderTabs(); renderCards(); });

  fetch('data/projects.json').then(function (r) { return r.json(); }).then(function (d) {
    data = d; fromHash(); renderTabs(); renderCards();
  }).catch(function () {
    cards.innerHTML = '<p>Não foi possível carregar os projetos. Para ver no computador, abra o site por um servidor local (veja o README).</p>';
  });
})();
