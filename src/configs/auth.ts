import { CookieOptions } from "express";

export const AUTH_COOKIE_NAME = "access_token";
export const AUTH_TOKEN_EXPIRES_IN = "12h";
export const AUTH_COOKIE_MAX_AGE = 12 * 60 * 60 * 1000;

export const getAuthCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: AUTH_COOKIE_MAX_AGE,
  path: "/",
});

export const getClearAuthCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
});
