"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
exports.deleteMovie = exports.uploadMovieImage = exports.updateMovieImage = exports.updateMovie = exports.createMovie = exports.getMovieById = exports.getMovies = void 0;
const movieService = __importStar(require("./movies.service"));
const movieImageService = __importStar(require("./movie-image.service"));
const asyncHandler_1 = require("../../utils/asyncHandler");
const movies_validator_1 = require("../../validators/movies.validator");
const appError_1 = require("../../utils/appError");
exports.getMovies = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movies = yield movieService.getMovies();
    res.json(movies);
}));
exports.getMovieById = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movieId = (0, movies_validator_1.parseMovieId)(req.params.id);
    const movie = yield movieService.getMovieById(movieId);
    res.json(movie);
}));
exports.createMovie = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const input = (0, movies_validator_1.parseMovieInput)(req.body);
    const movie = yield movieService.createMovie(input);
    res.status(201).json(movie);
}));
exports.updateMovie = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movieId = (0, movies_validator_1.parseMovieId)(req.params.id);
    const input = (0, movies_validator_1.parseMovieInput)(req.body);
    const movie = yield movieService.updateMovie(movieId, input);
    res.json(movie);
}));
exports.updateMovieImage = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movieId = (0, movies_validator_1.parseMovieId)(req.params.id);
    const input = (0, movies_validator_1.parseMovieImageInput)(req.body);
    const movie = yield movieService.updateMovieImage(movieId, input);
    res.json(movie);
}));
exports.uploadMovieImage = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movieId = (0, movies_validator_1.parseMovieId)(req.params.id);
    yield movieService.getMovieById(movieId);
    if (!req.file) {
        throw new appError_1.AppError(400, "Movie image file is required");
    }
    const imageUrl = yield movieImageService.uploadMovieImage(movieId, req.file);
    const movie = yield movieService.updateMovieImage(movieId, { imageUrl });
    res.json(movie);
}));
exports.deleteMovie = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movieId = (0, movies_validator_1.parseMovieId)(req.params.id);
    yield movieService.deleteMovie(movieId);
    res.status(204).send();
}));
