import { MovieRating } from "@prisma/client";

import { AppError } from "../utils/appError";

const MOVIE_RATINGS = new Set<MovieRating>([
  MovieRating.G,
  MovieRating.PG,
  MovieRating.M,
  MovieRating.MA,
  MovieRating.R,
]);

export const parseMovieId = (value: unknown) => {
  const normalizedValue = typeof value === "string" ? value : "";
  const id = Number(normalizedValue);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "Movie id must be a positive integer");
  }

  return id;
};

export const parseMovieInput = (body: Record<string, unknown>) => {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const yearReleased = Number(body.yearReleased);
  const rating = body.rating;
  const imageUrl = parseMovieImageUrlValue(body.imageUrl);
  const currentYear = new Date().getFullYear() + 1;

  if (!title) {
    throw new AppError(400, "Movie title is required");
  }

  if (!Number.isInteger(yearReleased) || yearReleased < 1888 || yearReleased > currentYear) {
    throw new AppError(400, `Year released must be an integer between 1888 and ${currentYear}`);
  }

  if (typeof rating !== "string" || !MOVIE_RATINGS.has(rating as MovieRating)) {
    throw new AppError(400, "Rating must be one of G, PG, M, MA, or R");
  }

  return {
    title,
    yearReleased,
    rating: rating as MovieRating,
    imageUrl,
  };
};

const parseMovieImageUrlValue = (value: unknown) => {
  if (value === undefined || value === null) {
    return null;
  }

  if (typeof value !== "string") {
    throw new AppError(400, "Movie image URL must be a string");
  }

  const imageUrl = value.trim();

  if (!imageUrl) {
    return null;
  }

  try {
    const url = new URL(imageUrl);

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("Unsupported protocol");
    }
  } catch (error) {
    throw new AppError(400, "Movie image URL must be a valid http or https URL");
  }

  return imageUrl;
};

export const parseMovieImageInput = (body: Record<string, unknown>) => {
  if (!("imageUrl" in body)) {
    throw new AppError(400, "Movie image URL is required");
  }

  return {
    imageUrl: parseMovieImageUrlValue(body.imageUrl),
  };
};
