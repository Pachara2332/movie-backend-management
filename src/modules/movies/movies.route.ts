import { Router } from "express";
import { UserRole } from "@prisma/client";

import {
  createMovie,
  deleteMovie,
  getMovieById,
  getMovies,
  updateMovie,
  updateMovieImage,
  uploadMovieImage,
} from "./movies.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { roleMiddleware } from "../../middlewares/role.middleware";
import { uploadMovieImage as uploadMovieImageMiddleware } from "../../middlewares/upload.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getMovies);
router.get("/:id", getMovieById);
router.post("/", createMovie);
router.put("/:id", updateMovie);
router.patch("/:id/image", updateMovieImage);
router.post("/:id/image/upload", uploadMovieImageMiddleware, uploadMovieImage);
router.delete("/:id", roleMiddleware([UserRole.MANAGER]), deleteMovie);

export default router;
