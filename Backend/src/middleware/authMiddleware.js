import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";

export async function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new AppError("Please log in to continue", 401);

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (err) {
    const message =
      err.name === "TokenExpiredError"
        ? "Session expired. Please log in again"
        : "Invalid session. Please log in again";
    throw new AppError(message, 401);
  }

  const user = await findById(decoded.id);
  if (!user) throw new AppError("Account no longer exists. Please sign up again", 401);

  req.user = user;
  next();
}

export const restrictTo = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    throw new AppError("You do not have permission for this action", 403);
  }
  next();
};
