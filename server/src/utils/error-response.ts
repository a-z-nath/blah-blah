import { Request, Response } from "express";
import { ApiResponse } from "./apiresponse.js";
import { HttpException } from "../exception/http-exceptions.js";

const errorResponseGenerator = (
  err: HttpException | Error,
  req: Request,
  res: Response,
): Response => {
  if (err instanceof HttpException) {
    const statusCode = err.statusCode || 500;

    console.error(
      `[${req.method}] ${req.originalUrl} - ${statusCode} ${err.message}\n\n${err.stack}`,
    );
    return res
      .status(statusCode)
      .json(
        new ApiResponse(
          statusCode,
          {} as JSON,
          err.message || "Internal Server Error",
        ),
      );
  }

  console.error("[ERROR]", err);
  console.error(err.stack);

  return res
    .status(500)
    .json(
      new ApiResponse(500, {} as JSON, err.message || "Internal Server Error"),
    );
};

export { errorResponseGenerator };
