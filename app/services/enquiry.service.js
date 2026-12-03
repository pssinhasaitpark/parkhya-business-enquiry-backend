// import Enquiry from "../models/enquiry.model.js";
// import Counter from "../models/counter.model.js";
// import { sendEnquiryEmails } from "./mail.service.js";
// import { escapeRegex } from "../utils/helpers.js";

// const generateVisitorId = async () => {
//   const year = "2026";
//   const counter = await Counter.findOneAndUpdate(
//     { _id: `visitor-${year}` },
//     { $inc: { seq: 1 } },
//     { new: true, upsert: true },
//   );
//   return `PS-${year}-${String(counter.seq).padStart(4, "0")}`;
// };

// export const createEnquiry = async (data, meta = {}) => {
//   const enquiry = await Enquiry.create({
//     ...data,
//     visitorId: await generateVisitorId(),
//     eventName: process.env.EVENT_NAME,
//     eventDate: process.env.EVENT_DATE
//       ? new Date(process.env.EVENT_DATE)
//       : undefined,
//     submittedAt: new Date(),
//     ipAddress: meta.ip,
//     userAgent: meta.userAgent,
//   });

//   // Fire & forget: do not make the visitor wait for SMTP
//   sendEnquiryEmails(enquiry).catch((err) =>
//     console.error("Email dispatch error:", err.message),
//   );

//   return enquiry;
// };
// export const listEnquiries = async ({
//   page,
//   limit,
//   search,
//   areaOfInterest,
//   dateFrom,
//   dateTo,
// }) => {
//   const filter = {};

//   if (search) {
//     const regex = new RegExp(escapeRegex(search), "i");
//     filter.$or = [
//       { fullName: regex },
//       { businessEmail: regex },
//       { companyName: regex },
//       { visitorId: regex },
//     ];
//   }
//   if (areaOfInterest) filter.areaOfInterest = areaOfInterest;
//   if (dateFrom || dateTo) {
//     filter.submittedAt = {};
//     if (dateFrom) filter.submittedAt.$gte = dateFrom;
//     if (dateTo) filter.submittedAt.$lte = dateTo;
//   }

//   const [items, total] = await Promise.all([
//     Enquiry.find(filter)
//       .sort({ submittedAt: -1 })
//       .skip((page - 1) * limit)
//       .limit(limit)
//       .lean(),
//     Enquiry.countDocuments(filter),
//   ]);

//   return { items, total };
// };

// export const getEnquiryByVisitorId = (visitorId) =>
//   Enquiry.findOne({ visitorId }).lean();
import Enquiry from "../models/enquiry.model.js";
import Counter from "../models/counter.model.js";
import { sendEnquiryEmails } from "./mail.service.js";
import { escapeRegex } from "../utils/helpers.js";

const generateVisitorId = async () => {
  const year = "2026";
  const counter = await Counter.findOneAndUpdate(
    { _id: `visitor-${year}` },
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  );
  return `PS-${year}-${String(counter.seq).padStart(4, "0")}`;
};

export const createEnquiry = async (data, meta = {}) => {
  const enquiry = await Enquiry.create({
    ...data,
    visitorId: await generateVisitorId(),
    eventName: process.env.EVENT_NAME,
    eventDate: process.env.EVENT_DATE
      ? new Date(process.env.EVENT_DATE)
      : undefined,
    submittedAt: new Date(),
    ipAddress: meta.ip,
    userAgent: meta.userAgent,
  });

  const emailTask = sendEnquiryEmails(enquiry).catch((err) =>
    console.error("Email dispatch error:", err.message),
  );

  // Vercel (serverless) freezes the function right after the response is
  // sent, so we must WAIT for the emails there (status would stay "pending").
  // On a normal server / local they keep running in the background.
  if (process.env.VERCEL) await emailTask;

  return enquiry;
};

export const listEnquiries = async ({
  page,
  limit,
  search,
  areaOfInterest,
  dateFrom,
  dateTo,
}) => {
  const filter = {};

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { fullName: regex },
      { businessEmail: regex },
      { companyName: regex },
      { visitorId: regex },
    ];
  }
  if (areaOfInterest) filter.areaOfInterest = areaOfInterest;
  if (dateFrom || dateTo) {
    filter.submittedAt = {};
    if (dateFrom) filter.submittedAt.$gte = dateFrom;
    if (dateTo) filter.submittedAt.$lte = dateTo;
  }

  const [items, total] = await Promise.all([
    Enquiry.find(filter)
      .sort({ submittedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Enquiry.countDocuments(filter),
  ]);

  return { items, total };
};

export const getEnquiryByVisitorId = (visitorId) =>
  Enquiry.findOne({ visitorId }).lean();
