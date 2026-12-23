import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

const globalDb = globalThis as typeof globalThis & { officeHoursClient?: PGlite };
export const client = globalDb.officeHoursClient ?? new PGlite("./data/pgdata");
if (process.env.NODE_ENV !== "production") globalDb.officeHoursClient = client;
export const db = drizzle(client, { schema });