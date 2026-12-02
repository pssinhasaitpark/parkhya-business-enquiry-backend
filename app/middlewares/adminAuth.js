import crypto from "crypto";
import { handleError } from "../utils/response.js";


export const requireAdminKey = (req, res, next) => {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) {
    return handleError(res, 503, "Admin access is not configured");
  }

  const provided = String(req.get("x-api-key") || "");
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return handleError(res, 401, "Unauthorized");
  }
  next();
};
