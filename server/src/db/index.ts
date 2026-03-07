import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { dbUrl } from "../config/secrets.js";
import * as schema from "./schema/index";

const pool = new pg.Pool({
  connectionString: dbUrl,
});

export const db = drizzle(pool, { schema });
