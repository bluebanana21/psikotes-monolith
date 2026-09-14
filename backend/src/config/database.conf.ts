import type { QueryError, QueryResult, FieldPacket } from "mysql2";
import { createConnection } from "mysql2";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

process.loadEnvFile(join(__dirname, "../../.env"));

const host = process.env.DATABASE_HOST;
const db = process.env.DATABASE_NAME;
const db_user = process.env.DATABASE_USER;
const db_pass = process.env.DATABASE_PASSWORD;

export const connection = createConnection({
  host: host,
  database: db,
  user: db_user,
  password: db_pass,
  multipleStatements: true,
});

connection.connect(function (err: any) {
  if (err) {
    console.error(`error: ${err}`);
  } else {
    console.info("Connected to Database");
  }
});

export const legacyQuery = <T = any>(
  sql: string,
  params: any,
  callback: (
    err: QueryError | null,
    results: T,
    fields?: FieldPacket[],
  ) => void,
): void => {
  connection.query(
    sql,
    params,
    (err: QueryError | null, results: any, fields: FieldPacket[]) => {
      callback(err, results as T, fields);
    },
  );
};

// Promise version (for new code and migrations)
// Migrate all code to this func
export const queryPromise = <T = any>(
  sql: string,
  params?: any[],
): Promise<T> => {
  return new Promise((resolve, reject) => {
    connection.query(
      sql,
      params || [],
      (err: QueryError | null, results: any) => {
        if (err) return reject(err);
        resolve(results as T);
      },
    );
  });
};

export default connection;
