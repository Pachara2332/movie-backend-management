import { S3Client } from "@aws-sdk/client-s3";

import { AppError } from "../utils/appError";

const getRequiredEnv = (name: string) => {
  const value = process.env[name];

  if (!value) {
    throw new AppError(500, `${name} is not configured`);
  }

  return value;
};

export const getR2Config = () => {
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

export const createR2Client = () => {
  const config = getR2Config();

  return new S3Client({
    region: "auto",
    endpoint: config.endpoint,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });
};
