import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { corsOrigin } from "./config/secrets.js";
import { HttpException } from "./exception/http-exceptions.js";
import logger from "./config/winston.logger.js";

const app = express();

const corsOptions = {
  origin: corsOrigin,
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

import healthRoute from "./routes/health-route.js";
import morganMiddleware from "./config/morgan.logger.js";
import { authRoute } from "./routes/index.js";

app.use(morganMiddleware);

app.use("/", healthRoute);
app.use("/api/v1/auth", authRoute.default);

app.use(
  (
    err: HttpException | Error,
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    logger.error(err.message);
    // errorResponseGenerator(err, req, res);
    const statusCode = err instanceof HttpException ? err.statusCode : 500;
    return res.status(statusCode).json({
      message: err.message || "Internal Server Error",
    });
  },
);

export default app;
