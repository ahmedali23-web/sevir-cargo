import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { seedDatabase } from "./seed";
import type { Database } from "./types";

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "site.json");

type Plain = Record<string, unknown>;

const isPlainObject = (value: unknown): value is Plain =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Fill in missing keys (e.g. after a release) without overwriting edited content. */
const mergeDefaults = <T>(defaults: T, stored: unknown): T => {
  if (Array.isArray(defaults)) {
    return (Array.isArray(stored) ? stored : defaults) as T;
  }
  if (isPlainObject(defaults)) {
    if (!isPlainObject(stored)) return defaults;
    const result: Plain = { ...stored };
    for (const [key, value] of Object.entries(defaults)) {
      result[key] = mergeDefaults(value, stored[key]);
    }
    return result as T;
  }
  return (stored === undefined || stored === null ? defaults : stored) as T;
};

const ensureDataDir = async () => {
  await fs.mkdir(DATA_DIR, { recursive: true });
};

const writeSeedAtomically = async (fresh: Database) => {
  await ensureDataDir();
  const tempFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(fresh, null, 2), "utf8");
  await fs.rename(tempFile, DB_FILE);
};

const readFromDisk = async (): Promise<Database> => {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Database;
    return mergeDefaults(seedDatabase(), parsed);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT" || error instanceof SyntaxError) {
      const fresh = seedDatabase();
      try {
        await writeSeedAtomically(fresh);
      } catch {
        try {
          const raw = await fs.readFile(DB_FILE, "utf8");
          return mergeDefaults(seedDatabase(), JSON.parse(raw) as Database);
        } catch {
          return fresh;
        }
      }
      return fresh;
    }
    throw error;
  }
};

/** Deduped per request/render. */
export const getDb = cache(async (): Promise<Database> => readFromDisk());
