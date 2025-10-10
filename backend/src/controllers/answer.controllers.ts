import db from "../config/database.conf.ts";
import type { results } from "../interfaces/answer.interface.ts";
import { AnswerService } from "../services/answer.service.ts";
import { databaseService } from "../services/database.service.ts";
import { evalService } from "../services/eval.service.ts";

export class answerController {
  static async testSendAnswers(req: any, res: any) {
    try {
      let answerTest: results;
      try {
        answerTest = req.body.answerData;
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: `invalid data format ${error}`,
        });
      }

      if (!answerTest.surveyId || !answerTest.answers || !answerTest.takerId) {
        return res.status(400).json({
          success: false,
          message: "Failed to send answers",
        });
      }

      try {
        const resultsId = await AnswerService.createCompleteResults(answerTest);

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

  static async sendAnswers(req: any, res: any) {
    const surveyId = req.params.surveyId;
    const takerId = req.body.takerId;

    try {
      const answerQuery = `insert into answers (takerId, answerText, questionId) values (?, ?, ?)`;
      const choiceAnswerQuery = `insert into answerchoices (takerId, questionChoiceId) values (?, ?)`;

      const answers: any = req.body;

      answers.answers.forEach(async (answer: any) => {
        if (answer.answerText) {
          db.query(
            answerQuery,
            [answer.takerId, answer.answerText, answer.questionId],
            (err: any) => {
              if (err) throw err;
              console.info("inserted into answers for essay question");
            },
          );
        } else {
          db.query(
            choiceAnswerQuery,
            [answer.takerId, answer.questionChoiceId],
            (err: any) => {
              if (err) throw err;
              console.info("inserted into answer for choice");
            },
          );
        }
      });

      const resultQuery = `insert into results (takerId, surveyId, results) values (?, ?, ?)`;

      const response = {
        takerId: takerId,
        surveyId: surveyId,
        results: req.body.answers,
      };

      try {
        db.query(
          resultQuery,
          [takerId, surveyId, JSON.stringify(response)],
          (err, res) => {
            if (err) throw err;
          },
        );
        res.status(201).json(response);
      } catch (error) {
        console.error("error sending answers: ", error);
        res.status(500).json("internal server error: ", error);
      }
    } catch (error) {
      console.error("error sending answers: ", error);
      res.status(500).json("internal server error: ", error);
    }
  }
}
