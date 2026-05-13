import { Request, Response } from "express";

import * as movieService from "./movies.service";
import * as movieImageService from "./movie-image.service";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  parseMovieImageInput,
  parseMovieInput,
  parseMovieId,
} from "../../validators/movies.validator";
import { AppError } from "../../utils/appError";

export const getMovies = asyncHandler(async (req: Request, res: Response) => {
  const movies = await movieService.getMovies();

  res.json(movies);
});

export const getMovieById = asyncHandler(async (req: Request, res: Response) => {
  const movieId = parseMovieId(req.params.id);
  const movie = await movieService.getMovieById(movieId);

  res.json(movie);
});

export const createMovie = asyncHandler(async (req: Request, res: Response) => {
  const input = parseMovieInput(req.body);
  const movie = await movieService.createMovie(input);

  res.status(201).json(movie);
});

export const updateMovie = asyncHandler(async (req: Request, res: Response) => {
  const movieId = parseMovieId(req.params.id);
  const input = parseMovieInput(req.body);
  const movie = await movieService.updateMovie(movieId, input);

  res.json(movie);
});

export const updateMovieImage = asyncHandler(async (req: Request, res: Response) => {
  const movieId = parseMovieId(req.params.id);
  const input = parseMovieImageInput(req.body);
  const movie = await movieService.updateMovieImage(movieId, input);

  res.json(movie);
});

export const uploadMovieImage = asyncHandler(async (req: Request, res: Response) => {
  const movieId = parseMovieId(req.params.id);

  await movieService.getMovieById(movieId);

  if (!req.file) {
    throw new AppError(400, "Movie image file is required");
  }

  const imageUrl = await movieImageService.uploadMovieImage(movieId, req.file);
  const movie = await movieService.updateMovieImage(movieId, { imageUrl });

  res.json(movie);
});

export const deleteMovie = asyncHandler(async (req: Request, res: Response) => {
  const movieId = parseMovieId(req.params.id);
  await movieService.deleteMovie(movieId);

  res.status(204).send();
});
