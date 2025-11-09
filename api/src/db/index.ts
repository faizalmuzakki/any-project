import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';

export function createDB(d1Database: D1Database) {
  return drizzle(d1Database, { schema });
}

export { schema };
export type DB = ReturnType<typeof createDB>;
