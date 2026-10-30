import { dbMiscService } from "./database/db.misc.service.ts";
import { dbPositionsService } from "./database/db.positions.service.ts";
import { dbResultsService } from "./database/db.results.service.ts";
import { scoringService } from "./scoring.service.ts";
export class evalService {
    static async evaluateAnswer(resultData, userId) {
        try {
            let reviewId;
            if (!resultData || !userId) {
                throw new Error(`Bad request: results data and userId required`);
            }
            if (resultData.surveyId == 2) {
                const kostickResultsId = await scoringService.createKostickResults(resultData, userId);
                reviewId = kostickResultsId;
            }
            else {
                const CFITSurveyReviewId = await scoringService.createReview(resultData);
                reviewId = CFITSurveyReviewId;
            }
            return reviewId;
        }
        catch (error) {
            throw new Error(`Failed to evaluate results: ${error}`);
        }
    }
    static async getUserAssessment(userId) {
        let assessment = "";
        let unmetStandards = 0;
        try {
            if (isNaN(userId)) {
                throw new Error(`failed to get userId`);
            }
            console.log("------Got user scoress------");
            const userScores = await dbResultsService.getUserScores(userId);
            console.log("------Got combined TTF-------");
            let timeData = await dbMiscService.getCombinedTtF(userId);
            const time = timeData.combinedTimeToFinish || 0;
            console.log(time);
            console.log("----------------- user scores -------------------");
            console.log(userScores);
            const position = await dbPositionsService.getPositionById(userScores.positionId);
            const condition = await dbPositionsService.getPositionConditionsById(userScores.positionId);
            console.log(`--------- Total Time : ${time} ---------`);
            console.log(`--------- Current Assessment : ${assessment} ---------`);
            const { scale, ...rest } = userScores;
            const { id, positionName, positionRole, KUStandard, DTStandard, ...restOfStandards } = position;
            const positionWconditions = { ...position, ...condition };
            for (const [key, value] of Object.entries(rest)) {
                console.log(`${key} = ${value}`);
                // only checks scores that arent null i.e L, P, and I
                // If evaluating for Staff position
                if (value !== null) {
                    if (value < restOfStandards[`${key}Standard`]) {
                        console.log(`user score of ${key} dit not meet the ${key} standard which is ${restOfStandards[`${key}Standard`]}`);
                        unmetStandards++;
                    }
                }
            }
            if (!userId || !time || !assessment) {
                console.log("Invalid data");
            }
            if (new Functon(positionWconditions.DS1)() || new Functon(positionWconditions.DS2)()) {
                assessment = "Disarankan";
                console.log(assessment);
            }
            if (new Functon(positionWconditions.DI1)() || new Functon(positionWconditions.DI2)()) {
                assessment = "Dipertimbangkan";
                console.log(assessment);
            }
            if (new Functon(positionWconditions.TD1)() || new Functon(positionWconditions.TD2)()) {
                assessment = "Tidak disarankan";
                console.log(assessment);
            }
            const finalAssessment = await dbResultsService.submitUserAssessment(userId, time, assessment);
            if (finalAssessment) {
                console.log(`---------- Final Review ----------`);
                console.log(finalAssessment);
                console.log("------------------------------");
            }
            else {
                console.log("final assessement Invalid");
                throw new Error("Final assessment is Invalid");
            }
            console.log(positionWconditions);
            return finalAssessment;
        }
        catch (error) {
            throw new Error(`failed to evaluate keterangan: ${error}`);
        }
    }
}
