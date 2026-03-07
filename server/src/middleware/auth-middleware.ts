import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { jwtSecret } from "../config/secrets.js";
import { HttpException } from "../exception/http-exceptions.js";
import logger from "../config/winston.logger.js";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Placeholder for authentication logic
  // You can check for a token in headers or cookies and validate it here
  const token = req.headers.authorization || req.cookies.token;

  if (!token) {
    logger.warn("Unauthorized access attempt to protected route");
    throw new HttpException(401, "Unauthorized user");
  }
  // validate token logic here (e.g., using JWT)
  const { userId } = jwt.verify(token, jwtSecret!) as JwtPayload;

  logger.info(`Authenticated user: ${userId}`);
  req.userId = userId;
  next();
};
