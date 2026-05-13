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
exports.createUser = exports.countUsers = exports.getUserById = exports.getUserByUsername = void 0;
const prisma_1 = require("../../configs/prisma");
const getUserByUsername = (username) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.user.findUnique({
        where: { username },
    });
});
exports.getUserByUsername = getUserByUsername;
const getUserById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.user.findUnique({
        where: { id },
    });
});
exports.getUserById = getUserById;
const countUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.user.count();
});
exports.countUsers = countUsers;
const createUser = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.user.create({
        data,
    });
});
exports.createUser = createUser;
