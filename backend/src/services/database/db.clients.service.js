import { legacyQuery } from "../../config/database.conf";
export class dbClientsService {
    //#########################
    //## CLIENT OPERATIONS ##
    //#########################
    static async createClient(clientName) {
        return new Promise((resolve, reject) => {
            const query = `insert into clientpersada(clientName) values (?)`;
            legacyQuery(query, [clientName], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async updateClient(clientId, clientData) {
        return new Promise((resolve, reject) => {
            const query = `update clientpersada set clientName = ? where id = ?`;
            legacyQuery(query, [clientData.clientName, clientId], (err, results) => {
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
    static async getAllClients() {
        return new Promise((resolve, reject) => {
            const query = `select * from clientpersada`;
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
    static async getClientById(clientId) {
        return new Promise((resolve, reject) => {
            const query = `select * from clientpersada where id = ?`;
            legacyQuery(query, [clientId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async deleteClient(clientId) {
        return new Promise((resolve, reject) => {
            const query = `delete from clientpersada where id = ?`;
            if (!clientId) {
                throw new Error(`Id required`);
            }
            legacyQuery(query, [clientId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results) {
                    reject(new Error(`couldnt delete client`));
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
}
