import { MovieRating } from "@prisma/client";

import { AppError } from "../../utils/appError";
import * as movieRepository from "./movies.repository";

export const getMovies = async () => {
  return movieRepository.getMovies();
};

type MovieInput = {
  title: string;
  yearReleased: number;
  rating: MovieRating;
  imageUrl: string | null;
};

type MovieImageInput = {
  imageUrl: string | null;
};

export const getMovieById = async (id: number) => {
  const movie = await movieRepository.getMovieById(id);

  if (!movie) {
    throw new AppError(404, "Movie not found");
  }

  return movie;
};

export const createMovie = async (input: MovieInput) => {
  return movieRepository.createMovie(input);
};

export const updateMovie = async (id: number, input: MovieInput) => {
  const exists = await movieRepository.movieExists(id);

  if (!exists) {
    throw new AppError(404, "Movie not found");
  }

  return movieRepository.updateMovie(id, input);
};

export const updateMovieImage = async (id: number, input: MovieImageInput) => {
  const exists = await movieRepository.movieExists(id);

  if (!exists) {
    throw new AppError(404, "Movie not found");
  }

  return movieRepository.updateMovieImage(id, input);
};

export const deleteMovie = async (id: number) => {
  const exists = await movieRepository.movieExists(id);

  if (!exists) {
    throw new AppError(404, "Movie not found");
  }

  return movieRepository.deleteMovie(id);
};
