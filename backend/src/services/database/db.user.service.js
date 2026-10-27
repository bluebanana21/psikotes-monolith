import { legacyQuery, queryPromise } from "../../config/database.conf";
export class dbUserService {
    //#####################
    //## USER OPERATIONS ##
    //#####################
    static async getAllUsers() {
        return new Promise((resolve, reject) => {
            const query = `select id, name, email, jenisKelamin, education, clientId, positionId, DoB, PoB, role, status from users`;
            legacyQuery(query, "", (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error("no users found"));
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async getUserById(userId) {
        return new Promise((resolve, reject) => {
            const query = `select id, name, email, jenisKelamin, education, clientId, positionId, DoB, PoB, role, status, profileImage, verificationImage, violations from users where id = ?`;
            legacyQuery(query, userId, (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error("no users found"));
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async getUsersByPosition(positionId) {
        return new Promise((resolve, reject) => {
            const query = `select * from users where positionId = ?`;
            legacyQuery(query, [positionId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error("no users found"));
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async getUsersByClient(clientId) {
        return new Promise((resolve, reject) => {
            const query = `select * from users where clientId = ?`;
            legacyQuery(query, [clientId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error("no users found"));
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async getUserByEmail(email) {
        return new Promise((resolve, reject) => {
            const query = `select * from users where email = ?`;
            if (!email) {
                throw new Error(`email required`);
            }
            legacyQuery(query, [email], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results) {
                    reject(new Error(`No users found`));
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async deleteUser(id) {
        return new Promise((resolve, reject) => {
            const query = `delete from users where id = ?`;
            if (!id) {
                throw new Error(`Id required`);
            }
            legacyQuery(query, [id], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.length === 0) {
                    reject(new Error(`user not found`));
                }
                else {
                    resolve(results[0]);
                }
            });
        });
    }
    static async updateUser(userId, name, education, jenisKelamin, PoB, DoB, profileImage) {
        return new Promise((resolve, reject) => {
            const query = `update users set name = ?, education = ?, jenisKelamin = ?, PoB= ?, DoB= ?, profileImage = ? where id = ?`;
            legacyQuery(query, [name, education, jenisKelamin, PoB, DoB, profileImage, userId], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.affectedRows === 0) {
                    reject(new Error("user not found"));
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async userRegister(name, password, gender, DoB, PoB, pendidikan, email, role) {
        return new Promise((resolve, reject) => {
            const query = `update 
      users set name = ?, 
      password = ?, 
      jenisKelamin = ?, 
      DoB= ?, 
      PoB = ?,
      education= ?,
      
      status = 'verified'
      where email = ? and role = ?`;
            // verificationImage on line 158
            legacyQuery(query, [
                name,
                password,
                gender,
                DoB,
                PoB,
                pendidikan,
                // verificationImage,
                email,
                role,
            ], (err, results) => {
                if (err) {
                    reject(err);
                }
                else if (!results || results.affectedRows === 0) {
                    reject(new Error(`user not found`));
                }
                else {
                    resolve(results);
                }
            });
        });
    }
    static async increaseUserViolations(violations, userId) {
        const query = `update users set violations = (violations + ?) where id = ?;`;
        const results = await queryPromise(query, [violations, userId]);
        if (!results || results.affectedRows == 0) {
            throw new Error("Failed to add violations");
        }
        return results;
    }
}
