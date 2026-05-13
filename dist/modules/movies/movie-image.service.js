"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadMovieImage = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const crypto_1 = require("crypto");
const path_1 = __importDefault(require("path"));
const r2_1 = require("../../configs/r2");
const IMAGE_EXTENSION_BY_MIME_TYPE = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
};
const getMovieImageKey = (movieId, file) => {
    const extension = IMAGE_EXTENSION_BY_MIME_TYPE[file.mimetype] || path_1.default.extname(file.originalname) || ".jpg";
    return `movies/${movieId}/${(0, crypto_1.randomUUID)()}${extension}`;
};
const uploadMovieImage = (movieId, file) => __awaiter(void 0, void 0, void 0, function* () {
    const config = (0, r2_1.getR2Config)();
    const client = (0, r2_1.createR2Client)();
    const key = getMovieImageKey(movieId, file);
    yield client.send(new client_s3_1.PutObjectCommand({
        Bucket: config.bucketName,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
    }));
    return `${config.publicBaseUrl}/${key}`;
});
exports.uploadMovieImage = uploadMovieImage;
