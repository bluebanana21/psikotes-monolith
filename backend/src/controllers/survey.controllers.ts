import db from "../config/database.conf.ts";
import { type Survey } from "../interfaces/survey.interface.ts";
import upload from "../config/upload.conf.ts";
import { isSet } from "util/types";

// Kolo mo upload image nanti namanya harus diganti dari sisi frontend
// terus tambahin input hidden make nama image yang udah ke ganti.
//
// Kolo make api tester kaya postman atau curl gakbisa, Harus make frontend

export class surveyController {
  static async createSurvey(req: any, res: any) {
    try {
      const files = req.files;
      const { title, description, startDate, endDate } = req.body;

      if (!title || !description || !startDate || !endDate) {
        return res.status(400).json({
          success: false,
          message:
            "Title, description, start date and end date are required fields!",
        });
      }

      const surveyQuery = `insert into surveys (title, description, startDate, endDate) values (?, ?, ?, ?);`;

      db.query(
        surveyQuery,
        [title, description, startDate, endDate],
        (err: any, results: any) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: `Database error: ${err}`,
            });
          }
          console.log(results.insertId);
          const surveyInsertId = results.insertId;

          try {
            const survey: Survey = req.body;
            const sectionQuery = `insert into sections (surveyId) values (?);`;

            if (!survey) {
              return res.status(400).json({
                success: false,
                message: "Invalid survey request",
              });
            }

            survey.sections.forEach(async (section) => {
              db.query(
                sectionQuery,
                [surveyInsertId],
                (err: any, results: any) => {
                  if (err) {
                    return res.status(500).json({
                      success: false,
                      message: `Database error: ${err}`,
                    });
                  }
                  const resultsInsertId = results.insertId;

                  section.questions.forEach(async (question) => {
                    const questionQuery = `
            insert into questions (questionText, questionType, imagePath, sectionId) 
          values (?, ?, ?, ?);`;

                    if (question.hasOwnProperty("image")) {
                      db.query(
                        questionQuery,
                        [
                          question.question_text,
                          question.question_type,
                          question.image,
                          resultsInsertId,
                        ],
                        (err: any, results: any) => {
                          if (err) {
                            return res.status(500).json({
                              success: false,
                              message: `Database error: ${err}`,
                            });
                          }

                          const questionInsertId = results.insertId;
                          console.info("going to make choices");

                          if (question.question_type === "choice") {
                            console.info("question type is choiceeeeeeee");
                            question?.choices?.forEach(async (choice) => {
                              const choiceQuery = `insert into questionchoices (choiceText, status, questionId, imagePath) 
                          values (?, ?, ?, ?);`;

                              console.info("livin la vida loca");

                              if (choice.hasOwnProperty("image")) {
                                db.query(
                                  choiceQuery,
                                  [
                                    choice.answer_choice,
                                    choice.status,
                                    questionInsertId,
                                    choice.image,
                                  ],
                                  (err: any, results: any) => {
                                    console.info(
                                      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
                                    );
                                    if (err) {
                                      return res.status(500).json({
                                        success: false,
                                        message: `Database error: ${err}`,
                                      });
                                    }
                                  },
                                );
                              } else {
                                db.query(
                                  choiceQuery,
                                  [
                                    choice.answer_choice,
                                    choice.status,
                                    questionInsertId,
                                    null,
                                  ],
                                  (err: any, results: any) => {
                                    if (err) {
                                      return res.status(500).json({
                                        success: false,
                                        message: `Database error: ${err}`,
                                      });
                                    }
                                  },
                                );
                              }
                            });
                          }
                        },
                      );
                    } else {
                      db.query(
                        questionQuery,
                        [
                          question.question_text,
                          question.question_type,
                          null,
                          resultsInsertId,
                        ],
                        (err: any, results: any) => {
                          if (err) {
                            return res.status(500).json({
                              success: false,
                              message: `error somewhere: ${err}`,
                            });
                          }

                          const questionInsertId = results.insertId;

                          if (question.question_type === "choice") {
                            question.choices?.forEach(async (choice) => {
                              const choiceQuery = `insert into questionchoices (choiceText, status, questionId, imagePath) 
                          values (?, ?, ?, ?);`;

                              if (choice.hasOwnProperty("image")) {
                                db.query(
                                  choiceQuery,
                                  [
                                    choice.answer_choice,
                                    choice.status,
                                    questionInsertId,
                                    choice.image,
                                  ],
                                  (err: any, results: any) => {
                                    if (err) {
                                      return res.status(500).json({
                                        success: false,
                                        message: `Database ${err}`,
                                      });
                                    }
                                  },
                                );
                              } else {
                                db.query(
                                  choiceQuery,
                                  [
                                    choice.answer_choice,
                                    choice.status,
                                    questionInsertId,
                                    null,
                                  ],
                                  (err: any, results: any) => {
                                    if (err) {
                                      return res.status(500).json({
                                        success: false,
                                        message: `Database ${err}`,
                                      });
                                    }
                                  },
                                );
                              }
                            });
                          }
                        },
                      );
                    }
                  });
                },
              );
            });
          } catch (error) {
            return res.status(500).json({
              success: false,
              message: `error sending questions ${error}`,
            });
          }
        },
      );
      return res.status(201).json({
        success: true,
        message: "Created survey shit",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "error creating survey",
      });
    }
  }

  static async getSurvey(req: any, res: any) {
    try {
      const surveyId = req.params.surveyId;

      if (!surveyId) {
        return res(400).json({
          success: false,
          error: "Required parameters missing",
        });
      }

      // get survey basic info
      const surveyQuery = `SELECT * FROM surveys WHERE id = ?`;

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

      const sectionQuery = `SELECT * FROM sections WHERE surveyId = ?`;
      const sectionResults: any = await queryAsync(sectionQuery, [surveyId]);

      const sectionsWithQuestions = await Promise.all(
        sectionResults.map(async (section: any) => {
          const questionQuery = `SELECT * FROM questions WHERE sectionId = ?`;
          const questionResults: any = await queryAsync(questionQuery, [
            section.id,
          ]);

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
                const choiceQuery = `SELECT * FROM questionChoices WHERE questionId = ?`;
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
}
