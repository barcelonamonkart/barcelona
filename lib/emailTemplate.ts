// HTML email layout for the form notifications, styled like the website:
// dark header, cream background, amber accents, serif headings.
//
// Email clients ignore most modern CSS, so this uses tables and inline styles
// only, and falls back to Georgia / Arial where web fonts are not available.

const AMBER = "#E05A0A";
const DARK = "#121212";
const CREAM = "#FDFBF7";
const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
const SANS = "'Jost', 'Helvetica Neue', Helvetica, Arial, sans-serif";

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

type EmailOptions = {
  // Small amber line above the title, e.g. "New website message".
  eyebrow: string;
  title: string;
  // One short line under the title.
  intro: string;
  rows: [label: string, value: string][];
  // Adds a "Reply" button that opens a reply to this address.
  replyTo?: { name: string; email: string };
};

export function renderEmail({
  eyebrow,
  title,
  intro,
  rows,
  replyTo,
}: EmailOptions) {
  const details = rows
    .map(
      ([label, value], index) => `
        <tr>
          <td style="padding:18px 0;${index > 0 ? "border-top:1px solid #ECE6DA;" : ""}">
            <div style="font-family:${SANS};font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${AMBER};padding-bottom:6px;">${escapeHtml(label)}</div>
            <div style="font-family:${SANS};font-size:16px;line-height:1.6;color:#222222;white-space:pre-wrap;">${escapeHtml(value)}</div>
          </td>
        </tr>`,
    )
    .join("");

  const button = replyTo
    ? `
        <tr>
          <td style="padding-top:32px;">
            <a href="mailto:${encodeURIComponent(replyTo.email).replace(/%40/g, "@")}" style="display:inline-block;background:${AMBER};color:#ffffff;font-family:${SANS};font-size:13px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;text-decoration:none;padding:16px 36px;">Reply to ${escapeHtml(replyTo.name)}</a>
          </td>
        </tr>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:${CREAM};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;box-shadow:0 8px 30px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td align="center" style="background:${DARK};padding:36px 24px;border-bottom:3px solid ${AMBER};">
              <div style="font-family:${SERIF};font-size:30px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#ffffff;line-height:1;">Barcelona Tavern</div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding:44px 40px 8px;">
              <div style="font-family:${SANS};font-size:12px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${AMBER};padding-bottom:12px;">${escapeHtml(eyebrow)}</div>
              <div style="font-family:${SERIF};font-size:36px;font-weight:600;line-height:1.1;text-transform:uppercase;color:#111827;">${escapeHtml(title)}</div>
              <div style="font-family:${SANS};font-size:15px;line-height:1.6;color:#6B7280;padding-top:14px;">${escapeHtml(intro)}</div>
            </td>
          </tr>

          <!-- Details -->
          <tr>
            <td style="padding:16px 40px 44px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${details}
                ${button}
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background:${DARK};padding:28px 24px;">
              <div style="font-family:${SANS};font-size:13px;line-height:1.8;color:#C9C3B8;">
                318 8 Ave SW, Calgary, AB T2P 2Y9<br>
                +1 403-265-6555 &middot; events@barcelonatavern.com
              </div>
            </td>
          </tr>
        </table>
        <div style="font-family:${SANS};font-size:12px;color:#9CA3AF;padding-top:18px;">Sent from the Barcelona Tavern website</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
