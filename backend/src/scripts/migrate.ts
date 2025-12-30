import MigrationRunner from "../database/migrationRunner";
import { connection } from "../config/database.conf";
import path from "path";

const runMigrations = async () => {
  // Try these paths in order
  const possiblePaths = [
    "backend/src/database/migrations",
    "./backend/src/database/migrations",
    path.join(process.cwd(), "backend/src/database/migrations"),
    path.join(__dirname, "../database/migrations"),
  ];

  console.log("Current working directory:", process.cwd());
  console.log("__dirname:", __dirname);

  let migrationsPath = possiblePaths[0];

  // Find the first path that exists
  const fs = require("fs");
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
    console.log("✓ Migration process completed");
    process.exit(0);
  } catch (error) {
    console.error("Migration error:", error);
    process.exit(1);
  } finally {
    connection.end();
  }
};

runMigrations();
