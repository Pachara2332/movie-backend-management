import { Request, Response } from "express";

import { asyncHandler } from "../../utils/asyncHandler";
import { parseLoginInput, parseRegisterInput } from "../../validators/auth.validator";
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getClearAuthCookieOptions,
} from "../../configs/auth";
import * as authService from "./auth.service";

const setAuthCookie = (res: Response, token: string) => {
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
};

export const login = asyncHandler(async (req: Request, res: Response) => {
  const credentials = parseLoginInput(req.body);
  const result = await authService.login(credentials.username, credentials.password);

  setAuthCookie(res, result.token);

  res.json({ user: result.user });
});

export const register = asyncHandler(async (req: Request, res: Response) => {
  const credentials = parseRegisterInput(req.body);
  const result = await authService.register(
    credentials.username,
    credentials.password,
    credentials.role
  );

  setAuthCookie(res, result.token);

  res.status(201).json({ user: result.user });
});

export const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.getCurrentUser(req.user!.id);

  res.json(user);
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  res.clearCookie(AUTH_COOKIE_NAME, getClearAuthCookieOptions());

  res.status(204).send();
});
