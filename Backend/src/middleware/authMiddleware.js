import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";

export function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new AppError("Please log in to continue", 401);

  try {
    const { id, role } = verifyToken(token);
    req.user = { id, role };
    next();
  } catch (err) {
    const message =
      err.name === "TokenExpiredError"
        ? "Session expired. Please log in again"
        : "Invalid session. Please log in again";
    throw new AppError(message, 401);
  }
}

export const restrictTo = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    throw new AppError("You do not have permission for this action", 403);
  }
  next();
};