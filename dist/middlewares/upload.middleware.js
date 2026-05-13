"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadMovieImage = void 0;
const multer_1 = __importDefault(require("multer"));
const appError_1 = require("../utils/appError");
const ALLOWED_IMAGE_MIME_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
]);
exports.uploadMovieImage = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: {
        fileSize: 20 * 1024 * 1024,
    },
    fileFilter: (req, file, callback) => {
        if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
            return callback(new appError_1.AppError(400, "Movie image must be JPEG, PNG, WebP, or GIF"));
        }
        callback(null, true);
    },
}).single("image");
