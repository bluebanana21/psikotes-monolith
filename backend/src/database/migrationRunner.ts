import fs from "fs";
import path from "path";
import db from "../config/database.conf.ts";

interface Migration {
  id: number;
  name: string;
  executed_at: Date;
}

class MigrationRunner {
  private migrationPath: string;

  constructor(migrationsPath: string = "./migrations/") {
    this.migrationPath = path.resolve(migrationsPath);
  }

  async initializeMigrationsTable() {
    const createTableSQL = `
      create table if not exists migrations(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    await db.query(createTableSQL);
    console.log("Migrations table initialized");
  }

  async getExecutedMigrations(): Promise<string[]> {
    const [rows]: any = await db.query("SELECT name FROM migrations");
    return rows.map((row: any) => row.name);
  }

  async executeMigrations(fileName: string) {
    const filePath = path.join(this.migrationPath, fileName);
    const sql = fs.readFileSync(filePath, "utf8");

    const statements = sql
      .split(";")
      .map((stmt) => stmt.trim())
      .filter((stmt) => stmt.length > 0 && !stmt.startsWith("--"));

    for (const statement of statements) {
      await db.query(statement);
    }

    await db.query("insert into migrations (name) values (?)", [fileName]);
    console.log(`Executed migration: ${fileName}`);
  }

  async runMigrations() {
    try {
      await this.initializeMigrationsTable();

      const files = fs
        .readdirSync(this.migrationPath)
        .filter((f) => f.endsWith(".sql"))
        .sort();

      const executedMigrations = await this.getExecutedMigrations();

      const pendingMigrations = files.filter(
        (file) => !executedMigrations.includes(file),
      );

      if (pendingMigrations.length === 0) {
        console.log("No pending migrations");
        return;
      }

      console.log(`Found ${pendingMigrations.length} pending migration(s)`);

      for (const file of pendingMigrations) {
        await this.executeMigrations(file);
      }

      console.log("All migrations completed successfully!");
    } catch (error) {
      console.error("Migration failed:", error);
      throw error;
    }
  }
}

export default MigrationRunner;
