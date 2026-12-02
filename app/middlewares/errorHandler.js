import { handleError } from "../utils/response.js";

export const notFound = (req, res) =>
  handleError(res, 404, `Route ${req.method} ${req.originalUrl} not found`);

export const errorHandler = (err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return handleError(res, 400, "Invalid JSON body");
  }
  if (err.type === "entity.too.large") {
    return handleError(res, 413, "Request body too large");
  }
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
    return handleError(res, 400, message);
  }
  if (err.code === 11000) {
    return handleError(res, 409, "Duplicate entry");
  }

  console.error("Unhandled Error:", err);
  const message =
    process.env.NODE_ENV === "production"
      ? "Something went wrong"
      : err.message || "Something went wrong";
  return handleError(res, err.status || 500, message);
};
