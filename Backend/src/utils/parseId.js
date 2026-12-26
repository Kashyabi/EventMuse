import { AppError } from "./AppError.js";

export function parseId(value, label = "record") {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) throw new AppError(`Invalid ${label} id`, 400);
  return id;
}
