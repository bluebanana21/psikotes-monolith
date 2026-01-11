import type { Answer, results } from "../interfaces/answer.interface.ts";
import { dbResultsService } from "./database/db.results.service.ts";
import { dbSurveyService } from "./database/db.survey.service.ts";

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
            await dbSurveyService.createAnswer(userId, answer);
            console.log("created an essay answer in db");
          } else {
            const questionId =
              await dbSurveyService.getQuestionByQuestionChoiceId(
                answer.questionChoiceId!
              );
            await dbSurveyService.createAnswerChoices(
              answer,
              questionId.id,
              userId
            );
            console.log("created choice answer in db");
          }
        })
      );

      const resultsId = await dbResultsService.createResults(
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
