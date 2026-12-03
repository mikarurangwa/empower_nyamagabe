// Verified families: cards on the home page and in the donor dashboard

function payoutLine(f) {
  if (f.paidToInstitution > 0 && f.paidToInstitution >= f.funded && f.remaining <= 0) {
    return `<span class="payout paid">${icon('circle-check')}${escapeHtml(t('Paid to the institution, receipt checked'))}</span>`;
  }
  if (f.paidToInstitution > 0) {
    return `<span class="payout partly">${icon('receipt')}${escapeHtml(t('{amount} paid to the institution so far', { amount: money(f.paidToInstitution) }))}</span>`;
  }
  if (f.remaining <= 0) {
    return `<span class="payout waiting">${icon('clock-rotate-left')}${escapeHtml(t('Fully funded, payment to the institution in progress'))}</span>`;
  }
  return '';
}

function familyCard(f) {
  const pct = f.needAmount > 0 ? Math.min(100, Math.round((f.funded / f.needAmount) * 100)) : 0;
  const done = f.remaining <= 0;
  const needIcon = f.needType === 'health' ? 'heart-pulse' : 'book-open';

  return `
    <article class="family-card">
      <div class="family-top">
        <span class="tag ${escapeHtml(f.needType)}">${icon(needIcon)}${escapeHtml(needLabel(f.needType))}</span>
        <span class="family-code">${escapeHtml(f.familyCode)}</span>
      </div>
      <p class="family-desc">${escapeHtml(f.description)}</p>
      <div class="family-meta">
        <span>${icon('location-dot')}${escapeHtml(t('{sector} sector', { sector: f.sector }))}</span>
        <span>Ubudehe ${escapeHtml(f.ubudeheCategory)}</span>
        <span class="verified">${icon('circle-check')}${escapeHtml(t('Checked by two people'))}</span>
      </div>
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
      <div class="family-amounts">${escapeHtml(t('{raised} raised of {need}', { raised: money(f.funded), need: money(f.needAmount) }))}</div>
      ${payoutLine(f)}
      ${done
        ? `<button type="button" class="btn btn-outline btn-block" disabled>${escapeHtml(t('Fully funded'))}</button>`
        : `<button type="button" class="btn btn-primary btn-block" data-donate="${f.id}">${escapeHtml(t('Donate to this family'))}</button>`}
    </article>`;
}

// Grey placeholder cards while the list loads, so the page doesn't jump
const skeletonCards = (n = 3) => Array.from({ length: n }, () => `
  <div class="family-card skeleton" aria-hidden="true">
    <span class="sk sk-tag"></span><span class="sk sk-line"></span><span class="sk sk-line short"></span>
    <span class="sk sk-bar"></span><span class="sk sk-btn"></span>
  </div>`).join('');

function renderFamilies(mountId, filter) {
  const mount = $(mountId);
  if (state.familiesStatus === 'loading') {
    mount.innerHTML = skeletonCards() + (state.slowServer
      ? `<p class="loading-note">${escapeHtml(t('The server is waking up after a quiet period. This can take up to a minute on the free hosting plan…'))}</p>`
      : '');
    return;
  }
  if (state.familiesStatus === 'error') {
    mount.innerHTML = `<div class="empty-state">${escapeHtml(t('We could not load the families.'))} ${escapeHtml(state.familiesError || '')}
      <button type="button" class="btn btn-outline btn-sm" data-retry-families style="margin-left:.5rem">${escapeHtml(t('Try again'))}</button></div>`;
    return;
  }
  mount.removeAttribute('aria-busy');
  const list = state.families.filter((f) => filter === 'all' || f.needType === filter);
  mount.innerHTML = list.length
    ? list.map(familyCard).join('')
    : `<p class="empty-state">${escapeHtml(t('No families to show here yet. They appear once a second person has verified them.'))}</p>`;
}

function renderOverviewFamilies() {
  if (state.familiesStatus !== 'ready') {
    $('overviewFamilies').innerHTML = `<p class="muted">${escapeHtml(t('Loading…'))}</p>`;
    return;
  }
  const open = state.families.filter((f) => f.remaining > 0).slice(0, 4);
  $('overviewFamilies').innerHTML = open.length
    ? open.map((f) => `
        <div class="mini-family">
          <div>
            <strong>${escapeHtml(f.familyCode)}</strong>, ${escapeHtml(needLabel(f.needType))}
            <div class="muted">${escapeHtml(t('{amount} still needed in {sector}', { amount: money(f.remaining), sector: f.sector }))}</div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-donate="${f.id}">${escapeHtml(t('Donate'))}</button>
        </div>`).join('')
    : `<p class="empty-state">${escapeHtml(t('Every listed family is fully funded right now.'))}</p>`;
}

function renderAllFamilyLists() {
  renderFamilies('landingFamilies', state.landingFilter);
  renderFamilies('dashFamilies', state.dashFilter);
  renderOverviewFamilies();
}

// Loads the list with a time limit and one automatic retry. Before, a failed or slow
// request (e.g. the free host waking up) silently showed "no families".
let familiesRequest = null;
function loadFamilies() {
  if (familiesRequest) return familiesRequest;
  state.familiesStatus = 'loading';
  state.slowServer = false;
  renderAllFamilyLists();
  const slowTimer = setTimeout(() => { state.slowServer = true; renderAllFamilyLists(); }, 4000);

  const attempt = async (tries) => {
    try {
      const { data } = await api('/families/verified', { timeoutMs: 60000 });
      return data;
    } catch (err) {
      if (tries > 1 && err.status !== 404) {
        await new Promise((r) => setTimeout(r, 2500));
        return attempt(tries - 1);
      }
      throw err;
    }
  };

  familiesRequest = attempt(2)
    .then((data) => {
      state.families = data;
      state.familiesStatus = 'ready';
    })
    .catch((err) => {
      state.familiesStatus = 'error';
      state.familiesError = err.message;
    })
    .finally(() => {
      clearTimeout(slowTimer);
      familiesRequest = null;
      renderAllFamilyLists();
    });
  return familiesRequest;
}
