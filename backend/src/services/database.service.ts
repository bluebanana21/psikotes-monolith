import type {
  Choice,
  Question,
  Survey,
} from "../interfaces/survey.interface.ts";
import { legacyQuery, queryPromise } from "../config/database.conf.ts";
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
import { rejects } from "assert";

export class databaseService {
  //#####################
  //## USER OPERATIONS ##
  //#####################

  static async getAllUsers(): Promise<User> {
    return new Promise((resolve, reject) => {
      const query = `select id, name, email, jenisKelamin, education, clientId, positionId, DoB, PoB, role, status from users`;

      legacyQuery(query, "", (err: any, results: any) => {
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
      const query = `select id, name, email, jenisKelamin, education, clientId, positionId, DoB, PoB, role, status from users where id = ?`;

      legacyQuery(query, userId, (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no users found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getUsersByPosition(positionId: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from users where positionId = ?`;

      legacyQuery(query, [positionId], (err: any, results: any) => {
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

      legacyQuery(query, [clientId], (err: any, results: any) => {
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

      legacyQuery(query, [email], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results) {
          reject(new Error(`No users found`));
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

      legacyQuery(query, [id], (err: any, results: any) => {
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

  static async updateUser(
    userId: number,
    email: string,
    clientId: string,
    positionId: string
  ) {
    return new Promise((resolve, reject) => {
      const query = `update users set email = ?, clientId = ?, positionId = ?, status = ? where id = ?`;

      legacyQuery(
        query,
        [email, clientId, positionId, "unverified", userId],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error("user not found"));
          } else {
            resolve(results);
          }
        }
      );
    });
  }

  static async userRegister(
    name: string,
    password: string,
    gender: string,
    DoB: any,
    pendidikan: string,
    email: string,
    role: string
  ) {
    return new Promise((resolve, reject) => {
      const query = `update users set name = ?, password = ?, jenisKelamin = ?, DoB= ?, education=? where email = ? and role = ?`;

      legacyQuery(
        query,
        [name, password, gender, DoB, pendidikan, email, role],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`client not found`));
          } else {
            resolve(results);
          }
        }
      );
    });
  }

  //#######################
  //## SURVEY OPERATIONS ##
  //#######################

  static async createSurvey(
    surveyData: Omit<Survey, "sections">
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
        }
      );
    });
  }

  //########################
  //## SECTION OPERATIONS ##
  //########################

  static async createSection(
    surveyId: number,
    time: number,
    stage: string
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into sections (surveyId, time, stage) values (?, ?, ?)`;

      if (!surveyId) {
        throw new Error(`All section fields are required`);
      }

      legacyQuery(query, [surveyId, time, stage], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results.insertId);
        }
      });
    });
  }

  //#########################
  //## QUESTION OPERATIONS ##
  //#########################

  static async createQuestions(
    questionData: Question,
    sectionId: number,
    noSoal: number,
    noSoalOverall: number
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into questions (noSoal, noSoalOverall, questionText, questionType, sectionId, imagePath, questionInstructions) values (?, ?, ?,?,?,?, ?)`;

      legacyQuery(
        query,
        [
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
            resolve(results.insertId);
          }
        }
      );
    });
  }

  static async getQuestionByNumber(noSoal: number): Promise<Question> {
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
    questionChoiceId: number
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
    questionChoiceId: number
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
    questionChoiceId: number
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
    questionChoiceId: number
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
    return results;
  }

  //#######################
  //## CHOICE OPERATIONS ##
  //#######################

  static async createChoice(
    choiceData: Choice,
    questionId: number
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
        }
      );
    });
  }

  //#######################
  //## ANSWER OPERATIONS ##
  //#######################

  static async createAnswer(
    takerId: number,
    answerData: Answer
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
        }
      );
    });
  }

  static async createAnswerChoices(
    answerChoiceData: Answer,
    questionChoiceId: number,
    takerId: number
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
        }
      );
    });
  }

  //########################
  //## RESULTS OPERATIONS ##
  //########################

  static async createResults(
    quizId: number,
    time: number,
    takerId: number,
    resultData: results
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      const query = `insert into results (takerId, timeToFinish, surveyId, results) values (?, ?, ?, ?)`;

      legacyQuery(
        query,
        [takerId, time, quizId, JSON.stringify(resultData.answers)],
        (err: any, result: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(result.insertId);
          }
        }
      );
    });
  }

  static async getResults(resultsId: number): Promise<resultsFromDb> {
    return new Promise((resolve, reject) => {
      const query = `select * from results where id = ?`;

      legacyQuery(query, [resultsId], (err: any, results: any) => {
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

  static async getFinishedCIFTCount() {
    return new Promise((resolve, reject) => {
      const query = `select COUNT(*) from reviews;`;

      legacyQuery(query, "", (err: any, result: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(result[0]);
        }
      });
    });
  }

  static async getFinishedKostickCount() {
    return new Promise((resolve, reject) => {
      const query = `select COUNT(*) from kostickresults;`;

      legacyQuery(query, "", (err: any, result: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(result[0]);
        }
      });
    });
  }

  static async getKostickResultsById(
    kostickResultId: number
  ): Promise<kostickResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from kostickresults where id=?`;

      legacyQuery(query, [kostickResultId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("failed to get kostick results"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getAllKostickResults(): Promise<kostickResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from kostickresults`;

      legacyQuery(query, "", (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no kostick results found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getKostickByUserId(userId: number): Promise<kostickResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from kostickresults where userId = ?`;

      legacyQuery(query, userId, (err: any, results: any) => {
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

      legacyQuery(query, "", (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no reviews found"));
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getCIFTById(id: number): Promise<CIFTResults> {
    return new Promise((resolve, reject) => {
      const query = `select * from reviews where id=?`;

      legacyQuery(query, [id], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no reviews found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getCIFTByUserId(userId: number) {
    return new Promise((resolve, reject) => {
      const query = `select cr.* from  results re join reviews cr on re.id = cr.resultId where re.takerId = ?`;

      legacyQuery(query, [userId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error("no CFIT for user found"));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getAllUserScores() {
    return new Promise((resolve, reject) => {
      const query = `select users.*, kostickresults.*, reviews.* from users join kostickresults on users.id = kostickresults.userId join results on results.takerId = users.id join reviews on reviews.resultId = results.id `;

      legacyQuery(query, "", (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getUserScores(userId: number) {
    return new Promise((resolve, reject) => {
      const query = `
SELECT 
  u.*,
  kr.*,
  r.*
FROM users u

-- newest kostickresults
LEFT JOIN kostickresults kr
  ON kr.id = (
    SELECT k2.id
    FROM kostickresults k2
    WHERE k2.userId = u.id
    ORDER BY k2.id DESC
    LIMIT 1
  )

-- link results
LEFT JOIN results res
  ON res.takerId = u.id

-- first review
LEFT JOIN reviews r
  ON r.id = (
    SELECT r2.id
    FROM reviews r2
    WHERE r2.resultId = res.id
    ORDER BY r2.id ASC
    LIMIT 1
  )

WHERE u.id = ?
LIMIT 1;
`;

      legacyQuery(query, [userId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async submitUserAssessment(
    userId: number,
    time: number,
    assessment: string
  ) {
    return new Promise((resolve, reject) => {
      const query = `UPDATE reviews JOIN results ON reviews.resultId = results.id SET reviews.keterangan = ?, reviews.timeToFinish = ? WHERE results.takerId = ?`;
      legacyQuery(
        query,
        [assessment, time, userId],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(
              new Error("client not found or no matching review/result found")
            );
          } else {
            resolve(results);
          }
        }
      );
    });
  }

  //#########################
  //## POSITION OPERATIONS ##
  //#########################

  static async createPosition(positionData: PositionRules) {
    return new Promise((resolve, reject) => {
      const query = `insert into positionrules(
      positionName ,
      positionRole,
      PositionDesc,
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
    ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

      legacyQuery(
        query,
        [
          positionData.position,
          positionData.role,
          positionData.desc,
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
        }
      );
    });
  }

  static async getPosition() {
    return new Promise((resolve, reject) => {
      const query = `select * from positionrules`;

      legacyQuery(query, "", (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getPositionById(pId: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from positionrules where id=?`;

      legacyQuery(query, [pId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`Position not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async updatePosition(positionId: number, positionData: PositionRules) {
    return new Promise((resolve, reject) => {
      const query = `update positionrules set positionName = ?, positionRole = ?, positionDesc = ?, KUStandard = ?, DTStandard = ? ,GStandard  = ?, LStandard = ?, IStandard = ?, TStandard = ?, VStandard = ?, SStandard = ?, RStandard = ?, DStandard = ?, CStandard = ?, EStandard = ?, NStandard = ?, AStandard = ?, PStandard = ?, XStandard = ?, BStandard = ?, OStandard = ?, ZStandard = ?, KStandard = ?, FStandard = ?, WStandard = ? where id = ?`;

      legacyQuery(
        query,
        [
          positionData.position,
          positionData.role,
          positionData.desc,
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
        }
      );
    });
  }

  static async deletePosition(positionId: number) {
    return new Promise((resolve, reject) => {
      const query = `delete from positionrules where id = ?`;

      legacyQuery(query, [positionId], (err: any, results: any) => {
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
    conditions: positionConditions
  ) {
    return new Promise((resolve, reject) => {
      const query = `insert into positionconditions(positionId, DS1, DS2, DI1, DI2, TD1, TD2) values (?, ?, ?, ?, ?, ?, ?)`;

      legacyQuery(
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
        }
      );
    });
  }

  static async deletePositionCond(id: number) {
    return new Promise((resolve, reject) => {
      const query = `delete from positionconditions where positionId = ?`;

      legacyQuery(query, [id], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`Position conditions not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async updatePositionCond(id: number, conditions: positionConditions) {
    return new Promise((resolve, reject) => {
      const query = `update positionconditions set DS1 = ?, DS2 = ?, DI1 = ?, DI2 = ?, TD1 = ? , TD2= ? where positionId = ?`;

      legacyQuery(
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
        }
      );
    });
  }

  static async getPositionConditionsById(id: number) {
    return new Promise((resolve, reject) => {
      const query = `select * from positionconditions where positionId = ?`;

      legacyQuery(query, [id], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results || results.length === 0) {
          reject(new Error(`position conditions not found`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  //#########################
  //## CLIENT OPERATIONS ##
  //#########################

  static async createClient(clientName: string) {
    return new Promise((resolve, reject) => {
      const query = `insert into clientpersada(clientName) values (?)`;

      legacyQuery(query, [clientName], (err: any, results: any) => {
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

      legacyQuery(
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
        }
      );
    });
  }

  static async getAllClients() {
    return new Promise((resolve, reject) => {
      const query = `select * from clientpersada`;

      legacyQuery(query, "", (err: any, results: any) => {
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

      legacyQuery(query, [clientId], (err: any, results: any) => {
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

      legacyQuery(query, [clientId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else if (!results) {
          reject(new Error(`couldnt delete client`));
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  // #######################
  // ## MODULE OPERATIONS ##
  // #######################

  static async getAllModulInfo() {
    return new Promise((resolve, reject) => {
      const query = `Select * from modulInfo`;

      legacyQuery(query, "", (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getModulInfoById(moduleId: number) {
    return new Promise((resolve, reject) => {
      const query = `Select * from modulInfo where id = ?`;

      legacyQuery(query, [moduleId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async createModuleInfo(
    title: string,
    desc: string,
    tujuanAssessment: string,
    elemOfMeasurement: string,
    measuredCapabilities: string,
    waktuPengerjaan: number,
    jumlahSoal: number,
    quizId: number
  ) {
    return new Promise((resolve, reject) => {
      const query = `insert into modulInfo (
      title, 
      description, 
      tujuanAsessment, 
      elemOfMeasurement, 
      measuredCapabilities, 
      waktuPengerjaan, 
      jumlahSoal, 
      quizId
      ) 
      values (
      ?,
      ?,
      ?,
      ?,
      ?,
      ?,
      ?,
      ?
      )
      `;
      legacyQuery(
        query,
        [
          title,
          desc,
          tujuanAssessment,
          elemOfMeasurement,
          measuredCapabilities,
          waktuPengerjaan,
          jumlahSoal,
          quizId,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(results);
          }
        }
      );
    });
  }

  static async updateModuleInfo(
    title: string,
    desc: string,
    tujuanAssessment: string,
    elemOfMeasurement: string,
    measuredCapabilities: string,
    waktuPengerjaan: number,
    jumlahSoal: number,
    quizId: number,
    id: number
  ) {
    return new Promise((resolve, reject) => {
      const query = `update modulInfo set
      title = ? , 
      description = ? , 
      tujuanAsessment = ? , 
      elemOfMeasurement = ? , 
      measuredCapabilities = ? , 
      waktuPengerjaan = ? , 
      jumlahSoal = ? , 
      quizId = ?
      where id = ?
      `;

      legacyQuery(
        query,
        [
          title,
          desc,
          tujuanAssessment,
          elemOfMeasurement,
          measuredCapabilities,
          waktuPengerjaan,
          jumlahSoal,
          quizId,
          id,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`client not found`));
          } else {
            resolve(results);
          }
        }
      );
    });
  }

  // ###########
  // ## MISC. ##
  // ###########

  static async getKeteranganUsersCount(keterangan: string) {
    return new Promise((resolve, reject) => {
      const query = `select COUNT(*) from reviews where keterangan = ?`;

      legacyQuery(query, [keterangan], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static async getCombinedTtF(userId: number) {
    return new Promise((resolve, reject) => {
      const query = `SELECT COALESCE(SUM(timeToFinish), 0) as combinedTimeToFinish FROM results WHERE surveyId IN (1, 2) AND takerId = ? limit 1;`;

      legacyQuery(query, [userId], (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results[0]);
        }
      });
    });
  }
}
