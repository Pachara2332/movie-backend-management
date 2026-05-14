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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.register = exports.login = exports.ensureDefaultUsers = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const appError_1 = require("../../utils/appError");
const authRepository = __importStar(require("./auth.repository"));
const auth_1 = require("../../configs/auth");
const DEFAULT_PASSWORD = "Password123!";
const DEFAULT_USERS = [
    { username: "manager", role: client_1.UserRole.MANAGER },
    { username: "teamleader", role: client_1.UserRole.TEAMLEADER },
    { username: "floorstaff", role: client_1.UserRole.FLOORSTAFF },
];
const signToken = (user) => {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        throw new appError_1.AppError(500, "JWT secret is not configured");
    }
    return jsonwebtoken_1.default.sign({
        username: user.username,
        role: user.role,
    }, jwtSecret, {
        subject: user.id.toString(),
        expiresIn: auth_1.AUTH_TOKEN_EXPIRES_IN,
    });
};
const ensureDefaultUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    const userCount = yield authRepository.countUsers();
    if (userCount > 0) {
        return;
    }
    const passwordHash = yield bcrypt_1.default.hash(DEFAULT_PASSWORD, 10);
    yield Promise.all(DEFAULT_USERS.map((user) => authRepository.createUser({
        username: user.username,
        passwordHash,
        role: user.role,
    })));
});
exports.ensureDefaultUsers = ensureDefaultUsers;
const login = (username, password) => __awaiter(void 0, void 0, void 0, function* () {
    const normalizedUsername = username.trim().toLowerCase();
    const user = yield authRepository.getUserByUsername(normalizedUsername);
    if (!user) {
        throw new appError_1.AppError(401, "Invalid username or password");
    }
    const isValidPassword = yield bcrypt_1.default.compare(password, user.passwordHash);
    if (!isValidPassword) {
        throw new appError_1.AppError(401, "Invalid username or password");
    }
    return {
        token: signToken(user),
        user: {
            id: user.id,
            username: user.username,
            role: user.role,
        },
    };
});
exports.login = login;
const register = (username, password) => __awaiter(void 0, void 0, void 0, function* () {
    const normalizedUsername = username.trim().toLowerCase();
    const existingUser = yield authRepository.getUserByUsername(normalizedUsername);
    if (existingUser) {
        throw new appError_1.AppError(409, "Username already exists");
    }
    const passwordHash = yield bcrypt_1.default.hash(password, 10);
    const newUser = yield authRepository.createUser({
        username: normalizedUsername,
        passwordHash,
        role: client_1.UserRole.FLOORSTAFF,
    });
    return {
        token: signToken(newUser),
        user: {
            id: newUser.id,
            username: newUser.username,
            role: newUser.role,
        },
    };
});
exports.register = register;
const getCurrentUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield authRepository.getUserById(userId);
    if (!user) {
        throw new appError_1.AppError(404, "User not found");
    }
    return {
        id: user.id,
        username: user.username,
        role: user.role,
    };
});
exports.getCurrentUser = getCurrentUser;
