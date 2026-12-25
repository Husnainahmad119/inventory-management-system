import { STATUS_CODES } from "node:http";

export function notFound(req, res) {
  res.status(404).json({ success: false, message: "Route not found" });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = [err?.status, err?.statusCode].find(
    (code) => Number.isInteger(code) && code >= 400 && code <= 599,
  ) ?? 500;

  res.status(status).json({
    success: false,
    message: STATUS_CODES[status] ?? "Request failed",
  });
}
