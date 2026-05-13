import { PutObjectCommand } from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";
import path from "path";

import { createR2Client, getR2Config } from "../../configs/r2";

const IMAGE_EXTENSION_BY_MIME_TYPE: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const getMovieImageKey = (movieId: number, file: Express.Multer.File) => {
  const extension =
    IMAGE_EXTENSION_BY_MIME_TYPE[file.mimetype] || path.extname(file.originalname) || ".jpg";

  return `movies/${movieId}/${randomUUID()}${extension}`;
};

export const uploadMovieImage = async (movieId: number, file: Express.Multer.File) => {
  const config = getR2Config();
  const client = createR2Client();
  const key = getMovieImageKey(movieId, file);

  await client.send(
    new PutObjectCommand({
      Bucket: config.bucketName,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    })
  );

  return `${config.publicBaseUrl}/${key}`;
};
