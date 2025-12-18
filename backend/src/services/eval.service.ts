import type { resultsFromDb } from "../interfaces/answer.interface.ts";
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

  static async getUserAssessment(userId: number) {
    let assessment: string = "";
    let unmetStandards = 0;
    try {
      if (isNaN(userId)) {
        throw new Error(`failed to get userId`);
      }

      const userScores: any = await databaseService.getUserScores(userId);
      let timeData: any = await databaseService.getCombinedTtF(userId);
      const time = timeData.combinedTimeToFinish || 0;
      console.log(time);

      console.log(userScores);

      const position: any = await databaseService.getPositionById(
        userScores.positionId,
      );
      const condition: any = await databaseService.getPositionConditionsById(
        userScores.id,
      );

      console.log("Time isssssssss ", time);
      console.log("Assessment ", assessment);

      const { scale, ...rest } = userScores;
      const {
        id,
        positionName,
        positionRole,
        KUStandard,
        DTStandard,
        ...restOfStandards
      } = position;

      const positionWconditions = { ...position, ...condition };

      for (const [key, value] of Object.entries(rest)) {
        console.log(key);

        // only checks scores that arent null i.e L, P, and I
        // If evaluating for Staff position
        if (value !== null) {
          if (value! < restOfStandards[`${key}Standard`]) {
            console.log(
              `user score of ${key} dit not meet the ${key} standard which is ${restOfStandards[`${key}Standard`]}`,
            );
            unmetStandards++;
          }
        }
      }

      if (eval(positionWconditions.DS1) || eval(positionWconditions.DS2)) {
        assessment = "Disarankan";
      }
      if (eval(positionWconditions.DI1) || eval(positionWconditions.DI2)) {
        assessment = "Dipertimbangkan";
      }
      if (eval(positionWconditions.TD1) || eval(positionWconditions.TD2)) {
        assessment = "Tidak disarankan";
      }

      const finalAssessment = await databaseService.submitUserAssessment(
        userId,
        time,
        assessment,
      );
      if (finalAssessment) {
        console.log("This is final Assessment", finalAssessment);
      } else {
        console.log("final assessement isnt hereeeeeee");
      }

      console.log(positionWconditions);

      return finalAssessment;
    } catch (error) {
      throw new Error("failed to evaluate keterangan");
    }
  }
}
