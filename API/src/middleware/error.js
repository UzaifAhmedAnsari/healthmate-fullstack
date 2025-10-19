export const notFoundHandler = (_req, res) => {
  res.status(404).json({ error: "Not Found" });
};

export const errorHandler = (err, _req, res, _next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  const details = err.details || undefined;
  res.status(status).json({ error: message, details });
};