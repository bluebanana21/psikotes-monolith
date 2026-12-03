import { legacyQuery, queryPromise } from "../../config/database.conf.js";
import type {
  results,
  resultsFromDb,
  kostickResults,
  CIFTResults,
} from "../../interfaces/answer.interface.js";

export class dbResultsService {
  //########################
  //## RESULTS OPERATIONS ##
  //########################

  static async createResults(
    quizId: number,
    time: number,
    takerId: number,
    resultData: results,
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
        },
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

  static async getKostickResultsById(
    kostickResultId: number,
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
      const query = `select users.*, kostickresults.*, reviews.* from users join kostickresults on users.id = kostickresults.userId join results on results.takerId = users.id join reviews on reviews.resultId = results.id order by results.id desc`;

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
  r.*,
  r.scale as kecerdasanUmum,
  r.scale as dayaTangkap
FROM users u

LEFT JOIN kostickresults kr
  ON kr.id = (
    SELECT k2.id
    FROM kostickresults k2
    WHERE k2.userId = u.id
    ORDER BY k2.id DESC
    LIMIT 1
  )

LEFT JOIN results res
  ON res.takerId = u.id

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
    assessment: string,
  ) {
    return new Promise((resolve, reject) => {
      console.log("meowww");
      const query = `UPDATE reviews JOIN results ON reviews.resultId = results.id SET reviews.keterangan = ?, reviews.timeToFinish = ? WHERE results.takerId = ?`;
      legacyQuery(
        query,
        [assessment, time, userId],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(
              new Error("client not found or no matching review/result found"),
            );
          } else {
            resolve(results);
          }
        },
      );
    });
  }

  static async changeModul1Status(status: number, userId: number) {
    const query = `Update users set modul1Auth = ? where id = ?`;

    const results = await queryPromise(query, [status, userId]);

    if (!results || results.affectedRows == 0) {
      throw new Error("User not found");
    }

    return results;
  }

  static async changeModul2Status(status: number, userId: number) {
    const query = `Update users set modul2Auth = ? where id = ?`;

    const results = await queryPromise(query, [status, userId]);

    if (!results || results.affectedRows == 0) {
      throw new Error("User not found");
    }

    return results;
  }

  static async deletePreviousResults(userId: number, quizId: number) {
    const query = `delete from results where takerId = ? AND surveyId = ?;`;

    const results = await queryPromise(query, [userId, quizId]);

    if (!results) {
      throw new Error("Something went wrong");
    }

    return results;
  }
}
