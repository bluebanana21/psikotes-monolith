import { databaseService } from "../services/database.service";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { broadcastUpdate } from "../server/index";
import { isString } from "util";

export class userController {
  static async getUser(req: any, res: any) {
    const { userId } = req.params;
    try {
      if (userId) {
        const data = await databaseService.getUserById(userId);

        return res.status(200).json({
          success: true,
          message: "got users",
          data: data,
        });
      } else {
        const data = await databaseService.getAllUsers();

        return res.status(200).json({
          success: true,
          message: "got users",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error occured: ${error}`,
      });
    }
  }

  static async getUserByEmail(req: any, res: any) {
    try {
      const email = req.body;
      if (!email) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      const results = await databaseService.getUserByEmail(email);

      return res.status(200).json({
        success: true,
        message: `got user`,
        data: results,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async updateUserAdminSide(req: any, res: any) {
    try {
      const { userId } = req.params;
      const { email, clientId, positionId } = req.body;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      if (!email || !clientId || !positionId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      const response = await databaseService.updateUser(
        userId,
        email,
        clientId,
        positionId,
      );

      // Broadcast user update to all connected clients
      const allUsers = await databaseService.getAllUsers();
      broadcastUpdate("USERS_UPDATED", {
        success: true,
        message: "users updated",
        data: allUsers,
      });

      return res.status(200).json({
        success: true,
        message: `user updatetd successfully`,
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async deleteUser(req: any, res: any) {
    const { userId } = req.params;
    try {
      if (!userId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      await databaseService.deleteUser(userId);

      // Broadcast user deletion to all connected clients
      const allUsers = await databaseService.getAllUsers();
      broadcastUpdate("USERS_UPDATED", {
        success: true,
        message: "user deleted",
        data: allUsers,
      });

      return res.status(204).json({
        success: true,
        message: `successfully deleted user`,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error occured: ${error}`,
      });
    }
  }

  static async userRegister(req: any, res: any) {
    try {
      const { name, password, gender, DoB, pendidikan, email } = req.body;

      if (!name || !password || !gender || !DoB || !pendidikan || !email) {
        return res.status(400).json({
          success: false,
          message: `All fields are required`,
        });
      }

      const userData: any = await databaseService.getUserByEmail(email);

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const response: any = await databaseService.userRegister(
        name,
        hashedPassword,
        gender,
        DoB,
        pendidikan,
        email,
      );

      const token = jwt.sign(
        {
          userId: userData.id,
          email: email,
          role: userData.role,
        },
        process.env.JWT_SECRET || "ourSecretKey",
        { expiresIn: "24h" },
      );

      // Broadcast new user registration to all connected clients
      const allUsers = await databaseService.getAllUsers();
      broadcastUpdate("USERS_UPDATED", {
        success: true,
        message: "new user registered",
        data: allUsers,
      });

      return res.status(200).json({
        success: true,
        message: `user successfully update`,
        token: token,
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error: ${error}`,
      });
    }
  }

  static async getPosition(req: any, res: any) {
    const { pId } = req.params;
    try {
      if (pId) {
        if (isNaN(pId)) {
          return res.status(400).json({
            success: false,
            message: `bad request`,
          });
        }

        const results = await databaseService.getPositionById(pId);

        return res.status(200).json({
          success: true,
          message: "fetched a position",
          data: results,
        });
      } else {
        const results = await databaseService.getPosition();

        return res.status(200).json({
          success: true,
          message: "fetched all positions",
          data: results,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async getPositionWConditions(req: any, res: any) {
    const { positionId } = req.params;
    try {
      if (!positionId || isNaN(positionId)) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      const position: any = await databaseService.getPositionById(positionId);
      const conditions: any =
        await databaseService.getPositionConditionsById(positionId);

      const fullData = { ...position, ...conditions };

      return res.status(200).json({
        success: true,
        message: `successfully fetched data`,
        data: fullData,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async deletePosition(req: any, res: any) {
    const { positionId } = req.params;
    try {
      if (!positionId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      await databaseService.deletePositionCond(positionId);
      await databaseService.deletePosition(positionId);

      // Broadcast position deletion
      const allPositions = await databaseService.getPosition();
      broadcastUpdate("POSITIONS_UPDATED", {
        success: true,
        message: "position deleted",
        data: allPositions,
      });

      return res.status(204).json({
        success: true,
        message: `successfully deleted position`,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async updatePosition(req: any, res: any) {
    const { positionId } = req.params;
    try {
      if (!positionId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }
      const positionData = req.body;
      console.log(positionData);

      const requiredFields = [
        "position",
        "KU",
        "DT",
        "GS",
        "LS",
        "IS",
        "TS",
        "VS",
        "SS",
        "RS",
        "DS",
        "CS",
        "ES",
        "NS",
        "AS",
        "PS",
        "XS",
        "BS",
        "OS",
        "ZS",
        "KS",
        "FS",
        "WS",
        "DS1",
        "DS2",
        "DI1",
        "DI2",
        "TD1",
        "TD2",
      ];

      const isInvalid = requiredFields.some((field) => !positionData[field]);

      if (isInvalid) {
        return res.status(400).json({
          success: false,
          message: "bad request",
        });
      }

      let positionFields: any = {};
      let conditionsFields: any = {};
      let i = 0;

      for (const [key, value] of Object.entries(positionData)) {
        i++;
        if (i < 24) {
          Object.assign(positionFields, { [key]: value });
        } else {
          Object.assign(conditionsFields, { [key]: value });
        }
      }

      console.log(positionFields);
      console.log(conditionsFields);

      const position = await databaseService.updatePosition(
        positionId,
        positionFields,
      );

      console.log(position);
      if (!position) {
        return res.status(400).json({
          success: false,
          message: "bad request",
        });
      }

      const conditions = await databaseService.updatePositionCond(
        positionId,
        conditionsFields,
      );

      // Broadcast position update
      const allPositions = await databaseService.getPosition();
      broadcastUpdate("POSITIONS_UPDATED", {
        success: true,
        message: "position updated",
        data: allPositions,
      });

      return res.status(201).json({
        success: true,
        message: `successfully created position with conditions`,
        position: position,
        conditions: conditions,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `couldnt update position condition`,
      });
    }
  }

  static async createClient(req: any, res: any) {
    try {
      const clientData = req.body;
      if (!clientData) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      const response = await databaseService.createClient(
        clientData.clientName,
      );

      // Broadcast client creation
      const allClients = await databaseService.getAllClients();
      broadcastUpdate("CLIENTS_UPDATED", {
        success: true,
        message: "new client created",
        data: allClients,
      });

      return res.status(201).json({
        success: true,
        message: `client successfully created`,
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async deleteClient(req: any, res: any) {
    try {
      const { clientId } = req.params;
      if (!clientId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      await databaseService.deleteClient(clientId);

      // Broadcast client deletion
      const allClients = await databaseService.getAllClients();
      broadcastUpdate("CLIENTS_UPDATED", {
        success: true,
        message: "client deleted",
        data: allClients,
      });

      return res.status(204).json({
        success: true,
        message: `successfully deleted client`,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async updateClient(req: any, res: any) {
    try {
      const { clientId } = req.params;
      const clientData = req.body;
      if (!clientId || !clientData) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      const response = await databaseService.updateClient(clientId, clientData);

      // Broadcast client update
      const allClients = await databaseService.getAllClients();
      broadcastUpdate("CLIENTS_UPDATED", {
        success: true,
        message: "client updated",
        data: allClients,
      });

      return res.status(200).json({
        success: true,
        message: `updated client`,
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async createPosition(req: any, res: any) {
    try {
      const positionData = req.body;
      console.log(positionData);
      const requiredFields = [
        "GS",
        "LS",
        "IS",
        "TS",
        "VS",
        "SS",
        "RS",
        "DS",
        "CS",
        "ES",
        "NS",
        "AS",
        "PS",
        "XS",
        "BS",
        "OS",
        "ZS",
        "KS",
        "FS",
        "WS",
      ];

      const isInvalid = requiredFields.some(
        (field) => !positionData[field] || isNaN(positionData[field]),
      );

      if (isInvalid || !positionData.position) {
        return res.status(400).json({
          success: false,
          message: "Bad request lol",
        });
      }

      const position = await databaseService.createPosition(positionData);

      // Broadcast position creation
      const allPositions = await databaseService.getPosition();
      broadcastUpdate("POSITIONS_UPDATED", {
        success: true,
        message: "new position created",
        data: allPositions,
      });

      return res.status(201).json({
        success: true,
        message: `position successfully created`,
        data: position,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error: ${error}`,
      });
    }
  }

  static async getPositionCondition(req: any, res: any) {
    try {
      const { id } = req.params;
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: "Bad request",
        });
      }

      const results = await databaseService.getPositionConditionsById(id);

      return res.status(200).json({
        success: true,
        message: "fetched position conditions",
        data: results,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error: ${error}`,
      });
    }
  }

  static async createPositionWConditions(req: any, res: any) {
    try {
      const positionData = req.body;
      console.log(positionData);

      const requiredFields = [
        "position",
        "KU",
        "DT",
        "GS",
        "LS",
        "IS",
        "TS",
        "VS",
        "SS",
        "RS",
        "DS",
        "CS",
        "ES",
        "NS",
        "AS",
        "PS",
        "XS",
        "BS",
        "OS",
        "ZS",
        "KS",
        "FS",
        "WS",
        "DS1",
        "DS2",
        "DI1",
        "DI2",
        "TD1",
        "TD2",
      ];

      const isInvalid = requiredFields.some((field) => !positionData[field]);

      if (isInvalid) {
        return res.status(400).json({
          success: false,
          message: "bad request",
        });
      }

      let positionFields: any = {};
      let conditionsFields: any = {};
      let i = 0;

      for (const [key, value] of Object.entries(positionData)) {
        i++;
        if (i < 24) {
          Object.assign(positionFields, { [key]: value });
        } else {
          Object.assign(conditionsFields, { [key]: value });
        }
      }

      console.log(positionFields);
      console.log(conditionsFields);

      const position: any =
        await databaseService.createPosition(positionFields);

      console.log(position);
      if (!position) {
        return res.status(400).json({
          success: false,
          message: "bad request",
        });
      }

      const conditions = await databaseService.createConditions(
        position,
        conditionsFields,
      );

      // Broadcast position creation
      const allPositions = await databaseService.getPosition();
      broadcastUpdate("POSITIONS_UPDATED", {
        success: true,
        message: "new position with conditions created",
        data: allPositions,
      });

      return res.status(201).json({
        success: true,
        message: `successfully created position with conditions`,
        position: position,
        conditions: conditions,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error: ${error}`,
      });
    }
  }

  static async getClient(req: any, res: any) {
    const { clientId } = req.params;
    try {
      if (!clientId) {
        const response = await databaseService.getAllClients();

        return res.status(200).json({
          success: true,
          message: `successfully fetched data`,
          data: response,
        });
      } else {
        if (isNaN(clientId)) {
          return res.status(400).json({
            success: false,
            message: `bad request`,
          });
        }

        const response = await databaseService.getClientById(clientId);

        return res.status(200).json({
          success: true,
          message: `successfully fetched data`,
          data: response,
        });
      }
    } catch (error) {
      if (isNaN(clientId)) {
        return res.status(500).json({
          success: false,
          message: `Internal server error`,
        });
      }
    }
  }

  static async getCIFTCount(req: any, res: any) {
    try {
      const count = await databaseService.getFinishedCIFTCount();

      return res.status(200).json({
        success: true,
        message: `successfully got count`,
        count: count,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error: ${error}`,
      });
    }
  }

  static async getKostickCount(req: any, res: any) {
    try {
      const count = await databaseService.getFinishedKostickCount();

      return res.status(200).json({
        success: true,
        message: `successfully got count`,
        count: count,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error: ${error}`,
      });
    }
  }

  static async getKeteranganCount(req: any, res: any) {
    const { keterangan } = req.params;
    let DI,
      DS,
      TD = null;
    try {
      if (!keterangan || !isString(keterangan)) {
        return res.status(400).json({
          success: false,
          message: "bad request",
        });
      }

      if (keterangan == "Disarankan") {
        DS = await databaseService.getKeteranganUsersCount(keterangan);
      } else if (keterangan == "Dipertimbangkan") {
        DI = await databaseService.getKeteranganUsersCount(keterangan);
      } else if (keterangan == "Tidak disarankan") {
        TD = await databaseService.getKeteranganUsersCount(keterangan);
      } else {
        return res.status(400).json({
          success: false,
          message: "bad request thing",
        });
      }

      return res.status(200).json({
        success: true,
        message: "got keterangan users count",
        count: DI || DS || TD,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to get count",
      });
    }
  }
}
