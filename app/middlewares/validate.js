import { handleError } from "../utils/response.js";

export const validate =
  (schema, source = "body") =>
  (req, res, next) => {
    const result = schema.safeParse(req[source] ?? {});

    if (!result.success) {
      const message = result.error.issues
        .map((i) => `${i.path.join(".") || source}: ${i.message}`)
        .join(", ");
      return handleError(res, 400, message);
    }

    req.validated = { ...req.validated, [source]: result.data };
    next();
  };
