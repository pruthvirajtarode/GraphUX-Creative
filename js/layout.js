/* ==========================================================================
   GraphUX Creative — Shared Multi-Page Layout (Header, Footer, Modals)
   Renders consistent navigation with active page highlighting across all pages
   ========================================================================== */

(function initSharedLayout() {
  const currentPage = document.body.dataset.page || 'home';

  const navItems = [
    { key: 'work', label: 'Work', href: 'work.html' },
    { key: 'services', label: 'Services', href: 'services.html' },
    { key: 'packages', label: 'Packages', href: 'packages.html' },
    { key: 'estimator', label: 'Estimator', href: 'estimator.html' },
    { key: 'process', label: 'Process', href: 'process.html' },
    { key: 'about', label: 'About', href: 'about.html' },
    { key: 'faq', label: 'FAQ', href: 'faq.html' }
  ];

  // 1. Header + Progress + Toast
  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    headerMount.innerHTML = `
      <div id="scroll-progress"></div>

      <div id="toast" class="bg-obsidian text-ivory border border-gold/40 rounded-full px-6 py-3 shadow-xl flex items-center gap-2">
        <span id="toast-text" class="text-xs sm:text-sm font-medium">Copied to clipboard.</span>
      </div>

      <header id="site-header" class="site-header sticky top-0 z-40">
        <div class="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a href="index.html" class="flex items-center gap-3 group shrink-0">
            <span class="w-9 h-9 rounded-full bg-obsidian text-goldbright border border-gold/40 flex items-center justify-center font-display font-bold text-base group-hover:bg-gold group-hover:text-obsidian transition-colors">
              GX
            </span>
            <div class="leading-tight">
              <span class="font-display font-bold text-xl tracking-tight text-obsidian block">
                GraphUX <span class="text-gold italic">Creative</span>
              </span>
              <span class="hidden sm:block text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
                UI/UX &amp; Graphic Design Studio
              </span>
            </div>
          </a>

          <nav class="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.14em]">
            ${navItems
              .map((item) => {
                const isActive = currentPage === item.key;
                return `<a href="${item.href}" class="${
                  isActive
                    ? 'text-obsidian border-b-2 border-gold pb-1'
                    : 'text-muted hover:text-obsidian transition-colors'
                }">${item.label}</a>`;
              })
              .join('')}
          </nav>

          <div class="flex items-center gap-3">
            <button onclick="openPitchModal()" class="btn-obsidian rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap">
              Start a Project
            </button>
            <button
              onclick="toggleMobileNav()"
              aria-label="Toggle navigation menu"
              class="lg:hidden w-10 h-10 rounded-full bg-alabaster border border-obsidian/15 flex flex-col items-center justify-center gap-1.5 text-obsidian hover:border-gold transition-colors"
            >
              <span class="w-4 h-0.5 bg-obsidian"></span>
              <span class="w-4 h-0.5 bg-obsidian"></span>
            </button>
          </div>
        </div>

        <div id="mobile-drawer" class="mobile-drawer lg:hidden border-t border-obsidian/10 bg-alabaster px-5 py-4">
          <div class="grid grid-cols-2 gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-obsidian">
            <a href="index.html" class="px-4 py-3 rounded-xl border ${
              currentPage === 'home'
                ? 'bg-obsidian text-ivory border-obsidian'
                : 'bg-ivory border-obsidian/8 hover:border-gold'
            }">Home</a>
            ${navItems
              .map((item) => {
                const isActive = currentPage === item.key;
                return `<a href="${item.href}" class="px-4 py-3 rounded-xl border ${
                  isActive
                    ? 'bg-obsidian text-ivory border-obsidian'
                    : 'bg-ivory border-obsidian/8 hover:border-gold'
                }">${item.label}</a>`;
              })
              .join('')}
            <a href="contact.html" class="px-4 py-3 rounded-xl border col-span-2 text-center ${
              currentPage === 'contact'
                ? 'bg-obsidian text-ivory border-obsidian'
                : 'bg-ivory border-obsidian/8 hover:border-gold'
            }">Contact Studio</a>
          </div>
        </div>
      </header>
    `;
  }

  // 2. Footer + Floating WhatsApp + Shared Modals
  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="pt-16 pb-10 px-5 sm:px-8 border-t border-obsidian/10 bg-alabaster">
        <div class="max-w-7xl mx-auto">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-obsidian/10">
            <div class="lg:col-span-4 space-y-3">
              <a href="index.html" class="font-display font-bold text-2xl text-obsidian inline-block">
                GraphUX <span class="text-gold italic">Creative</span>
              </a>
              <p class="text-sm text-muted leading-relaxed max-w-xs">
                Independent UI/UX &amp; Graphic Design Studio led by CEO Umagauri Tammewar. Helping Indian startups and businesses build credible, high-converting brands.
              </p>
              <p class="text-xs text-muted pt-1">
                <strong class="text-obsidian">Business Hours:</strong> Mon – Sat · 10:00 AM – 7:00 PM IST
              </p>
            </div>

            <div class="lg:col-span-2">
              <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian mb-4">Pages</p>
              <ul class="space-y-2.5 text-sm text-muted">
                <li><a href="index.html" class="hover:text-obsidian transition-colors">Home</a></li>
                <li><a href="work.html" class="hover:text-obsidian transition-colors">Selected Work</a></li>
                <li><a href="services.html" class="hover:text-obsidian transition-colors">Services</a></li>
                <li><a href="packages.html" class="hover:text-obsidian transition-colors">Packages</a></li>
                <li><a href="estimator.html" class="hover:text-obsidian transition-colors">Cost Estimator</a></li>
              </ul>
            </div>

            <div class="lg:col-span-3">
              <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian mb-4">Studio</p>
              <ul class="space-y-2.5 text-sm text-muted">
                <li><a href="process.html" class="hover:text-obsidian transition-colors">Our 4-Step Process</a></li>
                <li><a href="about.html" class="hover:text-obsidian transition-colors">About &amp; Leadership</a></li>
                <li><a href="faq.html" class="hover:text-obsidian transition-colors">Client FAQ</a></li>
                <li><a href="contact.html" class="hover:text-obsidian transition-colors">Contact &amp; Inquiry Form</a></li>
              </ul>
            </div>

            <div class="lg:col-span-3 space-y-2.5">
              <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian mb-4">Direct Contact</p>
              <p class="text-sm text-muted">
                <a href="mailto:umagauritammewar@gmail.com" class="hover:text-obsidian font-medium text-obsidian break-all">umagauritammewar@gmail.com</a>
              </p>
              <p class="text-sm text-muted">
                <a href="https://wa.me/919579266344" target="_blank" rel="noopener noreferrer" class="hover:text-obsidian font-medium text-obsidian">+91 9579266344 (WhatsApp)</a>
              </p>
              <p class="text-xs text-muted pt-1">Nanded, Maharashtra, India · Pan-India Remote</p>
              <div class="pt-3">
                <button onclick="openPitchModal()" class="btn-obsidian rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em]">
                  Request a Proposal &rarr;
                </button>
              </div>
            </div>
          </div>

          <div class="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
            <p>© 2026 GraphUX Creative. All rights reserved.</p>
            <div class="flex items-center gap-6">
              <button onclick="openLegalModal('privacy')" class="hover:text-obsidian transition-colors">Privacy Policy</button>
              <button onclick="openLegalModal('terms')" class="hover:text-obsidian transition-colors">Terms of Engagement</button>
            </div>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/919579266344?text=Hello%20GraphUX%20Creative%2C%20I%20would%20like%20to%20discuss%20a%20design%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat with GraphUX Creative on WhatsApp"
        class="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-obsidian hover:bg-gold text-ivory hover:text-obsidian border border-gold/40 shadow-xl flex items-center justify-center transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.999 4.482-9.999 10 0 1.763.46 3.486 1.335 5.004L2 22l5.129-1.345A9.96 9.96 0 0 0 12.031 22c5.515 0 10-4.483 10-10s-4.485-10-10-10zm5.826 14.132c-.246.692-1.433 1.324-1.976 1.404-.503.074-1.153.105-1.86-.12-.43-.137-.983-.32-1.693-.627-2.976-1.284-4.92-4.294-5.068-4.492-.148-.197-1.209-1.61-1.209-3.07 0-1.46.764-2.178 1.035-2.474.271-.296.592-.37.789-.37.197 0 .395.002.567.01.182.009.427-.07.668.51.246.592.838 2.048.912 2.196.074.148.123.32.025.518-.099.197-.148.32-.296.493-.148.173-.312.386-.444.518-.148.148-.302.31-.13.606.173.296.767 1.266 1.647 2.05 1.132 1.01 2.086 1.323 2.382 1.471.296.148.469.123.642-.074.173-.197.74-.863.937-1.159.197-.296.395-.247.666-.148.271.099 1.726.814 2.022.962.296.148.493.222.567.345.074.123.074.715-.172 1.407z"/>
        </svg>
      </a>

      <div id="detail-modal" class="modal-overlay fixed inset-0 z-50 bg-obsidian/55 backdrop-blur-sm flex items-center justify-center p-4" onclick="if(event.target === this) closeModal('detail-modal')">
        <div class="modal-panel bg-alabaster border border-gold/30 rounded-2xl max-w-lg w-full max-h-[88vh] overflow-y-auto p-7 sm:p-9 shadow-2xl relative">
          <button onclick="closeModal('detail-modal')" aria-label="Close" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-ivory hover:bg-goldsoft text-obsidian font-bold flex items-center justify-center border border-obsidian/10 z-10">✕</button>
          <div id="detail-modal-body"></div>
        </div>
      </div>

      <div id="pitch-modal" class="modal-overlay fixed inset-0 z-50 bg-obsidian/55 backdrop-blur-sm flex items-center justify-center p-4" onclick="if(event.target === this) closeModal('pitch-modal')">
        <div class="modal-panel bg-alabaster border border-gold/30 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-9 shadow-2xl relative">
          <button onclick="closeModal('pitch-modal')" aria-label="Close" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-ivory hover:bg-goldsoft text-obsidian font-bold flex items-center justify-center border border-obsidian/10">✕</button>
          <div class="mb-6">
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-1">Client Brief</p>
            <h3 class="font-display text-3xl font-semibold text-obsidian">Start a Project</h3>
            <p class="text-xs text-muted mt-1">Send your structured brief directly via WhatsApp or Email.</p>
          </div>
          <form onsubmit="submitPitchModal(event)" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-obsidian mb-1.5">Full Name *</label>
                <input id="modal-name" type="text" required placeholder="e.g. Rohan Deshmukh" class="w-full bg-ivory border border-obsidian/15 focus:border-gold rounded-xl px-3.5 py-2.5 text-sm focus:outline-none">
              </div>
              <div>
                <label class="block text-xs font-semibold text-obsidian mb-1.5">Email / WhatsApp *</label>
                <input id="modal-contact" type="text" required placeholder="name@company.com / +91..." class="w-full bg-ivory border border-obsidian/15 focus:border-gold rounded-xl px-3.5 py-2.5 text-sm focus:outline-none">
              </div>
            </div>
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-obsidian mb-1.5">City / State (India)</label>
                <input id="modal-location" type="text" placeholder="e.g. Mumbai, Maharashtra" class="w-full bg-ivory border border-obsidian/15 focus:border-gold rounded-xl px-3.5 py-2.5 text-sm focus:outline-none">
              </div>
              <div>
                <label class="block text-xs font-semibold text-obsidian mb-1.5">Estimated Budget (INR)</label>
                <select id="modal-budget" class="w-full bg-ivory border border-obsidian/15 focus:border-gold rounded-xl px-3.5 py-2.5 text-sm focus:outline-none">
                  <option>Under ₹15,000</option>
                  <option selected>₹15,000 – ₹40,000</option>
                  <option>₹40,000 – ₹1,00,000</option>
                  <option>₹1,00,000+</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-obsidian mb-2">Select Deliverables</label>
              <div id="modal-deliverables" class="flex flex-wrap gap-2">
                <label class="cursor-pointer"><input type="checkbox" value="Website UI" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Website UI</span></label>
                <label class="cursor-pointer"><input type="checkbox" value="Mobile App UI" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Mobile App UI</span></label>
                <label class="cursor-pointer"><input type="checkbox" value="Wireframes & Prototypes" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Wireframes &amp; Prototypes</span></label>
                <label class="cursor-pointer"><input type="checkbox" value="Website Redesign" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Website Redesign</span></label>
                <label class="cursor-pointer"><input type="checkbox" value="Logo & Brand Identity" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Logo &amp; Brand Identity</span></label>
                <label class="cursor-pointer"><input type="checkbox" value="Instagram Carousels" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Instagram Carousels</span></label>
                <label class="cursor-pointer"><input type="checkbox" value="Posters & Ads" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Posters &amp; Ads</span></label>
                <label class="cursor-pointer"><input type="checkbox" value="Pitch Decks & Brochures" class="sr-only peer"><span class="inline-block px-3 py-1.5 rounded-full border border-obsidian/15 text-xs font-medium bg-ivory peer-checked:bg-obsidian peer-checked:text-goldbright peer-checked:border-obsidian transition-colors">Pitch Decks &amp; Brochures</span></label>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-obsidian mb-1.5">Project Brief *</label>
              <textarea id="modal-brief" required rows="3" placeholder="Tell us about your brand, goals, and timeline..." class="w-full bg-ivory border border-obsidian/15 focus:border-gold rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"></textarea>
            </div>
            <button type="submit" class="btn-obsidian w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em]">
              Prepare &amp; Send Inquiry &rarr;
            </button>
          </form>
        </div>
      </div>
    `;
  }
})();
