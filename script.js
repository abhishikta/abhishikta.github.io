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

  // Identity & Bio
  const brandEl = document.getElementById('brand-link');
  const avatarEl = document.getElementById('profile-avatar');
  const nameEl = document.getElementById('profile-name');
  const titleEl = document.getElementById('profile-title');
  const bioEl = document.getElementById('profile-bio');
  const linksEl = document.getElementById('profile-links');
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
  if (bioEl) bioEl.textContent = data.bio;
  if (footerCopy) {
    footerCopy.innerHTML = `&copy; ${new Date().getFullYear()} ${escapeHtml(data.name)}`;
  }

  if (linksEl && Array.isArray(data.links)) {
    linksEl.innerHTML = data.links
      .map(
        (lnk, idx) => `
        <li>
          <a class="ext-inline-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" id="profile-link-${idx}">
            ${escapeHtml(lnk.label)} ${ARROW_SVG}
          </a>
        </li>`
      )
      .join('');
  }

  // Career
  const careerList = document.getElementById('career-list');
  if (careerList && Array.isArray(data.career)) {
    careerList.innerHTML = data.career
      .map((org, orgIdx) => {
        const roles = org.roles || [];
        const rolesHtml = roles
          .map((role, roleIdx) => {
            const isCurrent = orgIdx === 0 && roleIdx === 0;
            const showRolePeriod = !(roles.length === 1 && role.period === org.period);
            return `
              <div class="role-item ${isCurrent ? 'is-current' : ''}">
                <div class="role-header">
                  <h4 class="role-title">${escapeHtml(role.title)}</h4>
                  ${showRolePeriod && role.period ? `<span class="role-period">${escapeHtml(role.period)}</span>` : ''}
                </div>
                ${role.description ? `<p class="role-desc">${escapeHtml(role.description)}</p>` : ''}
              </div>
            `;
          })
          .join('');

        return `
          <article class="company-block">
            <div class="company-header">
              <h3 class="company-name">${escapeHtml(org.company)}</h3>
              <span class="company-meta">
                ${escapeHtml(org.period)}${org.location ? ` · ${escapeHtml(org.location)}` : ''}
              </span>
            </div>
            <div class="company-roles">
              ${rolesHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Papers, Talks & Features
  const entriesList = document.getElementById('entries-list');
  if (entriesList && Array.isArray(data.papersAndTalks)) {
    entriesList.innerHTML = data.papersAndTalks
      .map((entry, idx) => {
        const titleHtml = entry.titleUrl
          ? `<a href="${escapeHtml(entry.titleUrl)}" target="_blank" rel="noopener noreferrer" id="entry-title-${idx}">${escapeHtml(entry.title)}</a>`
          : escapeHtml(entry.title);

        const linksHtml = (entry.links || [])
          .map((lnk, lIdx) => {
            const domain = extractDomain(lnk.url);
            return `
              <a
                class="entry-ext-link"
                href="${escapeHtml(lnk.url)}"
                target="_blank"
                rel="noopener noreferrer"
                id="entry-${idx}-link-${lIdx}"
              >
                <span>${escapeHtml(lnk.label)}</span>
                ${domain ? `<span class="entry-ext-domain">(${escapeHtml(domain)})</span>` : ''}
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
          <article class="entry-item">
            <div class="entry-side">
              <span class="entry-year">${escapeHtml(entry.year)}</span>
              <span class="entry-type">${escapeHtml(entry.type)}</span>
            </div>
            <div>
              <h3 class="entry-title">${titleHtml}</h3>
              <p class="entry-meta">${escapeHtml(entry.meta)}</p>
              <p class="entry-summary">${escapeHtml(entry.summary)}</p>
              <div class="entry-links">
                ${linksHtml}
              </div>
              ${abstractHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Education
  const eduList = document.getElementById('education-list');
  if (eduList && Array.isArray(data.education)) {
    eduList.innerHTML = data.education
      .map(
        (edu) => `
        <div class="edu-row">
          <div>
            <h3 class="edu-school">${escapeHtml(edu.institution)}</h3>
            <p class="edu-degree">${escapeHtml(edu.degree)}</p>
          </div>
          <span class="edu-period">${escapeHtml(edu.period)}</span>
        </div>`
      )
      .join('');
  }
})();
