export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.isOperational ? err.message : "Something went wrong on the server";

  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON in request body";
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Session expired or invalid. Please log in again";
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    statusCode = 413;
    message = "That file is too large";
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE" || err.code === "LIMIT_FILE_COUNT") {
    statusCode = 400;
    message = "Unexpected file field";
  }

  if (err.code === "23505") {
    statusCode = 409;
    message = "That record already exists";
  } else if (err.code === "23514") {
    statusCode = 400;
    message = "A value is not allowed for this field";
  }

  if (statusCode === 500) {
    console.error(err);
  }

  res.status(statusCode).json({ message });
}
