import { CAT } from '../data/tripSpots';

const LOGO = 'https://pixelceylontours.com/wp-content/uploads/2026/03/5-scaled.png';

// ── HTML escaping — prevents XSS via user-supplied values in email bodies ──
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sec(label) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px 0"><tr><td style="padding-bottom:8px;border-bottom:1px solid #e5e7eb"><span style="font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#071527">${label}</span></td></tr></table>`;
}

function pill(label, value) {
  return `<td style="padding:0 8px 0 0"><table cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb;border-radius:6px;overflow:hidden;min-width:96px"><tr><td style="background:#f8f9fb;padding:7px 12px 4px"><div style="font-size:8px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#0fb3aa">${esc(label)}</div></td></tr><tr><td style="background:#ffffff;padding:3px 12px 9px"><div style="font-size:12px;font-weight:700;color:#071527;line-height:1.2">${esc(value)}</div></td></tr></table></td>`;
}

function buildItinRows(itinerary) {
  if (!itinerary.length) {
    return `<tr><td colspan="4" style="padding:20px;text-align:center;color:#9ca3af;font-style:italic;font-size:13px">No stops selected</td></tr>`;
  }
  return itinerary.map((s, i) => {
    const dl = s.days < 1 ? 'Half day' : (Math.ceil(s.days) + (s.days > 1 ? ' days' : ' day'));
    const bg = i % 2 === 0 ? '#ffffff' : '#f8f9fb';
    const catLabel = CAT[s.cat]?.label || s.cat;
    return `<tr style="background:${bg}">
      <td style="padding:11px 14px;width:36px;text-align:center;border-bottom:1px solid #e5e7eb;font-size:13px;font-weight:800;color:#f5a100">${i + 1}</td>
      <td style="padding:11px 14px;border-bottom:1px solid #e5e7eb">
        <div style="font-size:13px;font-weight:700;color:#071527">${esc(s.name)}</div>
        <div style="font-size:10px;color:#9ca3af;margin-top:2px">${esc(s.region || '')}</div>
      </td>
      <td style="padding:11px 14px;border-bottom:1px solid #e5e7eb;text-align:center">
        <span style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#0fb3aa;background:rgba(15,179,170,.08);border:1px solid rgba(15,179,170,.2);padding:3px 8px;border-radius:3px">${esc(catLabel)}</span>
      </td>
      <td style="padding:11px 14px;border-bottom:1px solid #e5e7eb;text-align:right;white-space:nowrap">
        <span style="font-size:10px;font-weight:700;color:#071527;background:#f0f2f5;padding:3px 8px;border-radius:3px">${esc(dl)}</span>
      </td>
    </tr>`;
  }).join('');
}

function buildItinTable(itinerary) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:24px">
    <tr style="background:#071527">
      <th style="padding:10px 14px;font-size:8px;font-weight:700;color:rgba(255,255,255,.5);letter-spacing:.14em;text-transform:uppercase;text-align:left;border-bottom:1px solid rgba(255,255,255,.06);width:36px">#</th>
      <th style="padding:10px 14px;font-size:8px;font-weight:700;color:rgba(255,255,255,.5);letter-spacing:.14em;text-transform:uppercase;text-align:left;border-bottom:1px solid rgba(255,255,255,.06)">Destination</th>
      <th style="padding:10px 14px;font-size:8px;font-weight:700;color:rgba(255,255,255,.5);letter-spacing:.14em;text-transform:uppercase;text-align:center;border-bottom:1px solid rgba(255,255,255,.06)">Category</th>
      <th style="padding:10px 14px;font-size:8px;font-weight:700;color:rgba(255,255,255,.5);letter-spacing:.14em;text-transform:uppercase;text-align:right;border-bottom:1px solid rgba(255,255,255,.06)">Recommended Stay</th>
    </tr>
    ${buildItinRows(itinerary)}
  </table>`;
}

function buildMsgBlock(message) {
  if (!message || message === 'No additional notes.') return '';
  // esc() applied, then newlines converted to <br> — safe order
  return sec('Special Requests') +
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr><td style="background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f5a100;border-radius:0 6px 6px 0;padding:14px 18px;font-size:13px;color:#374151;line-height:1.7">${esc(message).replace(/\n/g, '<br>')}</td></tr></table>`;
}

function shell(body, { refNumber, dateStr, refYear }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pixel Ceylon Tours</title></head>
<body style="margin:0;padding:0;background:#f0f2f5;font-family:Arial,Helvetica,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f0f2f5">
<tr><td align="center" style="padding:32px 16px 40px">
<table width="580" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;width:100%">
  <tr><td style="border-radius:10px 10px 0 0;overflow:hidden;padding:0">
    <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#f5a100;height:5px;font-size:0;line-height:0">&nbsp;</td></tr></table>
    <table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#071527"><tr>
      <td style="padding:18px 28px"><img src="${LOGO}" height="32" alt="Pixel Ceylon Tours" style="display:block;height:32px;width:auto"></td>
      <td align="right" style="padding:18px 28px">
        <table cellpadding="0" cellspacing="0" border="0" align="right" style="border:1px solid rgba(15,179,170,.4);border-radius:5px;overflow:hidden">
          <tr><td style="background:rgba(15,179,170,.12);padding:4px 12px 3px;font-size:8px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#0fb3aa;text-align:center">Reference</td></tr>
          <tr><td style="background:rgba(15,179,170,.06);padding:3px 12px 5px;font-size:12px;font-weight:700;color:#f0ece2;letter-spacing:.04em;text-align:center;font-family:Courier,monospace">${esc(refNumber)}</td></tr>
          <tr><td style="background:rgba(0,0,0,.15);padding:2px 12px 4px;font-size:9px;color:rgba(240,236,226,.4);text-align:center">${esc(dateStr)}</td></tr>
        </table>
      </td>
    </tr></table>
    <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#0fb3aa;height:2px;font-size:0;line-height:0">&nbsp;</td></tr></table>
  </td></tr>
  <tr><td style="background:#ffffff;padding:32px 28px 28px">${body}</td></tr>
  <tr><td style="border-radius:0 0 10px 10px;overflow:hidden;padding:0">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#071527">
      <tr><td style="background:#f5a100;height:1px;font-size:0;line-height:0">&nbsp;</td></tr>
      <tr><td style="padding:16px 28px 12px">
        <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="font-size:11px;color:rgba(240,236,226,.4);line-height:1.8">
            <span style="color:#f5a100;font-weight:700">Pixel Ceylon Tours</span> &nbsp;&middot;&nbsp; Sri Lanka Travel Specialists<br>
            <a href="https://pixelceylontours.com" style="color:#0fb3aa;text-decoration:none">pixelceylontours.com</a> &nbsp;&middot;&nbsp;
            <a href="mailto:info@pixelceylontours.com" style="color:#0fb3aa;text-decoration:none">info@pixelceylontours.com</a>
          </td>
          <td align="right" valign="middle" style="font-size:9px;color:rgba(255,255,255,.18);white-space:nowrap;padding-left:12px">${esc(refNumber)}</td>
        </tr></table>
      </td></tr>
      <tr><td style="padding:0 28px"><table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid rgba(255,255,255,.06);font-size:0;line-height:0">&nbsp;</td></tr></table></td></tr>
      <tr><td style="padding:10px 28px 16px">
        <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="font-size:10px;color:rgba(240,236,226,.3);line-height:1.6">
            System developed &amp; maintained by:&nbsp;
            <a href="https://www.facebook.com/profile.php?id=61567913782607" target="_blank" style="color:rgba(15,179,170,.65);text-decoration:none;font-weight:600">Codewave Innovations</a>
          </td>
          <td align="right" style="font-size:10px;color:rgba(240,236,226,.25);white-space:nowrap;padding-left:12px">&copy; All Rights Reserved ${esc(String(refYear))}</td>
        </tr></table>
      </td></tr>
    </table>
  </td></tr>
</table>
</td></tr></table>
</body></html>`;
}

export function buildStaffHtml(data) {
  const { fname, lname, email, phone, month, travellers, budget, duration, message,
    days, km, itinerary, refNumber, refYear, refHours, refMins, dateStr } = data;

  const scCount = itinerary.length;
  const daysStr = `${days} day${days !== 1 ? 's' : ''}`;
  const kmTxt = km > 0 ? ` &nbsp;&middot;&nbsp; ~${km} km` : '';
  // QR encodes only the reference number — no customer PII sent to third-party service
  const qrAdmin = 'https://api.qrserver.com/v1/create-qr-code/?size=144x144&bgcolor=071527&color=0fb3aa&margin=6&format=png&data=' +
    encodeURIComponent(`PCT|${refNumber}`);

  const body =
    // Alert bar
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr>
      <td style="background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f5a100;border-radius:0 6px 6px 0;padding:11px 16px">
        <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="font-size:12px;font-weight:700;color:#92400e">&#9679; New Trip Enquiry Received</td>
          <td align="right" style="font-size:11px;color:#b45309;white-space:nowrap">${esc(dateStr)} &middot; ${esc(refHours)}:${esc(refMins)}</td>
        </tr></table>
      </td>
    </tr></table>` +

    // Guest Details + QR
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr>
      <td style="vertical-align:top;padding-right:20px">` +
        sec('Guest Details') +
        `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
          <tr>
            <td style="background:#f8f9fb;padding:10px 14px;width:52px;border-bottom:1px solid #e5e7eb"><span style="font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af">Name</span></td>
            <td style="background:#ffffff;padding:10px 14px;border-bottom:1px solid #e5e7eb"><span style="font-size:13px;font-weight:700;color:#071527">${esc(fname)} ${esc(lname)}</span></td>
          </tr>
          <tr>
            <td style="background:#f8f9fb;padding:10px 14px;border-bottom:1px solid #e5e7eb"><span style="font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af">Email</span></td>
            <td style="background:#ffffff;padding:10px 14px;border-bottom:1px solid #e5e7eb"><a href="mailto:${esc(email)}" style="font-size:12px;color:#0fb3aa;font-weight:600;text-decoration:none">${esc(email)}</a></td>
          </tr>
          <tr>
            <td style="background:#f8f9fb;padding:10px 14px"><span style="font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af">Phone</span></td>
            <td style="background:#ffffff;padding:10px 14px"><span style="font-size:12px;color:#374151">${esc(phone)}</span></td>
          </tr>
        </table>
      </td>
      <td style="vertical-align:top;width:176px;text-align:center">` +
        sec('Quick Scan') +
        `<table cellpadding="0" cellspacing="0" border="0" align="center" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
          <tr><td style="background:#071527;padding:12px;text-align:center">
            <img src="${qrAdmin}" width="144" height="144" alt="QR Code" style="display:block;width:144px;height:144px;border-radius:4px">
          </td></tr>
          <tr><td style="background:#0fb3aa;padding:7px 10px;text-align:center">
            <span style="font-size:8px;font-weight:700;color:#071527;letter-spacing:.1em;text-transform:uppercase">${esc(refNumber)}</span>
          </td></tr>
        </table>
      </td>
    </tr></table>` +

    // Preferences
    sec('Trip Preferences') +
    `<table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr>` +
      pill('Travel Month', month) +
      pill('Travellers', travellers) +
      pill('Budget', budget) +
      pill('Duration', duration) +
    `</tr></table>` +

    // Itinerary
    sec(`Planned Route &nbsp;&middot;&nbsp; ${scCount} stop${scCount !== 1 ? 's' : ''} &nbsp;&middot;&nbsp; ${esc(daysStr)}${kmTxt}`) +
    buildItinTable(itinerary) +
    buildMsgBlock(message) +

    // Reply CTA
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:4px"><tr>
      <td align="center">
        <a href="mailto:${esc(email)}?subject=Re%3A+Sri+Lanka+Trip+Enquiry+${encodeURIComponent(refNumber)}"
           style="display:inline-block;background:#071527;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:13px 36px;border-radius:6px;letter-spacing:.03em;border:2px solid #071527">
          Reply to ${esc(fname)} ${esc(lname)} &rarr;
        </a>
      </td>
    </tr></table>`;

  return shell(body, { refNumber, dateStr, refYear });
}

export function buildCustHtml(data) {
  const { fname, month, travellers, budget, duration, message,
    days, km, itinerary, refNumber, refYear, refHours, refMins, dateStr } = data;

  const scCount = itinerary.length;
  const daysStr = `${days} day${days !== 1 ? 's' : ''}`;
  const kmTxt = km > 0 ? ` &nbsp;&middot;&nbsp; ~${km} km` : '';
  // QR encodes only the reference number — no customer PII sent to third-party service
  const qrGuest = 'https://api.qrserver.com/v1/create-qr-code/?size=144x144&bgcolor=071527&color=f5a100&margin=6&format=png&data=' +
    encodeURIComponent(`PCT|${refNumber}`);

  const body =
    // Hero
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px"><tr>
      <td style="background:#071527;border-radius:8px;padding:30px 28px;text-align:center">
        <div style="font-size:9px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#f5a100;margin-bottom:12px">Sri Lanka Trip Enquiry Confirmed</div>
        <div style="font-size:28px;font-weight:700;color:#f0ece2;line-height:1.15;margin-bottom:10px">Thank you, ${esc(fname)}!</div>
        <div style="font-size:13px;color:rgba(240,236,226,.55);line-height:1.7;max-width:360px;margin:0 auto">
          Your enquiry is confirmed. We will send a personalised itinerary proposal within
          <span style="color:#f5a100;font-weight:700">24 hours</span>.
        </div>
      </td>
    </tr></table>` +

    // Reference card + QR
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px"><tr>
      <td style="vertical-align:middle;padding-right:20px">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
          <tr><td style="background:#f5a100;height:3px;font-size:0;line-height:0">&nbsp;</td></tr>
          <tr><td style="background:#f8f9fb;padding:10px 16px 8px;font-size:8px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#071527;border-bottom:1px solid #e5e7eb">Your Enquiry Reference</td></tr>
          <tr><td style="background:#ffffff;padding:14px 16px 6px;font-size:20px;font-weight:800;color:#071527;letter-spacing:.06em;font-family:Courier,monospace">${esc(refNumber)}</td></tr>
          <tr><td style="background:#ffffff;padding:4px 16px 14px;font-size:11px;color:#9ca3af;border-bottom:1px solid #e5e7eb">${esc(dateStr)} &middot; ${esc(refHours)}:${esc(refMins)}</td></tr>
          <tr><td style="background:#f8f9fb;padding:10px 16px;font-size:11px;color:#6b7280;line-height:1.55">Please quote this reference in all correspondence.</td></tr>
        </table>
      </td>
      <td style="vertical-align:middle;width:176px">
        <table cellpadding="0" cellspacing="0" border="0" align="center" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;width:100%">
          <tr><td style="background:#f5a100;height:3px;font-size:0;line-height:0">&nbsp;</td></tr>
          <tr><td style="background:#071527;padding:14px;text-align:center">
            <img src="${qrGuest}" width="144" height="144" alt="Enquiry QR Code" style="display:block;width:144px;height:144px;border-radius:4px">
          </td></tr>
          <tr><td style="background:#f8f9fb;padding:8px 10px;text-align:center;border-top:1px solid #e5e7eb;font-size:8px;font-weight:700;color:#9ca3af;letter-spacing:.1em;text-transform:uppercase">Scan to Verify</td></tr>
        </table>
      </td>
    </tr></table>` +

    // Preferences
    sec('Your Booking Preferences') +
    `<table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr>` +
      pill('Travel Month', month) +
      pill('Travellers', travellers) +
      pill('Budget', budget) +
      pill('Duration', duration) +
    `</tr></table>` +

    // Itinerary
    sec(`Your Planned Itinerary &nbsp;&middot;&nbsp; ${scCount} stop${scCount !== 1 ? 's' : ''} &nbsp;&middot;&nbsp; ${esc(daysStr)}${kmTxt}`) +
    buildItinTable(itinerary) +
    buildMsgBlock(message) +

    // What Happens Next
    sec('What Happens Next') +
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px">
      <tr>
        <td style="vertical-align:top;width:38px;padding-bottom:6px">
          <table cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#f5a100;width:28px;height:28px;border-radius:50%;font-size:12px;font-weight:700;color:#071527;text-align:center;line-height:28px">1</td></tr></table>
        </td>
        <td style="vertical-align:top;padding-left:8px;padding-bottom:18px;border-bottom:1px solid #f3f4f6">
          <div style="font-size:13px;font-weight:700;color:#071527;margin-bottom:3px">Review</div>
          <div style="font-size:12px;color:#6b7280;line-height:1.6">Our specialists study your selected destinations and travel preferences carefully.</div>
        </td>
      </tr>
      <tr>
        <td style="vertical-align:top;width:38px;padding-top:16px;padding-bottom:6px">
          <table cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#0fb3aa;width:28px;height:28px;border-radius:50%;font-size:12px;font-weight:700;color:#ffffff;text-align:center;line-height:28px">2</td></tr></table>
        </td>
        <td style="vertical-align:top;padding-left:8px;padding-top:16px;padding-bottom:18px;border-bottom:1px solid #f3f4f6">
          <div style="font-size:13px;font-weight:700;color:#071527;margin-bottom:3px">Proposal</div>
          <div style="font-size:12px;color:#6b7280;line-height:1.6">A detailed, personalised itinerary with full pricing arrives in your inbox within 24 hours.</div>
        </td>
      </tr>
      <tr>
        <td style="vertical-align:top;width:38px;padding-top:16px">
          <table cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#f5a100;width:28px;height:28px;border-radius:50%;font-size:12px;font-weight:700;color:#071527;text-align:center;line-height:28px">3</td></tr></table>
        </td>
        <td style="vertical-align:top;padding-left:8px;padding-top:16px">
          <div style="font-size:13px;font-weight:700;color:#071527;margin-bottom:3px">Confirm</div>
          <div style="font-size:12px;color:#6b7280;line-height:1.6">Finalise your dream Sri Lanka journey — we handle everything from accommodation to transfers.</div>
        </td>
      </tr>
    </table>` +

    // Contact strip
    `<table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="background:#f8f9fb;border:1px solid #e5e7eb;border-radius:8px;padding:16px 20px">
        <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td>
            <div style="font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#0fb3aa;margin-bottom:5px">Need help? Contact us</div>
            <a href="mailto:info@pixelceylontours.com" style="font-size:13px;font-weight:700;color:#071527;text-decoration:none">info@pixelceylontours.com</a>
          </td>
          <td align="right">
            <a href="https://pixelceylontours.com" style="font-size:11px;color:#9ca3af;text-decoration:none">pixelceylontours.com</a>
          </td>
        </tr></table>
      </td>
    </tr></table>`;

  return shell(body, { refNumber, dateStr, refYear });
}

// ── Contact page enquiry email (staff notification) ────────────────────────
export function buildContactStaffHtml(data) {
  const { name, email, phone, pax, arrivalDate, duration, tripType, message, dateStr, refYear } = data;

  const body =
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr>
      <td style="background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f5a100;border-radius:0 6px 6px 0;padding:11px 16px">
        <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="font-size:12px;font-weight:700;color:#92400e">&#9679; New Contact Enquiry</td>
          <td align="right" style="font-size:11px;color:#b45309;white-space:nowrap">${esc(dateStr)}</td>
        </tr></table>
      </td>
    </tr></table>` +

    sec('Contact Details') +
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:24px">
      <tr>
        <td style="background:#f8f9fb;padding:10px 14px;width:80px;border-bottom:1px solid #e5e7eb"><span style="font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af">Name</span></td>
        <td style="background:#ffffff;padding:10px 14px;border-bottom:1px solid #e5e7eb"><span style="font-size:13px;font-weight:700;color:#071527">${esc(name)}</span></td>
      </tr>
      <tr>
        <td style="background:#f8f9fb;padding:10px 14px;border-bottom:1px solid #e5e7eb"><span style="font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af">Email</span></td>
        <td style="background:#ffffff;padding:10px 14px;border-bottom:1px solid #e5e7eb"><a href="mailto:${esc(email)}" style="font-size:12px;color:#0fb3aa;font-weight:600;text-decoration:none">${esc(email)}</a></td>
      </tr>
      <tr>
        <td style="background:#f8f9fb;padding:10px 14px;border-bottom:1px solid #e5e7eb"><span style="font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af">Phone</span></td>
        <td style="background:#ffffff;padding:10px 14px;border-bottom:1px solid #e5e7eb"><span style="font-size:12px;color:#374151">${esc(phone || 'Not provided')}</span></td>
      </tr>
      <tr>
        <td style="background:#f8f9fb;padding:10px 14px"><span style="font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af">Trip Type</span></td>
        <td style="background:#ffffff;padding:10px 14px"><span style="font-size:12px;color:#374151">${esc(tripType || 'Not specified')}</span></td>
      </tr>
    </table>` +

    sec('Trip Preferences') +
    `<table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr>` +
      pill('Travellers', pax || 'Not specified') +
      pill('Arrival', arrivalDate || 'Not specified') +
      pill('Duration', duration || 'Not specified') +
    `</tr></table>` +

    sec('Message') +
    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px"><tr><td style="background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f5a100;border-radius:0 6px 6px 0;padding:14px 18px;font-size:13px;color:#374151;line-height:1.7">${esc(message).replace(/\n/g, '<br>')}</td></tr></table>` +

    `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:4px"><tr>
      <td align="center">
        <a href="mailto:${esc(email)}?subject=${encodeURIComponent(`Re: Sri Lanka Enquiry from ${name}`)}"
           style="display:inline-block;background:#071527;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:13px 36px;border-radius:6px;letter-spacing:.03em;border:2px solid #071527">
          Reply to ${esc(name)} &rarr;
        </a>
      </td>
    </tr></table>`;

  const refNumber = 'CONTACT';
  return shell(body, { refNumber, dateStr, refYear });
}
