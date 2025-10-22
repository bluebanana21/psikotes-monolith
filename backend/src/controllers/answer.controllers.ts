import db from "../config/database.conf.ts";
import type { results } from "../interfaces/answer.interface.ts";
import { AnswerService } from "../services/answer.service.ts";
import { databaseService } from "../services/database.service.ts";
import { evalService } from "../services/eval.service.ts";
import jwt from "jsonwebtoken";

export class answerController {
  static async testSendAnswers(req: any, res: any) {
    try {
      let answerTest: results;
      const userId = req.user.userId;
      try {
        answerTest = req.body.answerData;
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: `invalid data format ${error}`,
        });
      }
      console.info(`USER ID IS ${userId} !!!!!!`);

      if (
        !answerTest.surveyId ||
        !answerTest.answers ||
        !userId ||
        isNaN(userId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Failed to send answers",
        });
      }

      try {
        const resultsId = await AnswerService.createCompleteResults(
          answerTest,
          userId,
        );

        try {
          const rawResults = await databaseService.getResults(resultsId);

          if (!rawResults.results) {
            return res.status(400).json({
              success: false,
              message: "Failed to send answers",
            });
          }

          const reviewId = await evalService.evaluateAnswer(
            rawResults,
            answerTest.takerId,
          );

          return res.status(201).json({
            success: true,
            messsage: "sorta works. ig (check if either kostick or CFIT)",
            data: {
              reviewId: reviewId,
            },
          });
        } catch (error) {
          console.error(`Kostick eval failed ${error}`);
          return res.status(400).json({
            success: false,
            message: `kostick evaluation failed ${error}`,
          });
        }
      } catch (error) {
        console.error(`Results creation error: ${error}`);
        return res.status(400).json({
          success: false,
          message: `results creation failed: ${error}`,
        });
      }
    } catch (error) {
      console.error(`Results creation error: ${error}`);
      return res.status(400).json({
        success: false,
        message: `results creation failed: ${error}`,
      });
    }
  }
}
