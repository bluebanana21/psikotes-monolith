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
connection.connect(function (err) {
    if (err) {
        console.error(`error: ${err}`);
    }
    else {
        console.info("Connected to Database");
    }
});
export const legacyQuery = (sql, params, callback) => {
    connection.query(sql, params, (err, results, fields) => {
        callback(err, results, fields);
    });
};
// Promise version (for new code and migrations)
// Migrate all code to this func
export const queryPromise = (sql, params) => {
    return new Promise((resolve, reject) => {
        connection.query(sql, params || [], (err, results) => {
            if (err)
                return reject(err);
            resolve(results);
        });
    });
};
export default connection;
