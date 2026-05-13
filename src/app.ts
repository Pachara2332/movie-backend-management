import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.route";
import movieRoutes from "./modules/movies/movies.route";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",").map((origin) => origin.trim()) ?? true,
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use(errorMiddleware);

export default app;
