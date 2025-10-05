import type { results } from "../interfaces/answer.interface.ts";
import { databaseService } from "./database.service.ts";

export class evalService {
  static async evaluateAnswer(resultData: results): Promise<number> {
    try {
      const kostickResultsId =
        await databaseService.createKostickResults(resultData);
      return kostickResultsId;
    } catch (error) {
      throw new Error(`Failed to evaluate results: ${error}`);
    }
  }
}
