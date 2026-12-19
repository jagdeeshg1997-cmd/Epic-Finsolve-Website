/**
 * Epic Finsolve: Google Sheets backend for the website
 * -----------------------------------------------------
 * 1. Lead form    -> each enquiry is added as a row in the "Leads" tab
 * 2. Status check -> the website looks up a customer's stage in the "Status" tab
 *
 * Setup (about 5 minutes):
 *  a. Create a Google Sheet. Go to Extensions > Apps Script, delete the sample code and paste this file.
 *  b. Click Deploy > New deployment > type "Web app".
 *     Set "Execute as: Me" and "Who has access: Anyone", then click Deploy and copy the URL (it ends in /exec).
 *  c. In the website file, search for "leadWebhook" and paste that URL into both
 *     leadWebhook and statusEndpoint.
 *  d. To update a customer's status, add a row to the "Status" tab:
 *     Phone (10 digits) | Reference | Stage 1-5 | Lender | Note | Updated
 *     Stages: 1 Documents received, 2 Submitted to bank, 3 Under review, 4 Sanctioned, 5 Disbursed
 *     Give each customer their reference number by SMS or WhatsApp.
 *     The website shows status only when both the phone number and the reference match.
 */

const NOTIFY_EMAIL = '';   // optional: an email address that should get each new lead

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'lead') {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sh = tab_('Leads', ['Received', 'Name', 'Phone', 'Loan', 'Amount', 'City', 'Best time', 'Page']);
      sh.appendRow([new Date(), safe_(p.name), "'" + safe_(p.phone), safe_(p.loan), safe_(p.amount),
                    safe_(p.city), safe_(p.time), safe_(p.page)]);
    } finally { lock.releaseLock(); }
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New website enquiry: ' + safe_(p.loan),
        'Name: ' + p.name + '\nPhone: ' + p.phone + '\nLoan: ' + p.loan + '\nAmount: ' + p.amount +
        '\nCity: ' + p.city + '\nBest time: ' + p.time);
    }
  }
  return json_({ ok: true });
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action !== 'status') return json_({ ok: true });
  const phone = String(p.phone || '').replace(/\D/g, '').slice(-10);
  const ref = String(p.ref || '').trim().toLowerCase();
  if (phone.length !== 10 || !ref) return json_({ found: false });
  const rows = tab_('Status', ['Phone', 'Reference', 'Stage (1-5)', 'Lender', 'Note', 'Updated']).getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) {            // newest rows first
    const r = rows[i];
    if (String(r[0]).replace(/\D/g, '').slice(-10) === phone && String(r[1]).trim().toLowerCase() === ref) {
      const updated = r[5] instanceof Date ? Utilities.formatDate(r[5], 'Asia/Kolkata', 'd MMM yyyy') : String(r[5] || '');
      return json_({ found: true, stage: Number(r[2]) || 1, lender: String(r[3] || ''), note: String(r[4] || ''), updated: updated });
    }
  }
  return json_({ found: false });
}

function tab_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(headers); sh.setFrozenRows(1); }
  return sh;
}
function safe_(v) {                       // stop text being read as a spreadsheet formula
  v = String(v == null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
