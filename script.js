(() => {
  'use strict';

  // Keep footer year current
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const navLinksList = document.getElementById('primary-nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinksList.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksList.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (event) => {
      if (
        navLinksList.classList.contains('is-open') &&
        !navLinksList.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navLinksList.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active nav highlight on scroll
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('is-active', matches);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // Subtle scroll reveal
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Project category filtering
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      projectCards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Print resume view
  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // Copy email to clipboard
  const copyBtn = document.getElementById('copy-email-btn');
  const emailEl = document.getElementById('email-address-text');
  const copyFeedback = document.getElementById('copy-feedback');
  let copyTimer = null;

  if (copyBtn && emailEl && copyFeedback) {
    copyBtn.addEventListener('click', async () => {
      const email = emailEl.textContent.trim();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        copyFeedback.classList.add('is-visible');
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyFeedback.classList.remove('is-visible');
        }, 2400);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Notes reader drawer data & controls
  const NOTES_DATA = [
    {
      id: 'quiet-corner',
      meta: 'Nov 2026 · Web Craft · 2 min read',
      title: 'Why I Keep a Quiet Corner on the Open Web',
      paragraphs: [
        'Social feeds reward speed and volume, while personal websites reward clarity and continuity. Having a dedicated home at abhishikta.github.io gives ideas a stable address that does not vanish into an algorithmic timeline.',
        'Keeping the site simple — plain HTML, thoughtful CSS, and minimal JavaScript — means there is almost no maintenance overhead. Months from now, updating a project or adding a new essay will feel effortless.'
      ],
      quote: 'A personal website works best when it feels like a well-lit notebook rather than a billboard.'
    },
    {
      id: 'calm-interfaces',
      meta: 'Oct 2026 · Design · 3 min read',
      title: 'Notes on Designing Calm Interfaces',
      paragraphs: [
        'Most interface fatigue comes from visual competition: too many badges, too many borders, and too little hierarchy. When everything shouts for attention, nothing reads clearly.',
        'Pairing a warm, legible serif for headings with a disciplined sans-serif for body copy lets content carry the page. Subtle hairline rules and intentional spacing create structure without heavy boxes.'
      ],
      quote: 'Restraint is rarely about removing utility; it is about letting the important things breathe.'
    },
    {
      id: 'shipping-checklist',
      meta: 'Sep 2026 · Engineering · 2 min read',
      title: 'A Small Checklist Before Shipping',
      paragraphs: [
        'Before merging any branch to production, I like to run a quick five-minute pass from a first-time visitor’s perspective: verify keyboard tab order, check contrast, test mobile navigation, and confirm every link points somewhere real.',
        'Small habits compound. Even on a personal static site, treating accessibility, responsiveness, and semantic structure as defaults builds better instincts for larger systems.'
      ],
      quote: 'Quality is usually visible in the details nobody specifically asked for.'
    }
  ];

  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('note-drawer');
  const drawerMeta = document.getElementById('drawer-note-meta');
  const drawerTitle = document.getElementById('drawer-note-title');
  const drawerContent = document.getElementById('drawer-note-content');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerPrevBtn = document.getElementById('drawer-prev-btn');
  const drawerNextBtn = document.getElementById('drawer-next-btn');
  const readButtons = Array.from(document.querySelectorAll('.note-read-btn'));

  let activeNoteIndex = 0;
  let lastFocusedTrigger = null;

  function renderNote(index) {
    const note = NOTES_DATA[index];
    if (!note || !drawerMeta || !drawerTitle || !drawerContent) return;

    activeNoteIndex = index;
    drawerMeta.textContent = note.meta;
    drawerTitle.textContent = note.title;

    const parts = note.paragraphs.map((text) => `<p>${text}</p>`);
    if (note.quote) {
      parts.push(`<blockquote>${note.quote}</blockquote>`);
    }
    drawerContent.innerHTML = parts.join('');

    if (drawerPrevBtn) {
      drawerPrevBtn.disabled = index === 0;
      drawerPrevBtn.style.opacity = index === 0 ? '0.45' : '1';
    }
    if (drawerNextBtn) {
      drawerNextBtn.disabled = index === NOTES_DATA.length - 1;
      drawerNextBtn.style.opacity = index === NOTES_DATA.length - 1 ? '0.45' : '1';
    }
  }

  function openDrawer(noteId, triggerEl) {
    const idx = NOTES_DATA.findIndex((n) => n.id === noteId);
    if (idx === -1 || !drawer || !backdrop) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    renderNote(idx);

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (drawerCloseBtn) {
      drawerCloseBtn.focus();
    }
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;

    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  readButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openDrawer(btn.dataset.noteId, btn);
    });
  });

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeDrawer);
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }
  if (drawerPrevBtn) {
    drawerPrevBtn.addEventListener('click', () => {
      if (activeNoteIndex > 0) renderNote(activeNoteIndex - 1);
    });
  }
  if (drawerNextBtn) {
    drawerNextBtn.addEventListener('click', () => {
      if (activeNoteIndex < NOTES_DATA.length - 1) renderNote(activeNoteIndex + 1);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });
})();
