import { AppError } from "../utils/appError";
import { UserRole } from "@prisma/client";

export const parseLoginInput = (body: Record<string, unknown>) => {
  const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!username) {
    throw new AppError(400, "Username is required");
  }

  if (!password) {
    throw new AppError(400, "Password is required");
  }

  return { username, password };
};

export const parseRegisterInput = (body: Record<string, unknown>) => {
  const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const confirmPassword = typeof body.confirmPassword === "string" ? body.confirmPassword : "";
  const role = typeof body.role === "string" ? body.role.trim() : "";

  if (!username) {
    throw new AppError(400, "Username is required");
  }

  if (username.length < 3) {
    throw new AppError(400, "Username must be at least 3 characters");
  }

  if (!password) {
    throw new AppError(400, "Password is required");
  }

  if (password.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters");
  }

  if (password !== confirmPassword) {
    throw new AppError(400, "Passwords do not match");
  }

  if (role && role !== UserRole.FLOORSTAFF) {
    throw new AppError(400, "Users can only register as FLOORSTAFF");
  }

  return { username, password, role: UserRole.FLOORSTAFF };
};
