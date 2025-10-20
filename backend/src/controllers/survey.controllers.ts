import db from "../config/database.conf.ts";
import type { Survey } from "../interfaces/survey.interface.ts";
import { databaseService } from "../services/database.service.ts";
import { FileService } from "../services/file.service.ts";
import { surveyService } from "../services/survey.service.ts";

// Kolo mo upload image nanti namanya harus diganti dari sisi frontend
// terus tambahin input hidden make nama image yang udah ke ganti.
//
// Kolo make api tester kaya postman atau curl gakbisa, Harus make frontend

export class surveyController {
  static async createSurvey(req: any, res: any) {
    try {
      let surveyData: Survey;
      try {
        surveyData = req.body.surveyData;
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: `invalid survey data format. send in 'surveyData' field. error: ${error}`,
        });
      }

      if (
        !surveyData.title ||
        !surveyData.description ||
        !surveyData.startDate ||
        !surveyData.endDate
      ) {
        return res.status(400).json({
          success: false,
          message:
            "title, description, start date and end date are required fields.",
        });
      }

      // DELETE THIS
      const fileMap = FileService.processUploadedFiles(req.files);

      const updatedSurveyData = FileService.mapImagesToSurveyData(
        surveyData,
        fileMap,
      );

      const surveyId =
        await surveyService.createCompleteSurvey(updatedSurveyData);

      return res.status(201).json({
        success: true,
        message: "survey sucessfully created",
        data: {
          surveyId: surveyId,
          uploadedFiles: Array.from(fileMap.entries()),
        },
      });
    } catch (error) {
      console.error("survey creation error: ", error);
      return res.status(500).json({
        success: false,
        message: `survey creation failed: ${error}`,
      });
    }
  }

  static async getSurvey(req: any, res: any) {
    try {
      const surveyId = req.params.surveyId;

      if (!surveyId) {
        return res.status(400).json({
          success: false,
          error: "Required parameters missing",
        });
      }

      // get survey basic info
      const surveyQuery = `select * from surveys where id = ?`;

      // promise database queries for easier async handling
      const queryAsync = (query: string, params: any[]) => {
        return new Promise((resolve, reject) => {
          db.query(query, params, (err, results) => {
            if (err) reject(err);
            else resolve(results);
          });
        });
      };

      const surveyResults: any = await queryAsync(surveyQuery, [surveyId]);

      if (!surveyResults || surveyResults.length === 0) {
        return res
          .status(404)
          .json({ success: false, error: "Survey not found" });
      }

      const survey = surveyResults[0];

      const sectionQuery = `select * from sections where surveyId = ?`;
      const sectionResults: any = await queryAsync(sectionQuery, [surveyId]);

      const sectionsWithQuestions = await Promise.all(
        sectionResults.map(async (section: any) => {
          const questionQuery = `SELECT * FROM questions where sectionId = ?`;
          const questionResults: any = await queryAsync(questionQuery, [
            section.id,
          ]);

          const questionsWithChoices = await Promise.all(
            questionResults.map(async (question: any) => {
              let questionData = {
                id: question.id,
                noSoal: question.noSoal,
                question_text: question.questionText,
                question_type: question.questionType,
                image: question.imagePath,
                choices: [] as any[],
              };

              if (question.questionType === "choice") {
                const choiceQuery = `select * from questionchoices where questionId = ?`;
                const choiceResults: any = await queryAsync(choiceQuery, [
                  question.id,
                ]);

                questionData.choices = choiceResults.map((choice: any) => ({
                  id: choice.id,
                  answer_choice: choice.choiceText,
                  status: choice.status,
                  image: choice.imagePath,
                }));
              }

              return questionData;
            }),
          );

          return {
            id: section.id,
            surveyId: section.surveyId,
            questions: questionsWithChoices,
          };
        }),
      );

      const response = {
        id: survey.id,
        title: survey.title,
        description: survey.description,
        startDate: survey.startDate,
        endDate: survey.endDate,
        sections: sectionsWithQuestions,
      };

      return res.status(200).json(response);
    } catch (error) {
      console.error("Error fetching survey:", error);
      return res
        .status(500)
        .json({ success: false, error: "Internal server error" });
    }
  }

  static async getSurveySection(req: any, res: any) {
    const { sectionId } = req.params;

    const queryAsync = (query: string, params: any[]) => {
      return new Promise((resolve, reject) => {
        db.query(query, params, (err, results) => {
          if (err) reject(err);
          else resolve(results);
        });
      });
    };

    const questionQuery = `SELECT * FROM questions where sectionId = ?`;
    const questionResults: any = await queryAsync(questionQuery, [sectionId]);

    const questionsWithChoices = await Promise.all(
      questionResults.map(async (question: any) => {
        let questionData = {
          id: question.id,
          question_text: question.questionText,
          question_type: question.questionType,
          image: question.imagePath,
          choices: [] as any[],
        };

        if (question.questionType === "choice") {
          const choiceQuery = `select * from questionchoices where questionId = ?`;
          const choiceResults: any = await queryAsync(choiceQuery, [
            question.id,
          ]);

          questionData.choices = choiceResults.map((choice: any) => ({
            id: choice.id,
            answer_choice: choice.choiceText,
            status: choice.status,
            image: choice.imagePath,
          }));
        }

        return questionData;
      }),
    );

    return res.status(200).json({
      questions: questionsWithChoices,
    });
  }

  static async getSectionsBySurvey(req: any, res: any) {
    try {
      const { surveyId } = req.params;

      if (!surveyId || isNaN(surveyId)) {
        return res.status(400).json({
          success: false,
          message: `Bad request, korn style`,
        });
      }

      const sectionResults =
        await databaseService.getSectionsBySurveyId(surveyId);

      return res.status(200).json({
        success: true,
        message: `successfully fetched data`,
        data: sectionResults,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error ${error}`,
      });
    }
  }

  static async getUserTestScores(req: any, res: any) {
    const { userId } = req.params;
    try {
      if (!userId) {
        const response = await databaseService.getAllUserScores();

        return res.status(200).json({
          success: true,
          message: `successfully fetched data`,
          data: response,
        });
      } else {
        if (isNaN(userId)) {
          return res.status(400).json({
            success: false,
            message: `Bad request, user id has to be a number`,
          });
        }

        const response = await databaseService.getUserScores(userId);
        return res.status(200).json({
          success: true,
          message: `successfully fetched data`,
          data: response,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error: ${error}`,
      });
    }
  }
}
