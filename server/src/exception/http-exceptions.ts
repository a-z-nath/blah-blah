interface IHttpException {
  success: boolean;
  statusCode: number;
  errors: Object;
}

class HttpException extends Error implements IHttpException {
  success: boolean;
  statusCode: number;
  errors: (Error | string)[];
  constructor(
    statusCode: number,
    message = "Something went wrong",
    errors = [],
    stack = "",
  ) {
    super(message);
    this.success = false;
    this.statusCode = statusCode;
    this.errors = errors;
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { HttpException };
export type { IHttpException };

export enum ErrorStatusCode {
  ResouceNotFound = 404,
  UnauthorizedRequest = 401,
  BadRequest = 400,
  InternalServerError = 500,
}
