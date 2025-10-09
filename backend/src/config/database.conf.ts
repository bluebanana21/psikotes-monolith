import * as dotenv from "dotenv";
import { createConnection } from "mysql2";

dotenv.config({ path: "../../.env" });

const host = process.env.DATABASE_HOST;
const db = process.env.DATABASE_NAME;
const db_user = process.env.DATABASE_USER;
const db_pass = process.env.DATABASE_PASSWORD;

export const connection = createConnection({
  host: host || "127.0.0.1",
  database: db || "psikotes_mono",
  user: db_user || "root",
  password: db_pass || "root" || "",
  // ini root yang di password dikosongin kolo kagakbisa
  // abhi kosong affan root :)
  multipleStatements: true,
});

connection.connect(function (err: any) {
  if (err) {
    console.error(`error: ${err} `);
  } else {
    console.info("Connected to Database");
  }
});

export default connection;
