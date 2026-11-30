(() => {
  'use strict';

  const data = window.PROFILE_DATA;
  if (!data) return;

  const ARROW_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;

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
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return '';
    }
  }

  // 1. Identity, Bio & Pillars
  const brandEl = document.getElementById('brand-link');
  const avatarEl = document.getElementById('profile-avatar');
  const nameEl = document.getElementById('profile-name');
  const titleEl = document.getElementById('profile-title');
  const submetaEl = document.getElementById('profile-submeta');
  const bioEl = document.getElementById('profile-bio');
  const linksEl = document.getElementById('profile-links');
  const pillarsEl = document.getElementById('pillars-grid');
  const footerCopy = document.getElementById('footer-copy');

  if (brandEl) brandEl.textContent = data.name;
  if (avatarEl && data.avatar) {
    avatarEl.src = data.avatar;
    avatarEl.alt = data.name;
  }
  if (nameEl) nameEl.textContent = data.name;
  if (titleEl) {
    titleEl.innerHTML = `<strong>${escapeHtml(data.role)}</strong> &middot; ${escapeHtml(data.company)}`;
  }
  if (submetaEl) {
    const parts = [data.subRole, data.location].filter(Boolean).map(escapeHtml);
    submetaEl.innerHTML = parts.join(' &middot; ');
  }
  if (bioEl) bioEl.textContent = data.bio;
  if (footerCopy) {
    footerCopy.innerHTML = `&copy; ${new Date().getFullYear()} ${escapeHtml(data.name)}`;
  }

  if (linksEl && Array.isArray(data.links)) {
    linksEl.innerHTML = data.links
      .map(
        (lnk, idx) => `
        <li>
          <a class="ext-pill-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" id="profile-link-${idx}">
            <span>${escapeHtml(lnk.label)}</span>
            ${ARROW_SVG}
          </a>
        </li>`
      )
      .join('');
  }

  if (pillarsEl && Array.isArray(data.pillars)) {
    pillarsEl.innerHTML = data.pillars
      .map((p, pIdx) => {
        const pillarLinksHtml =
          Array.isArray(p.links) && p.links.length > 0
            ? `<div class="pillar-links">
                ${p.links
                  .map(
                    (lnk, lIdx) => `
                  <a class="pillar-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" id="pillar-${pIdx}-link-${lIdx}">
                    <span>${escapeHtml(lnk.label)}</span>
                    ${ARROW_SVG}
                  </a>`
                  )
                  .join('')}
              </div>`
            : '';

        return `
          <article class="pillar-card">
            <div>
              <h2 class="pillar-title">${escapeHtml(p.title)}</h2>
              <p class="pillar-desc">${escapeHtml(p.description)}</p>
            </div>
            ${pillarLinksHtml}
          </article>
        `;
      })
      .join('');
  }

  // 2. Experience & Career Trajectory
  const careerList = document.getElementById('career-list');
  if (careerList && Array.isArray(data.career)) {
    careerList.innerHTML = data.career
      .map((org, orgIdx) => {
        const roles = org.roles || [];
        const rolesHtml = roles
          .map((role, roleIdx) => {
            const isCurrent = orgIdx === 0 && roleIdx === 0;
            const showRolePeriod = roles.length > 1 && role.period;
            const bulletsHtml =
              Array.isArray(role.bullets) && role.bullets.length > 0
                ? `<ul class="role-bullets">${role.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
                : '';
            const tagsHtml =
              Array.isArray(role.tags) && role.tags.length > 0
                ? `<ul class="role-tags">${role.tags.map((t) => `<li class="role-tag">${escapeHtml(t)}</li>`).join('')}</ul>`
                : '';
            const relatedLinksHtml =
              Array.isArray(role.relatedLinks) && role.relatedLinks.length > 0
                ? `<div class="role-related">
                    <span class="role-related-label">Featured &amp; Mentioned In:</span>
                    <div class="role-related-links">
                      ${role.relatedLinks
                        .map((lnk, rIdx) => {
                          const domain = extractDomain(lnk.url);
                          return `
                            <a
                              class="entry-ext-btn role-ext-btn"
                              href="${escapeHtml(lnk.url)}"
                              target="_blank"
                              rel="noopener noreferrer"
                              id="org-${orgIdx}-role-${roleIdx}-link-${rIdx}"
                            >
                              <span>${escapeHtml(lnk.label)}</span>
                              ${domain ? `<span class="entry-ext-domain">${escapeHtml(domain)}</span>` : ''}
                              ${ARROW_SVG}
                            </a>
                          `;
                        })
                        .join('')}
                    </div>
                  </div>`
                : '';

            return `
              <div class="role-item ${isCurrent ? 'is-current' : ''}">
                <div class="role-header">
                  <h4 class="role-title">${escapeHtml(role.title)}</h4>
                  ${showRolePeriod ? `<span class="role-period">${escapeHtml(role.period)}</span>` : ''}
                </div>
                ${bulletsHtml}
                ${tagsHtml}
                ${relatedLinksHtml}
              </div>
            `;
          })
          .join('');

        const metaParts = [org.tenure, org.location].filter(Boolean).map(escapeHtml);

        return `
          <article class="company-block">
            <div class="company-header">
              <h3 class="company-name">${escapeHtml(org.company)}</h3>
              <span class="company-meta">${metaParts.join(' · ')}</span>
            </div>
            <div class="company-roles">
              ${rolesHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  // 3. Papers, Talks & Mentions
  const entriesList = document.getElementById('entries-list');
  if (entriesList && Array.isArray(data.papersAndTalks)) {
    entriesList.innerHTML = data.papersAndTalks
      .map((entry, idx) => {
        const titleHtml = entry.titleUrl
          ? `<a href="${escapeHtml(entry.titleUrl)}" target="_blank" rel="noopener noreferrer" id="entry-title-${idx}">${escapeHtml(entry.title)}</a>`
          : escapeHtml(entry.title);

        const matchedTopicsHtml =
          Array.isArray(entry.matchedTopics) && entry.matchedTopics.length > 0
            ? entry.matchedTopics
                .map((topic) => `<span class="entry-topic-tag">${escapeHtml(topic)}</span>`)
                .join('')
            : '';

        const quoteHtml = entry.quote
          ? `<blockquote class="entry-quote">${escapeHtml(entry.quote)}</blockquote>`
          : '';

        const linksHtml = (entry.links || [])
          .map((lnk, lIdx) => {
            const domain = extractDomain(lnk.url);
            return `
              <a
                class="entry-ext-btn"
                href="${escapeHtml(lnk.url)}"
                target="_blank"
                rel="noopener noreferrer"
                id="entry-${idx}-link-${lIdx}"
              >
                <span>${escapeHtml(lnk.label)}</span>
                ${domain ? `<span class="entry-ext-domain">${escapeHtml(domain)}</span>` : ''}
                ${ARROW_SVG}
              </a>
            `;
          })
          .join('');

        const abstractHtml =
          Array.isArray(entry.abstractParagraphs) && entry.abstractParagraphs.length > 0
            ? `
              <details class="entry-abstract" id="entry-abstract-${idx}">
                <summary>${escapeHtml(entry.abstractLabel || 'Read full abstract')}</summary>
                <div class="entry-abstract-body">
                  ${entry.abstractParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                </div>
              </details>
            `
            : '';

        return `
          <article class="entry-card">
            <div class="entry-top">
              <div class="entry-badges-row">
                <span class="entry-badge">${escapeHtml(entry.type)}</span>
                ${matchedTopicsHtml}
              </div>
              <span class="entry-year">${escapeHtml(entry.year)}</span>
            </div>
            <h3 class="entry-title">${titleHtml}</h3>
            <p class="entry-meta">${escapeHtml(entry.meta)}</p>
            <p class="entry-summary">${escapeHtml(entry.summary)}</p>
            ${quoteHtml}
            <div class="entry-links">
              ${linksHtml}
            </div>
            ${abstractHtml}
          </article>
        `;
      })
      .join('');
  }

  // 4. Education
  const eduList = document.getElementById('education-list');
  if (eduList && Array.isArray(data.education)) {
    eduList.innerHTML = data.education
      .map(
        (edu) => `
        <article class="edu-card">
          <span class="edu-period">${escapeHtml(edu.period)}</span>
          <h3 class="edu-school">${escapeHtml(edu.institution)}</h3>
          <p class="edu-degree">${escapeHtml(edu.degree)}</p>
          ${edu.detail ? `<p class="edu-detail">${escapeHtml(edu.detail)}</p>` : ''}
        </article>`
      )
      .join('');
  }
})();
