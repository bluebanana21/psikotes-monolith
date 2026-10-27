import { legacyQuery, queryPromise } from "../../config/database.conf.js";
import type { Answer } from "../../interfaces/answer.interface.js";
import type {
  Choice,
  Question,
  Survey,
} from "../../interfaces/survey.interface.js";
import { v4 as uuidv4 } from "uuid";

export class dbSurveyService {
  //#######################
  //## SURVEY OPERATIONS ##
  //#######################

  static async createSurvey(
    surveyData: Omit<Survey, "sections">,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query =
        "INSERT INTO surveys (title, description, startDate, endDate) values (? ,? , ?, ?)";

      if (
        !surveyData.title ||
        !surveyData.description ||
        !surveyData.startDate ||
        !surveyData.endDate
      ) {
        throw new Error(`All survey fields are required!`);
      }

      legacyQuery(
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

  static async createSurveyAlt(
    title: any,
    desc: any,
    startDate: any,
    endDate: any,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query =
        "INSERT INTO surveys (title, description, startDate, endDate) values (?,?,?,?)";

      if (!title || !desc || !startDate || !endDate) {
        throw new Error(`All survey fields are required!`);
      }

      legacyQuery(
        query,
        [title, desc, startDate, endDate],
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

  static async getAllQuizzes() {
    return new Promise((resolve, reject) => {
      const q = "select * from surveys";

      legacyQuery(q, "", (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  //########################
  //## SECTION OPERATIONS ##
  //########################

  static async createSection(
    surveyId: number,
    id: string,
    time: number,
    stage: string,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const query = `insert into sections (id, surveyId, time, stage) values (?, ?, ?, ?)`;

      if (!surveyId) {
        throw new Error(`All section fields are required`);
      }

      legacyQuery(
        query,
        [id, surveyId, time, stage],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(results);
          }
        },
      );
    });
  }

  //#########################
  //## QUESTION OPERATIONS ##
  //#########################

  static async createQuestions(
    questionData: Question,
    questionId: string,
    sectionId: string,
    noSoal: number,
    noSoalOverall: number,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const query = `insert into questions (id, noSoal, noSoalOverall, questionText, questionType, sectionId, imagePath, questionInstructions) values (?, ?, ?, ?, ?, ?, ?, ?)`;

      legacyQuery(
        query,
        [
          questionId,
          noSoal,
          noSoalOverall,
          questionData.question_text,
          questionData.question_type,
          sectionId,
          questionData.image,
          questionData.questionInstructions,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(uuidv4());
          }
        },
      );
    });
  }

  static async getQuestionByNumber(noSoal: string): Promise<Question> {
    return new Promise((resolve, reject) => {
      const query = `select * from questions where noSoal = ?`;

      legacyQuery(query, [noSoal], (err: any, result: any) => {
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
  ): Promise<Choice> {
    return new Promise((resolve, reject) => {
      const query = `select * from questionchoices where id = ?`;

      legacyQuery(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("failed to get question choices"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getQuestionByQuestionChoiceId(
    questionChoiceId: number,
  ): Promise<Question> {
    return new Promise((resolve, reject) => {
      const query = `SELECT q.* FROM questionchoices qc JOIN questions q ON qc.questionId = q.id WHERE qc.id = ?;`;

      legacyQuery(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("failed to get question by Qchoice id"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getNosoalOverallByChoiceQuestionId(
    questionChoiceId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `SELECT q.noSoalOverall FROM questionchoices qc JOIN questions q ON qc.questionId = q.id WHERE qc.id = ?;`;

      legacyQuery(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`Failed to get no soal overall`));
        } else {
          resolve(results[0].noSoalOverall);
        }
      });
    });
  }

  static async getNosoalByChoiceQuestionId(
    questionChoiceId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `SELECT q.noSoal FROM questionchoices qc JOIN questions q ON qc.questionId = q.id WHERE qc.id = ?;`;

      legacyQuery(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`failed to get no soal by QChoice id`));
        } else {
          resolve(results[0].noSoal);
        }
      });
    });
  }

  static async getAllInstructionQuestions() {
    const query = `select * from questions where questionInstructions IS NOT NULL`;

    const results = await queryPromise<any[]>(query);

    if (!results || results.length === 0) {
      throw new Error("Failed to get data");
    }

    return results;
  }

  static async getInstructionByQuestionId(questionId: number) {
    const query =
      "select * from questions where questionInstructions IS NOT NULL AND id = ?";

    const results = await queryPromise<any[]>(query, [questionId]);

    if (!results || results.length === 0) {
      throw new Error("Failed to get data");
    }
    return results[0];
  }

  static async getInstructionByQuizId(quizId: number) {
    const query =
      "select q.* from questions q inner join sections s on q.sectionId = s.id inner join surveys sr on s.surveyId = sr.id where sr.id = ? and q.questionInstructions is not null order by q.id";

    const results = await queryPromise<any[]>(query, [quizId]);

    if (!results || results.length === 0) {
      throw new Error("Failed to get data");
    }

    return results;
  }

  static async updateInstruction(instructions: string, questionId: number) {
    const query = `update questions set questionInstructions = ? where id = ?`;

    const results = await queryPromise(query, [instructions, questionId]);

    if (!results || results.affectedRows === 0) {
      throw new Error("Failed to update data");
    }

    return results;
  }

  //#######################
  //## CHOICE OPERATIONS ##
  //#######################

  static async createChoice(
    choiceData: Choice,
    questionId: string,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into questionchoices (choiceText, questionId,status, imagePath) values (?,?,?,?)`;
      legacyQuery(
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

  static async getChoiceByQuestion(questionId: number) {
    const query = "select * from questionchoices where questionId = ?";
    const results = await queryPromise(query, [questionId]);

    if (!results || results.length === 0) {
      throw new Error("no data found");
    }

    return results;
  }

  //#######################
  //## ANSWER OPERATIONS ##
  //#######################

  static async createAnswer(
    takerId: number,
    answerData: Answer,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into answers (takerId, answerText, questionId) values (?, ?, ?)`;
      legacyQuery(
        query,
        [takerId, answerData.answerText, answerData.questionId],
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
    takerId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into answerchoices(takerId, questionChoiceId) values (?, ?)`;
      if (!takerId || !answerChoiceData.questionChoiceId || !questionChoiceId) {
        throw new Error(`All answer choice fields are required`);
      }
      legacyQuery(
        query,
        [takerId, answerChoiceData.questionChoiceId],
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
}
