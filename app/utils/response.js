export const handleResponse = (res, statusCode, message, data = {}) => {
  return res.status(statusCode).json({
    status: statusCode,
    message: message,
    data: data,
  });
};

export const handleError = (
  res,
  statusCode = 500,
  message = "Something went wrong",
) => {
  return res.status(statusCode).json({
    status: statusCode,
    message,
    data: null,
  });
};
