import db from "../config/database.conf.ts";

// Kolo mo upload image nanti namanya harus diganti dari sisi frontend
// terus tambahin input hidden make nama image yang udah ke ganti.
//
// Kolo make api tester kaya postman atau curl gakbisa, Harus make frontend

export class surveyController {
  static async createSurvey(req: any, res: any) {
    try {
      const { title, description, startDate, endDate } = req.body;

      if (!title || !description || !startDate || !endDate) {
        return res.status(400).json({
          success: false,
          message:
            "Title, description, start date and end date are required fields!",
        });
      }

      // Handle uploaded files
      const uploadedFiles = req.files as {
        [fieldname: string]: Express.Multer.File[];
      };
      let imagePath = null;

      if (
        uploadedFiles &&
        uploadedFiles["image-file"] &&
        uploadedFiles["image-file"].length > 0
      ) {
        // Get the first uploaded file
        imagePath = uploadedFiles["image-file"][0]?.path;
        // Or just the filename if you want relative path
        // imagePath = uploadedFiles['image-file'][0].filename;
      }

      const surveyQuery = `INSERT INTO surveys (title, description, startDate, endDate) VALUES (?, ?, ?, ?);`;

      db.query(
        surveyQuery,
        [title, description, startDate, endDate],
        async (err: any, results: any) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: `Database error: ${err}`,
            });
          }

          const surveyInsertId = results.insertId;

          try {
            // Create a section for this survey
            const sectionQuery = `INSERT INTO sections (surveyId) VALUES (?);`;

            db.query(
              sectionQuery,
              [surveyInsertId],
              (sectionErr: any, sectionResults: any) => {
                if (sectionErr) {
                  return res.status(500).json({
                    success: false,
                    message: `Section creation error: ${sectionErr}`,
                  });
                }

                const sectionInsertId = sectionResults.insertId;

                // Create a sample question with the uploaded image
                const questionQuery = `
              INSERT INTO questions (questionText, questionType, imagePath, sectionId) 
              VALUES (?, ?, ?, ?);
            `;

                db.query(
                  questionQuery,
                  ["How are you?", "choice", imagePath, sectionInsertId],
                  (questionErr: any, questionResults: any) => {
                    if (questionErr) {
                      return res.status(500).json({
                        success: false,
                        message: `Question creation error: ${questionErr}`,
                      });
                    }

                    const questionInsertId = questionResults.insertId;

                    // Create sample choices
                    const choiceQuery = `
                  INSERT INTO questionchoices (choiceText, status, questionId, imagePath) 
                  VALUES (?, ?, ?, ?);
                `;

                    const choices = [
                      { text: "Very satisfied", status: 1 },
                      { text: "Satisfied", status: 1 },
                      { text: "Neutral", status: 1 },
                      { text: "Dissatisfied", status: 1 },
                    ];

                    // Insert all choices
                    const choicePromises = choices.map((choice) => {
                      return new Promise((resolve, reject) => {
                        db.query(
                          choiceQuery,
                          [choice.text, choice.status, questionInsertId, null],
                          (choiceErr: any, choiceResults: any) => {
                            if (choiceErr) reject(choiceErr);
                            else resolve(choiceResults);
                          },
                        );
                      });
                    });

                    Promise.all(choicePromises)
                      .then(() => {
                        return res.status(201).json({
                          success: true,
                          message: "Survey created successfully!",
                          data: {
                            surveyId: surveyInsertId,
                            imagePath: imagePath,
                          },
                        });
                      })
                      .catch((choiceError) => {
                        return res.status(500).json({
                          success: false,
                          message: `Choice creation error: ${choiceError}`,
                        });
                      });
                  },
                );
              },
            );
          } catch (error) {
            return res.status(500).json({
              success: false,
              message: `Error creating survey structure: ${error}`,
            });
          }
        },
      );
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error creating survey",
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
