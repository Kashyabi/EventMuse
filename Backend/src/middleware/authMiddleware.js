import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";

// Checks the login cookie and attaches { id, role } to req.user
export function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new AppError("Please log in to continue", 401);
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    throw new AppError("Session expired. Please log in again", 401);
  }
}

// Allows only the listed roles, e.g. restrictTo("admin")
export const restrictTo = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    throw new AppError("You do not have permission for this action", 403);
  }
  next();
};
