"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createR2Client = exports.getR2Config = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const appError_1 = require("../utils/appError");
const getRequiredEnv = (name) => {
    const value = process.env[name];
    if (!value) {
        throw new appError_1.AppError(500, `${name} is not configured`);
    }
    return value;
};
const getR2Config = () => {
    const publicBaseUrl = getRequiredEnv("R2_PUBLIC_BASE_URL").replace(/\/$/, "");
    return {
        accountId: getRequiredEnv("CLOUDFLARE_ACCOUNT_ID"),
        bucketName: getRequiredEnv("R2_BUCKET_NAME"),
        accessKeyId: getRequiredEnv("R2_ACCESS_KEY_ID"),
        secretAccessKey: getRequiredEnv("R2_SECRET_ACCESS_KEY"),
        endpoint: getRequiredEnv("R2_ENDPOINT"),
        publicBaseUrl,
    };
};
exports.getR2Config = getR2Config;
const createR2Client = () => {
    const config = (0, exports.getR2Config)();
    return new client_s3_1.S3Client({
        region: "auto",
        endpoint: config.endpoint,
        credentials: {
            accessKeyId: config.accessKeyId,
            secretAccessKey: config.secretAccessKey,
        },
    });
};
exports.createR2Client = createR2Client;
