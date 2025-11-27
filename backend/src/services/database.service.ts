import type {
  Choice,
  Question,
  Survey,
} from "../interfaces/survey.interface.ts";
import db from "../config/database.conf.ts";
import type {
  Answer,
  CIFTResults,
  kostickResults,
  results,
  resultsFromDb,
} from "../interfaces/answer.interface";
import type { positionConditions, User } from "../interfaces/user.interface.ts";
import type { PositionRules } from "../interfaces/user.interface.ts";
import { resolve } from "path";

export class databaseService {
  static async getAllUsers(): Promise<User> {
    return new Promise((resolve, reject) => {
      const query = `select * from users`;

      db.query(query, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no users found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getUserById(userId: number): Promise<User> {
    return new Promise((resolve, reject) => {
      const query = `select * from users where id = ?`;

      db.query(query, userId, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no users found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getUsersByPosition(positionId: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from users where positionId = ?`;

      db.query(query, [positionId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no users found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getUsersByClient(clientId: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from users where clientId = ?`;

      db.query(query, [clientId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no users found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getUserByEmail(email: string) {
    return new Promise((resolve, reject) => {
      const query = `select * from users where email = ?`;

      if (!email) {
        throw new Error(`email required`);
      }

      db.query(query, [email], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results) {
          reject(new Error(`results not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async deleteUser(id: number) {
    return new Promise((resolve, reject) => {
      const query = `delete from users where id = ?`;

      if (!id) {
        throw new Error(`Id required`);
      }

      db.query(query, [id], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`user not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async updateUser(userId: number, userData: User) {
    return new Promise((resolve, reject) => {
      const query = `update users set name = ?, email = ?, clientId = ?, positionId = ?, DoB = ?, PoB = ? where id = ?`;

      db.query(
        query,
        [
          userData.name,
          userData.email,
          userData.clientId,
          userData.positionId,
          userData.DoB,
          userData.PoB,
          userId,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`client not found`));
          } else {
            resolve(results);
          }
        },
      );
    });
  }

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

  static async createAnswer(
    takerId: number,
    answerData: Answer,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into answers (takerId, answerText, questionId) values (?, ?, ?)`;
      db.query(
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
      db.query(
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

  static async createResults(
    quizId: number,
    takerId: number,
    resultData: results,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into results (takerId, surveyId, results) values (?, ?, ?)`;

      db.query(
        query,
        [takerId, quizId, JSON.stringify(resultData.answers)],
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

  static async getResults(resultsId: number): Promise<resultsFromDb> {
    return new Promise((resolve, reject) => {
      const query = `select * from results where id=?`;

      db.query(query, [resultsId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`results not found`));
        } else {
          resolve(results[0]);
        }
      });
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

      db.query(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("failed to get results"));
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

      db.query(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("failed to get results"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getNosoalByChoiceQuestionId(
    questionChoiceId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `SELECT q.noSoal FROM questionchoices qc JOIN questions q ON qc.questionId = q.id WHERE qc.id = ?;`;

      db.query(query, [questionChoiceId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`results not found`));
        } else {
          resolve(results[0].noSoal);
        }
      });
    });
  }

  static async createReview(rawResults: resultsFromDb): Promise<number> {
    return new Promise((resolve, reject) => {
      let IQ = 0,
        jumlahBenar = 0,
        scale = 0,
        description = "",
        testDate = new Date().toJSON().slice(0, 10);

      let answerData = rawResults.results;

      if (typeof answerData === "string") {
        try {
          answerData = JSON.parse(answerData);
        } catch (error) {
          reject(new Error("failed to parse answer Data"));
          return;
        }
      }

      const query = `insert into reviews (resultId, testDate, jumlahBenar, description, IQscore, scale) values (?, ?, ?, ?, ?, ?);`;

      const scores: { [key: number]: number } = {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        6: 0,
        7: 0,
        8: 0,
        9: 0,
        10: 0,
        11: 0,
        12: 0,
        13: 0,
        14: 0,
      };

      Promise.all(
        answerData.map(async (answer: Answer) => {
          if (answer.questionChoiceId) {
            const question: any = await this.getQuestionByQuestionChoiceId(
              answer.questionChoiceId,
            );

            const questionSection = question.sectionId;

            const noSoal = await this.getNosoalByChoiceQuestionId(
              answer.questionChoiceId,
            );

            const questionChoice: any = await this.getQuestionChoiceById(
              answer.questionChoiceId,
            );

            const answerStat = questionChoice.status;

            console.log("---- Checking new question ----");
            console.log(`this question is in section : ${questionSection}`);
            console.log(
              `correct is 1, false is 0 : ${answerStat} for question number ${noSoal}`,
            );

            console.log(`Hsdadann ${scores[noSoal]}`);

            if (scores[noSoal] === undefined) {
              throw new Error(`scores[noSoal] is undeifned`);
            }

            if (
              noSoal !== undefined &&
              scores.hasOwnProperty(noSoal) &&
              questionSection === 4
            ) {
              if (answerStat == 1) {
                console.info("add 0.5 to the local one !!!!!");

                scores[noSoal] += 0.5;
              }

              if (scores[noSoal] === 1) {
                jumlahBenar++;
                console.log(`you guessed both of the right holy shit!!!`);
                scores[noSoal] = 0;
              }
            } else if (questionSection !== 4 && answerStat == 1) {
              jumlahBenar++;
            }

            console.log(`total score right now is ${jumlahBenar}`);
          }
        }),
      )
        .then(() => {
          if (jumlahBenar >= 32) {
            scale = 7;
            description = "Jauh diatas rata-rata";
          } else if (jumlahBenar >= 29) {
            scale = 6;
            description = "Diatas rata-rata";
          } else if (jumlahBenar >= 26) {
            scale = 5;
            description = "Rata-rata atas";
          } else if (jumlahBenar >= 19) {
            scale = 4;
            description = "Rata-rata";
          } else if (jumlahBenar >= 16) {
            scale = 3;
            description = "Rata-rata bawah";
          } else if (jumlahBenar >= 12) {
            scale = 2;
            description = "Dibawah rata-rata";
          } else {
            scale = 1;
            description = "Jauh dibawah rata-rata";
          }

          switch (jumlahBenar) {
            case 50:
              IQ = 183;
              break;
            case 49:
              IQ = 183;
              break;
            case 48:
              IQ = 179;
              break;
            case 47:
              IQ = 176;
              break;
            case 46:
              IQ = 173;
              break;
            case 45:
              IQ = 169;
              break;
            case 44:
              IQ = 167;
              break;
            case 43:
              IQ = 165;
              break;
            case 42:
              IQ = 161;
              break;
            case 41:
              IQ = 157;
              break;
            case 40:
              IQ = 155;
              break;
            case 39:
              IQ = 152;
              break;
            case 38:
              IQ = 149;
              break;
            case 37:
              IQ = 145;
              break;
            case 36:
              IQ = 142;
              break;
            case 35:
              IQ = 140;
              break;
            case 34:
              IQ = 137;
              break;
            case 33:
              IQ = 133;
              break;
            case 32:
              IQ = 131;
              break;
            case 31:
              IQ = 128;
              break;
            case 30:
              IQ = 124;
              break;
            case 29:
              IQ = 121;
              break;
            case 28:
              IQ = 119;
              break;
            case 27:
              IQ = 116;
              break;
            case 26:
              IQ = 113;
              break;
            case 25:
              IQ = 109;
              break;
            case 24:
              IQ = 106;
              break;
            case 23:
              IQ = 103;
              break;
            case 22:
              IQ = 100;
              break;
            case 21:
              IQ = 96;
              break;
            case 20:
              IQ = 94;
              break;
            case 19:
              IQ = 91;
              break;
            case 18:
              IQ = 88;
              break;
            case 17:
              IQ = 85;
              break;
            case 16:
              IQ = 81;
              break;
            case 15:
              IQ = 78;
              break;
            case 14:
              IQ = 75;
              break;
            case 13:
              IQ = 72;
              break;
            case 12:
              IQ = 70;
              break;
            case 11:
              IQ = 67;
              break;
            case 10:
              IQ = 63;
              break;
            case 9:
              IQ = 60;
              break;
            case 8:
              IQ = 57;
              break;
            case 7:
              IQ = 55;
              break;
            case 6:
              IQ = 52;
              break;
            case 5:
              IQ = 48;
              break;
            case 4:
              IQ = 47;
              break;
            case 3:
              IQ = 45;
              break;
            case 2:
              IQ = 43;
              break;
            case 1:
              IQ = 40;
              break;
            default:
              IQ = 0;
              break;
          }

          db.query(
            query,
            [rawResults.id, testDate, jumlahBenar, description, IQ, scale],
            (err: any, results: any) => {
              if (err) {
                reject(err);
              } else {
                resolve(results);
              }
            },
          );
        })
        .catch(reject);
    });
  }

  static async createKostickResults(
    rawResults: resultsFromDb,
    userId: number,
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      let G = 0,
        L = 0,
        I = 0,
        T = 0,
        V = 0,
        S = 0,
        R = 0,
        D = 0,
        C = 0,
        E = 0,
        N = 0,
        A = 0,
        P = 0,
        X = 0,
        B = 0,
        O = 0,
        Z = 0,
        K = 0,
        F = 0,
        W = 0;

      let answerData = rawResults.results;

      if (typeof answerData === "string") {
        try {
          answerData = JSON.parse(answerData);
        } catch (error) {
          reject(new Error("failed to parse answer Data"));
          return;
        }
      }

      if (!userId || isNaN(userId)) {
        reject(new Error("user id not found"));
      }

      if (!Array.isArray(answerData)) {
        reject(new Error("Results data is not an array"));
        return;
      }

      const query = `insert into kostickresults(userId, G, L, I, T, V, S, R, D, C, E, N, A, P, X, B, O, Z, K, F, W) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`;

      Promise.all(
        answerData.map(async (answer: Answer) => {
          if (answer.questionChoiceId) {
            // ini dua-duanya make await karnea functionnya make async
            // kalo kagak make await nanti undefined
            const noSoal = await this.getNosoalByChoiceQuestionId(
              answer.questionChoiceId,
            );

            const questionChoice: any = await this.getQuestionChoiceById(
              answer.questionChoiceId,
            );

            const answerStat = questionChoice.status;

            switch (noSoal) {
              case 1:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 2:
                if (answerStat == 1) {
                  A++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 3:
                if (answerStat == 1) {
                  P++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 4:
                if (answerStat == 1) {
                  X++;
                } else if (answerStat == 0) {
                  P++;
                }
                break;

              case 5:
                if (answerStat == 1) {
                  B++;
                } else if (answerStat == 0) {
                  X++;
                }
                break;

              case 6:
                if (answerStat == 1) {
                  O++;
                } else if (answerStat == 0) {
                  B++;
                }
                break;

              case 7:
                if (answerStat == 1) {
                  Z++;
                } else if (answerStat == 0) {
                  O++;
                }
                break;

              case 8:
                if (answerStat == 1) {
                  K++;
                } else if (answerStat == 0) {
                  Z++;
                }
                break;

              case 9:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  K++;
                }
                break;

              case 10:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  F++;
                }
                break;

              case 11:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 12:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 13:
                if (answerStat == 1) {
                  P++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 14:
                if (answerStat == 1) {
                  X++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 15:
                if (answerStat == 1) {
                  B++;
                } else if (answerStat == 0) {
                  P++;
                }
                break;

              case 16:
                if (answerStat == 1) {
                  O++;
                } else if (answerStat == 0) {
                  X++;
                }
                break;

              case 17:
                if (answerStat == 1) {
                  Z++;
                } else if (answerStat == 0) {
                  B++;
                }
                break;

              case 18:
                if (answerStat == 1) {
                  K++;
                } else if (answerStat == 0) {
                  O++;
                }
                break;

              case 19:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  Z++;
                }
                break;

              case 20:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  K++;
                }
                break;

              case 21:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  D++;
                }
                break;

              case 22:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 23:
                if (answerStat == 1) {
                  I++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 24:
                if (answerStat == 1) {
                  X++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 25:
                if (answerStat == 1) {
                  B++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 26:
                if (answerStat == 1) {
                  O++;
                } else if (answerStat == 0) {
                  P++;
                }
                break;

              case 27:
                if (answerStat == 1) {
                  Z++;
                } else if (answerStat == 0) {
                  X++;
                }
                break;

              case 28:
                if (answerStat == 1) {
                  K++;
                } else if (answerStat == 0) {
                  B++;
                }
                break;

              case 29:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  O++;
                }
                break;

              case 30:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  Z++;
                }
                break;

              case 31:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  R++;
                }
                break;

              case 32:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  D++;
                }
                break;

              case 33:
                if (answerStat == 1) {
                  I++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 34:
                if (answerStat == 1) {
                  T++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 35:
                if (answerStat == 1) {
                  B++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 36:
                if (answerStat == 1) {
                  O++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 37:
                if (answerStat == 1) {
                  Z++;
                } else if (answerStat == 0) {
                  P++;
                }
                break;

              case 38:
                if (answerStat == 1) {
                  K++;
                } else if (answerStat == 0) {
                  X++;
                }
                break;

              case 39:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  B++;
                }
                break;

              case 40:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  O++;
                }
                break;

              case 41:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  S++;
                }
                break;

              case 42:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  R++;
                }
                break;

              case 43:
                if (answerStat == 1) {
                  I++;
                } else if (answerStat == 0) {
                  D++;
                }
                break;

              case 44:
                if (answerStat == 1) {
                  T++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 45:
                if (answerStat == 1) {
                  V++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 46:
                if (answerStat == 1) {
                  O++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 47:
                if (answerStat == 1) {
                  Z++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 48:
                if (answerStat == 1) {
                  K++;
                } else if (answerStat == 0) {
                  P++;
                }
                break;

              case 49:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  X++;
                }
                break;

              case 50:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  B++;
                }
                break;

              case 51:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  V++;
                }
                break;

              case 52:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  S++;
                }
                break;

              case 53:
                if (answerStat == 1) {
                  I++;
                } else if (answerStat == 0) {
                  R++;
                }
                break;

              case 54:
                if (answerStat == 1) {
                  T++;
                } else if (answerStat == 0) {
                  D++;
                }
                break;

              case 55:
                if (answerStat == 1) {
                  V++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 56:
                if (answerStat == 1) {
                  S++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 57:
                if (answerStat == 1) {
                  Z++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 58:
                if (answerStat == 1) {
                  K++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 59:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  P++;
                }
                break;

              case 60:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  X++;
                }
                break;

              case 61:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  T++;
                }
                break;

              case 62:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  V++;
                }
                break;

              case 63:
                if (answerStat == 1) {
                  I++;
                } else if (answerStat == 0) {
                  S++;
                }
                break;

              case 64:
                if (answerStat == 1) {
                  T++;
                } else if (answerStat == 0) {
                  R++;
                }
                break;

              case 65:
                if (answerStat == 1) {
                  V++;
                } else if (answerStat == 0) {
                  D++;
                }
                break;

              case 66:
                if (answerStat == 1) {
                  S++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 67:
                if (answerStat == 1) {
                  R++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 68:
                if (answerStat == 1) {
                  K++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 69:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 70:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  P++;
                }
                break;

              case 71:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  I++;
                }
                break;

              case 72:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  T++;
                }
                break;

              case 73:
                if (answerStat == 1) {
                  I++;
                } else if (answerStat == 0) {
                  V++;
                }
                break;

              case 74:
                if (answerStat == 1) {
                  T++;
                } else if (answerStat == 0) {
                  S++;
                }
                break;

              case 75:
                if (answerStat == 1) {
                  V++;
                } else if (answerStat == 0) {
                  R++;
                }
                break;

              case 76:
                if (answerStat == 1) {
                  S++;
                } else if (answerStat == 0) {
                  D++;
                }
                break;

              case 77:
                if (answerStat == 1) {
                  R++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 78:
                if (answerStat == 1) {
                  D++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 79:
                if (answerStat == 1) {
                  F++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;

              case 80:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  A++;
                }
                break;

              case 81:
                if (answerStat == 1) {
                  G++;
                } else if (answerStat == 0) {
                  L++;
                }
                break;

              case 82:
                if (answerStat == 1) {
                  L++;
                } else if (answerStat == 0) {
                  I++;
                }
                break;

              case 83:
                if (answerStat == 1) {
                  I++;
                } else if (answerStat == 0) {
                  T++;
                }
                break;

              case 84:
                if (answerStat == 1) {
                  T++;
                } else if (answerStat == 0) {
                  V++;
                }
                break;

              case 85:
                if (answerStat == 1) {
                  V++;
                } else if (answerStat == 0) {
                  S++;
                }
                break;

              case 86:
                if (answerStat == 1) {
                  S++;
                } else if (answerStat == 0) {
                  R++;
                }
                break;

              case 87:
                if (answerStat == 1) {
                  R++;
                } else if (answerStat == 0) {
                  D++;
                }
                break;

              case 88:
                if (answerStat == 1) {
                  D++;
                } else if (answerStat == 0) {
                  C++;
                }
                break;

              case 89:
                if (answerStat == 1) {
                  C++;
                } else if (answerStat == 0) {
                  E++;
                }
                break;

              case 90:
                if (answerStat == 1) {
                  W++;
                } else if (answerStat == 0) {
                  N++;
                }
                break;
              default:
                break;
            }
          }
        }),
      )
        .then(() => {
          db.query(
            query,
            [
              userId,
              G,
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
              W,
            ],
            (err: any, results: any) => {
              if (err) {
                reject(err);
              } else {
                resolve(results);
              }
            },
          );
        })
        .catch(reject);
    });
  }

  static async getKostickResultsById(
    kostickResultId: number,
  ): Promise<kostickResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from kostickresults where id=?`;

      db.query(query, [kostickResultId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("failed to get results"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getAllKostickResults(): Promise<kostickResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from kostickresults`;

      db.query(query, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getKostickByUserId(userId: number): Promise<kostickResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from kostickresults where userId = ?`;

      db.query(query, userId, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results belonging to user found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getAllCIFTResults(): Promise<CIFTResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from reviews`;

      db.query(query, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getCIFTById(id: number): Promise<CIFTResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from reviews where id=?`;

      db.query(query, [id], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getCIFTByUserId(userId: number) {
    return new Promise((resolve, reject) => {
      const query = `select cr.* from  results re join reviews cr on re.id = cr.resultId where re.takerId = ?`;

      db.query(query, [userId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getAllUserScores() {
    return new Promise((resolve, reject) => {
      const query = `select users.*, kostickresults.*, reviews.* from users join kostickresults on users.id = kostickresults.userId join results on results.id = users.id join reviews on reviews.resultId = results.id `;

      db.query(query, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getUserScores(userId: number) {
    return new Promise((resolve, reject) => {
      const query = `select users.*, kostickresults.*, reviews.* from users join kostickresults on users.id = kostickresults.userId join results on results.id = users.id join reviews on reviews.resultId = results.id where users.id = ?;`;

      db.query(query, [userId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async userRegister(
    name: string,
    password: string,
    gender: string,
    DoB: any,
    pendidikan: string,
    email: string,
  ) {
    return new Promise((resolve, reject) => {
      const query = `update users set name = ?, password = ?, jenisKelamin = ?, DoB= ?, education=? where email = ?`;

      db.query(
        query,
        [name, password, gender, DoB, pendidikan, email],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`client not found`));
          } else {
            resolve(results);
          }
        },
      );
    });
  }

  static async haveYouEverPlayedThe(userId: number) {
    return new Promise((resolve, reject) => {
      const query = `select users.*, kostickresults.*, reviews.* from users left join kostickresults on users.id = kostickresults.userId left join results on results.id = users.id left join reviews on reviews.resultId = results.id where users.id = ?;`;

      db.query(query, [userId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no results found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async hitGameAmongUs() {
    return new Promise((resolve, reject) => {
      const query = `select users.*, kostickresults.*, reviews.* from users left join kostickresults on users.id = kostickresults.userId left join results on results.id = users.id left join reviews on reviews.resultId = results.id where users.id;`;

      db.query(query, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async createPosition(positionData: PositionRules) {
    return new Promise((resolve, reject) => {
      const query = `insert into positionrules(positionName ,
  KUStandard,
      DTStandard,
  GStandard ,
  LStandard ,
  IStandard ,
  TStandard ,
  VStandard , 
  SStandard ,
  RStandard , 
  DStandard ,
  CStandard , 
  EStandard ,
  NStandard , 
  AStandard , 
  PStandard , 
  XStandard , 
  BStandard , 
  OStandard , 
  ZStandard , 
  KStandard , 
  FStandard , 
  WStandard 
) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;

      db.query(
        query,
        [
          positionData.position,
          positionData.KU,
          positionData.DT,
          positionData.GS,
          positionData.LS,
          positionData.IS,
          positionData.TS,
          positionData.VS,
          positionData.SS,
          positionData.RS,
          positionData.DS,
          positionData.CS,
          positionData.ES,
          positionData.NS,
          positionData.AS,
          positionData.PS,
          positionData.XS,
          positionData.BS,
          positionData.OS,
          positionData.ZS,
          positionData.KS,
          positionData.FS,
          positionData.WS,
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

  static async getPosition() {
    return new Promise((resolve, reject) => {
      const query = `select * from positionrules`;

      db.query(query, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`results not found`));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getPositionById(pId: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from positionrules where id=?`;

      db.query(query, [pId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`results not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async updatePosition(positionId: number, positionData: PositionRules) {
    return new Promise((resolve, reject) => {
      const query = `update positionrules set positionName = ?, KUStandard = ?, DTStandard = ? ,GStandard  = ?, LStandard = ?, IStandard = ?, TStandard = ?, VStandard = ?, SStandard = ?, RStandard = ?, DStandard = ?, CStandard = ?, EStandard = ?, NStandard = ?, AStandard = ?, PStandard = ?, XStandard = ?, BStandard = ?, OStandard = ?, ZStandard = ?, KStandard = ?, FStandard = ?, WStandard = ? where id = ?`;

      db.query(
        query,
        [
          positionData.position,
          positionData.KU,
          positionData.DT,
          positionData.GS,
          positionData.LS,
          positionData.IS,
          positionData.TS,
          positionData.VS,
          positionData.SS,
          positionData.RS,
          positionData.DS,
          positionData.CS,
          positionData.ES,
          positionData.NS,
          positionData.AS,
          positionData.PS,
          positionData.XS,
          positionData.BS,
          positionData.OS,
          positionData.ZS,
          positionData.KS,
          positionData.FS,
          positionData.WS,
          positionId,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`client not found`));
          } else {
            resolve(results);
          }
        },
      );
    });
  }

  static async deletePosition(positionId: number) {
    return new Promise((resolve, reject) => {
      const query = `delete from positionrules where id = ?`;

      db.query(query, [positionId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results) {
          reject(new Error(`position not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async createConditions(
    positionId: any,
    conditions: positionConditions,
  ) {
    return new Promise((resolve, reject) => {
      const query = `insert into positionconditions(positionId, DS1, DS2, DI1, DI2, TD1, TD2) values (?, ?, ?, ?, ?, ?, ?)`;

      db.query(
        query,
        [
          positionId,
          conditions.DS1,
          conditions.DS2,
          conditions.DI1,
          conditions.DI2,
          conditions.TD1,
          conditions.TD2,
        ],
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

  static async deletePositionCond(id: number) {
    return new Promise((resolve, reject) => {
      const query = `delete from positionconditions where positionId = ?`;

      db.query(query, [id], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`results not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async updatePositionCond(id: number, conditions: positionConditions) {
    return new Promise((resolve, reject) => {
      const query = `update positionconditions set DS1 = ?, DS2 = ?, DI1 = ?, DI2 = ?, TD1 = ? , TD2= ? where positionId = ?`;

      db.query(
        query,
        [
          conditions.DS1,
          conditions.DS2,
          conditions.DI1,
          conditions.DI2,
          conditions.TD1,
          conditions.TD2,
          id,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`position conditions not found`));
          } else {
            resolve(results[0]);
          }
        },
      );
    });
  }

  static async getPositionConditionsById(id: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from positionconditions where positionId = ?`;

      db.query(query, [id], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`results not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async createClient(clientName: string) {
    return new Promise((resolve, reject) => {
      const query = `insert into clientpersada(clientName) values (?)`;

      db.query(query, [clientName], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async updateClient(clientId: number, clientData: any) {
    return new Promise((resolve, reject) => {
      const query = `update clientpersada set clientName = ? where id = ?`;

      db.query(
        query,
        [clientData.clientName, clientId],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`client not found`));
          } else {
            resolve(results);
          }
        },
      );
    });
  }

  static async getAllClients() {
    return new Promise((resolve, reject) => {
      const query = `select * from clientpersada`;

      db.query(query, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getClientById(clientId: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from clientpersada where id = ?`;

      db.query(query, [clientId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async deleteClient(clientId: number) {
    return new Promise((resolve, reject) => {
      const query = `delete from clientpersada where id = ?`;

      if (!clientId) {
        throw new Error(`Id required`);
      }

      db.query(query, [clientId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results) {
          reject(new Error(`couldnt delete user`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }
}
