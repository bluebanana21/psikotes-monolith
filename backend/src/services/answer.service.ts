import type { Answer, results } from "../interfaces/answer.interface.ts";
import { databaseService } from "./database/db.misc.service.ts";

export class AnswerService {
  static async createCompleteResults(
    quizId: number,
    time: number,
    resultData: results,
    userId: number
  ): Promise<number> {
    try {
      const answersData = resultData.answers;
      console.log(answersData);
      console.info(`USER ID IS ${userId} !!!!!!`);

      await Promise.all(
        answersData.map(async (answer: Answer) => {
          if (answer.answerText) {
            await databaseService.createAnswer(userId, answer);
            console.log("created an essay answer in db");
          } else {
            const questionId =
              await databaseService.getQuestionByQuestionChoiceId(
                answer.questionChoiceId!
              );
            await databaseService.createAnswerChoices(
              answer,
              questionId.id,
              userId
            );
            console.log("created choice answer in db");
          }
        })
      );

      const resultsId = await databaseService.createResults(
        quizId,
        time,
        userId,
        resultData
      );

      console.log("checkpoint 1 for r");

      return resultsId;
    } catch (error) {
      throw new Error(`Failed to create results: ${error}`);
    }
  }
}
