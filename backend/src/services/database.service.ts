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
import { AnswerService } from "./answer.service.ts";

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
  ): Promise<Choice> {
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

  static async getNosoalByChoiceQuestionId(
    questionChoiceId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `select questions.noSoal from ((questions inner join questionchoices on questions.id = questionchoices.id) inner join answerchoices on questionchoices.id = ?)`;

      db.query(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async createKostickResults(rawResults: results): Promise<number> {
    return new Promise((resolve, reject) => {
      let G,
        L,
        I,
        T,
        V,
        S,
        R,
        D,
        C,
        E,
        N,
        A,
        P,
        X,
        B,
        O,
        Z,
        K,
        F,
        W: number = 0;
      const answerData = rawResults.answers;
      const query = `insert into kostickresults(userId, G, L, I, T, V, S, R, D, C, E, N, A, P, X, B, O, Z, K, F, W) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`;

      Promise.all(
        answerData.map(async (answer: Answer) => {
          if (answer.questionChoiceId) {
            const noSoal = await this.getNosoalByChoiceQuestionId(
              answer.questionChoiceId,
            );

            const questionChoice: any = this.getQuestionChoiceById(
              answer.questionChoiceId,
            );
            const answerStat = questionChoice.status;

            switch (noSoal) {
              case 1:
                if (answerStat == 1 && G) {
                  G++;
                } else if (questionChoice.status == 0 && E) {
                  E++;
                }
                break;

              case 2:
                if (answerStat == 1 && A) {
                  A++;
                } else if (questionChoice.status == 0 && N) {
                  N++;
                }
                break;

              case 3:
                if (answerStat == 1 && P) {
                  P++;
                } else if (questionChoice.status == 0 && A) {
                  A++;
                }
                break;

              case 4:
                if (answerStat == 1 && X) {
                  X++;
                } else if (answerStat == 0 && P) {
                  P++;
                }
                break;

              case 5:
                if (answerStat == 1 && B) {
                  B++;
                } else if (answerStat == 0 && X) {
                  X++;
                }
                break;

              case 6:
                if (answerStat == 1 && O) {
                  O++;
                } else if (answerStat == 0 && B) {
                  B++;
                }
                break;

              case 7:
                if (answerStat == 1 && Z) {
                  Z++;
                } else if (answerStat == 0 && O) {
                  O++;
                }
                break;

              case 8:
                if (answerStat == 1 && K) {
                  K++;
                } else if (answerStat == 0 && Z) {
                  Z++;
                }
                break;

              case 9:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && K) {
                  K++;
                }
                break;

              case 10:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && F) {
                  F++;
                }
                break;

              case 11:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && C) {
                  C++;
                }
                break;

              case 12:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && E) {
                  E++;
                }
                break;

              case 13:
                if (answerStat == 1 && P) {
                  P++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;

              case 14:
                if (answerStat == 1 && X) {
                  X++;
                } else if (answerStat == 0 && A) {
                  A++;
                }
                break;

              case 15:
                if (answerStat == 1 && B) {
                  B++;
                } else if (answerStat == 0 && P) {
                  P++;
                }
                break;

              case 16:
                if (answerStat == 1 && O) {
                  O++;
                } else if (answerStat == 0 && X) {
                  X++;
                }
                break;

              case 17:
                if (answerStat == 1 && Z) {
                  Z++;
                } else if (answerStat == 0 && B) {
                  B++;
                }
                break;

              case 18:
                if (answerStat == 1 && K) {
                  K++;
                } else if (answerStat == 0 && O) {
                  O++;
                }
                break;

              case 19:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && Z) {
                  Z++;
                }
                break;

              case 20:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && K) {
                  K++;
                }
                break;

              case 21:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && D) {
                  D++;
                }
                break;

              case 22:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && C) {
                  C++;
                }
                break;

              case 23:
                if (answerStat == 1 && I) {
                  I++;
                } else if (answerStat && E) {
                  E++;
                }
                break;

              case 24:
                if (answerStat == 1 && X) {
                  X++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;

              case 25:
                if (answerStat == 1 && B) {
                  B++;
                } else if (answerStat == 0 && A) {
                  A++;
                }
                break;

              case 26:
                if (answerStat == 1 && O) {
                  O++;
                } else if (answerStat == 0 && P) {
                  P++;
                }
                break;

              case 27:
                if (answerStat == 1 && Z) {
                  Z++;
                } else if (answerStat == 0 && X) {
                  X++;
                }
                break;

              case 28:
                if (answerStat == 1 && K) {
                  K++;
                } else if (answerStat == 0 && B) {
                  B++;
                }
                break;

              case 29:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && O) {
                  O++;
                }
                break;

              case 30:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && Z) {
                  Z++;
                }
                break;

              case 31:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && R) {
                  R++;
                }
                break;

              case 32:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && D) {
                }
                break;

              case 33:
                if (answerStat == 1 && I) {
                  I++;
                } else if (answerStat && C) {
                  C++;
                }
                break;

              case 34:
                if (answerStat == 1 && T) {
                  T++;
                } else if (answerStat == 0 && E) {
                  E++;
                }
                break;

              case 35:
                if (answerStat == 1 && B) {
                  B++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;

              case 36:
                if (answerStat == 1 && O) {
                  O++;
                } else if (answerStat == 0 && A) {
                  A++;
                }
                break;

              case 37:
                if (answerStat == 1 && Z) {
                  Z++;
                } else if (answerStat == 0 && P) {
                  P++;
                }
                break;

              case 38:
                if (answerStat == 1 && K) {
                  K++;
                } else if (answerStat == 0 && X) {
                  X++;
                }
                break;

              case 39:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && B) {
                  B++;
                }
                break;

              case 40:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && O) {
                  O++;
                }
                break;

              case 41:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && S) {
                  S++;
                }
                break;

              case 42:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && R) {
                  R++;
                }
                break;

              case 43:
                if (answerStat == 1 && I) {
                  I++;
                } else if (answerStat && D) {
                  D++;
                }
                break;

              case 44:
                if (answerStat == 1 && T) {
                  T++;
                } else if (answerStat == 0 && C) {
                  C++;
                }
                break;

              case 45:
                if (answerStat == 1 && V) {
                  V++;
                } else if (answerStat == 0 && E) {
                  E++;
                }
                break;

              case 46:
                if (answerStat == 1 && O) {
                  O++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;

              case 47:
                if (answerStat == 1 && Z) {
                  Z++;
                } else if (answerStat == 0 && A) {
                  A++;
                }
                break;

              case 48:
                if (answerStat == 1 && K) {
                  K++;
                } else if (answerStat == 0 && P) {
                  P++;
                }
                break;

              case 49:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && X) {
                  X++;
                }
                break;

              case 50:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && B) {
                  B++;
                }
                break;

              case 51:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && V) {
                  V++;
                }
                break;

              case 52:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && S) {
                  S++;
                }
                break;

              case 53:
                if (answerStat == 1 && I) {
                  I++;
                } else if (answerStat && R) {
                  R++;
                }
                break;

              case 54:
                if (answerStat == 1 && T) {
                  T++;
                } else if (answerStat == 0 && D) {
                  D++;
                }
                break;

              case 55:
                if (answerStat == 1 && V) {
                  V++;
                } else if (answerStat == 0 && C) {
                  C++;
                }
                break;

              case 56:
                if (answerStat == 1 && S) {
                  S++;
                } else if (answerStat == 0 && E) {
                  E++;
                }
                break;

              case 57:
                if (answerStat == 1 && Z) {
                  Z++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;

              case 58:
                if (answerStat == 1 && K) {
                  K++;
                } else if (answerStat == 0 && A) {
                  A++;
                }
                break;

              case 59:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && P) {
                  P++;
                }
                break;

              case 60:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && X) {
                  X++;
                }
                break;

              case 61:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && T) {
                  T++;
                }
                break;

              case 62:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && V) {
                  V++;
                }
                break;

              case 63:
                if (answerStat == 1 && I) {
                  I++;
                } else if (answerStat && S) {
                  S++;
                }
                break;

              case 64:
                if (answerStat == 1 && T) {
                  T++;
                } else if (answerStat == 0 && R) {
                  R++;
                }
                break;

              case 65:
                if (answerStat == 1 && V) {
                  V++;
                } else if (answerStat == 0 && D) {
                  D++;
                }
                break;

              case 66:
                if (answerStat == 1 && S) {
                  S++;
                } else if (answerStat == 0 && C) {
                  C++;
                }
                break;

              case 67:
                if (answerStat == 1 && R) {
                  R++;
                } else if (answerStat == 0 && E) {
                  E++;
                }
                break;

              case 68:
                if (answerStat == 1 && K) {
                  K++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;

              case 69:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && A) {
                  A++;
                }
                break;

              case 70:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && P) {
                  P++;
                }
                break;

              case 71:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && I) {
                  I++;
                }
                break;

              case 72:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && T) {
                  T++;
                }
                break;

              case 73:
                if (answerStat == 1 && I) {
                  I++;
                } else if (answerStat && V) {
                  V++;
                }
                break;

              case 74:
                if (answerStat == 1 && T) {
                  T++;
                } else if (answerStat == 0 && S) {
                  S++;
                }
                break;

              case 75:
                if (answerStat == 1 && V) {
                  V++;
                } else if (answerStat == 0 && R) {
                  R++;
                }
                break;

              case 76:
                if (answerStat == 1 && S) {
                  S++;
                } else if (answerStat == 0 && D) {
                  D++;
                }
                break;

              case 77:
                if (answerStat == 1 && R) {
                  R++;
                } else if (answerStat == 0 && C) {
                  C++;
                }
                break;

              case 78:
                if (answerStat == 1 && D) {
                  D++;
                } else if (answerStat == 0 && E) {
                  E++;
                }
                break;

              case 79:
                if (answerStat == 1 && F) {
                  F++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;

              case 80:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && A) {
                  A++;
                }
                break;

              case 81:
                if (answerStat == 1 && G) {
                  G++;
                } else if (answerStat == 0 && L) {
                  L++;
                }
                break;

              case 82:
                if (answerStat == 1 && L) {
                  L++;
                } else if (answerStat == 0 && I) {
                  I++;
                }
                break;

              case 83:
                if (answerStat == 1 && I) {
                  I++;
                } else if (answerStat && T) {
                  T++;
                }
                break;

              case 84:
                if (answerStat == 1 && T) {
                  T++;
                } else if (answerStat == 0 && V) {
                  V++;
                }
                break;

              case 85:
                if (answerStat == 1 && V) {
                  V++;
                } else if (answerStat == 0 && S) {
                  S++;
                }
                break;

              case 86:
                if (answerStat == 1 && S) {
                  S++;
                } else if (answerStat == 0 && R) {
                  R++;
                }
                break;

              case 87:
                if (answerStat == 1 && R) {
                  R++;
                } else if (answerStat == 0 && D) {
                  D++;
                }
                break;

              case 88:
                if (answerStat == 1 && D) {
                  D++;
                } else if (answerStat == 0 && C) {
                  C++;
                }
                break;

              case 89:
                if (answerStat == 1 && C) {
                  C++;
                } else if (answerStat == 0 && E) {
                  E++;
                }
                break;

              case 90:
                if (answerStat == 1 && W) {
                  W++;
                } else if (answerStat == 0 && N) {
                  N++;
                }
                break;
              default:
                break;
            }
          }

          db.query(
            query,
            [1, G, L, I, T, V, S, R, D, C, E, N, A, P, X, B, O, Z, K, F, W],
            (err: any, results: any) => {
              if (err) {
                reject(err);
              } else {
                resolve(results);
              }
            },
          );
        }),
      );
    });
  }
}
