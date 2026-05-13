"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseMovieInput = exports.parseMovieId = void 0;
const client_1 = require("@prisma/client");
const appError_1 = require("../../utils/appError");
const MOVIE_RATINGS = new Set([
    client_1.MovieRating.G,
    client_1.MovieRating.PG,
    client_1.MovieRating.M,
    client_1.MovieRating.MA,
    client_1.MovieRating.R,
]);
const parseMovieId = (value) => {
    const normalizedValue = typeof value === "string" ? value : "";
    const id = Number(normalizedValue);
    if (!Number.isInteger(id) || id <= 0) {
        throw new appError_1.AppError(400, "Movie id must be a positive integer");
    }
    return id;
};
exports.parseMovieId = parseMovieId;
const parseMovieInput = (body) => {
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const yearReleased = Number(body.yearReleased);
    const rating = body.rating;
    const currentYear = new Date().getFullYear() + 1;
    if (!title) {
        throw new appError_1.AppError(400, "Movie title is required");
    }
    if (!Number.isInteger(yearReleased) || yearReleased < 1888 || yearReleased > currentYear) {
        throw new appError_1.AppError(400, `Year released must be an integer between 1888 and ${currentYear}`);
    }
    if (typeof rating !== "string" || !MOVIE_RATINGS.has(rating)) {
        throw new appError_1.AppError(400, "Rating must be one of G, PG, M, MA, or R");
    }
    return {
        title,
        yearReleased,
        rating: rating,
    };
};
exports.parseMovieInput = parseMovieInput;
