import type { QueryError, QueryResult, FieldPacket } from "mysql2";
import { createConnection } from "mysql2";
import "dotenv/config";

export const connection = createConnection({
  host: process.env.DATABASE_HOST,
  database: process.env.DATABASE_NAME,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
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
