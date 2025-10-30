import { databaseService } from "../services/database.service";
import bcrypt from "bcrypt";

export class userController {
  static async getUser(req: any, res: any) {
    const { userId } = req.params;
    try {
      if (userId) {
        const results = await databaseService.getUserById(userId);

        return res.status(200).json({
          success: true,
          message: "got users",
          data: results,
        });
      } else {
        const results = await databaseService.getAllUsers();

        return res.status(200).json({
          success: true,
          message: "got users",
          data: results,
        });
      }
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

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const response = await databaseService.userRegister(
        name,
        hashedPassword,
        gender,
        DoB,
        pendidikan,
        email,
      );

      return res.status(200).json({
        success: true,
        message: `user successfully update`,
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
    try {
      const results = await databaseService.getPosition();

      return res.status(200).json({
        success: true,
        message: "fetched all positions",
        data: results,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Error `,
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
}
