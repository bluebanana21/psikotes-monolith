import fs from "fs";
import path from "path";
import { queryPromise } from "../config/database.conf.ts";
class MigrationRunner {
    migrationPath;
    constructor(migrationsPath = "./migrations/") {
        this.migrationPath = path.resolve(migrationsPath);
        console.log(`Migration path resolved to: ${this.migrationPath}`);
    }
    async initializeMigrationsTable() {
        const createTableSQL = `
      CREATE TABLE IF NOT EXISTS migrations(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
        await queryPromise(createTableSQL);
        console.log("Migrations table initialized");
    }
    async getExecutedMigrations() {
        try {
            const rows = await queryPromise("SELECT name FROM migrations");
            console.log(`Found ${rows.length} executed migrations in database`);
            return rows.map((row) => row.name);
        }
        catch (error) {
            console.log("No migrations executed yet (table might be empty)");
            return [];
        }
    }
    async executeMigrations(fileName) {
        console.log(`\n→ Executing migration: ${fileName}`);
        const filePath = path.join(this.migrationPath, fileName);
        console.log(`  Reading file: ${filePath}`);
        const sql = fs.readFileSync(filePath, "utf8");
        const statements = sql
            .split(";")
            .map((stmt) => stmt.trim())
            .filter((stmt) => stmt.length > 0 && !stmt.startsWith("--"));
        console.log(`  Found ${statements.length} SQL statement(s)`);
        for (let i = 0; i < statements.length; i++) {
            const statement = statements[i];
            console.log(`  Executing statement ${i + 1}/${statements.length}...`);
            if (!statement) {
                throw new Error("Failed to execute migration");
            }
            try {
                await queryPromise(statement);
                console.log(`    Statement ${i + 1} executed successfully`);
            }
            catch (error) {
                console.error(`    Error in statement ${i + 1}:`);
                console.error(`    SQL: ${statement.substring(0, 100)}...`);
                console.error(`    Error: ${error.message}`);
                throw error; // Stop migration on error
            }
        }
        await queryPromise("INSERT INTO migrations (name) VALUES (?)", [fileName]);
        console.log(`✓ Executed migration: ${fileName}`);
    }
    async runMigrations() {
        try {
            console.log("\n=== Starting Migration Process ===\n");
            await this.initializeMigrationsTable();
            console.log(`\nScanning directory: ${this.migrationPath}`);
            if (!fs.existsSync(this.migrationPath)) {
                console.error(`ERROR: Migration directory does not exist: ${this.migrationPath}`);
                return;
            }
            const files = fs
                .readdirSync(this.migrationPath)
                .filter((f) => f.endsWith(".sql"))
                .sort();
            console.log(`Found ${files.length} .sql file(s):`);
            files.forEach((f) => console.log(`  - ${f}`));
            const executedMigrations = await this.getExecutedMigrations();
            const pendingMigrations = files.filter((file) => !executedMigrations.includes(file));
            if (pendingMigrations.length === 0) {
                console.log("\n  No pending migrations");
                return;
            }
            console.log(`\nFound ${pendingMigrations.length} pending migration(s):`);
            pendingMigrations.forEach((m) => console.log(`  - ${m}`));
            for (const file of pendingMigrations) {
                await this.executeMigrations(file);
            }
            console.log("\n  All migrations completed successfully!\n");
        }
        catch (error) {
            console.error("\n  Migration failed:", error);
            throw error;
        }
    }
}
export default MigrationRunner;
