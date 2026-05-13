"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const appError_1 = require("../utils/appError");
const auth_1 = require("../configs/auth");
const parseCookies = (cookieHeader) => {
    if (!cookieHeader) {
        return {};
    }
    return cookieHeader.split(";").reduce((cookies, cookie) => {
        const [name, ...valueParts] = cookie.trim().split("=");
        if (!name) {
            return cookies;
        }
        cookies[name] = decodeURIComponent(valueParts.join("="));
        return cookies;
    }, {});
};
const getTokenFromRequest = (req) => {
    const authHeader = req.headers.authorization;
    if (authHeader === null || authHeader === void 0 ? void 0 : authHeader.startsWith("Bearer ")) {
        return authHeader.slice("Bearer ".length);
    }
    const cookies = parseCookies(req.headers.cookie);
    return cookies[auth_1.AUTH_COOKIE_NAME];
};
const authMiddleware = (req, res, next) => {
    const token = getTokenFromRequest(req);
    if (!token) {
        return next(new appError_1.AppError(401, "Missing authentication token"));
    }
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        return next(new appError_1.AppError(500, "JWT secret is not configured"));
    }
    try {
        const payload = jsonwebtoken_1.default.verify(token, jwtSecret);
        req.user = {
            id: Number(payload.sub),
            username: payload.username,
            role: payload.role,
        };
        next();
    }
    catch (error) {
        next(new appError_1.AppError(401, "Invalid or expired token"));
    }
};
exports.authMiddleware = authMiddleware;
