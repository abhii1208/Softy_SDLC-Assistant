export const notFound = (req, _res, next) => {
  const error = new Error(`Not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (err, _req, res, _next) => {
  res.status(err.statusCode || 500).json({
    message: err.message || "Server error"
  });
};
