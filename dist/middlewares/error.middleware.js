"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = void 0;
const client_1 = require("@prisma/client");
const multer_1 = __importDefault(require("multer"));
const errorMiddleware = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }
    if ("statusCode" in error && typeof error.statusCode === "number") {
        return res.status(error.statusCode).json({
            message: error.message,
        });
    }
    if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Resource already exists",
            });
        }
    }
    if (error instanceof multer_1.default.MulterError) {
        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                message: "Movie image must be 20MB or smaller",
            });
        }
        return res.status(400).json({
            message: error.message,
        });
    }
    res.status(500).json({
        message: error.message || "Internal server error",
    });
};
exports.errorMiddleware = errorMiddleware;
