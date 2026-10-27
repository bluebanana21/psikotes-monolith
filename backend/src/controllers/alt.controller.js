import formidable from "formidable";
import { surveyService } from "../services/survey.service";
import { dbSurveyService } from "../services/database/db.survey.service";
import { legacyQuery } from "../config/database.conf";
import path from "path";
import * as fs from "node:fs";
async function createSection(surveyId, sectionId, time, stage) {
    return new Promise((resolve, reject) => {
        const query = `insert into sections (id, surveyId, time, stage) values (?, ?, ?, ?)`;
        legacyQuery(query, [sectionId, surveyId, time, stage], (err, res) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(sectionId);
            }
        });
    });
}
async function createQuestion(question, sectionId, noSoal, noSoalOverAll, image) {
    return new Promise((resolve, reject) => {
        const query = `insert into questions (id, noSoal, noSoalOverall, questionText, questionType, sectionId, imagePath, questionInstructions) values (?, ?, ?, ?, ?, ?, ?, ?)`;
        legacyQuery(query, [
            question.id,
            noSoal,
            noSoalOverAll,
            question.question_text,
            question.question_type,
            sectionId,
            image,
            question.quizInstructions,
        ], (err, results) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(question.id);
            }
        });
    });
}
async function createAnswer(answer, questionId, image) {
    return new Promise((resolve, reject) => {
        const query = "insert into questionchoices (choiceText, questionId, status, imagePath) values (?, ?, ?, ?)";
        legacyQuery(query, [answer.answer_choice, questionId, answer.status, image], (err, results) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(results.insertId);
            }
        });
    });
}
export class altController {
    static async createQuizAlt(req, res) {
        try {
            const form = formidable({});
            const filePaths = [];
            form.parse(req, async (err, fields, files) => {
                for (const [key, value] of Object.entries(files)) {
                    let oldPath = value[0]?.filepath;
                    let newPath = path.join(process.cwd(), `src/uploads/assets/${key}.png`);
                    let apiPath = path.join(`/uploads/assets/${key}.png`);
                    let rawData = fs.readFileSync(oldPath);
                    console.log("rawdogg: ", rawData);
                    fs.writeFile(newPath, rawData, function (err) {
                        if (err) {
                            console.log("sussy baka: ", err);
                        }
                    });
                    filePaths.push(apiPath);
                }
                console.log("fields: ", fields);
                console.log("files: ", files);
                if (!fields.title ||
                    !fields.description ||
                    !fields.startDate ||
                    !fields.endDate ||
                    !fields.sections) {
                    throw new Error(`All survey fields are required!`);
                }
                let noSoal = 0;
                let noSoalOverall = 0;
                console.log("--- Alt Quiz ---");
                const surveyId = await dbSurveyService.createSurveyAlt(fields.title[0], fields.description[0], fields.startDate[0], fields.endDate[0]);
                // return res.status(200).json({
                //   success: true,
                // });
                for (const section of fields.sections) {
                    const sectionId = JSON.parse(section).id;
                    if (!sectionId)
                        continue;
                    const sectionData = JSON.parse(section);
                    console.log("section form: ", sectionData);
                    sectionData.questions[0].answers.forEach((answer) => {
                        console.log("answer stuff", answer);
                    });
                    createSection(surveyId, sectionId, sectionData.time, sectionData.stage);
                    noSoal = 0;
                    for (const question of sectionData.questions) {
                        console.log("question: ", question);
                        noSoal++;
                        noSoalOverall++;
                        const image = filePaths.find((fp) => fp.includes(sectionId) && fp.includes(question.id));
                        console.log("image path: ", image);
                        const questionId = await createQuestion(question, sectionId, noSoal, noSoalOverall, image);
                        console.info(`--- creating q.${noSoal} in ${sectionId} ---`);
                        for (const answer of question.answers) {
                            const image = filePaths.find((fp) => fp.includes(`q-${question.id}-answer-${answer.id}-img`));
                            console.log("q choice: ", image);
                            createAnswer(answer, questionId, image);
                        }
                    }
                }
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                error,
            });
        }
    }
    static async createQuestion() { }
    static async createAnswer() { }
}
