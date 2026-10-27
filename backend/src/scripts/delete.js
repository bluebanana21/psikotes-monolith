import path from "path";
import OperationRunner from "../database/operationsRunner";
import connection from "../config/database.conf";
import { fileURLToPath } from "url";
import { dirname } from "path";
const runDelete = async () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const possiblePaths = [
        "delete_tables.sql",
        "./delete_tables.sql",
        path.join(process.cwd(), "backend/src/database/operations/delete_tables.sql"),
        path.join(__dirname, "../database/operations/delete_tables.sql"),
    ];
    console.log("Current working directory:", process.cwd());
    console.log("__dirname:", __dirname);
    let deletePath = possiblePaths[0];
    const runner = new OperationRunner();
    try {
        await runner.runOperation(deletePath);
        console.log("Operation process completed");
        process.exit(0);
    }
    catch (error) {
        console.error("Operation error:", error);
        process.exit(1);
    }
    finally {
        connection.end();
    }
};
runDelete();
