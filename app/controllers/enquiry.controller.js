import * as enquiryService from "../services/enquiry.service.js";
import { asyncHandler } from "../utils/helpers.js";
import { handleResponse, handleError } from "../utils/response.js";
import { getPagination } from "../utils/pagination.js";

export const createEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await enquiryService.createEnquiry(req.validated.body, {
    ip: req.ip,
    userAgent: req.get("user-agent"),
  });

  return handleResponse(res, 201, "Submitted Successfully.", {
    visitorId: enquiry.visitorId,
    submittedAt: enquiry.submittedAt,
  });
});

export const listEnquiries = asyncHandler(async (req, res) => {
  const query = req.validated.query;
  const { items, total } = await enquiryService.listEnquiries(query);

  return handleResponse(res, 200, "Enquiries fetched successfully", {
    enquiries: items,
    pagination: getPagination(total, query.page, query.limit),
  });
});

export const getEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await enquiryService.getEnquiryByVisitorId(
    req.validated.params.visitorId,
  );
  if (!enquiry) return handleError(res, 404, "Enquiry not found");

  return handleResponse(res, 200, "Enquiry fetched successfully", enquiry);
});
