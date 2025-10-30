import { databaseService } from "../services/database.service";

export class userController {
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
}
