import db from "../config/database.conf.ts";

const dropTables = `
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS users, surveys, sections, questions, questionchoices, answers, answerchoices, results, reviews, kostickresults, papiKrules, positionconditions, positionrules, aspect, traits ; 
SET FOREIGN_KEY_CHECKS = 1;
`;

db.query(dropTables, function (err: any) {
  if (err) throw err;
  console.info("All Tables deleted");
});

export default dropTables;
