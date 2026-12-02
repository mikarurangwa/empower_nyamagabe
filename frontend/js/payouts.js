// Payments to schools and health offices (disbursements): leaders and the admin
// record each payment with the institution's receipt, and a second person checks it.

const CHANNEL_LABELS = {
  bank_transfer: 'Bank transfer',
  mobile_money_merchant: 'Mobile Money merchant code',
  sacco: 'SACCO deposit',
  cash_with_receipt: 'Cash with stamped receipt',
};

const payoutState = { payable: [], queue: [], reviewing: null };

function payoutStatusBadge(status) {
  const css = status === 'confirmed' ? 'completed' : status === 'recorded' ? 'pending' : 'rejected';
  const label = status === 'recorded' ? t('Waiting for check') : status === 'confirmed' ? t('Confirmed') : t('Rejected');
  return `<span class="status ${css}">${escapeHtml(label)}</span>`;
}

function renderPayouts() {
  const payable = payoutState.payable.length
    ? payoutState.payable.map((f) => `
        <tr>
          <td><strong>${escapeHtml(f.familyCode)}</strong><div class="muted">${escapeHtml(f.sector)}</div></td>
          <td>${escapeHtml(needLabel(f.needType))}<div class="muted">${money(f.needAmount)}</div></td>
          <td>${money(f.funded)}</td>
          <td><strong>${money(f.available)}</strong></td>
          <td><button type="button" class="btn btn-outline btn-sm" data-pay-family="${f.id}">${escapeHtml(t('Record payment'))}</button></td>
        </tr>`).join('')
    : `<tr><td colspan="5" class="empty">${escapeHtml(t('No donated money is waiting to be paid out.'))}</td></tr>`;

  const queue = payoutState.queue.length
    ? payoutState.queue.map((d) => `
        <tr>
          <td><strong>${escapeHtml(d.familyCode)}</strong></td>
          <td>${escapeHtml(d.institutionName)}<div class="muted">${escapeHtml(t(d.institutionLabel))}</div></td>
          <td>${escapeHtml(d.institutionReference)}<div class="muted">${escapeHtml(d.paidOn)}</div></td>
          <td>${money(d.amount)}</td>
          <td>${escapeHtml(d.recordedByName || '')}</td>
          <td>${payoutStatusBadge(d.status)}</td>
          <td><button type="button" class="btn btn-outline btn-sm" data-payout-review="${d.id}">${escapeHtml(d.status === 'recorded' ? t('Check') : t('View'))}</button></td>
        </tr>`).join('')
    : `<tr><td colspan="7" class="empty">${escapeHtml(t('No payments recorded yet.'))}</td></tr>`;

  document.querySelectorAll('[data-payout-payable]').forEach((el) => { el.innerHTML = payable; });
  document.querySelectorAll('[data-payout-queue]').forEach((el) => { el.innerHTML = queue; });
}

async function loadPayouts() {
  try {
    const [payable, queue] = await Promise.all([api('/disbursements/payable'), api('/disbursements/queue')]);
    payoutState.payable = payable.data;
    payoutState.queue = queue.data;
    renderPayouts();
  } catch (err) {
    if (err.status === 401) return expiredSession();
    document.querySelectorAll('[data-payout-payable], [data-payout-queue]').forEach((el) => {
      el.innerHTML = `<tr><td colspan="7" class="empty">${escapeHtml(err.message)}</td></tr>`;
    });
  }
}

function updateAvailableHint() {
  const f = payoutState.payable.find((x) => String(x.id) === $('payoutFamily').value);
  $('payoutAvailable').textContent = f ? t('{amount} of donations left to pay out', { amount: money(f.available) }) : '';
  if (f) {
    $('payoutAmount').max = f.available;
    if (!$('payoutAmount').value) $('payoutAmount').value = f.available;
  }
}

function openPayoutForm(familyId) {
  if (!payoutState.payable.length) return toast(t('No donated money is waiting to be paid out.'), 'error');
  $('payoutForm').reset();
  $('payoutFamily').innerHTML = `<option value="">${escapeHtml(t('Choose…'))}</option>` + payoutState.payable
    .map((f) => `<option value="${f.id}">${escapeHtml(f.familyCode)}, ${escapeHtml(needLabel(f.needType))} (${money(f.available)})</option>`)
    .join('');
  if (familyId) $('payoutFamily').value = familyId;
  $('payoutDate').max = new Date().toISOString().slice(0, 10);
  $('payoutDate').value = $('payoutDate').max;
  updateAvailableHint();
  $('payoutModal').classList.add('open');
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = () => reject(new Error(t('The receipt file could not be read')));
    reader.readAsDataURL(file);
  });
}

async function submitPayout(e) {
  e.preventDefault();
  const button = $('payoutForm').querySelector('button[type="submit"]');
  if (button.disabled) return;
  const file = $('payoutFile').files[0];
  if (!file) return toast(t('Attach the institution\'s receipt.'), 'error');
  if (file.size > 2 * 1024 * 1024) return toast(t('The receipt file must be 2 MB or smaller'), 'error');

  button.disabled = true;
  try {
    const res = await post('/disbursements', {
      familyId: Number($('payoutFamily').value),
      amount: Number($('payoutAmount').value),
      paidOn: $('payoutDate').value,
      institutionName: $('payoutInstitution').value.trim(),
      institutionReference: $('payoutReference').value.trim(),
      channel: $('payoutChannel').value,
      proofRedacted: $('payoutRedacted').checked,
      proof: { filename: file.name, mime: file.type, data: await readFileAsBase64(file) },
    });
    toast(res.message);
    $('payoutModal').classList.remove('open');
    loadPayouts();
  } catch (err) {
    toast(err.message, 'error');
  } finally {
    button.disabled = false;
  }
}

function openPayoutReview(id) {
  const d = payoutState.queue.find((x) => String(x.id) === String(id));
  if (!d) return;
  payoutState.reviewing = d.id;
  const own = Number(d.recordedBy) === Number(state.user.id);
  const row = (label, value) => `<div class="detail-row"><span>${escapeHtml(t(label))}</span><strong>${escapeHtml(value || '–')}</strong></div>`;

  $('payoutReviewTitle').textContent = `${t('Payment for')} ${d.familyCode}`;
  $('payoutReviewDetails').innerHTML = [
    row('Need', d.needLabel ? t(d.needLabel) : ''),
    row('Paid to', `${d.institutionName} (${t(d.institutionLabel)})`),
    row('Institution receipt number', d.institutionReference),
    row('Amount', money(d.amount)),
    row('Date paid', d.paidOn),
    row('How it was paid', t(CHANNEL_LABELS[d.channel] || d.channel)),
    row('Receipt file', `${d.proof.filename} (${Math.ceil(d.proof.size / 1024)} KB)`),
    row('File fingerprint (SHA-256)', `${d.proof.sha256.slice(0, 16)}…`),
    row('Names covered on file', d.proof.redacted ? t('Yes') : t('No')),
    row('Recorded by', d.recordedByName),
    row('Status', d.status),
    d.status !== 'recorded' ? row('Checked by', d.confirmedByName) + row('Notes', d.reviewNotes) : '',
    own && d.status === 'recorded'
      ? `<p class="alert alert-info" style="margin-top:1rem">${escapeHtml(t('You recorded this payment, so someone else has to check it.'))}</p>`
      : '',
  ].join('');

  $('payoutReviewActions').classList.toggle('hidden', d.status !== 'recorded' || own);
  $('payoutReviewNotes').value = '';
  $('payoutReviewModal').classList.add('open');
}

// Opens the receipt in a new tab. The tab is opened first so it isn't blocked as a popup.
async function openProof(id) {
  const tab = window.open('', '_blank');
  try {
    const { token } = session.get();
    const res = await fetch(`${API_BASE}/disbursements/${id}/proof`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || t('Could not open the receipt'));
    const url = URL.createObjectURL(await res.blob());
    if (tab) tab.location.href = url;
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (err) {
    if (tab) tab.close();
    toast(err.message, 'error');
  }
}

async function decidePayout(decision) {
  const notes = $('payoutReviewNotes').value.trim();
  if (decision === 'reject' && notes.length < 5) return toast(t('Write a short reason for rejecting.'), 'error');
  try {
    const res = await post(`/disbursements/${payoutState.reviewing}/review`, { decision, notes });
    toast(res.message);
    $('payoutReviewModal').classList.remove('open');
    loadPayouts();
    loadFamilies();
  } catch (err) {
    toast(err.message, 'error');
  }
}

document.getElementById('payoutForm').addEventListener('submit', submitPayout);
document.getElementById('payoutFamily').addEventListener('change', () => { $('payoutAmount').value = ''; updateAvailableHint(); });
