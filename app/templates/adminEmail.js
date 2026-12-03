import { escapeHtml } from "../utils/helpers.js";

/**
 * ============================================================
 *  ADMIN NOTIFICATION EMAIL (goes to ADMIN_EMAIL)
 *  Edit this file to change the look / fields of the admin mail.
 * ============================================================
 */

const LOGO_URL =
  //   "https://d3v0px0pttie1i.cloudfront.net/uploads/user/logo/10091547/4eb158ac.jpg";
  "https://parkhya.com/public/web/images/logo.png";

// Brand Colors (same as visitor email)
const COLOR_PRIMARY = "#171717";
const COLOR_ACCENT = "#d9372b";
const COLOR_TEXT = "#383838";
const COLOR_MUTED = "#737373";
const COLOR_BG = "#f3f4f6";
const COLOR_SOFT = "#fff5f4";
const COLOR_LINE = "#eeeeee";

const FONT = "Arial, Helvetica, sans-serif";

export const adminEmailSubject = (e) =>
  `New Enquiry ${e.visitorId} | ${String(e.fullName).replace(/[\r\n]+/g, " ")}`;

const formatDate = (d) =>
  d
    ? new Date(d).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "-";

const formatDay = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
      })
    : "-";

const row = (label, valueHtml) => `
  <tr>
    <td width="135" valign="top" style="padding:10px 12px 10px 0;border-bottom:1px solid ${COLOR_LINE};font-family:${FONT};font-size:13px;color:${COLOR_MUTED};">${label}</td>
    <td valign="top" style="padding:10px 0;border-bottom:1px solid ${COLOR_LINE};font-family:${FONT};font-size:14px;line-height:21px;color:${COLOR_TEXT};">${valueHtml}</td>
  </tr>`;

// Optional field: row is rendered ONLY when a value exists
const optRow = (label, value, render = escapeHtml) =>
  value ? row(label, render(value)) : "";

const sectionTitle = (title) => `
  <h2 style="margin:0 0 8px;font-family:${FONT};font-size:16px;color:${COLOR_PRIMARY};">${title}</h2>
  <div style="width:36px;height:3px;background:${COLOR_ACCENT};font-size:0;line-height:3px;">&nbsp;</div>`;

export const adminEmailHtml = (e) => {
  const email = escapeHtml(e.businessEmail);
  const phoneLink = (p) =>
    `<a href="tel:${escapeHtml(p.replace(/[^\d+]/g, ""))}" style="color:${COLOR_ACCENT};text-decoration:none;">${escapeHtml(p)}</a>`;

  const areas = e.areaOfInterest || [];

  // Optional sections: empty string when there is no data
  const interestsSection = areas.length
    ? `
        <tr>
          <td class="mobile-padding" style="padding:24px 42px 0;">
            ${sectionTitle("Area of Interest")}
            <div style="margin-top:14px;">${areas
              .map(
                (a) =>
                  `<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 12px;background:${COLOR_SOFT};border:1px solid #f4d4d0;border-radius:14px;font-family:${FONT};font-size:12px;color:${COLOR_ACCENT};">${escapeHtml(a)}</span>`,
              )
              .join("")}</div>
          </td>
        </tr>`
    : "";

  const requirementsSection = e.requirements
    ? `
        <tr>
          <td class="mobile-padding" style="padding:18px 42px 0;">
            ${sectionTitle("Requirements")}
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;">
              <tr><td style="padding:16px 18px;background:#fafafa;border:1px solid ${COLOR_LINE};border-left:4px solid ${COLOR_ACCENT};border-radius:6px;font-family:${FONT};font-size:14px;line-height:23px;color:${COLOR_TEXT};">${escapeHtml(e.requirements).replace(/\r?\n/g, "<br/>")}</td></tr>
            </table>
          </td>
        </tr>`
    : "";

  const subtitle =
    e.designation || e.companyName
      ? `<p style="margin:0;font-size:14px;line-height:22px;color:${COLOR_MUTED};">${e.designation ? escapeHtml(e.designation) : ""}${e.designation && e.companyName ? " at " : ""}${e.companyName ? `<strong style="color:${COLOR_TEXT};">${escapeHtml(e.companyName)}</strong>` : ""}</p>`
      : "";

  const eventRows =
    optRow("Event", e.eventName) +
    optRow("Event Date", e.eventDate, (d) => escapeHtml(formatDay(d)));

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="x-apple-disable-message-reformatting"/>
  <title>${escapeHtml(adminEmailSubject(e))}</title>
  <style>
    @media only screen and (max-width:620px) {
      .email-container { width:100% !important; }
      .mobile-padding { padding-left:20px !important; padding-right:20px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:${COLOR_BG};-webkit-text-size-adjust:100%;">

  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${COLOR_BG};">
    ${escapeHtml(e.fullName)}${e.companyName ? ` (${escapeHtml(e.companyName)})` : ""} submitted an enquiry.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${COLOR_BG}" style="background:${COLOR_BG};">
    <tr><td align="center" style="padding:30px 12px;">

      <table role="presentation" class="email-container" width="600" cellpadding="0" cellspacing="0" bgcolor="#ffffff"
        style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">

        <!-- HEADER -->
    
<tr>
  <td style="padding:25px 30px;background:#ffffff;border-top:5px solid ${COLOR_ACCENT};border-bottom:1px solid ${COLOR_LINE};font-family:${FONT};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <!-- Logo Left -->
        <td align="left" valign="middle" width="50%">
          <a href="https://www.parkhya.com" style="text-decoration:none;">
            <img
              src="${LOGO_URL}"
              alt="Parkhya Solutions"
              width="150"
              style="display:block;width:150px;max-width:100%;height:auto;border:0;"
            />
          </a>
        </td>

        <!-- Business Enquiry Right -->
        <td align="right" valign="middle" width="50%">
          <div style="font-size:11px;letter-spacing:1.5px;color:${COLOR_MUTED};">
            BUSINESS ENQUIRY RECEIVED
          </div>

          <div style="margin-top:8px;display:inline-block;padding:7px 18px;background:${COLOR_PRIMARY};border-radius:6px;font-size:15px;font-weight:bold;letter-spacing:1px;color:#eeeeee;">
           ${escapeHtml(e.visitorId)}
          </div>
        </td>
      </tr>
    </table>
  </td>
</tr>
        <!-- SUMMARY 
        <tr>
          <td class="mobile-padding" style="padding:30px 42px;background:${COLOR_SOFT};font-family:${FONT};">
            <h1 style="margin:0 0 6px;font-size:24px;line-height:32px;color:${COLOR_PRIMARY};">${escapeHtml(e.fullName)}</h1>
            ${subtitle}
            <p style="margin:6px 0 0;font-size:13px;color:${COLOR_MUTED};">Submitted on ${formatDate(e.submittedAt)} (IST)</p>
          </td>
        </tr>
-->
        <!-- CONTACT DETAILS -->
        <tr>
          <td class="mobile-padding" style="padding:28px 42px 6px;">
            ${sectionTitle("Contact Details")}
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
              ${row("Full Name", escapeHtml(e.fullName))}
              ${row("Business Email", `<a href="mailto:${email}" style="color:${COLOR_ACCENT};text-decoration:none;">${email}</a>`)}
              ${optRow("Company", e.companyName)}
              ${optRow("Designation", e.designation)}
              ${optRow("Mobile", e.mobile, phoneLink)}
              ${optRow("WhatsApp", e.whatsapp, phoneLink)}
              ${optRow("Country", e.country)}
              ${optRow("Submitted On", formatDate(e.submittedAt))}

            </table>
          </td>
        </tr>

        <!-- AREA OF INTEREST (only if selected) -->
        ${interestsSection}

        <!-- REQUIREMENTS (only if provided) -->
        ${requirementsSection}

        <!-- EVENT INFO 
        <tr>
          <td class="mobile-padding" style="padding:26px 42px 0;">
            ${sectionTitle("Event & Submission")}
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
              ${row("Visitor ID", `<strong>${escapeHtml(e.visitorId)}</strong>`)}
              ${eventRows}
              ${row("Submitted At", escapeHtml(formatDate(e.submittedAt)))}
            </table>
          </td>
        </tr>
        -->
        <!-- REPLY BUTTON -->
        <tr>
          <td class="mobile-padding" style="padding:28px 42px 32px;">
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr><td align="center" bgcolor="${COLOR_ACCENT}" style="background:${COLOR_ACCENT};border-radius:6px;">
                <a href="mailto:${email}?subject=${encodeURIComponent(`Re: Your enquiry with Parkhya Solutions (${e.visitorId})`)}"
                  style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px;">Reply to ${escapeHtml(String(e.fullName).split(" ")[0])}</a>
              </td></tr>
            </table>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td align="center" bgcolor="${COLOR_PRIMARY}" style="padding:20px;background:${COLOR_PRIMARY};font-family:${FONT};">
            <div style="font-size:13px;font-weight:bold;letter-spacing:2px;color:#ffffff;">PARKHYA SOLUTIONS</div>
            <div style="margin-top:6px;font-size:11px;color:#999999;">Automated notification from the Business Enquiry system</div>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
};

export const adminEmailText = (e) => {
  const line = (label, value) => (value ? `${label}: ${value}\n` : "");
  const areas = (e.areaOfInterest || []).join(", ");

  return `NEW ENQUIRY - ${e.visitorId}

Submitted: ${formatDate(e.submittedAt)} (IST)

CONTACT DETAILS
${line("Full Name", e.fullName)}${line("Business Email", e.businessEmail)}${line("Company", e.companyName)}${line("Designation", e.designation)}${line("Mobile", e.mobile)}${line("WhatsApp", e.whatsapp)}${line("Country", e.country)}${areas ? `\nAREA OF INTEREST\n${areas}\n` : ""}${e.requirements ? `\nREQUIREMENTS\n${e.requirements}\n` : ""}
EVENT & SUBMISSION
${line("Visitor ID", e.visitorId)}${line("Event", e.eventName)}${e.eventDate ? line("Event Date", formatDay(e.eventDate)) : ""}${line("Submitted At", formatDate(e.submittedAt))}`;
};
