import MigrationRunner from "../database/migrationRunner";
import db from "../config/database.conf";

const runMigrations = async () => {
  const runner = new MigrationRunner("./backend/src/database/migrations/");

  try {
    await runner.runMigrations();
    process.exit(0);
  } catch (error) {
    console.error("Migration error: ", error);
    process.exit(1);
  }
};

runMigrations();
