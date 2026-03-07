import dotenv from "dotenv";

const options = {
  path: ".env",
};

dotenv.config(options);

export const port = process.env.PORT;
export const corsOrigin = process.env.CORS_ORIGIN;
export const nodeEnv = process.env.NODE_ENV;
export const dbUrl = process.env.DB_URL;
export const jwtSecret = process.env.JWT_SECRET;
