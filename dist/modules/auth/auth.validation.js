"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLoginInput = void 0;
const appError_1 = require("../../utils/appError");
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
