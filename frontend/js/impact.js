// Public impact page

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function renderByNeed(rows) {
  const box = document.getElementById('byNeed');
  if (!rows.length) {
    box.innerHTML = '<p class="muted">No completed donations yet.</p>';
    return;
  }
  const total = rows.reduce((sum, r) => sum + r.total, 0);
  box.innerHTML = rows.map((r) => {
    const pct = Math.round((r.total / total) * 100);
    return `
      <div class="bar-row">
        <div><strong>${escapeHtml(needLabel(r.purpose))}</strong><span>${money(r.total)} (${pct}%)</span></div>
        <div class="progress"><span style="width:${Math.max(2, pct)}%"></span></div>
      </div>`;
  }).join('');
}

async function loadImpact() {
  try {
    const { data } = await api('/public/impact');
    const set = (id, text) => { document.getElementById(id).textContent = text; };

    set('totalRaised', money(data.totalRaised));
    set('donationCount', t('from {donations} donations by {donors} donors', { donations: data.donationCount, donors: data.donorCount }));
    set('verifiedFamilies', data.verifiedFamilies);
    set('familiesHelped', t('{helped} received support, {full} fully funded', { helped: data.familiesHelped, full: data.fullyFundedFamilies }));
    set('paidOut', money(data.paidToInstitutions));
    set('paidOutNote', t('{count} payments with a receipt checked by a second person; {waiting} raised but not yet paid out', {
      count: data.confirmedPayouts, waiting: money(data.notYetPaidOut),
    }));
    set('stillNeeded', money(data.stillNeeded));
    set('totalNeed', t('out of {amount} in total', { amount: money(data.totalNeed) }));
    set('updatedAt', t('Figures as of {date}', { date: formatDate(data.updatedAt, true) }));
    renderByNeed(data.byPurpose);
  } catch (err) {
    showMessage(document.getElementById('pageAlert'), err.message);
  }
}

loadImpact();
showTestBanner();
document.addEventListener('langchange', loadImpact);
