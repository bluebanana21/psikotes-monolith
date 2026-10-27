import { legacyQuery, queryPromise } from "../../config/database.conf";
import { v4 as uuidv4 } from "uuid";
export class dbSurveyService {
    //#######################
    //## SURVEY OPERATIONS ##
    //#######################
    static async createSurvey(surveyData) {
        return new Promise((resolve, reject) => {
            const query = "INSERT INTO surveys (title, description, startDate, endDate) values (? ,? , ?, ?)";
            if (!surveyData.title ||
                !surveyData.description ||
                !surveyData.startDate ||
                !surveyData.endDate) {
                throw new Error(`All survey fields are required!`);
            }
            legacyQuery(query, [
                surveyData.title,
                surveyData.description,
                surveyData.startDate,
                surveyData.endDate,
            ], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results.insertId);
                }
            });
        });
    }
    static async createSurveyAlt(title, desc, startDate, endDate) {
        return new Promise((resolve, reject) => {
            const query = "INSERT INTO surveys (title, description, startDate, endDate) values (?,?,?,?)";
            if (!title || !desc || !startDate || !endDate) {
                throw new Error(`All survey fields are required!`);
            }
            legacyQuery(query, [title, desc, startDate, endDate], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results.insertId);
                }
            });
        });
    }
    static async getAllQuizzes() {
        return new Promise((resolve, reject) => {
            const q = "select * from surveys";
            legacyQuery(q, "", (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    //########################
    //## SECTION OPERATIONS ##
    //########################
    static async createSection(surveyId, id, time, stage) {
        return new Promise((resolve, reject) => {
            const query = `insert into sections (id, surveyId, time, stage) values (?, ?, ?, ?)`;
            if (!surveyId) {
                throw new Error(`All section fields are required`);
            }
            legacyQuery(query, [id, surveyId, time, stage], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    //#########################
    //## QUESTION OPERATIONS ##
    //#########################
    static async createQuestions(questionData, questionId, sectionId, noSoal, noSoalOverall) {
        return new Promise((resolve, reject) => {
            const query = `insert into questions (id, noSoal, noSoalOverall, questionText, questionType, sectionId, imagePath, questionInstructions) values (?, ?, ?, ?, ?, ?, ?, ?)`;
            legacyQuery(query, [
                questionId,
                noSoal,
                noSoalOverall,
                questionData.question_text,
                questionData.question_type,
                sectionId,
                questionData.image,
                questionData.questionInstructions,
            ], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(uuidv4());
                }
            });
        });
    }
    static async getQuestionByNumber(noSoal) {
        return new Promise((resolve, reject) => {
            const query = `select * from questions where noSoal = ?`;
            legacyQuery(query, [noSoal], (err, result) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(result);
                }
            });
        });
    }
    static async getQuestionChoiceById(questionChoiceId) {
        return new Promise((resolve, reject) => {
            const query = `select * from questionchoices where id = ?`;
            legacyQuery(query, [questionChoiceId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error("failed to get question choices"));
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async getQuestionByQuestionChoiceId(questionChoiceId) {
        return new Promise((resolve, reject) => {
            const query = `SELECT q.* FROM questionchoices qc JOIN questions q ON qc.questionId = q.id WHERE qc.id = ?;`;
            legacyQuery(query, [questionChoiceId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error("failed to get question by Qchoice id"));
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async getNosoalOverallByChoiceQuestionId(questionChoiceId) {
        return new Promise((resolve, reject) => {
            const query = `SELECT q.noSoalOverall FROM questionchoices qc JOIN questions q ON qc.questionId = q.id WHERE qc.id = ?;`;
            legacyQuery(query, [questionChoiceId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error(`Failed to get no soal overall`));
                }
                else {
                    resolve(results[0].noSoalOverall);
                }
            });
        });
    }
    static async getNosoalByChoiceQuestionId(questionChoiceId) {
        return new Promise((resolve, reject) => {
            const query = `SELECT q.noSoal FROM questionchoices qc JOIN questions q ON qc.questionId = q.id WHERE qc.id = ?;`;
            legacyQuery(query, [questionChoiceId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error(`failed to get no soal by QChoice id`));
                }
                else {
                    resolve(results[0].noSoal);
                }
            });
        });
    }
    static async getAllInstructionQuestions() {
        const query = `select * from questions where questionInstructions IS NOT NULL`;
        const results = await queryPromise(query);
        if (!results || results.length === 0) {
            throw new Error("Failed to get data");
        }
        return results;
    }
    static async getInstructionByQuestionId(questionId) {
        const query = "select * from questions where questionInstructions IS NOT NULL AND id = ?";
        const results = await queryPromise(query, [questionId]);
        if (!results || results.length === 0) {
            throw new Error("Failed to get data");
        }
        return results[0];
    }
    static async getInstructionByQuizId(quizId) {
        const query = "select q.* from questions q inner join sections s on q.sectionId = s.id inner join surveys sr on s.surveyId = sr.id where sr.id = ? and q.questionInstructions is not null order by q.id";
        const results = await queryPromise(query, [quizId]);
        if (!results || results.length === 0) {
            throw new Error("Failed to get data");
        }
        return results;
    }
    static async updateInstruction(instructions, questionId) {
        const query = `update questions set questionInstructions = ? where id = ?`;
        const results = await queryPromise(query, [instructions, questionId]);
        if (!results || results.affectedRows === 0) {
            throw new Error("Failed to update data");
        }
        return results;
    }
    //#######################
    //## CHOICE OPERATIONS ##
    //#######################
    static async createChoice(choiceData, questionId) {
        return new Promise((resolve, reject) => {
            const query = `insert into questionchoices (choiceText, questionId,status, imagePath) values (?,?,?,?)`;
            legacyQuery(query, [
                choiceData.answer_choice,
                questionId,
                choiceData.status,
                choiceData.image,
            ], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results.insertId);
                }
            });
        });
    }
    static async getChoiceByQuestion(questionId) {
        const query = "select * from questionchoices where questionId = ?";
        const results = await queryPromise(query, [questionId]);
        if (!results || results.length === 0) {
            throw new Error("no data found");
        }
        return results;
    }
    //#######################
    //## ANSWER OPERATIONS ##
    //#######################
    static async createAnswer(takerId, answerData) {
        return new Promise((resolve, reject) => {
            const query = `insert into answers (takerId, answerText, questionId) values (?, ?, ?)`;
            legacyQuery(query, [takerId, answerData.answerText, answerData.questionId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results.insertId);
                }
            });
        });
    }
    static async createAnswerChoices(answerChoiceData, questionChoiceId, takerId) {
        return new Promise((resolve, reject) => {
            const query = `insert into answerchoices(takerId, questionChoiceId) values (?, ?)`;
            if (!takerId || !answerChoiceData.questionChoiceId || !questionChoiceId) {
                throw new Error(`All answer choice fields are required`);
            }
            legacyQuery(query, [takerId, answerChoiceData.questionChoiceId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results.insertId);
                }
            });
        });
    }
}
