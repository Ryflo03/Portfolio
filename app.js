/* app.js — logique du site. Le contenu vient de data.js (PORTFOLIO_DATA). */
(() => {
  const D = PORTFOLIO_DATA;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const wa = `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(D.whatsappMessage)}`;

  /* Nav & hero */
  $('brand').textContent = D.brand;
  document.title = D.brand + ' — Portfolio';
  D.nav.forEach(n => { const a = el('a', '', esc(n.label)); a.href = n.href; $('links').appendChild(a); });
  const navCta = el('a', 'btn primary sm', esc(D.navCta)); navCta.href = '#contact'; $('links').appendChild(navCta);
  $('avail').textContent = D.hero.availableText;
  if (!D.hero.available) $('avail').parentElement.hidden = true;
  $('heroTitle').textContent = D.hero.title;
  $('heroSub').textContent = D.hero.subtitle;
  $('ctaProjects').textContent = D.hero.ctaProjects;
  $('ctaContact').textContent = D.hero.ctaContact; $('ctaContact').href = wa;

  /* Projets + filtres */
  D.filters.forEach((f, i) => {
    const b = el('button', i ? '' : 'active', esc(f)); b.dataset.f = f; b.setAttribute('role', 'tab');
    b.onclick = () => {
      document.querySelectorAll('#filters button').forEach(x => x.classList.toggle('active', x === b));
      document.querySelectorAll('#projectGrid .card').forEach(c => {
        c.classList.toggle('hide', f !== D.filters[0] && !c.dataset.cat.split('|').includes(f));
      });
    };
    $('filters').appendChild(b);
  });
  D.projects.forEach(p => {
    const c = el('button', 'card reveal',
      `<div class="ph"><img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy"></div>
       <div class="info"><h3>${esc(p.title)}</h3><p>${esc(p.categories.join(', '))}</p></div>`);
    c.dataset.cat = p.categories.join('|');
    c.onclick = () => openModal(p);
    $('projectGrid').appendChild(c);
  });

  /* Modale */
  let lastFocus;
  function openModal(p) {
    lastFocus = document.activeElement;
    const meta = [['Client', p.client], ['Rôle', p.role], ['Année', p.year], ['Outils', p.tools]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    const blocks = [['1. Contexte & Défi', p.context], ['2. Direction Créative', p.direction], ['3. Livrables', p.deliverables], ['4. Impact & Résultat', p.impact]]
      .map(([k, v]) => `<div><h3>${k}</h3><p>${esc(v)}</p></div>`).join('');
    $('modalContent').innerHTML =
      `<h2 style="margin:0">${esc(p.title)}</h2><p style="color:var(--mute)">${esc(p.tagline)}</p>
       <img class="main" src="${esc(p.cover)}" alt="${esc(p.title)}">
       <div class="thumbs">${p.gallery.map(g => `<img src="${esc(g)}" alt="" loading="lazy">`).join('')}</div>
       <dl class="meta">${meta}</dl><div class="blocks">${blocks}</div>`;
    $('modal').classList.add('open'); $('modal').setAttribute('aria-hidden', 'false');
    $('modal').scrollTop = 0; document.body.style.overflow = 'hidden'; $('modalClose').focus();
  }
  function closeAll() {
    ['modal', 'lightbox'].forEach(id => { $(id).classList.remove('open'); $(id).setAttribute('aria-hidden', 'true'); });
    document.body.style.overflow = ''; if (lastFocus) lastFocus.focus();
  }
  $('modalClose').onclick = closeAll;
  $('modal').onclick = e => { if (e.target === $('modal')) closeAll(); };
  $('lbClose').onclick = closeAll;
  $('lightbox').onclick = e => { if (e.target.tagName !== 'IMG') closeAll(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* Galeries + lightbox (couverture événementielle et diverses affiches) */
  function renderGallery(list, target) {
    list.forEach(g => {
      const b = el('button', 'reveal', `<img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy">`);
      b.onclick = () => {
        lastFocus = b; $('lbImg').src = g.src; $('lbImg').alt = g.caption; $('lbCap').textContent = g.caption;
        $('lightbox').classList.add('open'); $('lightbox').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('lbClose').focus();
      };
      $(target).appendChild(b);
    });
  }
  $('galleryTitle').textContent = D.galleryTitle;
  $('postersTitle').textContent = D.postersTitle;
  renderGallery(D.gallery, 'gallery');
  renderGallery(D.posters, 'posters');

  /* Services & processus */
  D.services.forEach(s => $('services-grid').appendChild(el('div', 'svc reveal',
    `<h3>${esc(s.title)}</h3><ul>${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`)));
  D.process.forEach(s => $('steps').appendChild(el('li', 'reveal', `<b>${esc(s.title)}</b><span>${esc(s.text)}</span>`)));

  /* À propos */
  $('portrait').src = D.about.portrait;
  $('bio').textContent = D.about.lead;
  $('approach').innerHTML = `${esc(D.about.bio)}<br><br>${esc(D.about.approach)}`;
  D.about.tools.forEach(t => $('tools').appendChild(el('li', '', esc(t))));

  /* Footer */
  $('footTitle').textContent = D.footer.title;
  $('mailBtn').textContent = D.footer.mailLabel;
  $('mailBtn').href = `mailto:${D.email}?subject=${encodeURIComponent(D.footer.mailSubject)}&body=${encodeURIComponent(D.footer.mailBody)}`;
  $('footWa').href = wa;
  $('copy').textContent = D.footer.copyright;
  D.social.forEach(s => { const a = el('a', '', esc(s.label)); a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; $('social').appendChild(a); });

  /* Nav : ombre au scroll + menu mobile */
  addEventListener('scroll', () => $('nav').classList.toggle('scrolled', scrollY > 10), { passive: true });
  $('burger').onclick = () => { const o = $('links').classList.toggle('open'); $('burger').setAttribute('aria-expanded', o); };
  $('links').onclick = e => { if (e.target.tagName === 'A') { $('links').classList.remove('open'); $('burger').setAttribute('aria-expanded', false); } };

  /* Apparition au défilement */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(n => io.observe(n));
})();
