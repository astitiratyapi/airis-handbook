/* ════════════════════════════════════════════════════════
   AIRIS Product Handbook — routing & rendering
   Data source: CHAPTERS (src/data/chapters.js)
   ════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  // ── DOM refs ──
  const els = {
    app: document.getElementById('app'),
    nav: document.getElementById('sidebarNav'),
    content: document.getElementById('contentArea'),
    search: document.getElementById('searchInput'),
    menuToggle: document.getElementById('menuToggle'),
  };

  // Chapters that appear in the nav / on the home grid.
  const navChapters = CHAPTERS.filter((c) => c.nav !== false && c.title);

  // Tag group ordering + labels for the sidebar.
  const TAG_GROUPS = [
    { tag: 'intro', label: 'Pengenalan' },
    { tag: 'story', label: 'Design Story' },
    { tag: 'core', label: 'Core Modules' },
    { tag: 'support', label: 'Supporting Modules' },
    { tag: 'appendix', label: 'Appendix' },
  ];

  // ── Helpers ──
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getById(id) {
    return CHAPTERS.find((c) => c.id === id);
  }

  // ════════════════════════════════════
  // SIDEBAR NAV
  // ════════════════════════════════════
  function renderNav(filter = '') {
    const q = filter.trim().toLowerCase();
    let html = '';
    let matches = 0;

    TAG_GROUPS.forEach((group) => {
      const items = navChapters.filter((c) => {
        if (c.tag !== group.tag) return false;
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          (c.desc || '').toLowerCase().includes(q) ||
          (c.tagLabel || '').toLowerCase().includes(q)
        );
      });
      if (!items.length) return;
      matches += items.length;

      html += `<div class="nav-section">
        <div class="nav-section-title">${esc(group.label)}</div>`;
      items.forEach((c) => {
        html += `<a class="nav-item" href="#${esc(c.id)}" data-id="${esc(c.id)}">
          <span class="nav-num">${esc(c.num)}</span>
          <span class="nav-label">${esc(c.title)}</span>
        </a>`;
      });
      html += `</div>`;
    });

    if (!matches) {
      html = `<div class="nav-empty">Tidak ada chapter cocok "${esc(filter)}".</div>`;
    }
    els.nav.innerHTML = html;
    highlightActive();
  }

  function highlightActive() {
    const current = location.hash.replace('#', '') || 'home';
    els.nav.querySelectorAll('.nav-item').forEach((a) => {
      a.classList.toggle('active', a.dataset.id === current);
    });
  }

  // ════════════════════════════════════
  // SECTION COMPONENT RENDERERS
  // ════════════════════════════════════
  function renderCallout(c) {
    return `<div class="callout" data-type="${esc(c.type)}">
      <span class="callout-label">${esc(c.label)}</span>
      <p class="callout-text">${esc(c.text)}</p>
    </div>`;
  }

  function renderFeatures(features) {
    const cards = features
      .map(
        (f) => `<div class="feature-card">
          <div class="feature-icon">${esc(f.icon)}</div>
          <div class="feature-name">${esc(f.name)}</div>
          <p class="feature-desc">${esc(f.desc)}</p>
        </div>`
      )
      .join('');
    return `<div class="feature-grid">${cards}</div>`;
  }

  function renderStakeholders(list) {
    const rows = list
      .map(
        (s) => `<div class="stakeholder">
          <div class="stakeholder-emoji">${esc(s.emoji)}</div>
          <div>
            <div class="stakeholder-role">${esc(s.role)}</div>
            <p class="stakeholder-desc">${esc(s.desc)}</p>
          </div>
        </div>`
      )
      .join('');
    return `<div class="stakeholder-list">${rows}</div>`;
  }

  function renderSwatches(list) {
    const cells = list
      .map(
        (s) => `<div class="swatch">
          <div class="swatch-color" style="background:${esc(s.color)}"></div>
          <div class="swatch-meta">
            <div class="swatch-label">${esc(s.label)}</div>
            <div class="swatch-hex">${esc(s.color)}</div>
          </div>
        </div>`
      )
      .join('');
    return `<div class="swatch-grid">${cells}</div>`;
  }

  function renderGlossary(list) {
    const rows = list
      .map(
        (g) => `<div class="glossary-item">
          <div class="glossary-term">${esc(g.term)}</div>
          <p class="glossary-def">${esc(g.def)}</p>
        </div>`
      )
      .join('');
    return `<div class="glossary">${rows}</div>`;
  }

  function renderImage(image) {
    const caption = image.caption
      ? `<figcaption class="section-figcaption">${esc(image.caption)}</figcaption>`
      : '';
    return `<figure class="section-figure">
      <img class="section-image" src="${esc(image.src)}" alt="${esc(image.alt || '')}" loading="lazy" />
      ${caption}
    </figure>`;
  }

  function renderSection(section) {
    let html = `<section class="section">`;
    if (section.title) {
      html += `<h2 class="section-title">${esc(section.title)}</h2>`;
    }
    if (section.body) {
      html += section.body
        .split(/\n\s*\n/)
        .map((p) => `<p class="section-body">${esc(p.trim())}</p>`)
        .join('');
    }
    if (section.callout) html += renderCallout(section.callout);
    if (section.body2) {
      html += section.body2
        .split(/\n\s*\n/)
        .map((p) => `<p class="section-body">${esc(p.trim())}</p>`)
        .join('');
    }
    if (section.image) html += renderImage(section.image);
    if (section.features) html += renderFeatures(section.features);
    if (section.stakeholders) html += renderStakeholders(section.stakeholders);
    if (section.swatches) html += renderSwatches(section.swatches);
    if (section.glossary) html += renderGlossary(section.glossary);
    html += `</section>`;
    return html;
  }

  // ════════════════════════════════════
  // PAGE RENDERERS
  // ════════════════════════════════════
  function renderHome() {
    const cards = navChapters
      .map(
        (c) => `<a class="home-card" href="#${esc(c.id)}">
          <div class="home-card-num">${esc(c.tagLabel || '')} · ${esc(c.num)}</div>
          <div class="home-card-title">${esc(c.title)}</div>
          <p class="home-card-desc">${esc(c.desc || '')}</p>
        </a>`
      )
      .join('');

    return `<div class="home-hero">
        <span class="hero-eyebrow">Product Knowledge Transfer</span>
        <h1 class="hero-title">AIRIS <span>Product Handbook</span></h1>
        <p class="hero-desc">Panduan lengkap produk AIRIS PACS — dari design story hingga modul inti. Pilih chapter untuk mulai membaca.</p>
      </div>
      <div class="home-grid">${cards}</div>`;
  }

  function renderChapter(chapter) {
    const sections = (chapter.sections || []).map(renderSection).join('');
    return `<article>
      <header class="chapter-header">
        <div class="chapter-meta">
          <span class="chapter-num">${esc(chapter.num)}</span>
          <span class="chapter-tag" data-tag="${esc(chapter.tag)}">${esc(chapter.tagLabel)}</span>
        </div>
        <h1 class="chapter-title">${esc(chapter.title)}</h1>
        <p class="chapter-desc">${esc(chapter.desc)}</p>
      </header>
      ${sections}
    </article>`;
  }

  function renderNotFound(id) {
    return `<div class="not-found">
      <h1>Chapter tidak ditemukan</h1>
      <p>"${esc(id)}" tidak ada. <a href="#home">Kembali ke beranda</a>.</p>
    </div>`;
  }

  // ════════════════════════════════════
  // ROUTER
  // ════════════════════════════════════
  function route() {
    const id = location.hash.replace('#', '') || 'home';
    const chapter = getById(id);

    if (id === 'home' || (chapter && chapter.nav === false)) {
      els.content.innerHTML = renderHome();
    } else if (chapter) {
      els.content.innerHTML = renderChapter(chapter);
    } else {
      els.content.innerHTML = renderNotFound(id);
    }

    highlightActive();
    closeNav();
    els.content.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  // ════════════════════════════════════
  // MOBILE NAV
  // ════════════════════════════════════
  function openNav() {
    els.app.classList.add('nav-open');
  }
  function closeNav() {
    els.app.classList.remove('nav-open');
  }
  function toggleNav() {
    els.app.classList.toggle('nav-open');
  }

  // Scrim element for closing the mobile drawer.
  const scrim = document.createElement('div');
  scrim.className = 'nav-scrim';
  scrim.addEventListener('click', closeNav);
  els.app.appendChild(scrim);

  // ════════════════════════════════════
  // EVENTS + INIT
  // ════════════════════════════════════
  window.addEventListener('hashchange', route);
  els.menuToggle.addEventListener('click', toggleNav);
  els.search.addEventListener('input', (e) => renderNav(e.target.value));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  renderNav();
  route();
})();
