import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";

import { AppError } from "../../utils/appError";
import * as authRepository from "./auth.repository";
import { AUTH_TOKEN_EXPIRES_IN } from "../../configs/auth";

const DEFAULT_PASSWORD = "Password123!";

const DEFAULT_USERS: Array<{ username: string; role: UserRole }> = [
  { username: "manager", role: UserRole.MANAGER },
  { username: "teamleader", role: UserRole.TEAMLEADER },
  { username: "floorstaff", role: UserRole.FLOORSTAFF },
];

const signToken = (user: { id: number; username: string; role: UserRole }) => {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new AppError(500, "JWT secret is not configured");
  }

  return jwt.sign(
    {
      username: user.username,
      role: user.role,
    },
    jwtSecret,
    {
      subject: user.id.toString(),
      expiresIn: AUTH_TOKEN_EXPIRES_IN,
    }
  );
};

export const ensureDefaultUsers = async () => {
  const userCount = await authRepository.countUsers();

  if (userCount > 0) {
    return;
  }

  const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 10);

  await Promise.all(
    DEFAULT_USERS.map((user) =>
      authRepository.createUser({
        username: user.username,
        passwordHash,
        role: user.role,
      })
    )
  );
};

export const login = async (username: string, password: string) => {
  const normalizedUsername = username.trim().toLowerCase();
  const user = await authRepository.getUserByUsername(normalizedUsername);

  if (!user) {
    throw new AppError(401, "Invalid username or password");
  }

  const isValidPassword = await bcrypt.compare(password, user.passwordHash);

  if (!isValidPassword) {
    throw new AppError(401, "Invalid username or password");
  }

  return {
    token: signToken(user),
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
  };
};

export const register = async (username: string, password: string) => {
  const normalizedUsername = username.trim().toLowerCase();
  const existingUser = await authRepository.getUserByUsername(normalizedUsername);

  if (existingUser) {
    throw new AppError(409, "Username already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = await authRepository.createUser({
    username: normalizedUsername,
    passwordHash,
    role: UserRole.FLOORSTAFF,
  });

  return {
    token: signToken(newUser),
    user: {
      id: newUser.id,
      username: newUser.username,
      role: newUser.role,
    },
  };
};

export const getCurrentUser = async (userId: number) => {
  const user = await authRepository.getUserById(userId);

  if (!user) {
    throw new AppError(404, "User not found");
  }

  return {
    id: user.id,
    username: user.username,
    role: user.role,
  };
};
