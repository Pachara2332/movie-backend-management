"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseRegisterInput = exports.parseLoginInput = void 0;
const appError_1 = require("../utils/appError");
const client_1 = require("@prisma/client");
const parseLoginInput = (body) => {
    const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!username) {
        throw new appError_1.AppError(400, "Username is required");
    }
    if (!password) {
        throw new appError_1.AppError(400, "Password is required");
    }
    return { username, password };
};
exports.parseLoginInput = parseLoginInput;
const parseRegisterInput = (body) => {
    const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const confirmPassword = typeof body.confirmPassword === "string" ? body.confirmPassword : "";
    const role = typeof body.role === "string" ? body.role.trim() : "";
    if (!username) {
        throw new appError_1.AppError(400, "Username is required");
    }
    if (username.length < 3) {
        throw new appError_1.AppError(400, "Username must be at least 3 characters");
    }
    if (!password) {
        throw new appError_1.AppError(400, "Password is required");
    }
    if (password.length < 6) {
        throw new appError_1.AppError(400, "Password must be at least 6 characters");
    }
    if (password !== confirmPassword) {
        throw new appError_1.AppError(400, "Passwords do not match");
    }
    if (role && role !== client_1.UserRole.FLOORSTAFF) {
        throw new appError_1.AppError(400, "Users can only register as FLOORSTAFF");
    }
    return { username, password, role: client_1.UserRole.FLOORSTAFF };
};
exports.parseRegisterInput = parseRegisterInput;
