import type { resultsFromDb } from "../interfaces/answer.interface.js";
import { dbMiscService } from "./database/db.misc.service.js";
import { dbPositionsService } from "./database/db.positions.service.js";
import { dbResultsService } from "./database/db.results.service.js";
import { scoringService } from "./scoring.service.js";
import { Parser } from "expr-eval";

export class evalService {
  static async evaluateAnswer(
    resultData: resultsFromDb,
    userId: number,
  ): Promise<number> {
    try {
      let reviewId;

      if (!resultData || !userId) {
        throw new Error(`Bad request: results data and userId required`);
      }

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
    var parser = new Parser();
    let assessment: string = "";
    let unmetStandards = 0;
    try {
      if (isNaN(userId)) {
        throw new Error(`failed to get userId`);
      }

      console.log("------Got user scoress------");
      const userScores: any = await dbResultsService.getUserScores(userId);

      console.log("------Got combined TTF-------");
      let timeData: any = await dbMiscService.getCombinedTtF(userId);
      const time = timeData.combinedTimeToFinish || 0;
      console.log(time);

      console.log("----------------- user scores -------------------");
      console.log(userScores);

      const position: any = await dbPositionsService.getPositionById(
        userScores.positionId,
      );
      const condition: any = await dbPositionsService.getPositionConditionsById(
        userScores.positionId,
      );

      console.log(`--------- Total Time : ${time} ---------`);
      console.log(`--------- Current Assessment : ${assessment} ---------`);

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
        console.log(`${key} = ${value}`);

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

      const ds1 = parser.parse(positionWconditions.DS1);
      const ds2 = parser.parse(positionWconditions.DS2);
      const di1 = parser.parse(positionWconditions.DI1);
      const di2 = parser.parse(positionWconditions.DI2);
      const td1 = parser.parse(positionWconditions.TD1);
      const td2 = parser.parse(positionWconditions.TD2);

      if (!userId || !time || !assessment) {
        console.log("Invalid data");
      }

      if (ds1.evaluate() || ds2.evaluate()) {
        assessment = "Disarankan";
        console.log(assessment);
      }
      if (di1.evaluate() || di2.evaluate()) {
        assessment = "Dipertimbangkan";
        console.log(assessment);
      }
      if (td1.evaluate() || td2.evaluate()) {
        assessment = "Tidak disarankan";
        console.log(assessment);
      }

      const finalAssessment = await dbResultsService.submitUserAssessment(
        userId,
        time,
        assessment,
      );

      if (finalAssessment) {
        console.log(`---------- Final Review ----------`);
        console.log(finalAssessment);
        console.log("------------------------------");
      } else {
        console.log("final assessement Invalid");
        throw new Error("Final assessment is Invalid");
      }

      console.log(positionWconditions);

      return finalAssessment;
    } catch (error) {
      throw new Error(`failed to evaluate keterangan: ${error}`);
    }
  }
}
