import { legacyQuery } from "../../config/database.conf.js";
import type {
  PositionRules,
  positionConditions,
} from "../../interfaces/user.interface.js";

export class dbPositionsService {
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
        },
      );
    });
  }

  static async getPosition() {
    return new Promise((resolve, reject) => {
      const query = `select * from positionrules order by id desc`;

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
        },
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
    conditions: positionConditions,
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
        },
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
        },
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

  static async getPositionWithConditions() {
    return new Promise((resolve, reject) => {
      const query =
        "select pr.*, pc.DS1, pc.DS2, pc.DI1, pc.DI2, pc.TD1, pc.TD2 from positionrules pr inner join positionconditions pc on pr.id=pc.positionId order by pr.id desc";

      legacyQuery(query, "", (err: any, results: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static async getPositionWithConditionsById(id: any) {
    return new Promise((resolve, reject) => {
      const query =
        "select pr.*, pc.DS1, pc.DS2, pc.DI1, pc.DI2, pc.TD1, pc.TD2 from positionrules pr inner join positionconditions pc on pr.id=pc.positionId where pr.id = ?";

      legacyQuery(query, id, (err: any, results: any) => {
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
}
