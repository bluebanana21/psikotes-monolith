import db from "../config/database.conf.ts";
import { AnswerService } from "../services/answer.service.ts";
import { dbResultsService } from "../services/database/db.results.service.ts";
import { dbUserService } from "../services/database/db.user.service.ts";
import { evalService } from "../services/eval.service.ts";
import jwt from "jsonwebtoken";
import "dotenv/config";
export class answerController {
    static async testSendAnswers(req, res) {
        let answerTest = req.body.answerData;
        let time = req.body.time;
        const token = req.body.token;
        let moduleId = req.body.moduleId;
        try {
            const userId = req.user.userId;
            const quizId = req.params.quizId;
            console.log(req.body);
            console.info(`USER ID IS ${userId} !!!!!!`);
            const userData = await dbUserService.getUserById(userId);
            if (!token ||
                !quizId ||
                !answerTest.answers ||
                !time ||
                !userId ||
                isNaN(userId)) {
                return res.status(400).json({
                    success: false,
                    message: "Failed to send answers",
                });
            }
            console.log("========= QUIZ ID =========");
            console.log(`=== Quiz ID : ${quizId} ===`);
            console.log("===========================");
            const resultsId = await AnswerService.createCompleteResults(quizId, time, answerTest, userId);
            try {
                const rawResults = await dbResultsService.getResults(resultsId);
                if (!rawResults.results) {
                    return res.status(400).json({
                        success: false,
                        message: "Failed to send answers",
                    });
                }
                const reviewId = await evalService.evaluateAnswer(rawResults, userId);
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                console.log("moduleId from local storage", moduleId);
                const assignedModules = decoded.assignedModules;
                const currentModuleIndex = assignedModules.findIndex((am) => am == moduleId);
                const nextModuleIdx = currentModuleIndex + 1;
                console.log("current module idx: ", currentModuleIndex);
                console.log("next module idx: ", nextModuleIdx);
                // const auth = decoded.moduleAuth.map((ma: any, id: any) =>
                //   Object.keys(ma)[0] == `module${moduleId}auth`
                //     ? { [`module${moduleId}auth`]: 0 }
                //     : id == nextModuleIdx
                //       ? { [`module${id}auth`]: 1 }
                //       : { ...ma },
                // );
                const auth = [];
                for (let i = 0; i < decoded.assignedModules.length; i++) {
                    console.log("meow", decoded.assignedModules[i]);
                    const name = `module${decoded.assignedModules[i]}auth`;
                    if (i == nextModuleIdx) {
                        const newObjectThing = { [name]: 1 };
                        moduleId = decoded.assignedModules[i];
                        auth.push(newObjectThing);
                    }
                    else {
                        const newObjectThing = { [name]: 0 };
                        auth.push(newObjectThing);
                    }
                }
                const tokenObj = {
                    userId: userId,
                    email: userData.email,
                    role: userData.role,
                    assignedModules: assignedModules,
                    moduleAuth: auth,
                };
                const newToken = jwt.sign(tokenObj, process.env.JWT_SECRET, {
                    expiresIn: "24h",
                });
                return res.status(201).json({
                    success: true,
                    messsage: "sorta works. ig (check if either kostick or CFIT)",
                    data: {
                        reviewId: reviewId,
                    },
                    token: newToken,
                    moduleId: moduleId,
                });
            }
            catch (error) {
                console.error(`Kostick eval failed ${error}`);
                console.log(req.body);
                return res.status(400).json({
                    success: false,
                    message: `kostick evaluation failed ${error}`,
                });
            }
        }
        catch (error) {
            console.error(`Results creation error: ${error}`);
            console.log(req.body);
            return res.status(400).json({
                success: false,
                message: `results creation failed: ${error}`,
            });
        }
    }
    static async altSendAnswers(req, res) {
        // let time;
        let totalQuestions = 0;
        let correctAnswers = 0;
        console.log("sshhhhhhh, panjitong");
        console.log("body: " + JSON.stringify(req.body));
        console.log("answers", req.body.answerData.answers);
        for (let answer in req.body.answerData.answers) {
            totalQuestions++;
            const answerData = req.body.answerData.answers[answer];
            if (answerData.status) {
                console.log("this is correct");
                correctAnswers++;
            }
        }
        const score = (correctAnswers / totalQuestions) * 100;
        console.log("Total # of questions: " + totalQuestions);
        console.log("# of correct answers: " + correctAnswers);
        console.log(`=== SCORE IS ${score} ===`);
        return res.status(200).json({
            score: score,
        });
    }
}
