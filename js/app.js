/* ==========================================================================
   GraphUX Creative — Interactive Application Logic
   Portfolio Filtering, 12 Services, Modals, WhatsApp/Email Brief Handoff
   ========================================================================== */

let lastFormattedBrief = '';

/* ---------- Render Portfolio Showcase (Full or Home Preview) ---------- */
function renderPortfolio(filter = 'all', limit = null, targetId = 'portfolio-grid') {
  const grid = document.getElementById(targetId);
  if (!grid) return;

  let list =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.group === filter);

  if (limit) list = list.slice(0, limit);

  grid.innerHTML = list
    .map(
      (p, idx) => `
      <article
        onclick="openProjectModal('${p.id}')"
        class="work-card rounded-2xl overflow-hidden flex flex-col ${!limit && idx === 0 && filter === 'all' ? 'md:col-span-2 lg:col-span-2' : ''}"
      >
        <div class="relative overflow-hidden bg-champagne ${!limit && idx === 0 && filter === 'all' ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[4/3]'}">
          <img
            src="${p.image}"
            alt="${p.title}"
            loading="lazy"
            class="work-img w-full h-full object-cover"
          />
        </div>
        <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold mb-2">
              <span>${p.category}</span>
              <span class="text-muted">${p.timeline}</span>
            </div>
            <h3 class="font-display text-2xl sm:text-[1.7rem] font-bold text-obsidian leading-snug mb-2">
              ${p.title}
            </h3>
            <p class="text-sm text-muted leading-relaxed mb-5">
              ${p.subtitle}
            </p>
          </div>
          <div class="pt-4 border-t border-obsidian/8 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${p.tools
                .slice(0, 3)
                .map(
                  (t) =>
                    `<span class="px-2.5 py-0.5 rounded-md bg-ivory border border-obsidian/10 text-[11px] font-medium text-muted">${t}</span>`
                )
                .join('')}
            </div>
            <span class="text-xs font-semibold text-obsidian">View Case Study &rarr;</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/* ---------- Render 12 Services Directory ---------- */
function renderServices(filter = 'all') {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  const list =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.group === filter);

  grid.innerHTML = list
    .map(
      (s) => `
      <article
        onclick="openServiceModal('${s.id}')"
        class="lux-card rounded-2xl p-7 flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between mb-5">
            <span class="font-display text-2xl font-bold text-gold">${s.num}</span>
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              ${s.cat}
            </span>
          </div>
          <h3 class="font-display text-2xl font-bold text-obsidian mb-2.5 leading-snug">
            ${s.title}
          </h3>
          <p class="text-sm text-muted leading-relaxed mb-6">${s.short}</p>
        </div>
        <div class="pt-4 border-t border-obsidian/8 flex items-center justify-between text-xs font-semibold text-obsidian">
          <span>View deliverables</span>
          <span class="text-gold">&rarr;</span>
        </div>
      </article>
    `
    )
    .join('');
}

/* ---------- Open Case Study Modal ---------- */
function openProjectModal(id) {
  const p = PORTFOLIO_PROJECTS.find((x) => x.id === id);
  if (!p) return;

  document.getElementById('detail-modal-body').innerHTML = `
    <div class="rounded-xl overflow-hidden mb-5 border border-obsidian/10 bg-champagne aspect-[16/10]">
      <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover" />
    </div>
    <div class="flex items-center justify-between gap-2 mb-2">
      <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-gold">${p.category}</p>
      <span class="text-xs font-medium text-muted">Timeline: ${p.timeline}</span>
    </div>
    <h3 class="font-display text-3xl font-semibold text-obsidian leading-tight mb-3">${p.title}</h3>
    <div class="space-y-3 text-sm text-muted leading-relaxed mb-5">
      <p><strong class="text-obsidian">The Challenge:</strong> ${p.challenge}</p>
      <p><strong class="text-obsidian">Our Approach:</strong> ${p.solution}</p>
    </div>
    <div class="bg-ivory border border-obsidian/8 rounded-xl p-5 mb-5">
      <h4 class="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian mb-3">Key Deliverables</h4>
      <ul class="space-y-2 text-xs sm:text-sm text-obsidian/90">
        ${p.outcomes
          .map(
            (o) =>
              `<li class="flex items-start gap-2.5"><span class="text-gold font-bold">&mdash;</span><span>${o}</span></li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="flex flex-wrap gap-2 mb-6">
      ${p.tools
        .map(
          (t) =>
            `<span class="px-3 py-1 rounded-md bg-ivory border border-obsidian/10 text-xs font-medium text-obsidian">${t}</span>`
        )
        .join('')}
    </div>
    <button
      onclick="closeModal('detail-modal'); openPitchModal({ deliverable: '${p.deliverableKey}' });"
      class="btn-obsidian w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em]"
    >
      Start a Similar Project &rarr;
    </button>
  `;
  openModal('detail-modal');
}

/* ---------- Open Service & Stack Detail Modals ---------- */
function openServiceModal(id) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return;
  renderDetailModal(s.cat, s.title, s.desc, s.items, s.tools, s.best, s.deliverableKey);
}

function openInfoPopup(key) {
  const info = EXTRA_INFO[key];
  if (!info) return;
  renderDetailModal(info.cat, info.title, info.desc, info.items, null, info.best, '');
}

/* ---------- Legal Document Modal (Privacy Policy / Terms) ---------- */
function openLegalModal(docKey) {
  const doc = LEGAL_DOCS[docKey];
  if (!doc) return;

  document.getElementById('detail-modal-body').innerHTML = `
    <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-gold mb-2">${doc.updated}</p>
    <h3 class="font-display text-3xl font-semibold text-obsidian leading-tight mb-5">${doc.title}</h3>
    <div class="space-y-4 text-sm text-muted leading-relaxed mb-6">
      ${doc.sections
        .map(
          (sec) => `
          <div>
            <h4 class="font-semibold text-obsidian mb-1">${sec.heading}</h4>
            <p>${sec.body}</p>
          </div>
        `
        )
        .join('')}
    </div>
    <p class="text-xs text-muted pt-4 border-t border-obsidian/10">
      Questions? Reach us at <strong class="text-obsidian">${STUDIO_INFO.email}</strong> or ${STUDIO_INFO.phoneDisplay}.
    </p>
  `;
  openModal('detail-modal');
}

/* ---------- Interactive INR Project Estimator ---------- */
function formatINR(num) {
  const rounded = Math.round(num / 500) * 500;
  return rounded > 0 ? '₹' + rounded.toLocaleString('en-IN') : '₹0';
}

function updateEstimator() {
  const typeEl = document.getElementById('est-type');
  const scaleEl = document.querySelector('input[name="est-scale"]:checked');
  if (!typeEl || !scaleEl) return;

  const typeCfg = ESTIMATOR_CONFIG.types[typeEl.value];
  const scaleCfg = ESTIMATOR_CONFIG.scales[scaleEl.value];
  if (!typeCfg || !scaleCfg) return;

  let minTotal = typeCfg.baseMin * scaleCfg.mult;
  let maxTotal = typeCfg.baseMax * scaleCfg.mult;

  const selectedAddons = [];
  document.querySelectorAll('#est-addons input[type="checkbox"]:checked').forEach((cb) => {
    const addon = ESTIMATOR_CONFIG.addons[cb.value];
    if (addon) {
      minTotal += addon.min;
      maxTotal += addon.max;
      selectedAddons.push(addon.label);
    }
  });

  const rangeEl = document.getElementById('est-price-range');
  const timelineEl = document.getElementById('est-timeline');
  const summaryEl = document.getElementById('est-summary-text');

  if (rangeEl) rangeEl.textContent = `${formatINR(minTotal)} – ${formatINR(maxTotal)}`;
  if (timelineEl) timelineEl.textContent = typeCfg.weeks;
  if (summaryEl) {
    const addonsNote = selectedAddons.length
      ? ` + ${selectedAddons.join(', ')}`
      : '';
    summaryEl.textContent = `${typeCfg.label} (${scaleCfg.label})${addonsNote}`;
  }

  window.currentEstimate = {
    minTotal,
    maxTotal,
    deliverable: typeCfg.deliverable,
    summary: `${typeCfg.label} — ${scaleCfg.label}${
      selectedAddons.length ? ' + ' + selectedAddons.join(', ') : ''
    }`,
    rangeText: `${formatINR(minTotal)} – ${formatINR(maxTotal)}`,
    weeks: typeCfg.weeks
  };
}

function lockEstimateAndPitch() {
  updateEstimator();
  const est = window.currentEstimate;
  if (!est) {
    openPitchModal();
    return;
  }

  let budgetTier = '₹15,000 – ₹40,000';
  if (est.maxTotal <= 15000) budgetTier = 'Under ₹15,000';
  else if (est.minTotal >= 40000 && est.maxTotal <= 100000) budgetTier = '₹40,000 – ₹1,00,000';
  else if (est.minTotal > 100000) budgetTier = '₹1,00,000+';

  openPitchModal({
    budget: budgetTier,
    deliverable: est.deliverable
  });

  const briefBox = document.getElementById('modal-brief');
  if (briefBox) {
    briefBox.value = `Interested in: ${est.summary}\nEstimated Investment: ${est.rangeText} (${est.weeks})\n\nAdditional details about our business: `;
  }
}

function renderDetailModal(cat, title, desc, items, tools, best, deliverableKey) {
  const toolsHtml = tools
    ? `
      <div class="mb-5">
        <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-muted mb-2">Tools Used</p>
        <div class="flex flex-wrap gap-2">
          ${tools
            .map(
              (t) =>
                `<span class="px-3 py-1 rounded-md bg-ivory border border-obsidian/10 text-xs font-medium text-obsidian">${t}</span>`
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  document.getElementById('detail-modal-body').innerHTML = `
    <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-gold mb-2">${cat}</p>
    <h3 class="font-display text-3xl font-semibold text-obsidian leading-tight mb-3">${title}</h3>
    <p class="text-sm text-muted leading-relaxed mb-5">${desc}</p>
    <div class="bg-ivory border border-obsidian/8 rounded-xl p-5 mb-5">
      <h4 class="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian mb-3">What’s Included</h4>
      <ul class="space-y-2.5 text-xs sm:text-sm text-obsidian/90">
        ${items
          .map(
            (i) =>
              `<li class="flex items-start gap-2.5"><span class="text-gold font-bold">&mdash;</span><span>${i}</span></li>`
          )
          .join('')}
      </ul>
    </div>
    ${toolsHtml}
    <p class="text-xs text-muted mb-6"><strong class="text-obsidian">Ideal For:</strong> ${best}</p>
    <button
      onclick="closeModal('detail-modal'); openPitchModal({ deliverable: '${deliverableKey || ''}' });"
      class="btn-obsidian w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em]"
    >
      Request This Service &rarr;
    </button>
  `;
  openModal('detail-modal');
}

/* ---------- Open Pitch Modal with Optional Pre-Selections ---------- */
function openPitchModal(opts = {}) {
  const checkboxes = document.querySelectorAll('#modal-deliverables input[type="checkbox"]');
  if (opts.deliverable || opts.deliverables) {
    checkboxes.forEach((cb) => {
      cb.checked = false;
    });
    const targets = opts.deliverables || [opts.deliverable];
    checkboxes.forEach((cb) => {
      if (targets.includes(cb.value)) cb.checked = true;
    });
  }

  const budgetSelect = document.getElementById('modal-budget');
  if (opts.budget && budgetSelect) {
    budgetSelect.value = opts.budget;
  }

  openModal('pitch-modal');
}

/* ---------- Format & Present WhatsApp / Email Brief ---------- */
function showFormattedBrief(name, contact, location, budget, deliverablesText, brief) {
  const formattedMessage = `New Project Inquiry — ${STUDIO_INFO.name}

Name: ${name}
Contact: ${contact}
Location: ${location || 'Not specified'}
Budget (INR): ${budget}
Deliverables: ${deliverablesText}

Project Brief:
${brief}`;

  lastFormattedBrief = formattedMessage;

  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;
  const emailSubject = encodeURIComponent(
    `New Project Inquiry from ${name} — ${STUDIO_INFO.name}`
  );
  const emailUrl = `mailto:${STUDIO_INFO.email}?subject=${emailSubject}&body=${encodeURIComponent(
    formattedMessage
  )}`;

  document.getElementById('detail-modal-body').innerHTML = `
    <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-gold mb-2">Inquiry Ready</p>
    <h3 class="font-display text-3xl font-semibold text-obsidian leading-tight mb-3">Thank you, ${escapeHtml(
      name
    )}</h3>
    <p class="text-sm text-muted leading-relaxed mb-5">
      Your project brief is formatted and ready. Choose how you'd like to send it directly to <strong class="text-obsidian">${
        STUDIO_INFO.ceo
      }</strong> at ${STUDIO_INFO.name}:
    </p>
    <div class="bg-ivory border border-obsidian/10 rounded-xl p-4 mb-5 text-xs text-muted whitespace-pre-line font-mono max-h-40 overflow-y-auto">${escapeHtml(
      formattedMessage
    )}</div>
    <div class="space-y-3 mb-4">
      <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="w-full flex items-center justify-center gap-2 bg-obsidian hover:bg-gold hover:text-obsidian text-ivory py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-colors">
        Send via WhatsApp &rarr;
      </a>
      <a href="${emailUrl}" class="w-full flex items-center justify-center gap-2 bg-gold hover:bg-goldbright text-obsidian py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-colors">
        Send via Email &rarr;
      </a>
    </div>
    <button onclick="copyText(lastFormattedBrief, 'Formatted brief copied.')" class="w-full bg-ivory hover:bg-goldsoft text-obsidian border border-obsidian/15 py-2.5 rounded-full text-xs font-semibold transition-colors">
      Copy Formatted Brief
    </button>
  `;
  openModal('detail-modal');
  showToast('Brief ready to send via WhatsApp or Email.');
}

function submitPitchModal(e) {
  e.preventDefault();
  const name = document.getElementById('modal-name').value.trim();
  const contact = document.getElementById('modal-contact').value.trim();
  const location = document.getElementById('modal-location').value.trim();
  const budget = document.getElementById('modal-budget').value;
  const brief = document.getElementById('modal-brief').value.trim();
  const selected = Array.from(
    document.querySelectorAll('#modal-deliverables input:checked')
  ).map((cb) => cb.value);
  const deliverablesText = selected.length
    ? selected.join(', ')
    : 'General Design Inquiry';

  closeModal('pitch-modal');
  e.target.reset();
  showFormattedBrief(name, contact, location, budget, deliverablesText, brief);
}

function submitInlineForm(e) {
  e.preventDefault();
  const name = document.getElementById('inline-name').value.trim();
  const contact = document.getElementById('inline-contact').value.trim();
  const location = document.getElementById('inline-location').value.trim();
  const budget = document.getElementById('inline-budget').value;
  const brief = document.getElementById('inline-brief').value.trim();
  e.target.reset();
  showFormattedBrief(name, contact, location, budget, 'Website Form Inquiry', brief);
}

/* ---------- Modal, Drawer, FAQ & Clipboard Utilities ---------- */
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
}

function toggleMobileNav() {
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) drawer.classList.toggle('open');
}

function closeMobileNav() {
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) drawer.classList.remove('open');
}

function toggleFaq(el) {
  el.classList.toggle('open');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function copyText(text, msg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(msg || 'Copied.'))
      .catch(() => fallbackCopy(text, msg));
  } else {
    fallbackCopy(text, msg);
  }
}

function fallbackCopy(text, msg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    // ignore
  }
  document.body.removeChild(ta);
  showToast(msg || 'Copied.');
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const textEl = document.getElementById('toast-text');
  if (!toast || !textEl) return;
  textEl.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ---------- Initialize Everything on DOM Ready ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio('all');
  renderPortfolio('all', 3, 'home-featured-work');
  renderServices('all');
  updateEstimator();

  // Estimator Listeners
  const estType = document.getElementById('est-type');
  if (estType) estType.addEventListener('change', updateEstimator);
  document.querySelectorAll('input[name="est-scale"]').forEach((r) => {
    r.addEventListener('change', updateEstimator);
  });
  document.querySelectorAll('#est-addons input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', updateEstimator);
  });

  // Portfolio Filters
  document.querySelectorAll('#portfolio-filters .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document
        .querySelectorAll('#portfolio-filters .filter-pill')
        .forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderPortfolio(pill.dataset.filter);
    });
  });

  // Service Filters
  document.querySelectorAll('#service-filters .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document
        .querySelectorAll('#service-filters .filter-pill')
        .forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderServices(pill.dataset.filter);
    });
  });

  // Scroll Reveal Observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));

  // Scroll Progress Bar & Header Shadow
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  window.addEventListener(
    'scroll',
    () => {
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) {
        progressBar.style.width = `${dh > 0 ? (window.scrollY / dh) * 100 : 0}%`;
      }
      if (header) {
        header.classList.toggle('scrolled', window.scrollY > 16);
      }
    },
    { passive: true }
  );

  // Escape Key Closes Modals & Mobile Menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal('detail-modal');
      closeModal('pitch-modal');
      closeMobileNav();
    }
  });
});
