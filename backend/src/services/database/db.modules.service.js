import { legacyQuery } from "../../config/database.conf";
export class dbModulesService {
    // #######################
    // ## MODULE OPERATIONS ##
    // #######################
    static async getAllModulInfo() {
        return new Promise((resolve, reject) => {
            const query = `Select * from modulInfo`;
            legacyQuery(query, "", (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async getModulInfoById(moduleId) {
        return new Promise((resolve, reject) => {
            const query = `Select * from modulInfo where id = ?`;
            legacyQuery(query, [moduleId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async createModuleInfo(title, desc, tujuanAssessment, elemOfMeasurement, waktuPengerjaan, jumlahSoal, quizId) {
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
            legacyQuery(query, [
                title,
                desc,
                tujuanAssessment,
                elemOfMeasurement,
                waktuPengerjaan,
                jumlahSoal,
                quizId,
            ], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async updateModuleInfo(title, desc, tujuanAssessment, elemOfMeasurement, waktuPengerjaan, jumlahSoal, id) {
        return new Promise((resolve, reject) => {
            const query = `update modulInfo set
          title = ? , 
          description = ? , 
          tujuanAssessment = ? , 
          elemOfMeasurement = ? , 
          waktuPengerjaan = ? , 
          jumlahSoal = ?
          where id = ?
          `;
            legacyQuery(query, [
                title,
                desc,
                tujuanAssessment,
                elemOfMeasurement,
                waktuPengerjaan,
                jumlahSoal,
                id,
            ], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.affectedRows === 0) {
                    reject(new Error(`client not found`));
                }
                else {
                    resolve(results);
                }
            });
        });
    }
}
