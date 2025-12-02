import type { results, resultsFromDb } from "../interfaces/answer.interface.ts";
import { databaseService } from "./database.service.ts";
import { scoringService } from "./scoring.service.ts";

export class evalService {
  static async evaluateAnswer(
    resultData: resultsFromDb,
    userId: number,
  ): Promise<number> {
    try {
      let reviewId;
      if (resultData.surveyId == 2) {
        const kostickResultsId = await scoringService.createKostickResults(
          resultData,
          userId,
        );

        reviewId = kostickResultsId;
      } else {
        const CFITSurveyReviewId =
          await scoringService.createReview(resultData);

        reviewId = CFITSurveyReviewId;
      }

      return reviewId;
    } catch (error) {
      throw new Error(`Failed to evaluate results: ${error}`);
    }
  }
}
