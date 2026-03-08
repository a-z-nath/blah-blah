import { Request, Response } from "express";
import { db } from "../db/index.js";
import { users, NewUser, messages } from "../db/schema/index.js";
import { eq } from "drizzle-orm";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { jwtSecret } from "../config/secrets.js";
import { asyncHandler } from "../utils/async-handler.js";
import { v4 as uuidv4 } from "uuid";
import { HttpException } from "../exception/http-exceptions.js";
import logger from "../config/winston.logger.js";
import {
  loggedInUser,
  logoutService,
  registerService,
} from "../service/auth-service.js";
import { ApiResponse } from "../utils/apiresponse.js";

export const registerHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { first_name, last_name, email, password } = req.body;
    // validate input and transform email to lowercase
    if (!first_name || !last_name || !email || !password) {
      logger.warn("Registration attempt with missing fields", {
        first_name,
        last_name,
        email,
        password: password ? "provided" : "missing",
      });
      throw new HttpException(400, "All fields are required");
    }
    const normalizedEmail = email.toLowerCase();

    const user = registerService(
      first_name,
      last_name,
      normalizedEmail,
      password,
    );
    return res
      .status(201)
      .json(new ApiResponse(201, {}, "User registered successfully"));
  },
);

export const loginHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
      logger.warn("Login attempt with missing fields", {
        email,
        password: password ? "provided" : "missing",
      });
      throw new HttpException(400, "Email and password are required");
    }
    const normalizedEmail = email.toLowerCase();

    const { user, token } = await loggedInUser(normalizedEmail, password);

    logger.info(`User logged in: ${normalizedEmail}`);
    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        path: "/",
        expires: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 1 days
      })
      .json(new ApiResponse(200, { user, token }, "Login successful"));
  },
);

export const logoutHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId: string | undefined = req.userId;
    if (!userId) {
      logger.warn("Logout attempt without authenticated user");
      throw new HttpException(401, "Unauthorized user");
    }

    const result = await logoutService(userId);
    if (!result) {
      logger.error(`Failed to log out user with ID: ${userId}`);
      throw new HttpException(500, "Failed to log out");
    }
    res.clearCookie("token");
    logger.info("User logged out");
    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Logged out successfully"));
  },
);
