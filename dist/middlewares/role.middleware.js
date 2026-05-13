"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleMiddleware = void 0;
const appError_1 = require("../utils/appError");
const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(new appError_1.AppError(401, "Authentication required"));
        }
        if (!allowedRoles.includes(req.user.role)) {
            return next(new appError_1.AppError(403, "You do not have permission to perform this action"));
        }
        next();
    };
};
exports.roleMiddleware = roleMiddleware;
