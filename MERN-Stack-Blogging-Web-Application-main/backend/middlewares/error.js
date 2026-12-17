class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const errorMiddleware = (err, req, res, next) => {
  err.message = err.message || "Internal Server Error";
  err.statusCode = err.statusCode || 500;

  if (err.code === 11000) {
    err = new ErrorHandler("An account with this email already exists.", 400);
  }

  if (err.name === "ValidationError") {
    err = new ErrorHandler(Object.values(err.errors)[0]?.message || "Invalid input.", 400);
  }

  if (err.name === "CastError") {
    const message = `Invalid: Resource not found: ${err.path}`;
    err = new ErrorHandler(message, 404);
  }

  return res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};

export default ErrorHandler;
