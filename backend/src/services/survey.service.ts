import type { Survey } from "../interfaces/survey.interface.ts";
import { dbSurveyService } from "./database/db.survey.service.ts";

export class surveyService {
  static async createCompleteSurvey(surveyData: Survey): Promise<number> {
    try {
      let noSoal: number = 0;
      let noSoalOverall: number = 0;
      console.info("====== Creating Survey ======");
      const surveyId = await dbSurveyService.createSurvey(surveyData);

      for (const section of surveyData.sections) {
        const sectionId = await dbSurveyService.createSection(
          surveyId,
          section.time,
          section.stage
        );
        console.info(`----- Creating Section ${sectionId} -----`);
        noSoal = 0; // resets the noSoal count

        if (section.questions) {
          for (const question of section.questions) {
            noSoal++;
            noSoalOverall++; // dont reset noSoalOverAll count
            const questionId = await dbSurveyService.createQuestions(
              question,
              sectionId,
              noSoal,
              noSoalOverall
            );

            console.info(
              `====== Creating Question ${noSoal} in ${sectionId} ======`
            );

            if (question.choices) {
              for (const choice of question.choices) {
                await dbSurveyService.createChoice(choice, questionId);
                console.info(
                  `----- Creating Question Choice ${questionId} -----`
                );
              }
            }
          }
        }
      }
      return surveyId;
    } catch (error) {
      throw new Error(`failed to create survey: ${error}`);
    }
  }

    static async createSurveyAlt(surveyData: any): Promise<number> {
    try {
      let noSoal: number = 0;
      let noSoalOverall: number = 0;
      console.info("====== Creating Survey ======");
      const surveyId = await dbSurveyService.createSurvey(surveyData);

      for (const section of surveyData.sections) {
        const sectionId = await dbSurveyService.createSection(
          surveyId,
          section.time,
          section.stage
        );
        console.info(`----- Creating Section ${sectionId} -----`);
        noSoal = 0; // resets the noSoal count

        if (section.questions) {
          for (const question of section.questions) {
            noSoal++;
            noSoalOverall++; // dont reset noSoalOverAll count
            const questionId = await dbSurveyService.createQuestions(
              question,
              sectionId,
              noSoal,
              noSoalOverall
            );

            console.info(
              `====== Creating Question ${noSoal} in ${sectionId} ======`
            );

            if (question.choices) {
              for (const choice of question.choices) {
                await dbSurveyService.createChoice(choice, questionId);
                console.info(
                  `----- Creating Question Choice ${questionId} -----`
                );
              }
            }
          }
        }
      }
      return surveyId;
    } catch (error) {
      throw new Error(`failed to create survey: ${error}`);
    }
  }
}
