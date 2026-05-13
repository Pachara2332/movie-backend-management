import { NextFunction, Request, Response } from "express";
import { UserRole } from "@prisma/client";

import { AppError } from "../utils/appError";

export const roleMiddleware = (allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError(401, "Authentication required"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError(403, "You do not have permission to perform this action"));
    }

    next();
  };
};
