import { legacyQuery } from "../config/database.conf.ts";
const dropTables = `
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS users, surveys, sections, questions, questionchoices, answers, answerchoices, results, reviews, kostickresults, positionconditions, positionrules, clientpersada, migrations, otpCodes, modulInfo; 
SET FOREIGN_KEY_CHECKS = 1;
`;
try {
    legacyQuery(dropTables, "", function (err) {
        if (err) {
            throw err;
        }
        console.info("All Tables deleted");
        process.exit(0);
    });
}
catch (error) {
    console.error("Database delete error: ", error);
    process.exit(1);
}
export default dropTables;
