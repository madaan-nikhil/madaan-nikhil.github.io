(() => {
  'use strict';

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     Theme Toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (_) {}
      themeBtn.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('primary-nav');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Spy for Sticky Navigation
     ------------------------------------------------------------------------ */
  const sectionAnchors = Array.from(document.querySelectorAll('#primary-nav a[href^="#"]'));
  const trackedSections = sectionAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            sectionAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );
    trackedSections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Generic Filter Groups (Experience & Publications)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const targetSelector = group.getAttribute('data-filter-group');
    const buttons = Array.from(group.querySelectorAll('.filter-btn'));
    const items = Array.from(document.querySelectorAll(targetSelector));

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        items.forEach((item) => {
          if (filter === 'all') {
            item.classList.remove('is-hidden');
            return;
          }
          const tags = (item.getAttribute('data-tags') || '').split(',').map((t) => t.trim());
          item.classList.toggle('is-hidden', !tags.includes(filter));
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     Publication Abstract & BibTeX Toggles
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-drawer-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-drawer-toggle');
      const drawer = document.getElementById(targetId);
      if (!drawer) return;

      const card = btn.closest('.pub-card');
      const isOpening = drawer.hidden;

      if (card) {
        card.querySelectorAll('.pub-drawer').forEach((d) => {
          d.hidden = true;
        });
        card.querySelectorAll('[data-drawer-toggle]').forEach((b) => {
          b.setAttribute('aria-expanded', 'false');
        });
      }

      if (isOpening) {
        drawer.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     Copy BibTeX to Clipboard
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pre = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!pre) return;
      const text = pre.textContent || '';

      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }

      const orig = btn.textContent;
      btn.textContent = 'Copied';
      btn.classList.add('copied');
      window.setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('copied');
      }, 1600);
    });
  });

  /* ------------------------------------------------------------------------
     Publication Figure Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('figure-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastTrigger = null;

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll('.pub-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        if (!img) return;
        lastTrigger = btn;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = btn.getAttribute('data-caption') || img.alt;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        if (lightboxClose) lightboxClose.focus();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }
})();
