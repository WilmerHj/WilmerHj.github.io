/* Interactions for the robot vacuum presentation website. */
(() => {
  'use strict';

  const CLEAN_MODES = {
    quiet: {
      name: 'Quiet',
      desc: 'For evening or weekend cleaning. Lower fan speed without carpet boost and 80% drive speed for quieter operation.',
      values: { main: 60, side: 30, sideWall: 45, fan: 50, fanCarpet: 50, speed: 80 },
      carpetNote: 'No boost (disabled in quiet mode)',
    },
    standard: {
      name: 'Standard',
      desc: 'Daily default mode from robot.yaml. Balanced suction that automatically steps up to 100% on carpet.',
      values: { main: 80, side: 45, sideWall: 70, fan: 75, fanCarpet: 100, speed: 100 },
      carpetNote: 'Triggered via brush current (off until measured)',
    },
    turbo: {
      name: 'Turbo',
      desc: 'Maximum output on both brushes and the radial fan. Full side-brush speed along the left wall.',
      values: { main: 100, side: 60, sideWall: 100, fan: 100, fanCarpet: 100, speed: 100 },
      carpetNote: 'Already at 100%',
    },
  };

  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;
    const sections = links
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
      });
    }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });

    sections.forEach((sec) => observer.observe(sec));
  }

  function initCleaningModes() {
    const btns = {
      quiet: document.getElementById('mode-quiet'),
      standard: document.getElementById('mode-standard'),
      turbo: document.getElementById('mode-turbo'),
    };
    const descEl = document.getElementById('mode-desc');
    const carpetNoteEl = document.getElementById('meter-carpet-note');

    const meters = {
      main: ['meter-main-val', 'meter-main-fill'],
      side: ['meter-side-val', 'meter-side-fill'],
      sideWall: ['meter-sidewall-val', 'meter-sidewall-fill'],
      fan: ['meter-fan-val', 'meter-fan-fill'],
      fanCarpet: ['meter-fancarpet-val', 'meter-fancarpet-fill'],
      speed: ['meter-speed-val', 'meter-speed-fill'],
    };

    function apply(modeKey) {
      const m = CLEAN_MODES[modeKey];
      if (!m) return;
      Object.entries(btns).forEach(([k, b]) => {
        if (b) {
          const active = k === modeKey;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        }
      });
      if (descEl) descEl.textContent = m.desc;
      if (carpetNoteEl) carpetNoteEl.textContent = m.carpetNote;

      Object.entries(meters).forEach(([field, [valId, fillId]]) => {
        const val = m.values[field];
        const vEl = document.getElementById(valId);
        const fEl = document.getElementById(fillId);
        if (vEl) vEl.textContent = `${val}%`;
        if (fEl) fEl.style.width = `${val}%`;
      });
    }

    Object.entries(btns).forEach(([key, btn]) => {
      if (btn) btn.addEventListener('click', () => apply(key));
    });
    apply('standard');
  }

  function initPowerSwitch() {
    const btnRun = document.getElementById('power-mode-run');
    const btnCharge = document.getElementById('power-mode-charge');
    const banner = document.getElementById('power-state-banner');
    const lever = document.getElementById('sch-lever');
    const runWires = document.querySelectorAll('[data-wire="run"]');
    const chargeWires = document.querySelectorAll('[data-wire="charge"]');
    const alwaysWires = document.querySelectorAll('[data-wire="always"]');

    if (!btnRun || !btnCharge) return;

    function setMode(mode) {
      const isRun = mode === 'run';
      btnRun.classList.toggle('is-active', isRun);
      btnRun.setAttribute('aria-pressed', String(isRun));
      btnCharge.classList.toggle('is-active', !isRun);
      btnCharge.setAttribute('aria-pressed', String(!isRun));

      alwaysWires.forEach((w) => {
        w.classList.toggle('is-live', isRun);
        w.classList.toggle('is-live-charge', !isRun);
      });
      runWires.forEach((w) => {
        w.classList.toggle('is-live', isRun);
        w.classList.toggle('is-off', !isRun);
      });
      chargeWires.forEach((w) => {
        w.classList.toggle('is-live-charge', !isRun);
        w.classList.toggle('is-off', isRun);
      });

      if (lever) {
        // Rotate lever line inside SVG between Run (up) and Off/Charge (down)
        lever.setAttribute('y2', isRun ? '100' : '156');
      }

      if (banner) {
        banner.innerHTML = isRun
          ? '<strong>Run mode:</strong> The hold circuit keeps Pololu 2815 (HP) latched on, powering the 16.8 V rail, 5 V regulator, ESP32-S3, and Raspberry Pi 5. The charge port positive pin is physically disconnected — charging cannot start.'
          : '<strong>Off / Charge mode:</strong> The robot 16.8 V and 5 V rails sit at 0 V (fully unpowered). Only the 5 A fuse connects the battery to the 4-pin female XLR jack (NC4FD-LX, pin 4). Shut down Raspberry Pi before switching.';
      }
    }

    btnRun.addEventListener('click', () => setMode('run'));
    btnCharge.addEventListener('click', () => setMode('charge'));
    setMode('run');
  }

  function initTabs() {
    const tabs = Array.from(document.querySelectorAll('.tab-btn[data-tab]'));
    const panels = Array.from(document.querySelectorAll('.tab-panel[data-panel]'));
    if (!tabs.length) return;

    function activate(name) {
      tabs.forEach((t) => {
        const active = t.dataset.tab === name;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        const active = p.dataset.panel === name;
        p.classList.toggle('is-active', active);
        p.hidden = !active;
      });
    }

    tabs.forEach((t) => {
      t.addEventListener('click', () => activate(t.dataset.tab));
    });
    activate(tabs[0].dataset.tab);
  }

  function initPrintFilter() {
    const filterBtns = {
      all: document.getElementById('filter-all'),
      v0: document.getElementById('filter-v0'),
      petg: document.getElementById('filter-petg'),
    };
    const rows = Array.from(document.querySelectorAll('#print-table tbody tr'));
    const countEl = document.getElementById('print-count');
    if (!rows.length) return;

    function apply(kind) {
      Object.entries(filterBtns).forEach(([k, btn]) => {
        if (btn) {
          const active = k === kind;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        }
      });
      let visibleCount = 0;
      rows.forEach((row) => {
        const match = kind === 'all' || row.dataset.material === kind;
        row.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });
      if (countEl) countEl.textContent = `Showing ${visibleCount} of ${rows.length} 3MF files`;
    }

    Object.entries(filterBtns).forEach(([k, btn]) => {
      if (btn) btn.addEventListener('click', () => apply(k));
    });
    apply('all');
  }

  function initLightbox() {
    const box = document.getElementById('lightbox');
    const imgEl = document.getElementById('lightbox-img');
    const capEl = document.getElementById('lightbox-caption');
    const idxEl = document.getElementById('lightbox-index');
    const btnClose = document.getElementById('lightbox-close');
    const btnPrev = document.getElementById('lightbox-prev');
    const btnNext = document.getElementById('lightbox-next');
    if (!box || !imgEl) return;

    const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
    if (!triggers.length) return;
    let current = 0;
    let lastFocused = null;
    const modalControls = [btnClose, btnPrev, btnNext].filter(Boolean);

    box.inert = true;
    box.setAttribute('inert', '');

    function show(i) {
      const wasOpen = box.classList.contains('is-open');
      if (!wasOpen) {
        lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      current = (i + triggers.length) % triggers.length;
      const t = triggers[current];
      imgEl.src = t.dataset.src || '';
      imgEl.alt = t.dataset.caption || '';
      if (capEl) capEl.textContent = t.dataset.caption || '';
      if (idxEl) idxEl.textContent = `${current + 1} / ${triggers.length}`;
      box.inert = false;
      box.removeAttribute('inert');
      box.classList.add('is-open');
      box.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (!wasOpen && btnClose) btnClose.focus();
    }

    function close() {
      if (!box.classList.contains('is-open')) return;
      box.classList.remove('is-open');
      box.setAttribute('aria-hidden', 'true');
      if (box.contains(document.activeElement) && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
      box.inert = true;
      box.setAttribute('inert', '');
      document.body.style.overflow = '';
      if (lastFocused && lastFocused.isConnected && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
      lastFocused = null;
    }

    triggers.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
    });

    if (btnClose) btnClose.addEventListener('click', close);
    if (btnPrev) btnPrev.addEventListener('click', () => {
      if (!box.classList.contains('is-open')) return;
      show(current - 1);
    });
    if (btnNext) btnNext.addEventListener('click', () => {
      if (!box.classList.contains('is-open')) return;
      show(current + 1);
    });

    box.addEventListener('click', (e) => {
      if (e.target === box) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(current - 1);
      else if (e.key === 'ArrowRight') show(current + 1);
      else if (e.key === 'Tab' && modalControls.length) {
        const first = modalControls[0];
        const last = modalControls[modalControls.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !box.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !box.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    items.forEach((el) => io.observe(el));
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!btn) return;

    function sync(theme) {
      document.documentElement.dataset.theme = theme;
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      if (metaTheme) metaTheme.setAttribute('content', isDark ? '#11100F' : '#F5F2EC');
    }

    sync(document.documentElement.dataset.theme || 'dark');

    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      sync(next);
      try { localStorage.setItem('robot-theme', next); } catch (_) { /* ignore */ }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileNav();
    initScrollSpy();
    initCleaningModes();
    initPowerSwitch();
    initTabs();
    initPrintFilter();
    initLightbox();
    initReveal();
  });
})();
