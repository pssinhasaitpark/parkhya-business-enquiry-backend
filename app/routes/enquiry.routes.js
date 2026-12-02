import { Router } from "express";
import {
  createEnquiry,
  listEnquiries,
  getEnquiry,
} from "../controllers/enquiry.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAdminKey } from "../middlewares/adminAuth.js";
import {
  createEnquirySchema,
  listEnquiriesSchema,
  visitorIdParamSchema,
} from "../validators/enquiry.validator.js";

const router = Router();

router.post("/", validate(createEnquirySchema), createEnquiry);

router.get(
  "/",
  requireAdminKey,
  validate(listEnquiriesSchema, "query"),
  listEnquiries,
);
router.get(
  "/:visitorId",
  requireAdminKey,
  validate(visitorIdParamSchema, "params"),
  getEnquiry,
);

export default router;
