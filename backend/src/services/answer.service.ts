import type {
  Answer,
  AnswerRequest,
  results,
} from "../interfaces/answer.interface.ts";
import { databaseService } from "./database.service.ts";

export class AnswerService {
  static async createCompleteResults(resultData: results): Promise<number> {
    try {
      const answersData = resultData.answers;
      console.log(answersData);

      await Promise.all(
        answersData.map(async (answer: Answer) => {
          if (answer.answerText) {
            await databaseService.createAnswer(answer);
            console.log("created an essay answer in db");
          } else {
            const questionId =
              await databaseService.getQuestionByQuestionChoiceId(
                answer.questionChoiceId!,
              );
            await databaseService.createAnswerChoices(answer, questionId.id);
            console.log("created choice answer in db");
          }
        }),
      );

      const resultsId = await databaseService.createResults(resultData);
      console.log("checkpoint 1 for r");

      return resultsId;
    } catch (error) {
      throw new Error(`Failed to create results: ${error}`);
    }
  }
}
