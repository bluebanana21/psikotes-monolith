import fs from "fs";
import path from "path";
import { queryPromise } from "../config/database.conf.ts";
class OperationRunner {
    operationPath;
    constructor(operationsPath = "./backend/src/database/operations/") {
        this.operationPath = path.resolve(operationsPath);
        console.log(`operation path resolved to: ${this.operationPath}`);
    }
    async executeOperation(fileName) {
        console.log(`\n Executing operations: ${fileName}`);
        const filePath = path.join(this.operationPath, fileName);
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
    }
    async runOperation(fileName) {
        try {
            console.log("\n=== Starting Migration Process ===\n");
            console.log(`\nScanning directory: ${this.operationPath}`);
            if (!fs.existsSync(this.operationPath)) {
                console.error(`ERROR: Operations directory does not exist: ${this.operationPath}`);
                return;
            }
            const file = fs
                .readdirSync(this.operationPath)
                .filter((f) => f.match(fileName));
            console.log(`Found ${file}`);
            console.log(` Executed operation: ${fileName}`);
            await this.executeOperation(fileName);
            console.log("\n Operations completed successfully\n");
        }
        catch (error) {
            console.error(`\n Operation failed to run: ${error}`);
            throw error;
        }
    }
}
export default OperationRunner;
