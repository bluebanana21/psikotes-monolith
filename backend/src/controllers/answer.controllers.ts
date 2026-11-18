import db from "../config/database.conf.js";
import type { results } from "../interfaces/answer.interface.js";
import { AnswerService } from "../services/answer.service.js";
import { dbResultsService } from "../services/database/db.results.service.js";
import { dbUserService } from "../services/database/db.user.service.js";
import { evalService } from "../services/eval.service.js";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { validatedJWT } from "../server/index.js";

const URL = `${process.env.URL}:3000`;

export class answerController {
  static async testSendAnswers(req: any, res: any) {
    let answerTest: results = req.body.answerData;
    let time = req.body.time;
    const token = req.body.token;
    let moduleId = req.body.moduleId;
    let msg: string = "";

    try {
      const userId = req.user.userId;
      const quizId = req.params.quizId;
      console.log(req.body);

      console.log("DELETING PREVIOUS RESULTS");
      await dbResultsService.deletePreviousResults(userId, quizId);

      console.info(`USER ID IS ${userId} !!!!!!`);
      console.info("token: ", token);
      console.info("quiz id: ", quizId);
      console.info("time: ", time);

      const userData = await dbUserService.getUserById(userId);

      if (!token || !quizId || !answerTest.answers || !time || !userId) {
        return res.status(400).json({
          success: false,
          message: "Failed to send answers",
        });
      }

      console.log("========= QUIZ ID =========");
      console.log(`=== Quiz ID : ${quizId} ===`);
      console.log("===========================");

      const resultsId = await AnswerService.createCompleteResults(
        quizId,
        time,
        answerTest,
        userId,
      );

      try {
        const rawResults = await dbResultsService.getResults(resultsId);

        if (!rawResults.results) {
          return res.status(500).json({
            success: false,
            message: "Failed to send answers",
          });
        }

        const reviewId = await evalService.evaluateAnswer(rawResults, userId);

        const decoded: any = jwt.verify(token, validatedJWT());

        console.log("moduleId from local storage", moduleId);

        const assignedModules = decoded.assignedModules;
        const currentModuleIndex = assignedModules.findIndex(
          (am: any) => am == moduleId,
        );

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
            msg = "mina";
            auth.push(newObjectThing);
          } else {
            const newObjectThing = { [name]: 0 };
            moduleId = 0;
            msg = "rawr";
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

        const newToken = jwt.sign(tokenObj, validatedJWT(), {
          expiresIn: "24h",
        });

        if (quizId == 2) {
          fetch(`${URL}/api/get-user-ass/${userId}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          });
        }

        return res.status(201).json({
          success: true,
          messsage: "sorta works. ig (check if either kostick or CFIT)",
          data: {
            reviewId: reviewId,
          },
          token: newToken,
          moduleId: moduleId,
          msg: msg,
        });
      } catch (error) {
        console.error(`Kostick eval failed ${error}`);
        console.log(req.body);
        return res.status(400).json({
          success: false,
          message: `kostick evaluation failed ${error}`,
        });
      }
    } catch (error) {
      console.error(`Results creation error: ${error}`);
      console.log(req.body);
      return res.status(400).json({
        success: false,
        message: `results creation failed: ${error}`,
      });
    }
  }

  static async altSendAnswers(req: any, res: any) {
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
