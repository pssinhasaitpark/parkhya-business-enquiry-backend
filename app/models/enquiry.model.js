import mongoose from "mongoose";

export const AREAS_OF_INTEREST = [
  "eCommerce",
  "AI Solutions",
  "ERP / CRM Implementation",
  "Web Development",
  "Mobile App Development",
  "Custom Software",
  "SEO & Digital Marketing",
  "IT Consultancy",
  "Staff Augmentation",
  "Project Outsourcing",
  "Technology Partnership",
  "Other",
];

const EMAIL_STATUS = ["pending", "sent", "failed"];

const enquirySchema = new mongoose.Schema(
  {
    visitorId: { type: String, required: true, unique: true, index: true },

    clientRequestId: { type: String, trim: true },

    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    businessEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    companyName: { type: String, trim: true, maxlength: 150 },
    designation: { type: String, trim: true, maxlength: 100 },
    mobile: { type: String, trim: true, maxlength: 20 },
    whatsapp: { type: String, trim: true, maxlength: 20 },
    country: { type: String, trim: true, maxlength: 80 },

    areaOfInterest: [{ type: String, enum: AREAS_OF_INTEREST }],
    requirements: { type: String, trim: true, maxlength: 2000 },

    eventName: { type: String, trim: true },
    eventDate: { type: Date },

    submittedAt: { type: Date, default: Date.now, index: true },

    clientSubmittedAt: { type: Date },

    source: {
      type: String,
      enum: ["online", "offline-sync"],
      default: "online",
    },

    emailStatus: {
      visitor: { type: String, enum: EMAIL_STATUS, default: "pending" },
      admin: { type: String, enum: EMAIL_STATUS, default: "pending" },
    },

    emailError: { type: String, maxlength: 500 },

    ipAddress: { type: String },
    userAgent: { type: String, maxlength: 300 },
  },
  { timestamps: true, versionKey: false },
);

enquirySchema.index({ businessEmail: 1 });
enquirySchema.index({ areaOfInterest: 1 });

const Enquiry = mongoose.model("Enquiry", enquirySchema);
export default Enquiry;
