// import nodemailer from "nodemailer";
// import Enquiry from "../models/enquiry.model.js";
// import {
//   VISITOR_EMAIL_SUBJECT,
//   visitorEmailHtml,
//   visitorEmailText,
// } from "../templates/visitorEmail.js";
// import {
//   adminEmailSubject,
//   adminEmailHtml,
//   adminEmailText,
// } from "../templates/adminEmail.js";

// let transporter;

// // Created lazily so dotenv has already loaded env values
// const getTransporter = () => {
//   if (!transporter) {
//     transporter = nodemailer.createTransport({
//       host: process.env.SMTP_HOST,
//       port: Number(process.env.SMTP_PORT || 587),
//       secure: process.env.SMTP_SECURE === "true",
//       auth: process.env.SMTP_USER
//         ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
//         : undefined,
//     });
//   }
//   return transporter;
// };

// /**
//  * Sends visitor confirmation + admin notification.
//  * Never throws: failures are logged and stored in enquiry.emailStatus
//  * so the visitor's submission is never lost because of SMTP issues.
//  */
// export const sendEnquiryEmails = async (enquiry) => {
//   const from = process.env.MAIL_FROM || process.env.SMTP_USER;
//   const adminTo = process.env.ADMIN_EMAIL || "test@gmail.com";

//   try {
//     const mailer = getTransporter();

//     const [visitorRes, adminRes] = await Promise.allSettled([
//       mailer.sendMail({
//         from,
//         to: enquiry.businessEmail,
//         subject: VISITOR_EMAIL_SUBJECT,
//         html: visitorEmailHtml(enquiry),
//         text: visitorEmailText(enquiry),
//       }),
//       mailer.sendMail({
//         from,
//         to: adminTo,
//         replyTo: enquiry.businessEmail,
//         subject: adminEmailSubject(enquiry),
//         html: adminEmailHtml(enquiry),
//         text: adminEmailText(enquiry),
//       }),
//     ]);

//     if (visitorRes.status === "rejected")
//       console.error("Visitor mail failed:", visitorRes.reason?.message);
//     if (adminRes.status === "rejected")
//       console.error("Admin mail failed:", adminRes.reason?.message);

//     await Enquiry.updateOne(
//       { _id: enquiry._id },
//       {
//         $set: {
//           "emailStatus.visitor":
//             visitorRes.status === "fulfilled" ? "sent" : "failed",
//           "emailStatus.admin":
//             adminRes.status === "fulfilled" ? "sent" : "failed",
//         },
//       },
//     );
//   } catch (error) {
//     console.error("sendEnquiryEmails error:", error.message);
//     await Enquiry.updateOne(
//       { _id: enquiry._id },
//       {
//         $set: {
//           "emailStatus.visitor": "failed",
//           "emailStatus.admin": "failed",
//         },
//       },
//     ).catch(() => {});
//   }
// };

import nodemailer from "nodemailer";
import Enquiry from "../models/enquiry.model.js";
import {
  VISITOR_EMAIL_SUBJECT,
  visitorEmailHtml,
  visitorEmailText,
} from "../templates/visitorEmail.js";
import {
  adminEmailSubject,
  adminEmailHtml,
  adminEmailText,
} from "../templates/adminEmail.js";

let transporter;

// Created lazily so dotenv has already loaded env values
const getTransporter = () => {
  if (!transporter) {
    const missing = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"].filter(
      (k) => !process.env[k],
    );
    if (missing.length) {
      throw new Error(`Missing env variable(s): ${missing.join(", ")}`);
    }

    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      // fail fast instead of hanging until Vercel kills the function
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
  }
  return transporter;
};

/**
 * Sends visitor confirmation + admin notification.
 * Never throws: failures are logged and stored in enquiry.emailStatus
 * (and the reason in enquiry.emailError) so the visitor's submission
 * is never lost because of SMTP issues.
 */
export const sendEnquiryEmails = async (enquiry) => {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const adminTo = process.env.ADMIN_EMAIL || "test@gmail.com";

  try {
    const mailer = getTransporter();

    const [visitorRes, adminRes] = await Promise.allSettled([
      mailer.sendMail({
        from,
        to: enquiry.businessEmail,
        subject: VISITOR_EMAIL_SUBJECT,
        html: visitorEmailHtml(enquiry),
        text: visitorEmailText(enquiry),
      }),
      mailer.sendMail({
        from,
        to: adminTo,
        replyTo: enquiry.businessEmail,
        subject: adminEmailSubject(enquiry),
        html: adminEmailHtml(enquiry),
        text: adminEmailText(enquiry),
      }),
    ]);

    if (visitorRes.status === "rejected")
      console.error("Visitor mail failed:", visitorRes.reason?.message);
    if (adminRes.status === "rejected")
      console.error("Admin mail failed:", adminRes.reason?.message);

    const errors = [
      visitorRes.status === "rejected" &&
        `visitor: ${visitorRes.reason?.message}`,
      adminRes.status === "rejected" && `admin: ${adminRes.reason?.message}`,
    ]
      .filter(Boolean)
      .join(" | ");

    await Enquiry.updateOne(
      { _id: enquiry._id },
      {
        $set: {
          emailError: errors ? errors.slice(0, 500) : undefined,
          "emailStatus.visitor":
            visitorRes.status === "fulfilled" ? "sent" : "failed",
          "emailStatus.admin":
            adminRes.status === "fulfilled" ? "sent" : "failed",
        },
      },
    );
  } catch (error) {
    console.error("sendEnquiryEmails error:", error.message);
    await Enquiry.updateOne(
      { _id: enquiry._id },
      {
        $set: {
          "emailStatus.visitor": "failed",
          "emailStatus.admin": "failed",
          emailError: String(error.message).slice(0, 500),
        },
      },
    ).catch(() => {});
  }
};
