
const COMPANY_EMAIL = "info@firstnotch-solutions.com";
const WEBSITE = "https://www.firstnotch-solutions.com";

const RED = "#B12025";
const CHARCOAL = "#17191C";

// Add your public Cloudinary logo URL in .env.local
const LOGO_URL = process.env.FIRSTNOTCH_EMAIL_LOGO_URL || "https://res.cloudinary.com/firstnotchsolutions/image/upload/v1796726015/symbol-white.png";

export interface DiscoveryCallDetails {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  startDate: string;
  hours: string;
  notes: string;
}

// ======================================================
// HTML SECURITY
// ======================================================

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ======================================================
// REUSABLE EMAIL COMPONENTS
// ======================================================

function detailRow(label: string, value: string) {
  return `
    <tr>
      <td
        width="35%"
        style="
          padding:13px 10px 13px 0;
          border-bottom:1px solid #eeeeee;
          color:#777777;
          font-size:13px;
          vertical-align:top;
        "
      >
        ${escapeHtml(label)}
      </td>

      <td
        style="
          padding:13px 0;
          border-bottom:1px solid #eeeeee;
          color:${CHARCOAL};
          font-size:14px;
          font-weight:600;
          overflow-wrap:anywhere;
          vertical-align:top;
        "
      >
        ${escapeHtml(value)}
      </td>
    </tr>
  `;
}

function sectionTitle(title: string) {
  return `
    <h2 style="
      margin:28px 0 12px;
      border-bottom:2px solid #B12025;
      padding-bottom:9px;
      font-size:17px;
      font-weight:700;
      color:${CHARCOAL};
    ">
      ${escapeHtml(title)}
    </h2>
  `;
}

function emailButton(label: string, url: string) {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
      <tr><td height="22" style="font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr><td align="left">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:auto;">
          <tr><td bgcolor="${RED}" align="center" style="border-radius:6px;mso-padding-alt:10px 16px;">
            <a href="${escapeHtml(url)}" style="display:inline-block;padding:10px 16px;mso-padding-alt:0;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;font-weight:bold;text-decoration:none;white-space:nowrap;">
              ${escapeHtml(label)} &nbsp;&#8599;
            </a>
          </td></tr>
        </table>
      </td></tr>
      <tr><td height="22" style="font-size:0;line-height:0;">&nbsp;</td></tr>
    </table>
  `;
}

// ======================================================
// MAIN EMAIL LAYOUT
// ======================================================

function emailLayout(
  title: string,
  preheader: string,
  content: string
) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <!--[if mso]><xml><o:OfficeDocumentSettings xmlns:o="urn:schemas-microsoft-com:office:office"><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />
  <title>${escapeHtml(title)}</title>
</head>

<body style="
  margin:0;
  padding:0;
  background:#f2f3f5;
  font-family:Arial,Helvetica,sans-serif;
  color:${CHARCOAL};
">

  <div style="
    display:none;
    max-height:0;
    overflow:hidden;
    opacity:0;
    mso-hide:all;
  ">
    ${escapeHtml(preheader)}
  </div>

  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    bgcolor="#f2f3f5"
  >
    <tr>
      <td align="center" style="padding:24px 12px;">

        <!--[if mso]><table role="presentation" width="640" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
        <table
          role="presentation"
          width="100%"
          cellpadding="0"
          cellspacing="0"
          style="
            max-width:640px;
            background:#ffffff;
            border:1px solid #e8e8e8;
            border-radius:18px;
            overflow:hidden;
          "
        >

          <!-- COMPANY HEADER -->
          <tr>
            <td align="center" bgcolor="${RED}" style="background-color:${RED};padding:30px 20px 26px;font-family:Arial,Helvetica,sans-serif;">
              <img src="${escapeHtml(LOGO_URL)}" alt="FirstNotch" width="90" style="display:block;width:90px;height:auto;border:0;margin:0 auto;color:#ffffff;" />
              <p style="margin:16px 0 0;color:#ffffff;font-size:20px;line-height:27px;font-weight:bold;">
                FirstNotch Solutions (Pvt) Ltd
              </p>
              <p style="margin:7px 0 0;color:#ffffff;font-size:10px;line-height:16px;letter-spacing:2px;">
                YOUR OUTSOURCING PARTNER
              </p>
            </td>
          </tr>
          <tr><td bgcolor="#85171B" height="4" style="font-size:0;line-height:0;">&nbsp;</td></tr>

          <!-- EMAIL CONTENT -->

          <tr>
            <td style="
              padding:32px 30px;
              font-family:Arial,Helvetica,sans-serif;
              color:${CHARCOAL};
              font-size:14px;
              line-height:1.8;
            ">
              ${content}
            </td>
          </tr>

          <!-- FOOTER -->

          <tr>
            <td
              align="center"
              bgcolor="${CHARCOAL}"
              style="padding:30px 20px;"
            >

              <p style="
                margin:0;
                color:#ffffff;
                font-size:15px;
                font-weight:700;
              ">
                FirstNotch Solutions (Pvt) Ltd
              </p>

              <p style="
                margin:10px 0;
                color:#bbbbbb;
                font-size:12px;
                line-height:1.8;
              ">
                Customer Support &bull;
                BPO &amp; Back Office &bull;
                IT Services
              </p>

              <p style="
                margin:12px 0;
                font-size:12px;
                line-height:1.8;
              ">
                <a
                  href="mailto:${COMPANY_EMAIL}"
                  style="color:#ffffff;text-decoration:none;"
                >
                  ${COMPANY_EMAIL}
                </a>

                <br />

                <a
                  href="${WEBSITE}"
                  style="color:#ffffff;text-decoration:none;"
                >
                  www.firstnotch-solutions.com
                </a>
              </p>

              <p style="
                margin:14px 0;
                color:#aaaaaa;
                font-size:11px;
              ">
                Monday – Friday | 10 AM – 7 PM
                <br />
                Sri Lanka Time
              </p>

              <p style="
                margin:20px 0 0;
                color:#888888;
                font-size:10px;
              ">
                &copy; ${new Date().getFullYear()}
                FirstNotch Solutions.
                All rights reserved.
              </p>

            </td>
          </tr>

        </table>
        <!--[if mso]></td></tr></table><![endif]-->

      </td>
    </tr>
  </table>

</body>
</html>
  `.trim();
}

// ======================================================
// EMAIL 01 — COMPANY NOTIFICATION
// ======================================================

export function companyDiscoveryEmail(
  details: DiscoveryCallDetails
) {
  const content = `
    <p style="
      margin:0 0 12px;
      color:${RED};
      font-size:10px;
      font-weight:700;
      letter-spacing:2px;
    ">
      WEBSITE ENQUIRY &bull; DISCOVERY CALL
    </p>

    <h1 style="
      margin:0 0 16px;
      color:${CHARCOAL};
      font-size:28px;
      line-height:1.2;
      letter-spacing:-0.4px;
    ">
      New discovery call request
    </h1>

    <p style="margin:0;color:#666666;">
      A potential client has submitted a discovery
      call request through the FirstNotch website.
      Please review the information below.
    </p>

    ${sectionTitle("Client information")}

    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
    >
      ${detailRow("Full name", details.name)}
      ${detailRow("Company", details.company)}
      ${detailRow("Work email", details.email)}
      ${detailRow("Mobile number", details.phone)}
      ${detailRow("Country", details.country)}
    </table>

    ${sectionTitle("Service requirements")}

    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
    >
      ${detailRow("Service", details.service)}
      ${detailRow("Preferred start", details.startDate)}
      ${detailRow("Hours to cover", details.hours)}
    </table>

    ${sectionTitle("Additional information")}

    <div style="
      background:#f6f6f7;
      border-left:3px solid ${RED};
      padding:18px;
      border-radius:6px;
      color:#555555;
      overflow-wrap:anywhere;
    ">
      ${escapeHtml(
        details.notes || "No additional information provided."
      ).replace(/\r?\n/g, "<br />")}
    </div>

    ${emailButton(
      "Reply to client",
      `mailto:${details.email}?subject=${encodeURIComponent(
        "Your FirstNotch Discovery Call"
      )}`
    )}

    <div style="
      padding:16px;
      background:#fff4f4;
      border-radius:8px;
      color:${RED};
      font-size:12px;
    ">
      Please contact the client within one working
      day to arrange a suitable discovery call.
    </div>

    <p style="
      margin:24px 0 0;
      font-size:11px;
      color:#999999;
    ">
      Source: FirstNotch Solutions Website
      <br />
      Page: Book a Free Discovery Call
      <br />
      Automated website notification.
    </p>
  `;

  return emailLayout(
    "New Discovery Call Request",
    `New discovery call request from ${details.company}.`,
    content
  );
}

// ======================================================
// EMAIL 02 — AUTOMATIC CLIENT THANK YOU
// ======================================================

export function clientThankYouEmail(
  details: DiscoveryCallDetails
) {
  const firstName =
    details.name.trim().split(/\s+/)[0] || "there";

  const content = `
    <div style="text-align:center;">

      <div style="
        display:inline-block;
        width:64px;
        height:64px;
        line-height:64px;
        background:#fff0f0;
        border-radius:50%;
        color:${RED};
        font-size:30px;
        font-weight:700;
      ">
        &#10003;
      </div>

      <p style="
        margin:22px 0 10px;
        color:${RED};
        font-size:10px;
        font-weight:700;
        letter-spacing:2px;
      ">
        REQUEST RECEIVED
      </p>

      <h1 style="
        margin:0;
        color:${CHARCOAL};
        font-size:28px;
        line-height:1.2;
        letter-spacing:-0.4px;
      ">
        Thank you for reaching out!
      </h1>

      <p style="
        margin:12px 0 26px;
        color:#777777;
        font-size:13px;
      ">
        Your discovery call request has been received.
      </p>

    </div>

    <p style="font-size:15px;font-weight:700;">
      Dear ${escapeHtml(firstName)},
    </p>

    <p style="color:#555555;">
      Thank you for considering FirstNotch Solutions
      as your outsourcing partner.
    </p>

    <p style="color:#555555;">
      We have successfully received your request.
      Our team will review your requirements and
      get back to you within
      <strong>one working day</strong>
      to arrange a suitable time for your free
      discovery call.
    </p>

    <div style="
      margin:26px 0;
      padding:20px;
      background:#f6f6f7;
      border:1px solid #eeeeee;
      border-radius:12px;
    ">

      <h2 style="
        margin:0 0 12px;
        font-size:17px;
        color:${CHARCOAL};
      ">
        Your request summary
      </h2>

      <table
        width="100%"
        cellpadding="0"
        cellspacing="0"
      >
        ${detailRow("Company", details.company)}
        ${detailRow("Service", details.service)}
        ${detailRow("Preferred start", details.startDate)}
        ${detailRow("Hours to cover", details.hours)}
        ${detailRow("Call duration", "Around 30 minutes")}
        ${detailRow("Call fee", "Free of charge")}
      </table>

    </div>

    ${sectionTitle("What happens next?")}

    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
    >
      <tr>
        <td
          width="35"
          valign="top"
          style="padding:10px 0;color:${RED};font-weight:700;"
        >
          01
        </td>
        <td style="padding:10px 0;color:#555555;">
          Our team reviews your requirements.
        </td>
      </tr>

      <tr>
        <td
          width="35"
          valign="top"
          style="padding:10px 0;color:${RED};font-weight:700;"
        >
          02
        </td>
        <td style="padding:10px 0;color:#555555;">
          We contact you to arrange a suitable time.
        </td>
      </tr>

      <tr>
        <td
          width="35"
          valign="top"
          style="padding:10px 0;color:${RED};font-weight:700;"
        >
          03
        </td>
        <td style="padding:10px 0;color:#555555;">
          We discuss your business needs and
          potential solutions.
        </td>
      </tr>
    </table>

    <p style="margin-top:22px;color:#555555;">
      Your discovery call is completely free,
      with no obligation to proceed.
    </p>

    <p style="color:#555555;">
      If you have any questions before the call,
      simply reply to this email.
    </p>

    <p style="margin-top:26px;">
      We look forward to speaking with you.
    </p>

    <p>
      Kind regards,
      <br />
      <strong>FirstNotch Solutions Team</strong>
    </p>

    ${emailButton("Explore our website", WEBSITE)}

    <p style="
      margin:0;
      color:#999999;
      font-size:11px;
    ">
      This email was sent because you submitted
      a discovery call request on our website.
      Your call time has not yet been confirmed.
    </p>
  `;

  return emailLayout(
    "Thank You | FirstNotch Solutions",
    "We have received your discovery call request.",
    content
  );
}
