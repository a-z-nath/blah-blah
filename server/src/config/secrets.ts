import dotenv from "dotenv";

const options = {
  path: ".env",
};

dotenv.config(options);

export const port = process.env.PORT;
export const corsOrigin = process.env.CORS_ORIGIN;
export const nodeEnv = process.env.NODE_ENV;
