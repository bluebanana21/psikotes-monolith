import { legacyQuery, queryPromise } from "../../config/database.conf.js";
import type { User } from "../../interfaces/user.interface.js";

export class dbUserService {
  //#####################
  //## USER OPERATIONS ##
  //#####################

  static async getAllUsers(): Promise<User> {
    return new Promise((resolve, reject) => {
      const query = `select id, name, email, jenisKelamin, education, clientId, positionId, DoB, PoB, role, status from users order by id desc`;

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
      const query = `select id, name, email, jenisKelamin, education, clientId, positionId, DoB, PoB, role, status, profileImage, verificationImage, violations from users where id = ?`;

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
    name: string,
    education: string,
    jenisKelamin: string,
    PoB: string,
    DoB: any,
    profileImage: string,
  ) {
    return new Promise((resolve, reject) => {
      const query = `update users set name = ?, education = ?, jenisKelamin = ?, PoB= ?, DoB= ?, profileImage = ? where id = ?`;

      legacyQuery(
        query,
        [name, education, jenisKelamin, PoB, DoB, profileImage, userId],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error("user not found"));
          } else {
            resolve(results);
          }
        },
      );
    });
  }

  static async userRegister(
    name: string,
    password: string,
    gender: string,
    DoB: any,
    PoB: string,
    pendidikan: string,
    email: string,
    role: string,
    // verificationImage: string,
  ) {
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

      legacyQuery(
        query,
        [
          name,
          password,
          gender,
          DoB,
          PoB,
          pendidikan,
          // verificationImage,
          email,
          role,
        ],
        (err: any, results: any) => {
          if (err) {
            reject(err);
          } else if (!results || results.affectedRows === 0) {
            reject(new Error(`user not found`));
          } else {
            resolve(results);
          }
        },
      );
    });
  }

  static async increaseUserViolations(violations: number, userId: number) {
    const query = `update users set violations = (violations + ?) where id = ?;`;

    const results = await queryPromise(query, [violations, userId]);

    if (!results || results.affectedRows == 0) {
      throw new Error("Failed to add violations");
    }

    return results;
  }

  // static async updateProfileImage(userId: number, profileImage: string) {
  //   const query = `update users set profileImage = ? where id = ?`;
  //   const results = await queryPromise(query, [profileImage, userId]);

  //   if (!results || results.length == 0) {
  //     throw new Error("Failed to get data");
  //   }
  //   return results;
  // }
}
