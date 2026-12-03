// Donation receipt page

const txRef = new URLSearchParams(window.location.search).get('tx_ref');
const pageAlert = document.getElementById('pageAlert');

function row(label, value) {
  return value ? `<div><dt>${escapeHtml(t(label))}</dt><dd>${escapeHtml(value)}</dd></div>` : '';
}

// What happened to the family's money after it was raised
function renderPayouts(r) {
  const box = document.getElementById('payoutBody');
  const p = r.payout || {};
  const head = `<h3 class="receipt-sub">${escapeHtml(t('Payment to the school or health office'))}</h3>`;
  if (!r.payouts || !r.payouts.length) {
    const msg = p.stage === 'awaiting_payout'
      ? t('The family\'s need is covered. The payment to the institution is being made; its receipt will appear here once a second person has checked it.')
      : t('Not paid yet. The family still needs {amount} before the institution is paid.', { amount: money(Math.max(0, p.need - p.funded)) });
    box.innerHTML = `${head}<p class="muted">${escapeHtml(msg)}</p>`;
    return;
  }
  box.innerHTML = head + r.payouts.map((x) => `
    <div class="payout-receipt">
      <dl>
        ${row('Paid to', `${x.institutionName} (${t(x.institutionLabel)})`)}
        ${row('Amount', money(x.amount))}
        ${row('Date paid', x.paidOn)}
        ${row('Institution receipt number', x.institutionReference)}
        ${row('Checked by a second person on', formatDate(x.confirmedAt, true))}
        ${row('File fingerprint (SHA-256)', x.proofSha256)}
      </dl>
      ${x.proofShared
        ? `<button type="button" class="btn btn-outline btn-sm no-print" data-open-proof="${x.id}">${escapeHtml(t('Open the receipt'))}</button>`
        : `<p class="muted">${escapeHtml(t('The receipt shows personal details, so it is kept by the leaders. You can quote the receipt number to the institution.'))}</p>`}
    </div>`).join('');
}

// Same as in the dashboard: fetch with the login token, then open in a new tab
async function openProof(id) {
  const tab = window.open('', '_blank');
  try {
    const { token } = session.get();
    const res = await fetch(`${API_BASE}/disbursements/${id}/proof`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || t('Could not open the receipt'));
    if (tab) tab.location.href = URL.createObjectURL(await res.blob());
  } catch (err) {
    if (tab) tab.close();
    showMessage(pageAlert, err.message);
  }
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open-proof]');
  if (btn) openProof(btn.dataset.openProof);
});

function renderReceipt(r) {
  const family = r.family.code ? `${r.family.code}, ${r.family.sector} sector` : '';
  document.getElementById('receiptBody').innerHTML = `
    <div class="receipt-grid">
      <div>
        <div class="muted">Amount</div>
        <div class="receipt-total">${money(r.amount)}</div>
        <dl style="margin-top:1rem">
          ${row('Status', r.status)}
          ${row('Date', formatDate(r.date, true))}
          ${row('Family', family)}
          ${row('Paid for', needLabel(r.purpose))}
          ${row('Note', r.note)}
        </dl>
      </div>
      <dl>
        ${row('Donor', r.donor.name)}
        ${row('Email', r.donor.email)}
        ${row('Phone', r.donor.phone)}
        ${row('Reference', r.txRef)}
        ${row('Flutterwave ID', r.providerTransactionId)}
      </dl>
    </div>`;
}

async function loadReceipt() {
  if (!txRef) {
    showMessage(pageAlert, 'This link is missing the donation reference. Open the receipt from your donation history.');
    return;
  }
  try {
    const { receipt } = await api(`/donations/receipt/${encodeURIComponent(txRef)}`);
    renderReceipt(receipt);
    renderPayouts(receipt);
    document.addEventListener('langchange', () => { renderReceipt(receipt); renderPayouts(receipt); });
  } catch (err) {
    showMessage(pageAlert, err.status === 401 ? 'Log in to see this receipt.' : err.message);
  }
}

document.getElementById('printReceipt').addEventListener('click', () => window.print());
document.getElementById('downloadReceipt').addEventListener('click', () => {
  download(`/donations/receipt/${encodeURIComponent(txRef)}/pdf`, `receipt-${txRef}.pdf`)
    .catch((err) => showMessage(pageAlert, err.message));
});

loadReceipt();
showTestBanner();
