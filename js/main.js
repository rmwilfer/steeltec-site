/* STEELTEC – comportamento comum a todas as páginas */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var top = document.getElementById('top');

  // cabeçalho: transparente sobre a foto, sólido ao rolar; some ao descer e volta ao subir
  var lastY = 0, keepTop = !!document.querySelector('.filter-bar'); // na página de projetos o cabeçalho fica sempre visível
  function onScroll() {
    var y = window.scrollY;
    top.classList.toggle('solid', y > 40);
    top.classList.toggle('hide', !keepTop && y > 600 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // menu (celular)
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.querySelector('b').textContent = open ? 'Fechar' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });

  // entrada ao rolar
  var els = document.querySelectorAll('.reveal, .reveal-group, .timeline');
  document.querySelectorAll('.reveal-group').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (li, i) { li.style.transitionDelay = (i * 0.05) + 's'; });
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        // itens irmãos entram em sequência
        if (el.classList.contains('reveal') && el.parentElement) {
          var sib = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); });
          var k = sib.indexOf(el);
          if (k > 0 && sib.length > 2) el.style.transitionDelay = Math.min(k * 0.08, 0.4) + 's';
        }
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // contadores
  var counters = document.querySelectorAll('[data-count]');
  function count(el) {
    var end = +el.dataset.count, plain = el.hasAttribute('data-plain');
    var start = plain ? end - 50 : 0, t0 = null, dur = 1600;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (end - start) * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && !reduce) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { count(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  // paralaxe leve nas fotos de fundo
  var par = document.querySelectorAll('.phero-img, .cta-img');
  if (par.length && !reduce) {
    var ticking = false;
    function para() {
      par.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.transform = 'translate3d(0,' + (p * -60).toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(para); } }, { passive: true });
    para();
  }

  // apresentação de fotos da página inicial
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = hero.querySelectorAll('.slide'), dots = hero.querySelectorAll('.dots button');
    var cap = hero.querySelector('.hero-cap'), cur = 0, timer = null, DUR = 6500;
    function go(i) {
      slides[cur].classList.remove('on'); dots[cur].removeAttribute('aria-current');
      cur = (i + slides.length) % slides.length;
      var s = slides[cur], img = s.querySelector('img');
      if (img.loading === 'lazy') img.loading = 'eager';
      s.classList.add('on'); dots[cur].setAttribute('aria-current', 'true');
      cap.style.opacity = 0;
      setTimeout(function () { cap.innerHTML = '<b>' + s.dataset.cap + '</b><span>' + s.dataset.sub + '</span>'; cap.style.opacity = 1; }, 300);
      schedule();
    }
    function schedule() { clearTimeout(timer); if (!reduce && !hero.classList.contains('paused')) timer = setTimeout(function () { go(cur + 1); }, DUR); }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    hero.addEventListener('mouseenter', function () { hero.classList.add('paused'); clearTimeout(timer); });
    hero.addEventListener('mouseleave', function () { hero.classList.remove('paused'); schedule(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else schedule(); });
    hero.style.setProperty('--dur', DUR + 'ms');
    if (reduce) hero.classList.add('paused');
    // pré-carrega a próxima foto
    setTimeout(function () { slides.forEach(function (s) { s.querySelector('img').loading = 'eager'; }); }, 2500);
    schedule();
  }

  // formulário de contato: monta o e-mail no programa do usuário
  var form = document.getElementById('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, err = document.getElementById('form-err');
      if (!f.nome.value.trim() || !f.email.value.trim() || !f.msg.value.trim()) { err.textContent = 'Preencha nome, e-mail e mensagem.'; return; }
      if (!f.email.checkValidity()) { err.textContent = 'Confira o endereço de e-mail.'; return; }
      err.textContent = '';
      var body = 'Nome: ' + f.nome.value + '\nEmpresa: ' + f.empresa.value + '\nE-mail: ' + f.email.value + '\nTipo de obra: ' + f.tipo.value + '\n\n' + f.msg.value;
      location.href = 'mailto:hamazaki@terra.com.br?subject=' + encodeURIComponent('Contato pelo site – ' + f.nome.value) + '&body=' + encodeURIComponent(body);
    });
  }
})();
