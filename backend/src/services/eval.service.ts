import type { results } from "../interfaces/answer.interface.ts";

export class evalService {
  static async evaluateAnswer(resultData: results): Promise<number> {
    try {
      return kostickResultsId;
    } catch (error) {
      throw new Error(`Failed to evaluate results: ${error}`);
    }
  }
}
