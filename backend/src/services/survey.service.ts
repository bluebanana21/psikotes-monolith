import type { Survey } from "../interfaces/survey.interface.ts";
import { databaseService } from "./database.service.ts";

export class surveyService {
  static async createCompleteSurvey(surveyData: Survey): Promise<number> {
    try {
      let noSoal: number = 0;
      let noSoalOverall: number = 0;
      const surveyId = await databaseService.createSurvey(surveyData);
      console.info("checkpoint 1");

      for (const section of surveyData.sections) {
        noSoal = 0; // resets the noSoal count
        const sectionId = await databaseService.createSection(
          surveyId,
          section.time,
          section.stage,
          section.surveyInstructions,
        );

        console.info("checkpoint 2");

        if (section.questions) {
          for (const question of section.questions) {
            noSoal++;
            noSoalOverall++; // dont reset noSoalOverAll count
            const questionId = await databaseService.createQuestions(
              question,
              sectionId,
              noSoal,
              noSoalOverall,
            );

            console.info("checkpoint 3");

            if (question.question_type !== "essay" && question.choices) {
              console.log("checkpoijnt 4");
              for (const choice of question.choices) {
                await databaseService.createChoice(choice, questionId);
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
