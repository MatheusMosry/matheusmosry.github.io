/* =========================================================
   Renderiza o site a partir de window.PORTFOLIO (data/content.js).
   Você normalmente NÃO precisa editar este arquivo:
   para mudar textos, projetos, competências etc., edite data/content.js.
   ========================================================= */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  if (!D) {
    document.body.insertAdjacentHTML('afterbegin',
      '<p style="padding:16px;background:#fee;color:#900">Erro: data/content.js não carregou. Verifique a sintaxe do arquivo (rode <code>npm run validate</code>).</p>');
    return;
  }

  // ---------- Utilidades ----------
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // **negrito** é o único formato aceito nos textos (HTML é escapado)
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function list(items, cls) {
    return items && items.length ? '<ul' + (cls ? ' class="' + cls + '"' : '') + '>' +
      items.map(function (i) { return '<li>' + rich(i) + '</li>'; }).join('') + '</ul>' : '';
  }
  function render(key, html) {
    var el = $('[data-list="' + key + '"]');
    if (el) el.innerHTML = html;
  }
  function linkText(c) { return c.display || String(c.url).replace(/^mailto:|^tel:|^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }

  // ---------- Campos simples ----------
  var P = D.profile || {};
  var FD = D.forecastDemo || {};
  var binds = {
    name: P.name,
    role: P.role + (P.location ? ' · ' + P.location : ''),
    headline: P.headline,
    contactText: P.contactText,
    chartCaption: FD.caption || 'Figura ilustrativa — dados fictícios.',
    updatedAt: D.meta && D.meta.updatedAt ? D.meta.updatedAt.split('-').reverse().join('/') : ''
  };
  $all('[data-bind]').forEach(function (el) {
    var v = binds[el.getAttribute('data-bind')];
    if (v) el.textContent = v;
  });
  var about = $('[data-bind-html="about"]');
  if (about) about.innerHTML = (P.about || []).map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('');

  document.title = (P.name ? P.name + ' — ' : '') + (P.role || 'Portfólio');
  var metaDesc = $('meta[name="description"]');
  if (metaDesc && P.headline) metaDesc.setAttribute('content', P.headline);
  $('#year').textContent = new Date().getFullYear();

  render('focus', esc((P.focus || []).join(' · ')));

  // Links da apresentação: contatos principais + currículo
  render('introLinks', (D.contacts || []).slice(0, 3).map(function (c) {
    return '<a href="' + esc(c.url) + '"' + (/^https?:/.test(c.url) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(c.label) + '</a>';
  }).concat('<a href="cv.html">Currículo (PDF)</a>').join(''));

  // ---------- Indicadores ----------
  render('stats', (D.stats || []).map(function (s) {
    return '<div><dt>' + esc(s.label) + '</dt><dd>' + esc(s.value) + '</dd></div>';
  }).join(''));
  if (!(D.stats || []).length) $('.indicators').style.display = 'none';

  // ---------- Áreas de atuação ----------
  render('services', (D.services || []).map(function (s) {
    return '<article class="area"><h3>' + esc(s.title) + '</h3><p>' + rich(s.description) + '</p>' + list(s.items) + '</article>';
  }).join(''));

  // ---------- Trabalhos ----------
  var projects = (D.projects || []).filter(function (p) { return p.visible !== false; })
    .sort(function (a, b) {
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || String(b.year || '').localeCompare(String(a.year || ''));
    });

  function workCard(p) {
    var links = (p.links || []).map(function (l) {
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>';
    }).join('');
    var m = p.metric;
    return '<article class="work">' +
      '<div class="work-meta">' + [p.category, p.status, p.year].filter(Boolean).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="work-body"><h3>' + esc(p.title) + '</h3>' +
        '<p class="work-summary">' + rich(p.summary) + '</p>' +
        list(p.results, 'work-results') +
        (p.stack && p.stack.length ? '<p class="work-stack">' + esc(p.stack.join(' · ')) + '</p>' : '') +
        (links ? '<div class="work-links">' + links + '</div>' : '') +
      '</div>' +
      (m && m.value ? '<div class="work-metric"><strong>' + esc(m.value) + '</strong><span>' + esc(m.label) + '</span></div>'
        : p.confidential ? '<div class="work-metric is-note"><span>Indicadores omitidos por confidencialidade.</span></div>'
        : '<div></div>') +
      '</article>';
  }
  render('projects', projects.map(workCard).join(''));

  // ---------- Projetos independentes (seção e menu somem se não houver nenhum visível) ----------
  var own = (D.personalProjects || []).filter(function (p) { return p.visible !== false; })
    .sort(function (a, b) { return String(b.year || '').localeCompare(String(a.year || '')); });
  if (own.length) {
    render('personalProjects', own.map(function (p) {
      return workCard(Object.assign({ category: 'Projeto independente' }, p));
    }).join(''));
  } else {
    $all('[data-section="personalProjects"], [data-nav="personalProjects"]').forEach(function (el) { el.style.display = 'none'; });
  }

  // ---------- Experiência e formação ----------
  render('experience', (D.experience || []).map(function (x) {
    return '<article class="entry"><div class="entry-period">' + esc(x.period) + '</div><div>' +
      '<h3>' + esc(x.role) + '</h3><p class="entry-org">' + esc(x.company) + (x.location ? ', ' + esc(x.location) : '') + '</p>' +
      list(x.highlights) + '</div></article>';
  }).join(''));
  render('education', (D.education || []).map(function (x) {
    return '<article class="entry"><div class="entry-period">' + esc(x.period) + '</div><div>' +
      '<h3>' + esc(x.course) + '</h3><p class="entry-org">' + esc(x.institution) + '</p></div></article>';
  }).join(''));

  // ---------- Competências ----------
  var langs = (D.languages || []).map(function (l) { return { name: l.name + ' (' + l.level + ')' }; });
  var skillGroups = (D.skills || []).concat(langs.length ? [{ group: 'Idiomas', items: langs }] : []);
  render('skills', skillGroups.map(function (g) {
    return '<div><dt>' + esc(g.group) + '</dt><dd>' +
      (g.items || []).map(function (s) {
        return esc(s.name) + (s.note ? ' <span class="note">(' + esc(s.note) + ')</span>' : '');
      }).join(', ') + '</dd></div>';
  }).join(''));

  var certs = D.certifications || [];
  if (certs.length) {
    render('certifications', certs.map(function (c) {
      var name = c.url ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.name) + '</a>' : esc(c.name);
      var info = [c.issuer, c.year].filter(Boolean).map(esc).join(' · ');
      return '<div><dt>' + name + '</dt><dd>' + (info || '&nbsp;') + '</dd></div>';
    }).join(''));
  } else {
    var cs = $('[data-section="certifications"]');
    if (cs) cs.style.display = 'none';
  }

  // ---------- Contato ----------
  render('contacts', (D.contacts || []).map(function (c) {
    return '<div><dt>' + esc(c.label) + '</dt><dd><a href="' + esc(c.url) + '"' +
      (/^https?:/.test(c.url) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(linkText(c)) + '</a></dd></div>';
  }).join(''));

  // ---------- Navegação ----------
  var toggle = $('.nav-toggle'), menu = $('#menu');
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  $all('a', menu).forEach(function (a) {
    a.addEventListener('click', function () { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
  });

  var sections = $all('main section[id]');
  window.addEventListener('scroll', function () {
    var y = window.scrollY + 100, id = '';
    sections.forEach(function (s) { if (s.offsetTop <= y) id = s.id; });
    $all('.nav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
  }, { passive: true });

  // ---------- Gráfico ----------
  if (window.drawForecast) window.drawForecast(FD);
})();
