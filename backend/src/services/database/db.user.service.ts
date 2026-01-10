import { legacyQuery } from "../../config/database.conf";
import type { User } from "../../interfaces/user.interface";

export class dbUserService{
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
}