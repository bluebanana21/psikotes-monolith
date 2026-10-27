import path from "node:path";
import db, { legacyQuery } from "../config/database.conf.ts";
import { broadcastUpdate } from "../server/index.ts";
import { dbModulesService } from "../services/database/db.modules.service.ts";
import { dbResultsService } from "../services/database/db.results.service.ts";
import { dbSurveyService } from "../services/database/db.survey.service.ts";
import { evalService } from "../services/eval.service.ts";
import { surveyService } from "../services/survey.service.ts";
import { mkdir, writeFile } from "node:fs/promises";
import formidable from "formidable";
import { v4 as uuidv4 } from "uuid";
import * as fs from "node:fs";
import { dbUserService } from "../services/database/db.user.service.ts";
import jwt from "jsonwebtoken";
import "dotenv/config";
// async function storeFile(file: any) {
//   if (!file) return null;
//   const buffer = Buffer.from(await file.arrayBuffer());
//   const uniqueName = uuidv4() + ".pdf";
//   console.log("name is ", uniqueName);
//   const uploadDir = path.join(process.cwd(), "uploads/assets/uploads");
//   await mkdir(uploadDir, { recursive: true });
//   const filePath = path.join(uploadDir, uniqueName);
//   await writeFile(filePath, buffer);
//   return uniqueName as string;
// }
export class surveyController {
    static async createSurvey(req, res) {
        try {
            let surveyData;
            try {
                surveyData = req.body.surveyData;
            }
            catch (error) {
                return res.status(400).json({
                    success: false,
                    message: `invalid survey data format. send in 'surveyData' field. error: ${error}`,
                });
            }
            if (!surveyData.title ||
                !surveyData.description ||
                !surveyData.startDate ||
                !surveyData.endDate) {
                return res.status(400).json({
                    success: false,
                    message: "title, description, start date and end date are required fields.",
                });
            }
            const surveyId = await surveyService.createCompleteSurvey(surveyData);
            return res.status(201).json({
                success: true,
                message: "survey sucessfully created",
                data: {
                    surveyId: surveyId,
                },
            });
        }
        catch (error) {
            console.error("survey creation error: ", error);
            return res.status(500).json({
                success: false,
                message: `survey creation failed: ${error}`,
            });
        }
    }
    static async createSurveyAlt(req, res) {
        const formData = formidable({});
        try {
            // const formData = await req.json();
            formData.parse(req, (err, fields, files) => {
                console.log("fields:", fields);
                console.log("files:", files);
                for (const [key, value] of Object.entries(files)) {
                    let oldPath = value[0]?.filepath;
                    let newPath = path.join(process.cwd(), `src/uploads/assets/${key}.png`);
                    let rawData = fs.readFileSync(oldPath);
                    console.log("rawdogg: ", rawData);
                    fs.writeFile(newPath, rawData, function (err) {
                        if (err) {
                            console.log("sussy baka: ", err);
                        }
                        return res.status(200).json({
                            success: true,
                        });
                    });
                }
            });
            return console.log("sigma bpy", formData);
        }
        catch (error) {
            return console.log("MEMMEEOOOOOOWOWOOWOOOROROROOWOOWOWOOQOOMMMMMMOWWWWW: ", error);
        }
    }
    static async getQuizzes(req, res) {
        try {
            const resp = dbSurveyService.getAllQuizzes();
            return res.status(200).json({
                success: true,
                message: "successfully fetched data",
                data: resp,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: "internal server error",
            });
        }
    }
    static async getSurvey(req, res) {
        try {
            if (!req.params.quizId) {
                const resp = await dbSurveyService.getAllQuizzes();
                return res.status(200).json({
                    success: true,
                    message: "fetched data",
                    data: resp,
                });
            }
            const surveyId = req.params.quizId.split("#")[0];
            const surveyQuery = `select * from surveys where id = ?`;
            const queryAsync = (query, params) => {
                return new Promise((resolve, reject) => {
                    legacyQuery(query, params, (err, results) => {
                        if (err)
                            reject(err);
                        else
                            resolve(results);
                    });
                });
            };
            const surveyResults = await queryAsync(surveyQuery, [surveyId]);
            if (!surveyResults || surveyResults.length === 0) {
                return res
                    .status(404)
                    .json({ success: false, error: "Survey not found" });
            }
            const survey = surveyResults[0];
            const sectionQuery = `select * from sections where surveyId = ? order by created_at ASC`;
            const sectionResults = await queryAsync(sectionQuery, [surveyId]);
            const sectionsWithQuestions = await Promise.all(sectionResults.map(async (section) => {
                const questionQuery = `SELECT * FROM questions where sectionId = ? order by created_at ASC`;
                const questionResults = await queryAsync(questionQuery, [
                    section.id,
                ]);
                const questionsWithChoices = await Promise.all(questionResults.map(async (question) => {
                    let questionData = {
                        id: question.id,
                        noSoal: question.noSoal,
                        question_text: question.questionText,
                        question_type: question.questionType,
                        image: question.imagePath,
                        questionInstructions: question.questionInstructions,
                        choices: [],
                    };
                    if (question.questionType !== "essay") {
                        const choiceQuery = `select * from questionchoices where questionId = ? order by created_at ASC`;
                        const choiceResults = await queryAsync(choiceQuery, [
                            question.id,
                        ]);
                        questionData.choices = choiceResults.map((choice) => ({
                            id: choice.id,
                            answer_choice: choice.choiceText,
                            status: choice.status,
                            image: choice.imagePath,
                        }));
                    }
                    return questionData;
                }));
                return {
                    id: section.id,
                    surveyId: section.surveyId,
                    stage: section.stage,
                    time: section.time,
                    surveyInstructions: section.surveyInstructions,
                    questions: questionsWithChoices,
                };
            }));
            const response = {
                id: survey.id,
                title: survey.title,
                description: survey.description,
                startDate: survey.startDate,
                endDate: survey.endDate,
                sections: sectionsWithQuestions,
            };
            return res.status(200).json(response);
        }
        catch (error) {
            console.error("Error fetching survey:", error);
            return res
                .status(500)
                .json({ success: false, error: "Internal server error" });
        }
    }
    static async getSurveySection(req, res) {
        const { sectionId } = req.params;
        const queryAsync = (query, params) => {
            return new Promise((resolve, reject) => {
                legacyQuery(query, params, (err, results) => {
                    if (err)
                        reject(err);
                    else
                        resolve(results);
                });
            });
        };
        const questionQuery = `SELECT * FROM questions where sectionId = ?`;
        const questionResults = await queryAsync(questionQuery, [sectionId]);
        const questionsWithChoices = await Promise.all(questionResults.map(async (question) => {
            let questionData = {
                id: question.id,
                question_text: question.questionText,
                question_type: question.questionType,
                image: question.imagePath,
                choices: [],
            };
            if (question.questionType === "choice") {
                const choiceQuery = `select * from questionchoices where questionId = ?`;
                const choiceResults = await queryAsync(choiceQuery, [
                    question.id,
                ]);
                questionData.choices = choiceResults.map((choice) => ({
                    id: choice.id,
                    answer_choice: choice.choiceText,
                    status: choice.status,
                    image: choice.imagePath,
                }));
            }
            return questionData;
        }));
        return res.status(200).json({
            questions: questionsWithChoices,
        });
    }
    static async getUserTestScores(req, res) {
        const { userId } = req.params;
        try {
            if (!userId) {
                const response = await dbResultsService.getAllUserScores();
                return res.status(200).json({
                    success: true,
                    message: `successfully fetched data`,
                    data: response,
                });
            }
            else {
                if (isNaN(userId)) {
                    return res.status(400).json({
                        success: false,
                        message: `Bad request, user id has to be a number`,
                    });
                }
                const response = await dbResultsService.getUserScores(userId);
                return res.status(200).json({
                    success: true,
                    message: `successfully fetched data`,
                    data: response,
                });
            }
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `internal server error: ${error}`,
            });
        }
    }
    static async getAss(req, res) {
        const { userId } = req.params;
        try {
            const results = await evalService.getUserAssessment(userId);
            return res.status(200).json({
                success: true,
                message: results,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `Internal server error: ${error}`,
            });
        }
    }
    static async getModuleInfo(req, res) {
        const { modulId } = req.params;
        try {
            if (modulId) {
                if (isNaN(modulId)) {
                    return res.status(400).json({
                        success: false,
                        message: "Bad request",
                    });
                }
                const results = await dbModulesService.getModulInfoById(modulId);
                return res.status(200).json({
                    success: true,
                    message: `successfully got data`,
                    data: results,
                });
            }
            else {
                const results = await dbModulesService.getAllModulInfo();
                return res.status(200).json({
                    success: true,
                    message: `successfully got data`,
                    data: results,
                });
            }
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `Internal server error: ${error}`,
            });
        }
    }
    static async altModuleInfo(req, res) {
        const { moduleToken } = req.params;
        console.log("token is", moduleToken);
        console.log("secret is ", process.env.JWT_SECRET);
        try {
            const decoded = jwt.verify(moduleToken, "ourSecretKey");
            const assignedModules = decoded.assignedModules;
            const moduleArr = [];
            for (const module of assignedModules) {
                const resp = await fetch(`http://localhost:3000/api/get-module/${module}`);
                if (resp.ok) {
                    const data = await resp.json();
                    console.log("data", data.data);
                    await moduleArr.push(data.data);
                    console.log("hips dont lie ", moduleArr);
                }
                else {
                    return res.status(500).json({
                        message: "different internal server error",
                    });
                }
            }
            console.log("better meow ", moduleArr);
            return res.status(200).json({
                message: "successfully fetched data",
                data: moduleArr,
            });
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "internal server error",
                error: error,
            });
        }
    }
    static async createModulInfo(req, res) {
        try {
            const { title, desc, tujuanAssessment, elemOfMeasurement, waktuPengerjaan, jumlahSoal, quizId, } = req.body;
            if (!title ||
                !desc ||
                !tujuanAssessment ||
                !elemOfMeasurement ||
                !waktuPengerjaan ||
                !jumlahSoal ||
                !quizId) {
                return res.status(400).json({
                    success: false,
                    message: `All fields are required`,
                });
            }
            const moduleInfo = await dbModulesService.createModuleInfo(title, desc, tujuanAssessment, elemOfMeasurement, waktuPengerjaan, jumlahSoal, quizId);
            return res.status(201).json({
                success: true,
                message: "successfully created module info",
                data: moduleInfo,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `Internal server error: ${error}`,
            });
        }
    }
    static async updateModuleInfo(req, res) {
        try {
            const { title, desc, tujuanAssessment, elemOfMeasurement, measuredCapabilities, waktuPengerjaan, jumlahSoal, } = req.body;
            const { modulId } = req.params;
            if (!title ||
                !desc ||
                !tujuanAssessment ||
                !elemOfMeasurement ||
                !measuredCapabilities ||
                !waktuPengerjaan ||
                !jumlahSoal ||
                !modulId) {
                return res.status(400).json({
                    success: false,
                    message: `All fields are required`,
                });
            }
            const moduleInfo = await dbModulesService.updateModuleInfo(title, desc, tujuanAssessment, elemOfMeasurement, waktuPengerjaan, jumlahSoal, Number(modulId));
            const moduleData = await dbModulesService.getModulInfoById(modulId);
            broadcastUpdate("MODULE_UPDATED", {
                success: true,
                message: "module updated",
                data: moduleData,
            });
            return res.status(201).json({
                success: true,
                message: "successfully created module info",
                data: moduleInfo,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `Internal server error: ${error}`,
            });
        }
    }
    static async getQuestionInstructions(req, res) {
        const { questionId } = req.params;
        try {
            if (!questionId) {
                const questions = await dbSurveyService.getAllInstructionQuestions();
                return res.status(200).json({
                    success: true,
                    message: "successfully got question instructions",
                    data: questions,
                });
            }
            else {
                if (!questionId) {
                    return res.status(400).json({
                        success: false,
                        message: "Bad request",
                    });
                }
                const question = await dbSurveyService.getInstructionByQuestionId(questionId);
                const choices = await dbSurveyService.getChoiceByQuestion(question.id);
                return res.status(200).json({
                    success: true,
                    message: "successfully got question instructions",
                    data: { ...question, choices },
                    // choices: choices,
                });
            }
        }
        catch (error) {
            return 0;
        }
    }
    static async getQuestionInstructionsByQuizId(req, res) {
        const { quizId } = req.params;
        try {
            if (!quizId) {
                return res.status(400).json({
                    success: false,
                    message: "Bad request",
                });
            }
            const questions = await dbSurveyService.getInstructionByQuizId(quizId);
            return res.status(200).json({
                success: true,
                message: "got data",
                data: questions,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
    static async updateInstructions(req, res) {
        const { instructions } = req.body;
        const { questionId } = req.params;
        try {
            if (!instructions || !questionId) {
                return res.status(400).json({
                    success: false,
                    message: "Bad request",
                });
            }
            const response = await dbSurveyService.updateInstruction(instructions, questionId);
            const question = await dbSurveyService.getInstructionByQuestionId(questionId);
            broadcastUpdate("QUESTION_UPDATED", {
                success: true,
                message: "question updated",
                data: question,
            });
            return res.status(200).json({
                success: true,
                message: "successfully updated data ",
                data: response,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `Internal server error ${error}`,
            });
        }
    }
}
