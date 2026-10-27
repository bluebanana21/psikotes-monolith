import { dbSurveyService } from "./database/db.survey.service.ts";
import { v4 as uuidv4 } from "uuid";
export class surveyService {
    static async createCompleteSurvey(surveyData) {
        try {
            let noSoal = 0;
            let noSoalOverall = 0;
            console.info("====== Creating Survey ======");
            const surveyId = await dbSurveyService.createSurvey(surveyData);
            for (const section of surveyData.sections) {
                const sectionId = uuidv4();
                await dbSurveyService.createSection(surveyId, sectionId, section.time, section.stage);
                console.log("sectionId: " + sectionId);
                console.info(`----- Creating Section ${sectionId} -----`);
                noSoal = 0; // resets the noSoal count
                if (section.questions) {
                    console.log("Were creating questions now");
                    for (const question of section.questions) {
                        console.log("sectionId: " + JSON.stringify(sectionId));
                        noSoal++;
                        noSoalOverall++; // dont reset noSoalOverAll count
                        const questionId = uuidv4();
                        await dbSurveyService.createQuestions(question, questionId, sectionId, noSoal, noSoalOverall);
                        console.log("questionId:" + questionId);
                        console.info(`====== Creating Question ${noSoal} in ${sectionId} ======`);
                        if (question.choices) {
                            for (const choice of question.choices) {
                                await dbSurveyService.createChoice(choice, questionId);
                                console.info(`----- Creating Question Choice ${questionId} -----`);
                            }
                        }
                    }
                }
            }
            return surveyId;
        }
        catch (error) {
            throw new Error(`failed to create survey: ${error}`);
        }
    }
}
