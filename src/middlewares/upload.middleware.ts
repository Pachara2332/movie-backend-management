import multer from "multer";

import { AppError } from "../utils/appError";

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export const uploadMovieImage = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 20 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
      return callback(new AppError(400, "Movie image must be JPEG, PNG, WebP, or GIF"));
    }

    callback(null, true);
  },
}).single("image");
