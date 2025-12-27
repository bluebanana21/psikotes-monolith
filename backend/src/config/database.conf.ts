import * as dotenv from "dotenv";
import { createConnection } from "mysql2/promise"; // Changed to promise version

dotenv.config({ path: "../../.env" });

const host = process.env.DATABASE_HOST;
const db = process.env.DATABASE_NAME;
const db_user = process.env.DATABASE_USER;
const db_pass = process.env.DATABASE_PASSWORD;

export const connection = await createConnection({
  host: host || "127.0.0.1",
  database: db || "psikotes_mono",
  user: db_user || "root",
  password: db_pass || "",
  multipleStatements: true,
});

console.info("Connected to Database");

export const legacyQuery = (sql: string, params: any, callback: Function) => {
  connection
    .query(sql, params)
    .then(([results, fields]) => {
      callback(null, results);
    })
    .catch((err) => {
      callback(err);
    });
};

export const query = async (sql: string, params?: any[]) => {
  return await connection.query(sql, params);
};

export default connection;
