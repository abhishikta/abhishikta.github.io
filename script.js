(() => {
  'use strict';

  const data = window.PROFILE_DATA;
  if (!data) return;

  const EXTERNAL_ARROW_SVG = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractDomain(url) {
    try {
      const parsed = new URL(url);
      return parsed.hostname.replace(/^www\./, '');
    } catch {
      return 'external';
    }
  }

  async function copyText(text, buttonEl, defaultLabel) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      if (buttonEl) {
        buttonEl.textContent = 'Copied ✓';
        setTimeout(() => {
          buttonEl.textContent = defaultLabel;
        }, 1800);
      }
    } catch {
      // No-op fallback if clipboard is restricted
    }
  }

  // 1. Populate Identity & Bio Section
  const headerName = document.getElementById('header-name');
  const bioHeading = document.getElementById('bio-heading');
  const bioHeadline = document.getElementById('bio-headline');
  const bioAffiliation = document.getElementById('bio-affiliation');
  const bioContent = document.getElementById('bio-content');
  const focusList = document.getElementById('focus-pills-list');
  const sidebarEmail = document.getElementById('sidebar-email');
  const footerName = document.getElementById('footer-name');
  const footerUpdated = document.getElementById('footer-updated');

  if (headerName) headerName.textContent = data.name;
  if (bioHeading) bioHeading.textContent = data.name;
  if (bioHeadline) bioHeadline.textContent = data.headline;
  if (bioAffiliation) bioAffiliation.textContent = data.affiliation;
  if (sidebarEmail) sidebarEmail.textContent = data.email;
  if (footerName) footerName.textContent = data.name;
  if (footerUpdated) footerUpdated.textContent = data.lastUpdated;

  let currentBioMode = 'full';

  function renderBio(mode) {
    currentBioMode = mode;
    const paragraphs = (data.bios && data.bios[mode]) || data.bios.full || [];
    if (bioContent) {
      bioContent.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    }
  }

  renderBio('full');

  const bioModeBtns = Array.from(document.querySelectorAll('[data-bio-mode]'));
  bioModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      bioModeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderBio(btn.dataset.bioMode);
    });
  });

  const copyBioBtn = document.getElementById('copy-bio-btn');
  if (copyBioBtn) {
    copyBioBtn.addEventListener('click', () => {
      const paragraphs = (data.bios && data.bios[currentBioMode]) || [];
      copyText(paragraphs.join('\n\n'), copyBioBtn, 'Copy Bio');
    });
  }

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      copyText(data.email, copyEmailBtn, 'Copy Email');
    });
  }

  if (focusList && Array.isArray(data.focusAreas)) {
    focusList.innerHTML = data.focusAreas
      .map((area) => `<li class="focus-pill">${escapeHtml(area)}</li>`)
      .join('');
  }

  // 2. Summary Counts & External Profile Links
  const totalRoles = (data.career || []).reduce(
    (sum, org) => sum + ((org.roles && org.roles.length) || 0),
    0
  );
  const statRoles = document.getElementById('stat-roles-count');
  const statPubs = document.getElementById('stat-pubs-count');
  const statTalks = document.getElementById('stat-talks-count');

  if (statRoles) statRoles.textContent = String(totalRoles);
  if (statPubs) statPubs.textContent = String((data.publications || []).length);
  if (statTalks) statTalks.textContent = String((data.talks || []).length);

  const extProfilesList = document.getElementById('external-profiles-list');
  if (extProfilesList && Array.isArray(data.externalProfiles)) {
    extProfilesList.innerHTML = data.externalProfiles
      .map((item, idx) => {
        const domain = extractDomain(item.url);
        return `
          <li>
            <a
              class="ext-profile-link"
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              id="ext-profile-${idx}"
            >
              <span class="ext-profile-left">
                <span class="ext-profile-title">${escapeHtml(item.label)}</span>
                <span class="ext-profile-note">${escapeHtml(item.note || '')}</span>
              </span>
              <span class="ext-domain-tag">
                ${escapeHtml(domain)} ${EXTERNAL_ARROW_SVG}
              </span>
            </a>
          </li>
        `;
      })
      .join('');
  }

  // 3. Render Career Growth Timeline
  const careerContainer = document.getElementById('career-timeline-list');
  if (careerContainer && Array.isArray(data.career)) {
    careerContainer.innerHTML = data.career
      .map((org, orgIndex) => {
        const rolesHtml = (org.roles || [])
          .map((role, roleIndex) => {
            const isLatest = orgIndex === 0 && roleIndex === 0;
            const impactsHtml = (role.impacts || [])
              .map((pt) => `<li>${escapeHtml(pt)}</li>`)
              .join('');

            return `
              <div class="role-step ${isLatest ? 'is-latest' : ''}">
                <div class="role-top-row">
                  <div class="role-title-wrap">
                    <h4 class="role-title">${escapeHtml(role.title)}</h4>
                    ${
                      role.growthBadge
                        ? `<span class="growth-badge">${escapeHtml(role.growthBadge)}</span>`
                        : ''
                    }
                  </div>
                  <span class="role-period">${escapeHtml(role.period)}</span>
                </div>
                <p class="role-summary">${escapeHtml(role.summary)}</p>
                ${impactsHtml ? `<ul class="role-impacts">${impactsHtml}</ul>` : ''}
              </div>
            `;
          })
          .join('');

        return `
          <article class="career-org-block" id="${escapeHtml(org.id || `org-${orgIndex}`)}">
            <div class="career-org-header">
              <h3 class="career-org-name">${escapeHtml(org.organization)}</h3>
              <span class="career-org-meta">
                ${escapeHtml(org.overallPeriod)}${org.location ? ` · ${escapeHtml(org.location)}` : ''}
              </span>
            </div>
            <div class="roles-progression">
              ${rolesHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  // 4. Render Publications & External Papers
  const pubContainer = document.getElementById('publications-list');
  let activePubFilter = 'all';
  let pubSearchQuery = '';

  function formatAuthors(authors) {
    return (authors || [])
      .map((author) =>
        author.toLowerCase().includes(data.name.toLowerCase())
          ? `<strong>${escapeHtml(author)}</strong>`
          : escapeHtml(author)
      )
      .join(', ');
  }

  function renderPublications() {
    if (!pubContainer) return;

    const query = pubSearchQuery.trim().toLowerCase();
    const filtered = (data.publications || []).filter((pub) => {
      const catMatch = activePubFilter === 'all' || pub.category === activePubFilter;
      const textMatch =
        !query ||
        pub.title.toLowerCase().includes(query) ||
        pub.venue.toLowerCase().includes(query) ||
        (pub.summary && pub.summary.toLowerCase().includes(query));
      return catMatch && textMatch;
    });

    if (filtered.length === 0) {
      pubContainer.innerHTML = `<div class="empty-state">No publications match the selected filter.</div>`;
      return;
    }

    pubContainer.innerHTML = filtered
      .map((pub) => {
        const linksHtml = (pub.links || [])
          .map((lnk, i) => {
            const host = extractDomain(lnk.url);
            return `
              <a
                class="ext-link-chip"
                href="${escapeHtml(lnk.url)}"
                target="_blank"
                rel="noopener noreferrer"
                id="${escapeHtml(pub.id)}-link-${i}"
              >
                <span>${escapeHtml(lnk.label)}</span>
                <span class="chip-host">${escapeHtml(host)}</span>
                ${EXTERNAL_ARROW_SVG}
              </a>
            `;
          })
          .join('');

        const abstractBtn = pub.summary
          ? `<button type="button" class="pub-toggle-btn" data-drawer-target="${escapeHtml(pub.id)}-abstract" aria-expanded="false" id="${escapeHtml(pub.id)}-abs-btn">Abstract</button>`
          : '';

        const bibtexBtn = pub.bibtex
          ? `<button type="button" class="pub-toggle-btn" data-drawer-target="${escapeHtml(pub.id)}-bibtex" aria-expanded="false" id="${escapeHtml(pub.id)}-bib-btn">BibTeX</button>`
          : '';

        return `
          <article class="pub-item" id="${escapeHtml(pub.id)}">
            <div class="pub-year-col">
              <span class="pub-year">${escapeHtml(pub.year)}</span>
              <span class="pub-cat-badge">${escapeHtml(pub.categoryLabel)}</span>
            </div>
            <div>
              <p class="pub-venue">${escapeHtml(pub.venue)}</p>
              <h3 class="pub-title">
                <a href="${escapeHtml(pub.primaryUrl)}" target="_blank" rel="noopener noreferrer" id="${escapeHtml(pub.id)}-title-link">
                  ${escapeHtml(pub.title)}
                </a>
              </h3>
              <p class="pub-authors">${formatAuthors(pub.authors)}</p>

              <div class="ext-chip-row">
                ${linksHtml}
                ${abstractBtn}
                ${bibtexBtn}
              </div>

              ${
                pub.summary
                  ? `<div class="pub-drawer" id="${escapeHtml(pub.id)}-abstract" hidden>${escapeHtml(pub.summary)}</div>`
                  : ''
              }
              ${
                pub.bibtex
                  ? `<div class="pub-drawer" id="${escapeHtml(pub.id)}-bibtex" hidden>
                      <div class="bibtex-header">
                        <span>BibTeX Citation</span>
                        <button type="button" class="copy-inline-btn" data-copy-bibtex="${escapeHtml(pub.id)}" id="${escapeHtml(pub.id)}-copy-bib">Copy BibTeX</button>
                      </div>
                      <pre class="bibtex-pre">${escapeHtml(pub.bibtex)}</pre>
                    </div>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  renderPublications();

  // Delegate Abstract & BibTeX toggles inside publications
  if (pubContainer) {
    pubContainer.addEventListener('click', (event) => {
      const toggleBtn = event.target.closest('[data-drawer-target]');
      if (toggleBtn) {
        const targetId = toggleBtn.getAttribute('data-drawer-target');
        const drawer = document.getElementById(targetId);
        if (drawer) {
          const isHidden = drawer.hasAttribute('hidden');
          if (isHidden) {
            drawer.removeAttribute('hidden');
            toggleBtn.setAttribute('aria-expanded', 'true');
          } else {
            drawer.setAttribute('hidden', '');
            toggleBtn.setAttribute('aria-expanded', 'false');
          }
        }
        return;
      }

      const copyBibBtn = event.target.closest('[data-copy-bibtex]');
      if (copyBibBtn) {
        const pubId = copyBibBtn.getAttribute('data-copy-bibtex');
        const pub = (data.publications || []).find((p) => p.id === pubId);
        if (pub && pub.bibtex) {
          copyText(pub.bibtex, copyBibBtn, 'Copy BibTeX');
        }
      }
    });
  }

  const pubFilterBtns = Array.from(document.querySelectorAll('[data-pub-filter]'));
  pubFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pubFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      activePubFilter = btn.dataset.pubFilter;
      renderPublications();
    });
  });

  const pubSearchInput = document.getElementById('pub-search-input');
  if (pubSearchInput) {
    pubSearchInput.addEventListener('input', (e) => {
      pubSearchQuery = e.target.value;
      renderPublications();
    });
  }

  // 5. Render Talks & Presentations
  const talksContainer = document.getElementById('talks-list');
  let activeTalkFilter = 'all';

  function renderTalks() {
    if (!talksContainer) return;

    const filtered = (data.talks || []).filter(
      (talk) => activeTalkFilter === 'all' || talk.type === activeTalkFilter
    );

    if (filtered.length === 0) {
      talksContainer.innerHTML = `<div class="empty-state">No talks match the selected filter.</div>`;
      return;
    }

    talksContainer.innerHTML = filtered
      .map((talk) => {
        const linksHtml = (talk.links || [])
          .map((lnk, idx) => {
            const host = extractDomain(lnk.url);
            return `
              <a
                class="ext-link-chip"
                href="${escapeHtml(lnk.url)}"
                target="_blank"
                rel="noopener noreferrer"
                id="${escapeHtml(talk.id)}-link-${idx}"
              >
                <span>${escapeHtml(lnk.label)}</span>
                <span class="chip-host">${escapeHtml(host)}</span>
                ${EXTERNAL_ARROW_SVG}
              </a>
            `;
          })
          .join('');

        return `
          <article class="talk-item" id="${escapeHtml(talk.id)}">
            <div class="talk-meta-col">
              <span class="talk-date">${escapeHtml(talk.date)}</span>
              <span class="talk-location">${escapeHtml(talk.location)}</span>
            </div>
            <div>
              <div class="talk-event-row">
                <span class="talk-type-badge">${escapeHtml(talk.typeLabel)}</span>
                <span class="talk-event">${escapeHtml(talk.event)}</span>
              </div>
              <h3 class="talk-title">${escapeHtml(talk.title)}</h3>
              <p class="talk-summary">${escapeHtml(talk.summary)}</p>
              <div class="ext-chip-row">
                ${linksHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  renderTalks();

  const talkFilterBtns = Array.from(document.querySelectorAll('[data-talk-filter]'));
  talkFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      talkFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      activeTalkFilter = btn.dataset.talkFilter;
      renderTalks();
    });
  });

  // 6. Print / CV button, Mobile Nav & Scroll Spy
  const printCvBtn = document.getElementById('print-cv-btn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => window.print());
  }

  const mobileNavBtn = document.getElementById('mobile-nav-btn');
  const navList = document.getElementById('primary-nav-list');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  if (mobileNavBtn && navList) {
    mobileNavBtn.addEventListener('click', () => {
      const open = navList.classList.toggle('is-open');
      mobileNavBtn.setAttribute('aria-expanded', String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('is-open');
        mobileNavBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
