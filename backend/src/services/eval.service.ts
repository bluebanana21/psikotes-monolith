import type { results, resultsFromDb } from "../interfaces/answer.interface.ts";
import { databaseService } from "./database.service.ts";

export class evalService {
  static async evaluateAnswer(
    resultData: resultsFromDb,
    userId: number,
  ): Promise<number> {
    try {
      const kostickResultsId = await databaseService.createKostickResults(
        resultData,
        userId,
      );

      const CFITSurveyResultsId = await databaseService.createResults;

      return kostickResultsId;
    } catch (error) {
      throw new Error(`Failed to evaluate results: ${error}`);
    }
  }
}
