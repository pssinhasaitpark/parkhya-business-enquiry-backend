import { z } from "zod";
import { AREAS_OF_INTEREST } from "../models/enquiry.model.js";

// optional text: "" or missing -> undefined
const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max, `Must be at most ${max} characters`)
    .optional()
    .transform((v) => (v ? v : undefined));

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s\-()]{7,20}$/, "Invalid phone number")
  .optional()
  .or(z.literal("").transform(() => undefined));

export const createEnquirySchema = z.object({
  fullName: z
    .string({ required_error: "Full name is required" })
    .trim()
    .min(2, "Full name is required")
    .max(120),
  businessEmail: z
    .string({ required_error: "Business email is required" })
    .trim()
    .toLowerCase()
    .email("Invalid email address")
    .max(254),
  companyName: optionalText(150),
  designation: optionalText(100),
  mobile: phone,
  whatsapp: phone,
  country: optionalText(80),
  areaOfInterest: z.array(z.enum(AREAS_OF_INTEREST)).max(12).default([]),
  requirements: optionalText(2000),
});

export const listEnquiriesSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((v) => v || undefined),
  areaOfInterest: z.enum(AREAS_OF_INTEREST).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
});

export const visitorIdParamSchema = z.object({
  visitorId: z.string().regex(/^PS-\d{4}-\d{4,}$/, "Invalid visitor ID"),
});
