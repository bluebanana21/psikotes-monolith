import type { resultsFromDb } from "../interfaces/answer.interface.js";
import { dbMiscService } from "./database/db.misc.service.js";
import { dbPositionsService } from "./database/db.positions.service.js";
import { dbResultsService } from "./database/db.results.service.js";
import { scoringService } from "./scoring.service.js";
import { Parser } from "expr-eval-fork";

const parser = new Parser();

function evalCondition(
  expression: string | null,
  ctx: Record<string, number>,
): boolean {
  if (!expression) return false;
  try {
    return Boolean(parser.evaluate(expression, ctx));
  } catch (err) {
    throw new Error(`Invalid condition "${expression}": ${err}`);
  }
}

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
      console.log("pWc: ", positionWconditions);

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

      const ctx: Record<string, number> = {
        kecerdasanUmum: Number(userScores.kecerdasanUmum),
        dayaTangkap: Number(userScores.dayaTangkap),
        A: Number(userScores.A),
        B: Number(userScores.B),
        C: Number(userScores.C),
        D: Number(userScores.D),
        E: Number(userScores.E),
        F: Number(userScores.F),
        G: Number(userScores.G),
        I: Number(userScores.I),
        K: Number(userScores.K),
        L: Number(userScores.L),
        N: Number(userScores.N),
        O: Number(userScores.O),
        P: Number(userScores.P),
        R: Number(userScores.R),
        S: Number(userScores.S),
        T: Number(userScores.T),
        V: Number(userScores.V),
        W: Number(userScores.W),
        X: Number(userScores.X),
        Z: Number(userScores.Z),
        KUStandard: Number(KUStandard),
        DTStandard: Number(DTStandard),
        unmetStandards,
      };

      const rules = [
        {
          label: "Tidak disarankan",
          exprs: [positionWconditions.TD1, positionWconditions.TD2],
        },
        {
          label: "Dipertimbangkan",
          exprs: [positionWconditions.DI1, positionWconditions.DI2],
        },
        {
          label: "Disarankan",
          exprs: [positionWconditions.DS1, positionWconditions.DS2],
        },
      ];

      const match = rules.find((rule) =>
        rule.exprs.some((expr) => evalCondition(expr, ctx)),
      );

      if (!match) {
        throw new Error(`No assessment condition matched for user ${userId}`);
      }

      assessment = match.label;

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
