import type { Choice, Question, Survey } from "../interfaces/survey.interface";
import db from "../config/database.conf";
import type {
  Answer,
  Answer_choice,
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
        throw new Error(`All fields are required!`);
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
        throw new Error(`All fields are required`);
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
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into questions (questionText, questionType, sectionId, imagePath) values (?,?,?,?)`;
      if (
        !questionData.question_text ||
        !questionData.question_type ||
        !questionData.section_id ||
        !questionData.image
      ) {
        throw new Error(`All fields are required`);
      }
      db.query(
        query,
        [
          questionData.question_text,
          questionData.question_type,
          questionData.section_id,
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
      if (
        !choiceData.answer_choice ||
        !choiceData.question_id ||
        !choiceData.status ||
        !choiceData.image
      ) {
        throw new Error(`All fields are required`);
      }

      db.query(
        query,
        [
          choiceData.answer_choice,
          choiceData.question_id,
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
      if (
        !answerData.takerId ||
        !answerData.answerText ||
        !answerData.questionId
      ) {
        throw new Error(`All fields are required`);
      }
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
        throw new Error(`All fields are required`);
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

      if (!resultData.takerId || !resultData.surveyId || !resultData.answers) {
        throw new Error(`Cuery cannot be null`);
      }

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

  static async getChoiceQuestionId(questionChoiceId: number): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `select questions.id from ((questions inner join questionchoices on questions.id = questionchoices.id) inner join answerchoices on questionchoices.id = ?)`;

      if (!questionChoiceId) {
        throw new Error(`Question choice id cannot be null`);
      }

      db.query(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }
}
