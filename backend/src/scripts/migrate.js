import MigrationRunner from "../database/migrationRunner";
import { connection } from "../config/database.conf";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import fs from "fs";
const runMigrations = async () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    // possible file paths
    const possiblePaths = [
        "backend/src/database/migrations",
        "./backend/src/database/migrations",
        path.join(process.cwd(), "backend/src/database/migrations"),
        path.join(__dirname, "../database/migrations"),
    ];
    console.log("Current working directory:", process.cwd());
    console.log("__dirname:", __dirname);
    let migrationsPath = possiblePaths[0];
    for (const p of possiblePaths) {
        const resolved = path.resolve(p);
        console.log(`Checking: ${resolved}`);
        if (fs.existsSync(resolved)) {
            migrationsPath = p;
            console.log(`✓ Found migrations at: ${resolved}`);
            break;
        }
    }
    const runner = new MigrationRunner(migrationsPath);
    try {
        await runner.runMigrations();
        console.log("Migration process completed");
        process.exit(0);
    }
    catch (error) {
        console.error("Migration error:", error);
        process.exit(1);
    }
    finally {
        connection.end();
    }
};
runMigrations();
