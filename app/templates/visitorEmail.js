// import { escapeHtml } from "../utils/helpers.js";

// export const VISITOR_EMAIL_SUBJECT =
//   "Thank You for Your Enquiry | Parkhya Solutions";

// const WEBSITE_URL = "https://www.parkhya.com";
// const CALENDLY_URL = "https://calendly.com/parkhya";
// const LOGO_URL =
//   // "https://d3v0px0pttie1i.cloudfront.net/uploads/user/logo/10091547/4eb158ac.jpg";
//   "https://parkhya.com/public/web/images/logo.png";

// // Brand Colors
// const COLOR_PRIMARY = "#171717";
// const COLOR_ACCENT = "#d9372b";
// const COLOR_TEXT = "#383838";
// const COLOR_MUTED = "#737373";
// const COLOR_BG = "#f3f4f6";
// const COLOR_SOFT = "#fff5f4";

// const FONT = "Arial, Helvetica, sans-serif";

// const SERVICES = [
//   [
//     "eCommerce Solutions",
//     "Shopify, WooCommerce, WordPress and marketplace solutions.",
//   ],
//   [
//     "Web & Mobile Development",
//     "Custom websites, web applications and mobile apps.",
//   ],
//   ["ERP & CRM Solutions", "Zoho, Odoo and business process automation."],
//   [
//     "AI & Automation",
//     "AI-powered applications, integrations and intelligent automation.",
//   ],
//   [
//     "Digital Marketing",
//     "SEO, Google & Meta Ads, social media, CRO and email marketing.",
//   ],
//   [
//     "Custom Software & IT Consulting",
//     "Tailored software, system integrations and technology consulting.",
//   ],
// ];

// const contact = () => ({
//   email: process.env.CONTACT_EMAIL || "",
//   phone: process.env.CONTACT_PHONE || "",
// });

// export const visitorEmailHtml = (enquiry) => {
//   const { email, phone } = contact();

//   const name = escapeHtml(enquiry?.fullName || "there");
//   const safeEmail = escapeHtml(email);
//   const safePhone = escapeHtml(phone);

//   const phoneHref = phone.replace(/[^\d+]/g, "");

//   // Services Design
//   const services = SERVICES.map(
//     ([title, desc], index) => `
//       <tr>
//         <td style="padding:0 0 12px 0;">
//           <table role="presentation" width="100%"
//             cellpadding="0" cellspacing="0"
//             style="background:#ffffff;border:1px solid #eeeeee;border-radius:8px;">
//             <tr>
//               <td width="45" valign="top"
//                 style="padding:15px 0 15px 14px;">
//                 <div style="
//                   width:28px;
//                   height:28px;
//                   line-height:28px;
//                   text-align:center;
//                   background:${COLOR_SOFT};
//                   color:${COLOR_ACCENT};
//                   font-size:12px;
//                   font-weight:bold;
//                   border-radius:6px;
//                   font-family:${FONT};
//                 ">
//                   ${String(index + 1).padStart(2, "0")}
//                 </div>
//               </td>

//               <td valign="top"
//                 style="padding:14px 14px 14px 8px;font-family:${FONT};">
//                 <div style="
//                   font-size:14px;
//                   font-weight:bold;
//                   line-height:21px;
//                   color:${COLOR_PRIMARY};
//                 ">
//                   ${title}
//                 </div>

//                 <div style="
//                   font-size:13px;
//                   line-height:20px;
//                   color:${COLOR_MUTED};
//                   padding-top:3px;
//                 ">
//                   ${desc}
//                 </div>
//               </td>
//             </tr>
//           </table>
//         </td>
//       </tr>
//     `,
//   ).join("");

//   // Contact Details
//   const contactDetails = `
//     <tr>
//       <td style="padding:6px 0;font-family:${FONT};font-size:14px;color:${COLOR_TEXT};">
//         <strong>Website:</strong>
//         <a href="${WEBSITE_URL}"
//           style="color:${COLOR_ACCENT};text-decoration:none;">
//           www.parkhya.com
//         </a>
//       </td>
//     </tr>

//     ${
//       email
//         ? `
//           <tr>
//             <td style="padding:6px 0;font-family:${FONT};font-size:14px;color:${COLOR_TEXT};">
//               <strong>Email:</strong>
//               <a href="mailto:${safeEmail}"
//                 style="color:${COLOR_ACCENT};text-decoration:none;">
//                 ${safeEmail}
//               </a>
//             </td>
//           </tr>
//         `
//         : ""
//     }

//     ${
//       phone
//         ? `
//           <tr>
//             <td style="padding:6px 0;font-family:${FONT};font-size:14px;color:${COLOR_TEXT};">
//               <strong>Phone / WhatsApp:</strong>
//               <a href="tel:${phoneHref}"
//                 style="color:${COLOR_ACCENT};text-decoration:none;">
//                 ${safePhone}
//               </a>
//             </td>
//           </tr>
//         `
//         : ""
//     }
//   `;

//   return `<!DOCTYPE html>
// <html lang="en">

// <head>
//   <meta charset="UTF-8"/>
//   <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
//   <meta name="x-apple-disable-message-reformatting"/>
//   <title>${VISITOR_EMAIL_SUBJECT}</title>

//   <style>
//     @media only screen and (max-width:620px) {
//       .email-container {
//         width:100% !important;
//       }

//       .mobile-padding {
//         padding-left:20px !important;
//         padding-right:20px !important;
//       }

//       .main-heading {
//         font-size:25px !important;
//       }
//     }
//   </style>
// </head>

// <body style="
//   margin:0;
//   padding:0;
//   background:${COLOR_BG};
//   -webkit-text-size-adjust:100%;
// ">

//   <!-- Preview Text -->
//   <div style="
//     display:none;
//     max-height:0;
//     overflow:hidden;
//     opacity:0;
//     color:${COLOR_BG};
//   ">
//     We have successfully received your details and business requirements.
//   </div>

//   <table role="presentation"
//     width="100%"
//     cellpadding="0"
//     cellspacing="0"
//     bgcolor="${COLOR_BG}"
//     style="background:${COLOR_BG};">

//     <tr>
//       <td align="center" style="padding:30px 12px;">

//         <!-- Main Container -->
//         <table role="presentation"
//           class="email-container"
//           width="600"
//           cellpadding="0"
//           cellspacing="0"
//           bgcolor="#ffffff"
//           style="
//             width:100%;
//             max-width:600px;
//             background:#ffffff;
//             border-radius:12px;
//             overflow:hidden;
//           ">

//           <!-- HEADER -->
//           <tr>
//             <td align="center"
//               style="
//                 padding:25px 20px;
//                 background:#ffffff;
//                 border-top:5px solid ${COLOR_ACCENT};
//               ">

//               <a href="${WEBSITE_URL}" style="text-decoration:none;">

//                 <img
//                   src="${LOGO_URL}"
//                   alt="Parkhya Solutions"
//                   width="150"
//                   style="
//                     display:block;
//                     width:150px;
//                     max-width:100%;
//                     height:auto;
//                     border:0;
//                     margin:0 auto;
//                   "
//                 />

//               </a>

//             </td>
//           </tr>

//           <!-- GREETING SECTION -->
//           <tr>
//             <td class="mobile-padding"
//               style="
//                 padding:35px 42px;
//                 background:${COLOR_SOFT};
//                 border-top:1px solid #f8e5e3;
//               ">

//               <h1 class="main-heading"
//                 style="
//                   margin:12px 0;
//                   font-family:${FONT};
//                   font-size:29px;
//                   line-height:37px;
//                   color:${COLOR_PRIMARY};
//                 ">
//                 Thank You, ${name}!
//               </h1>

//               <p style="
//                 margin:0 0 12px;
//                 font-family:${FONT};
//                 font-size:15px;
//                 line-height:25px;
//                 color:${COLOR_TEXT};
//               ">
//                 Thank you for connecting with Parkhya Solutions.
//               </p>

//               <p style="
//                 margin:0;
//                 font-family:${FONT};
//                 font-size:14px;
//                 line-height:24px;
//                 color:${COLOR_MUTED};
//               ">
//                 We have successfully received your details and business
//                 requirements. Our team will review your enquiry and
//                 get in touch with you to explore how we can assist.
//               </p>

//             </td>
//           </tr>

//           <!-- ABOUT SECTION -->
//           <tr>
//             <td class="mobile-padding"
//               style="padding:30px 42px 10px;font-family:${FONT};">

//               <h2 style="
//                 margin:0 0 10px;
//                 font-size:19px;
//                 color:${COLOR_PRIMARY};
//               ">
//                 About Parkhya Solutions
//               </h2>

//               <div style="
//                 width:42px;
//                 height:3px;
//                 background:${COLOR_ACCENT};
//                 font-size:0;
//               ">&nbsp;</div>

//               <p style="
//                 margin:14px 0 0;
//                 font-size:14px;
//                 line-height:24px;
//                 color:${COLOR_TEXT};
//               ">
//                 Established in 2007, Parkhya Solutions is a technology
//                 and digital transformation company helping businesses
//                 build, innovate and grow.
//               </p>

//             </td>
//           </tr>

//           <!-- SERVICES SECTION -->
//           <tr>
//             <td class="mobile-padding"
//               style="padding:25px 42px 5px;">

//               <h2 style="
//                 margin:0 0 10px;
//                 font-family:${FONT};
//                 font-size:19px;
//                 color:${COLOR_PRIMARY};
//               ">
//                 Our Key Services
//               </h2>

//               <div style="
//                 width:42px;
//                 height:3px;
//                 background:${COLOR_ACCENT};
//                 font-size:0;
//               ">&nbsp;</div>

//               <table role="presentation"
//                 width="100%"
//                 cellpadding="0"
//                 cellspacing="0"
//                 style="margin-top:18px;">

//                 ${services}

//               </table>

//             </td>
//           </tr>

//           <!-- EXPERIENCE SECTION -->
//           <tr>
//             <td class="mobile-padding"
//               style="padding:22px 42px 0;">

//               <table role="presentation"
//                 width="100%"
//                 cellpadding="0"
//                 cellspacing="0"
//                 bgcolor="${COLOR_PRIMARY}"
//                 style="
//                   background:${COLOR_PRIMARY};
//                   border-radius:9px;
//                 ">

//                 <tr>
//                   <td align="center"
//                     style="padding:25px 20px;font-family:${FONT};">

//                     <div style="
//                       font-size:11px;
//                       letter-spacing:1.5px;
//                       color:#cccccc;
//                     ">
//                       EXPERIENCE YOU CAN TRUST
//                     </div>

//                     <table role="presentation"
//                       cellpadding="0"
//                       cellspacing="0"
//                       style="margin:15px auto;">

//                       <tr>

//                         <td align="center" style="padding:0 16px;">

//                           <div style="
//                             font-size:28px;
//                             font-weight:bold;
//                             color:#ffffff;
//                           ">
//                             19+
//                           </div>

//                           <div style="
//                             font-size:12px;
//                             color:#cccccc;
//                             padding-top:5px;
//                           ">
//                             Years of Experience
//                           </div>

//                         </td>

//                         <td width="1"
//                           bgcolor="#555555"
//                           style="width:1px;">
//                           &nbsp;
//                         </td>

//                         <td align="center" style="padding:0 16px;">

//                           <div style="
//                             font-size:28px;
//                             font-weight:bold;
//                             color:#ffffff;
//                           ">
//                             6,000+
//                           </div>

//                           <div style="
//                             font-size:12px;
//                             color:#cccccc;
//                             padding-top:5px;
//                           ">
//                             Projects Delivered
//                           </div>

//                         </td>

//                       </tr>

//                     </table>

//                     <p style="
//                       margin:8px 0 0;
//                       font-size:13px;
//                       line-height:21px;
//                       color:#dddddd;
//                     ">
//                       We work with emerging ventures, growing businesses
//                       and established organizations across international markets.
//                     </p>

//                   </td>
//                 </tr>

//               </table>

//             </td>
//           </tr>

//           <!-- CONTACT SECTION -->
//           <tr>
//             <td class="mobile-padding"
//               style="padding:32px 42px 30px;">

//               <h2 style="
//                 margin:0 0 10px;
//                 font-family:${FONT};
//                 font-size:19px;
//                 color:${COLOR_PRIMARY};
//               ">
//                 Let's Stay Connected
//               </h2>

//               <div style="
//                 width:42px;
//                 height:3px;
//                 background:${COLOR_ACCENT};
//                 font-size:0;
//               ">&nbsp;</div>

//               <p style="
//                 margin:14px 0;
//                 font-family:${FONT};
//                 font-size:14px;
//                 line-height:22px;
//                 color:${COLOR_MUTED};
//               ">
//                 Have a question or want to discuss your requirements?
//                 Feel free to reach out.
//               </p>

//               <table role="presentation"
//                 cellpadding="0"
//                 cellspacing="0">

//                 ${contactDetails}

//               </table>

//               <!-- CTA BUTTON -->
//               <table role="presentation"
//                 cellpadding="0"
//                 cellspacing="0"
//                 style="margin-top:22px;">

//                 <tr>
//                   <td align="center"
//                     bgcolor="${COLOR_ACCENT}"
//                     style="background:${COLOR_ACCENT};border-radius:6px;">

//                     <a href="${CALENDLY_URL}"
//                       style="
//                         display:inline-block;
//                         padding:14px 28px;
//                         font-family:${FONT};
//                         font-size:14px;
//                         font-weight:bold;
//                         color:#ffffff;
//                         text-decoration:none;
//                         border-radius:6px;
//                       ">
//                       Schedule a Meeting
//                     </a>

//                   </td>
//                 </tr>

//               </table>

//               <p style="
//                 margin:12px 0 0;
//                 font-family:${FONT};
//                 font-size:12px;
//                 color:${COLOR_MUTED};
//               ">
//                 Or book directly:
//                 <a href="${CALENDLY_URL}"
//                   style="color:${COLOR_ACCENT};">
//                   ${CALENDLY_URL}
//                 </a>
//               </p>

//             </td>
//           </tr>

//           <!-- CLOSING -->
//           <tr>
//             <td class="mobile-padding"
//               style="padding:0 42px 30px;font-family:${FONT};">

//               <p style="
//                 margin:0 0 15px;
//                 font-size:14px;
//                 line-height:23px;
//                 color:${COLOR_TEXT};
//               ">
//                 We look forward to exploring opportunities to work together.
//               </p>

//               <p style="
//                 margin:0;
//                 font-size:14px;
//                 line-height:23px;
//                 color:${COLOR_TEXT};
//               ">
//                 Best Regards,<br/>
//                 <strong style="color:${COLOR_PRIMARY};">
//                   Team Parkhya Solutions
//                 </strong>
//               </p>

//             </td>
//           </tr>

//           <!-- FOOTER -->
//           <tr>
//             <td align="center"
//               bgcolor="${COLOR_PRIMARY}"
//               style="
//                 padding:25px 20px;
//                 background:${COLOR_PRIMARY};
//                 font-family:${FONT};
//               ">

//               <div style="
//                 font-size:16px;
//                 font-weight:bold;
//                 letter-spacing:2px;
//                 color:#ffffff;
//               ">
//                 PARKHYA SOLUTIONS
//               </div>

//               <div style="
//                 margin-top:8px;
//                 font-size:12px;
//                 line-height:19px;
//                 color:#cccccc;
//               ">
//                 Your End-to-End Technology &amp;
//                 Digital Transformation Partner
//               </div>

//               <div style="
//                 margin-top:14px;
//                 font-size:11px;
//                 color:#999999;
//               ">
//                 <a href="${WEBSITE_URL}"
//                   style="color:#ffffff;text-decoration:none;">
//                   www.parkhya.com
//                 </a>
//               </div>

//             </td>
//           </tr>

//         </table>

//       </td>
//     </tr>

//   </table>

// </body>
// </html>`;
// };

// // PLAIN TEXT EMAIL FALLBACK
// export const visitorEmailText = (enquiry) => {
//   const { email, phone } = contact();

//   return `Dear ${enquiry?.fullName || "there"},

// Thank you for connecting with Parkhya Solutions.

// We have successfully received your details and business requirements.
// Our team will review your enquiry and get in touch with you to explore how we can assist.

// ABOUT PARKHYA SOLUTIONS

// Established in 2007, Parkhya Solutions is a technology and digital transformation company helping businesses build, innovate and grow.

// OUR KEY SERVICES

// ${SERVICES.map(([title, desc]) => `- ${title}: ${desc}`).join("\n")}

// With 19+ years of industry experience and 6,000+ projects delivered,
// we work with emerging ventures, growing businesses and established organizations across international markets.

// LET'S STAY CONNECTED

// Website: ${WEBSITE_URL}
// ${email ? `Email: ${email}\n` : ""}
// ${phone ? `Phone / WhatsApp: ${phone}\n` : ""}

// Schedule a Meeting: ${CALENDLY_URL}

// We look forward to exploring opportunities to work together.

// Best Regards,
// Team Parkhya Solutions

// PARKHYA SOLUTIONS
// Your End-to-End Technology & Digital Transformation Partner`;
// };


import { escapeHtml } from "../utils/helpers.js";

export const VISITOR_EMAIL_SUBJECT =
  "Thank You for Your Enquiry | Parkhya Solutions";

const WEBSITE_URL = "https://www.parkhya.com";
const CALENDLY_URL = "https://calendly.com/parkhya";
const LOGO_URL = "https://parkhya.com/public/web/images/logo.png";

// Same styling as admin email
const COLOR_PRIMARY = "#171717";
const COLOR_ACCENT = "#d9372b";
const COLOR_TEXT = "#383838";
const COLOR_MUTED = "#737373";
const COLOR_BG = "#f3f4f6";
const COLOR_SOFT = "#fff5f4";
const COLOR_LINE = "#eeeeee";

const FONT = "Arial, Helvetica, sans-serif";

const SERVICES = [
  [
    "eCommerce Solutions",
    "Shopify, WooCommerce, WordPress and marketplace solutions.",
  ],
  [
    "Web & Mobile Development",
    "Custom websites, web applications and mobile apps.",
  ],
  ["ERP & CRM Solutions", "Zoho, Odoo and business process automation."],
  [
    "AI & Automation",
    "AI-powered applications, integrations and intelligent automation.",
  ],
  [
    "Digital Marketing",
    "SEO, Google & Meta Ads, social media, CRO and email marketing.",
  ],
  [
    "Custom Software & IT Consulting",
    "Tailored software, system integrations and technology consulting.",
  ],
];

const contact = () => ({
  email: process.env.CONTACT_EMAIL || "",
  phone: process.env.CONTACT_PHONE || "",
});

const sectionTitle = (title) => `
  <h2 style="margin:0 0 8px;font-family:${FONT};font-size:16px;color:${COLOR_PRIMARY};">${title}</h2>
  <div style="width:36px;height:3px;background:${COLOR_ACCENT};font-size:0;line-height:3px;">&nbsp;</div>`;

export const visitorEmailHtml = (enquiry) => {
  const { email, phone } = contact();

  const name = escapeHtml(enquiry?.fullName || "there");
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const phoneHref = phone.replace(/[^\d+]/g, "");

  // Simple service rows
  const services = SERVICES.map(
    ([title, desc]) => `
      <tr>
        <td style="padding:9px 0;border-bottom:1px solid ${COLOR_LINE};font-family:${FONT};font-size:14px;line-height:21px;color:${COLOR_TEXT};">
          <strong>${title}</strong><br/>
          <span style="font-size:13px;color:${COLOR_MUTED};">${desc}</span>
        </td>
      </tr>
    `,
  ).join("");

  // Contact Details
  const contactDetails = `
    <tr>
      <td style="padding:7px 0;font-family:${FONT};font-size:14px;color:${COLOR_TEXT};">
        <strong>Website:</strong>
        <a href="${WEBSITE_URL}" style="color:${COLOR_ACCENT};text-decoration:none;">
          www.parkhya.com
        </a>
      </td>
    </tr>

    ${
      email
        ? `
          <tr>
            <td style="padding:7px 0;font-family:${FONT};font-size:14px;color:${COLOR_TEXT};">
              <strong>Email:</strong>
              <a href="mailto:${safeEmail}" style="color:${COLOR_ACCENT};text-decoration:none;">
                ${safeEmail}
              </a>
            </td>
          </tr>
        `
        : ""
    }

    ${
      phone
        ? `
          <tr>
            <td style="padding:7px 0;font-family:${FONT};font-size:14px;color:${COLOR_TEXT};">
              <strong>Phone / WhatsApp:</strong>
              <a href="tel:${phoneHref}" style="color:${COLOR_ACCENT};text-decoration:none;">
                ${safePhone}
              </a>
            </td>
          </tr>
        `
        : ""
    }
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="x-apple-disable-message-reformatting"/>
  <title>${VISITOR_EMAIL_SUBJECT}</title>

  <style>
    @media only screen and (max-width:620px) {
      .email-container { width:100% !important; }
      .mobile-padding {
        padding-left:20px !important;
        padding-right:20px !important;
      }
      .main-heading { font-size:24px !important; }
    }
  </style>
</head>

<body style="margin:0;padding:0;background:${COLOR_BG};-webkit-text-size-adjust:100%;">

  <!-- Preview Text -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${COLOR_BG};">
    We have successfully received your details and business requirements.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
    bgcolor="${COLOR_BG}" style="background:${COLOR_BG};">

    <tr>
      <td align="center" style="padding:30px 12px;">

        <!-- Main Container -->
        <table role="presentation" class="email-container" width="600"
          cellpadding="0" cellspacing="0" bgcolor="#ffffff"
          style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">

          <!-- HEADER -->
          <tr>
            <td align="center"
              style="padding:25px 20px 20px;background:#ffffff;border-top:5px solid ${COLOR_ACCENT};border-bottom:1px solid ${COLOR_LINE};font-family:${FONT};">

              <a href="${WEBSITE_URL}" style="text-decoration:none;">
                <img src="${LOGO_URL}" alt="Parkhya Solutions" width="150"
                  style="display:block;width:150px;max-width:100%;height:auto;border:0;margin:0 auto;"/>
              </a>

            </td>
          </tr>

          <!-- GREETING SECTION -->
          <tr>
            <td class="mobile-padding"
              style="padding:30px 42px;background:${COLOR_SOFT};font-family:${FONT};">

              <h1 class="main-heading"
                style="margin:0 0 10px;font-family:${FONT};font-size:24px;line-height:32px;color:${COLOR_PRIMARY};">
                Thank You,${name}!
              </h1>

              <p style="margin:0 0 10px;font-family:${FONT};font-size:14px;line-height:22px;color:${COLOR_TEXT};">
                Thank you for connecting with Parkhya Solutions.
              </p>

              <p style="margin:0;font-family:${FONT};font-size:13px;line-height:22px;color:${COLOR_MUTED};">
                We have successfully received your details and business
                requirements. Our team will review your enquiry and
                get in touch with you to explore how we can assist.
              </p>

            </td>
          </tr>

          <!-- ABOUT SECTION -->
          <tr>
            <td class="mobile-padding"
              style="padding:28px 42px 6px;font-family:${FONT};">

              ${sectionTitle("About Parkhya Solutions")}

              <p style="margin:14px 0 0;font-family:${FONT};font-size:14px;line-height:23px;color:${COLOR_TEXT};">
                Established in 2007, Parkhya Solutions is a technology
                and digital transformation company helping businesses
                build, innovate and grow.
              </p>

            </td>
          </tr>

          <!-- SERVICES SECTION -->
          <tr>
            <td class="mobile-padding"
              style="padding:24px 42px 6px;font-family:${FONT};">

              ${sectionTitle("Our Key Services")}

              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" style="margin-top:8px;">

                ${services}

              </table>

            </td>
          </tr>

          <!-- EXPERIENCE SECTION -->
          <tr>
            <td class="mobile-padding"
              style="padding:24px 42px 6px;font-family:${FONT};">

              ${sectionTitle("Experience You Can Trust")}

              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" style="margin-top:8px;">

                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid ${COLOR_LINE};font-family:${FONT};font-size:14px;line-height:21px;color:${COLOR_TEXT};">
                    <strong>19+ Years of Experience</strong>
                  </td>
                </tr>

                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid ${COLOR_LINE};font-family:${FONT};font-size:14px;line-height:21px;color:${COLOR_TEXT};">
                    <strong>6,000+ Projects Delivered</strong>
                  </td>
                </tr>

              </table>

              <p style="margin:12px 0 0;font-family:${FONT};font-size:13px;line-height:22px;color:${COLOR_MUTED};">
                We work with emerging ventures, growing businesses
                and established organizations across international markets.
              </p>

            </td>
          </tr>

          <!-- CONTACT SECTION -->
          <tr>
            <td class="mobile-padding"
              style="padding:26px 42px 30px;font-family:${FONT};">

              ${sectionTitle("Let's Stay Connected")}

              <p style="margin:14px 0;font-family:${FONT};font-size:14px;line-height:22px;color:${COLOR_MUTED};">
                Have a question or want to discuss your requirements?
                Feel free to reach out.
              </p>

              <table role="presentation" cellpadding="0" cellspacing="0">
                ${contactDetails}
              </table>

              <!-- CTA BUTTON -->
              <table role="presentation" cellpadding="0" cellspacing="0"
                style="margin-top:20px;">

                <tr>
                  <td align="center" bgcolor="${COLOR_ACCENT}"
                    style="background:${COLOR_ACCENT};border-radius:6px;">

                    <a href="${CALENDLY_URL}"
                      style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px;">
                      Schedule a Meeting
                    </a>

                  </td>
                </tr>

              </table>

              <p style="margin:12px 0 0;font-family:${FONT};font-size:12px;color:${COLOR_MUTED};">
                Or book directly:
                <a href="${CALENDLY_URL}" style="color:${COLOR_ACCENT};">
                  ${CALENDLY_URL}
                </a>
              </p>

            </td>
          </tr>

          <!-- CLOSING -->
          <tr>
            <td class="mobile-padding"
              style="padding:0 42px 30px;font-family:${FONT};">

              <p style="margin:0 0 15px;font-family:${FONT};font-size:14px;line-height:23px;color:${COLOR_TEXT};">
                We look forward to exploring opportunities to work together.
              </p>

              <p style="margin:0;font-family:${FONT};font-size:14px;line-height:23px;color:${COLOR_TEXT};">
                Best Regards,<br/>
                <strong style="color:${COLOR_PRIMARY};">
                  Team Parkhya Solutions
                </strong>
              </p>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td align="center" bgcolor="${COLOR_PRIMARY}"
              style="padding:20px;background:${COLOR_PRIMARY};font-family:${FONT};">

              <div style="font-size:13px;font-weight:bold;letter-spacing:2px;color:#ffffff;">
                PARKHYA SOLUTIONS
              </div>

              <div style="margin-top:6px;font-size:11px;color:#999999;">
                Your End-to-End Technology &amp; Digital Transformation Partner
              </div>

              <div style="margin-top:10px;font-size:11px;color:#999999;">
                <a href="${WEBSITE_URL}" style="color:#ffffff;text-decoration:none;">
                  www.parkhya.com
                </a>
              </div>

            </td>
          </tr>

        </table>

      </td>
    </tr>

  </table>

</body>
</html>`;
};

// PLAIN TEXT EMAIL FALLBACK
export const visitorEmailText = (enquiry) => {
  const { email, phone } = contact();

  return `Dear ${enquiry?.fullName || "there"},

Thank you for connecting with Parkhya Solutions.

We have successfully received your details and business requirements.
Our team will review your enquiry and get in touch with you to explore how we can assist.

ABOUT PARKHYA SOLUTIONS

Established in 2007, Parkhya Solutions is a technology and digital transformation company helping businesses build, innovate and grow.

OUR KEY SERVICES

${SERVICES.map(([title, desc]) => `- ${title}: ${desc}`).join("\n")}

With 19+ years of industry experience and 6,000+ projects delivered,
we work with emerging ventures, growing businesses and established organizations across international markets.

LET'S STAY CONNECTED

Website: ${WEBSITE_URL}
${email ? `Email: ${email}\n` : ""}
${phone ? `Phone / WhatsApp: ${phone}\n` : ""}

Schedule a Meeting: ${CALENDLY_URL}

We look forward to exploring opportunities to work together.

Best Regards,
Team Parkhya Solutions

PARKHYA SOLUTIONS
Your End-to-End Technology & Digital Transformation Partner`;
};
