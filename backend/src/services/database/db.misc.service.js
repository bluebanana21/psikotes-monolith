import { legacyQuery, queryPromise } from "../../config/database.conf.ts";
export class dbMiscService {
    // ###########
    // ## MISC. ##
    // ###########
    static async getKeteranganUsersCount(keterangan) {
        return new Promise((resolve, reject) => {
            const query = `select COUNT(*) from reviews where keterangan = ?`;
            legacyQuery(query, [keterangan], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async getFinishedCIFTCount() {
        return new Promise((resolve, reject) => {
            const query = `select COUNT(*) from reviews;`;
            legacyQuery(query, "", (err, result) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(result[0]);
                }
            });
        });
    }
    static async getFinishedKostickCount() {
        return new Promise((resolve, reject) => {
            const query = `select COUNT(*) from kostickresults;`;
            legacyQuery(query, "", (err, result) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(result[0]);
                }
            });
        });
    }
    static async getCombinedTtF(userId) {
        return new Promise((resolve, reject) => {
            const query = `SELECT COALESCE(SUM(timeToFinish), 0) as combinedTimeToFinish FROM results WHERE surveyId IN (1, 2) AND takerId = ? limit 1;`;
            legacyQuery(query, [userId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
}
