"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_route_1 = __importDefault(require("./modules/auth/auth.route"));
const movies_route_1 = __importDefault(require("./modules/movies/movies.route"));
const error_middleware_1 = require("./middlewares/error.middleware");
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: (_b = (_a = process.env.CORS_ORIGIN) === null || _a === void 0 ? void 0 : _a.split(",").map((origin) => origin.trim())) !== null && _b !== void 0 ? _b : true,
    credentials: true,
}));
app.use(express_1.default.json());
app.use("/api/auth", auth_route_1.default);
app.use("/api/movies", movies_route_1.default);
app.use(error_middleware_1.errorMiddleware);
exports.default = app;
