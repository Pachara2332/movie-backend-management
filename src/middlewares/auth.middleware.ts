/// <reference path="../types/express.d.ts" />
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";

import { AppError } from "../utils/appError";
import { AUTH_COOKIE_NAME } from "../configs/auth";

type AuthTokenPayload = {
  sub: string;
  username: string;
  role: UserRole;
};

const parseCookies = (cookieHeader: string | undefined) => {
  if (!cookieHeader) {
    return {};
  }

  return cookieHeader.split(";").reduce<Record<string, string>>((cookies, cookie) => {
    const [name, ...valueParts] = cookie.trim().split("=");

    if (!name) {
      return cookies;
    }

    cookies[name] = decodeURIComponent(valueParts.join("="));
    return cookies;
  }, {});
};

const getTokenFromRequest = (req: Request) => {
  const authHeader = req.headers.authorization;

  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice("Bearer ".length);
  }

  const cookies = parseCookies(req.headers.cookie);

  return cookies[AUTH_COOKIE_NAME];
};

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = getTokenFromRequest(req);

  if (!token) {
    return next(new AppError(401, "Missing authentication token"));
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return next(new AppError(500, "JWT secret is not configured"));
  }

  try {
    const payload = jwt.verify(token, jwtSecret) as AuthTokenPayload;

    req.user = {
      id: Number(payload.sub),
      username: payload.username,
      role: payload.role,
    };

    next();
  } catch (error) {
    next(new AppError(401, "Invalid or expired token"));
  }
};
