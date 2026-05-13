import { MovieRating, Prisma } from "@prisma/client";
import { prisma } from "../../configs/prisma";

export const getMovies = async () => {
  return prisma.movie.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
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
  return prisma.movie.findUnique({
    where: { id },
  });
};

export const createMovie = async (data: MovieInput) => {
  return prisma.movie.create({
    data,
  });
};

export const updateMovie = async (id: number, data: MovieInput) => {
  return prisma.movie.update({
    where: { id },
    data,
  });
};

export const updateMovieImage = async (id: number, data: MovieImageInput) => {
  return prisma.movie.update({
    where: { id },
    data,
  });
};

export const deleteMovie = async (id: number) => {
  return prisma.movie.delete({
    where: { id },
  });
};

export const movieExists = async (id: number) => {
  const movie = await prisma.movie.findUnique({
    where: { id },
    select: { id: true },
  });

  return Boolean(movie);
};
