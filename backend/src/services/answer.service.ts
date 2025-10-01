import type { AnswerRequest, results } from "../interfaces/answer.interface";
import { databaseService } from "./database.service";

export class AnswerService {
  static async createCompleteResults(resultData: results): Promise<number> {
    try {
      const resultsId = await databaseService.createResults(resultData);
      console.log("checkpoint 1 for r");

      const answersData = resultData.answers;
      console.log(answersData);

      return resultsId;
    } catch (error) {
      throw new Error(`Failed to create results: ${error}`);
    }
  }
}
