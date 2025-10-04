import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import * as schema from "./schema";

// Create PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://localhost:5432/conformityxai",
});

// Create Drizzle instance
export const db = drizzle(pool, { schema });

// Export schema for use in queries
export * from "./schema";
