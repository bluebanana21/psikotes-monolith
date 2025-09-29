import type { Survey } from "../interfaces/survey.interface";
import { databaseService } from "./database.service";

export class surveyService {
  static async createCompleteSurvey(surveyData: Survey): Promise<number> {
    try {
      const surveyId = await databaseService.createSurvey(surveyData);
      console.info("checkpoint 1");

      for (const section of surveyData.sections) {
        const sectionId = await databaseService.createSection(surveyId);

        console.info("checkpoint 2");
        for (const question of section.questions) {
          const questionId = await databaseService.createQuestions(
            question,
            sectionId,
          );

          console.info("checkpoint 3");

          if (question.question_type === "choice" && question.choices) {
            for (const choice of question.choices) {
              const newChoice: any = [choice];
              await databaseService.createChoice(newChoice, questionId);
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
