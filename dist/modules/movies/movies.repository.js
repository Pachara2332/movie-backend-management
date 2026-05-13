"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.movieExists = exports.deleteMovie = exports.updateMovieImage = exports.updateMovie = exports.createMovie = exports.getMovieById = exports.getMovies = void 0;
const prisma_1 = require("../../configs/prisma");
const getMovies = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.movie.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });
});
exports.getMovies = getMovies;
const getMovieById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.movie.findUnique({
        where: { id },
    });
});
exports.getMovieById = getMovieById;
const createMovie = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.movie.create({
        data,
    });
});
exports.createMovie = createMovie;
const updateMovie = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.movie.update({
        where: { id },
        data,
    });
});
exports.updateMovie = updateMovie;
const updateMovieImage = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.movie.update({
        where: { id },
        data,
    });
});
exports.updateMovieImage = updateMovieImage;
const deleteMovie = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.movie.delete({
        where: { id },
    });
});
exports.deleteMovie = deleteMovie;
const movieExists = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const movie = yield prisma_1.prisma.movie.findUnique({
        where: { id },
        select: { id: true },
    });
    return Boolean(movie);
});
exports.movieExists = movieExists;
