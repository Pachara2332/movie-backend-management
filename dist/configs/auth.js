"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClearAuthCookieOptions = exports.getAuthCookieOptions = exports.AUTH_COOKIE_MAX_AGE = exports.AUTH_TOKEN_EXPIRES_IN = exports.AUTH_COOKIE_NAME = void 0;
exports.AUTH_COOKIE_NAME = "access_token";
exports.AUTH_TOKEN_EXPIRES_IN = "12h";
exports.AUTH_COOKIE_MAX_AGE = 12 * 60 * 60 * 1000;
const getAuthCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: exports.AUTH_COOKIE_MAX_AGE,
    path: "/",
});
exports.getAuthCookieOptions = getAuthCookieOptions;
const getClearAuthCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
});
exports.getClearAuthCookieOptions = getClearAuthCookieOptions;
