(() => {
  const ICONS = {
    bone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/></svg>',
    brain: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>',
    heart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
    sparkle: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.4l-1.9-5.8L4 10.7l6.1-1.9L12 3Z"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    scalpel: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    drop: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
    stethoscope: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>'
  };

  let allDepartments = [];

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  // 1. Dynamic Responsive Navbar (inline when it fits, native popover otherwise)
  function initResponsiveNavbar() {
    const header = document.getElementById('site-header');
    const inner = header?.querySelector('.header-inner');
    const menu = document.getElementById('site-menu');
    if (!header || !inner || !menu) return;

    let lastWidth = header.clientWidth;

    const measure = () => {
      const wasOpen = menu.matches?.(':popover-open') ?? false;
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth;
      if (!fits) {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && menu.showPopover) {
          try { menu.showPopover(); } catch { /* noop */ }
        }
      }

      requestAnimationFrame(() => header.classList.remove('is-measuring'));
    };

    measure();
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        const w = header.clientWidth;
        if (header.classList.contains('is-wide') || w > lastWidth) {
          measure();
        }
        lastWidth = w;
      });
      ro.observe(header);
      ro.observe(menu);
    } else {
      window.addEventListener('resize', measure);
    }

    // Close mobile popover when tapping a section link
    menu.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link && !header.classList.contains('is-wide') && menu.hidePopover) {
        try { menu.hidePopover(); } catch { /* noop */ }
      }
    });
  }

  // 2. Render Data-Driven Sections from data/hospital-data.json
  function renderDepartments(filter = 'all') {
    const grid = document.getElementById('dept-grid');
    if (!grid) return;

    const items = filter === 'all'
      ? allDepartments
      : allDepartments.filter((d) => d.category === filter);

    grid.innerHTML = items.map((dept) => `
      <article class="dept-card">
        <div class="dept-icon">${ICONS[dept.icon] || ICONS.scalpel}</div>
        <h3>${escapeHtml(dept.name)}</h3>
        <p>${escapeHtml(dept.short)}</p>
        <ul class="dept-procedures">
          ${dept.procedures.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
        <button type="button" class="dept-card-action" data-open-booking data-preset-dept="${escapeHtml(dept.name)}">
          Book consultation &rarr;
        </button>
      </article>
    `).join('');
  }

  function renderSchemes(schemes) {
    const grid = document.getElementById('scheme-grid');
    if (!grid) return;
    grid.innerHTML = schemes.map((s) => `
      <article class="scheme-card">
        <div class="scheme-top">
          <h3>${escapeHtml(s.name)}</h3>
          <span class="scheme-badge">${escapeHtml(s.badge)}</span>
        </div>
        <div class="scheme-full">${escapeHtml(s.fullName)}</div>
        <p>${escapeHtml(s.summary)}</p>
      </article>
    `).join('');
  }

  function getInitials(name) {
    return name
      .replace(/^Dr\.\s*/i, '')
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
  }

  function renderDoctors(doctors) {
    const grid = document.getElementById('doctor-grid');
    if (!grid) return;
    grid.innerHTML = doctors.map((doc) => `
      <article class="doctor-card">
        <div class="doctor-avatar" aria-hidden="true">${escapeHtml(getInitials(doc.name))}</div>
        <h3>${escapeHtml(doc.name)}</h3>
        <div class="doctor-role">${escapeHtml(doc.role)}</div>
        <div class="doctor-dept">${escapeHtml(doc.department)}</div>
        <div class="doctor-meta">
          <span>${escapeHtml(doc.availability)}</span>
          <span class="doctor-tag">${doc.verified ? 'Verified' : 'Editable Roster'}</span>
        </div>
      </article>
    `).join('');
  }

  function renderRoadmap(items) {
    const grid = document.getElementById('roadmap-grid');
    if (!grid) return;
    grid.innerHTML = items.map((item) => `
      <article class="roadmap-card">
        <div class="roadmap-phase">${escapeHtml(item.phase)}</div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.detail)}</p>
      </article>
    `).join('');
  }

  function populateDeptSelect(departments) {
    const select = document.getElementById('patient-dept');
    if (!select) return;
    select.innerHTML = '<option value="">Select department</option>' +
      departments.map((d) => `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)}</option>`).join('');
  }

  async function loadHospitalData() {
    try {
      const res = await fetch('data/hospital-data.json');
      if (!res.ok) throw new Error('Failed to load hospital data');
      const data = await res.json();
      allDepartments = data.departments || [];
      renderDepartments('all');
      renderSchemes(data.schemes || []);
      renderDoctors(data.doctors || []);
      renderRoadmap(data.appRoadmap || []);
      populateDeptSelect(allDepartments);
    } catch (err) {
      console.error('Could not load data/hospital-data.json:', err);
    }
  }

  // 3. Department Filter Tabs
  function initFilters() {
    const pills = document.querySelectorAll('.filter-pill');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => {
          p.classList.remove('is-active');
          p.setAttribute('aria-selected', 'false');
        });
        pill.classList.add('is-active');
        pill.setAttribute('aria-selected', 'true');
        renderDepartments(pill.dataset.filter || 'all');
      });
    });
  }

  // 4. Accessible Modal Dialog + Light-Dismiss Fallback + Post-Interaction Validation
  function initBookingDialog() {
    const dialog = document.getElementById('booking-dialog');
    const form = document.getElementById('booking-form');
    const confirmBox = document.getElementById('booking-confirmation');
    const confirmSummary = document.getElementById('confirm-summary');
    const whatsappSend = document.getElementById('whatsapp-send');
    const resetBtn = document.getElementById('booking-reset');
    const dateInput = document.getElementById('patient-date');
    const deptSelect = document.getElementById('patient-dept');

    if (!dialog || !form) return;

    // Default min date to today
    const today = new Date().toISOString().split('T')[0];
    if (dateInput) dateInput.min = today;

    // Open triggers (delegated so dynamically rendered department cards work too)
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-booking]');
      if (!trigger) return;

      const preset = trigger.dataset.presetDept;
      if (preset && deptSelect) {
        deptSelect.value = preset;
      }

      form.hidden = false;
      confirmBox.hidden = true;
      dialog.showModal();
    });

    // Reset returnValue on close to avoid stale values
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });

    // Light-dismiss fallback for browsers without <dialog closedby>
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!isInside) dialog.close();
      });
    }

    // Accessible live-region ARIA synchronization for :user-invalid
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);
    let announceTimer;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const syncFieldAria = (el, announce = false) => {
      if (!el.matches?.('input, select, textarea')) return;
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');
      el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
      linkError(el, invalid);

      if (invalid && announce && el.dataset.error) {
        const errEl = document.getElementById(el.dataset.error);
        if (errEl) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
          announceTimer = setTimeout(() => {
            announcer.textContent = errEl.textContent.trim();
          }, 400);
        }
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    form.addEventListener('blur', (e) => {
      if (!supportsUserInvalid && e.target.checkValidity) {
        const valid = e.target.validity.valid;
        e.target.classList.toggle('user-invalid-fallback', !valid);
        e.target.classList.toggle('user-valid-fallback', valid);
      }
      syncFieldAria(e.target, true);
    }, true);

    form.addEventListener('input', (e) => {
      if (!supportsUserInvalid && e.target.classList.contains('user-invalid-fallback')) {
        const valid = e.target.validity.valid;
        e.target.classList.toggle('user-invalid-fallback', !valid);
        e.target.classList.toggle('user-valid-fallback', valid);
      }
      syncFieldAria(e.target, false);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.querySelectorAll('input, select, textarea').forEach((el) => {
          if (!el.validity.valid) {
            if (!supportsUserInvalid) el.classList.add('user-invalid-fallback');
            syncFieldAria(el, false);
          }
        });
        const firstInvalid = form.querySelector(':invalid');
        firstInvalid?.focus();
        return;
      }

      const fd = new FormData(form);
      const summaryLines = [
        `Hospital: Om Suvam Hospital, Cuttack`,
        `Patient: ${fd.get('name')}`,
        `Mobile: +91 ${fd.get('phone')}`,
        `Department: ${fd.get('department')}`,
        `Preferred Date: ${fd.get('date')}`,
        `Coverage: ${fd.get('scheme')}`
      ];
      const notes = String(fd.get('notes') || '').trim();
      if (notes) summaryLines.push(`Note: ${notes}`);

      const summaryText = summaryLines.join('\n');
      confirmSummary.textContent = summaryText;
      whatsappSend.href = `https://wa.me/919937037485?text=${encodeURIComponent('Hello Om Suvam Hospital, I would like to request an appointment:\n' + summaryText)}`;

      form.hidden = true;
      confirmBox.hidden = false;
    });

    resetBtn?.addEventListener('click', () => {
      form.reset();
      form.querySelectorAll('input, select, textarea').forEach((el) => {
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
      });
      confirmBox.hidden = true;
      form.hidden = false;
    });
  }

  // 5. Progressive Web App (PWA) Install Hook & Service Worker Registration
  function initPWA() {
    const installBtn = document.getElementById('install-pwa-btn');
    const pwaStatus = document.getElementById('pwa-status');
    let deferredPrompt = null;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn && pwaStatus) {
        installBtn.hidden = false;
        pwaStatus.hidden = true;
      }
    });

    installBtn?.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.hidden = true;
      if (pwaStatus) {
        pwaStatus.hidden = false;
        pwaStatus.textContent = 'App Installed';
      }
    });

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {
        /* Registration fails silently on unsupported local previews */
      });
    }
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initResponsiveNavbar();
  initFilters();
  initBookingDialog();
  initPWA();
  loadHospitalData();
})();
