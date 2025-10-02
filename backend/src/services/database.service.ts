import type {
  Choice,
  Question,
  Survey,
} from "../interfaces/survey.interface.ts";
import db from "../config/database.conf.ts";
import type {
  Answer,
  Answer_choice,
  kostickResults,
  results,
} from "../interfaces/answer.interface";

export class databaseService {
  static async createSurvey(
    surveyData: Omit<Survey, "sections">,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query =
        "INSERT INTO surveys (title, description, startDate, endDate) values (?,?,?,?)";

      if (
        !surveyData.title ||
        !surveyData.description ||
        !surveyData.startDate ||
        !surveyData.endDate
      ) {
        throw new Error(`All survey fields are required!`);
      }

      db.query(
        query,
        [
          surveyData.title,
          surveyData.description,
          surveyData.startDate,
          surveyData.endDate,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(results.insertId);
          }
        },
      );
    });
  }

  static async createSection(surveyId: number): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into sections (surveyId) values (?)`;

      if (!surveyId) {
        throw new Error(`All section fields are required`);
      }

      db.query(query, [surveyId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results.insertId);
        }
      });
    });
  }

  static async createQuestions(
    questionData: Question,
    sectionId: number,
    noSoal: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into questions (noSoal, questionText, questionType, sectionId, imagePath) values (?, ?,?,?,?)`;

      db.query(
        query,
        [
          noSoal,
          questionData.question_text,
          questionData.question_type,
          sectionId,
          questionData.image,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(results.insertId);
          }
        },
      );
    });
  }

  static async createChoice(
    choiceData: Choice,
    questionId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into questionchoices (choiceText, questionId,status, imagePath) values (?,?,?,?)`;
      db.query(
        query,
        [
          choiceData.answer_choice,
          questionId,
          choiceData.status,
          choiceData.image,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(results.insertId);
          }
        },
      );
    });
  }

  static async createAnswer(answerData: Answer): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into answers (takerId, answerText, questionId) values (?, ?, ?)`;
      db.query(
        query,
        [answerData.takerId, answerData.answerText, answerData.questionId],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(results.insertId);
          }
        },
      );
    });
  }

  static async createAnswerChoices(
    answerChoiceData: Answer,
    questionChoiceId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into answerchoices(takerId, questionChoiceId) values (?, ?)`;
      if (
        !answerChoiceData.takerId ||
        !answerChoiceData.questionChoiceId ||
        !questionChoiceId
      ) {
        throw new Error(`All answer choice fields are required`);
      }
      db.query(
        query,
        [answerChoiceData.takerId, answerChoiceData.questionChoiceId],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(results.insertId);
          }
        },
      );
    });
  }

  static async createResults(resultData: results): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into results (takerId, surveyId, results) values (?, ?, ?)`;

      db.query(
        query,
        [
          resultData.takerId,
          resultData.surveyId,
          JSON.stringify(resultData.answers),
        ],
        (err: any, result: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(result.insertId);
          }
        },
      );
    });
  }

  static async getQuestionByNumber(noSoal: number): Promise<Question> {
    return new Promise((resolve, reject) => {
      const query = `select * from questions where noSoal = ?`;

      db.query(query, [noSoal], (err: any, result: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(result);
        }
      });
    });
  }

  static async getQuestionChoiceById(
    questionChoiceId: number,
  ): Promise<Question> {
    return new Promise((resolve, reject) => {
      const query = `select * from questionchoices where id = ?`;

      db.query(query, [questionChoiceId], (err: any, result: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(result);
        }
      });
    });
  }

  static async getQuestionByChoiceQuestionId(
    questionChoiceId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `select questions.id from ((questions inner join questionchoices on questions.id = questionchoices.id) inner join answerchoices on questionchoices.id = ?)`;

      db.query(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async createKostickResults(
    rawResults: results,
  ): Promise<kostickResults> {
    return new Promise((resolve, reject) => {
      let G, L, I, T, V, S, R, D, C, E, N, A, P, X, B, O, Z, K, F, W: number;
      const answerData = rawResults.answers;

      Promise.all(
        answerData.map(async (answer: Answer) => {
          if (answer.questionChoiceId) {
            const questionId = await this.getQuestionByChoiceQuestionId(
              answer.questionChoiceId,
            );
          }
        }),
      );
    });
  }
}
