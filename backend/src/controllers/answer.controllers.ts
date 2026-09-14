import db from "../config/database.conf.ts";
import type { results } from "../interfaces/answer.interface.ts";
import { AnswerService } from "../services/answer.service.ts";
import { dbResultsService } from "../services/database/db.results.service.ts";
import { dbUserService } from "../services/database/db.user.service.ts";
import { evalService } from "../services/eval.service.ts";
import jwt from "jsonwebtoken";
import "dotenv/config";

export class answerController {
  static async testSendAnswers(req: any, res: any) {
    try {
      let answerTest: results;
      let time;
      const userId = req.user.userId;
      const quizId = req.params.quizId;
      console.log(req.body);
      try {
        answerTest = req.body.answerData;
        time = req.body.time;
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: `invalid data format ${error}`,
        });
      }
      console.info(`USER ID IS ${userId} !!!!!!`);

      const userData = await dbUserService.getUserById(userId);

      if (!quizId || !answerTest.answers || !time || !userId || isNaN(userId)) {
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
          return res.status(400).json({
            success: false,
            message: "Failed to send answers",
          });
        }

        const reviewId = await evalService.evaluateAnswer(rawResults, userId);

        let newToken;

        if (quizId == 1) {
          await dbResultsService.changeModul1Status(0, userId);
          await dbResultsService.changeModul2Status(1, userId);
          console.log("----- Submitting quiz 1 --------");
          console.log(`===== Quiz ID : ${quizId} =====`);
          newToken = jwt.sign(
            {
              userId: userId,
              email: userData.email,
              role: userData.role,
              modul1Auth: 0, // Cant access modul 1 anymore
              modul2Auth: 1, // Can only access modul 2 now
            },
            process.env.JWT_SECRET as string,
            { expiresIn: "24h" },
          );

          console.log("======== WE HAVE SUBMITTED THE FIRST QUIZ ========");

          return res.status(201).json({
            success: true,
            messsage: "sorta works. ig (check if either kostick or CFIT)",
            data: {
              reviewId: reviewId,
            },
            token: newToken,
          });
        } else {
          console.log("----- Submitting quiz 2 --------");
          await dbResultsService.changeModul2Status(0, userId);
          newToken = jwt.sign(
            {
              userId: userId,
              email: userData.email,
              role: userData.role,
              modul1Auth: 0, // Cant access modul 1
              modul2Auth: 0, // Cant access modul 2
            },
            process.env.JWT_SECRET as string,
            { expiresIn: "24h" },
          );

          return res.status(201).json({
            success: true,
            messsage: "sorta works. ig (check if either kostick or CFIT)",
            data: {
              reviewId: reviewId,
            },
            token: newToken,
          });
        }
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
    console.log("body: " + req.body);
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
