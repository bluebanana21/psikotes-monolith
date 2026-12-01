import { legacyQuery } from "../../config/database.conf.js";

export class dbModulesService {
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
          resolve(results[0]);
        }
      });
    });
  }

  static async createModuleInfo(
    title: string,
    desc: string,
    tujuanAssessment: string,
    elemOfMeasurement: string,
    waktuPengerjaan: number,
    jumlahSoal: number,
    quizId: number,
  ) {
    return new Promise((resolve, reject) => {
      const query = `insert into modulInfo (
          title, 
          description, 
          tujuanAssessment, 
          elemOfMeasurement,  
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
        },
      );
    });
  }

  static async updateModuleInfo(
    title: string,
    desc: string,
    tujuanAssessment: string,
    elemOfMeasurement: string,
    waktuPengerjaan: number,
    measuredCapabilities: string,
    jumlahSoal: number,
    id: number,
  ) {
    return new Promise((resolve, reject) => {
      const query = `update modulInfo set
          title = ? , 
          description = ? , 
          tujuanAssessment = ? , 
          elemOfMeasurement = ? , 
          waktuPengerjaan = ? , 
          measuredCapabilities = ?,
          jumlahSoal = ?
          where id = ?
          `;

      legacyQuery(
        query,
        [
          title,
          desc,
          tujuanAssessment,
          elemOfMeasurement,
          waktuPengerjaan,
          measuredCapabilities,
          jumlahSoal,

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
        },
      );
    });
  }
}
