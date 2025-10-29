import { databaseService } from "../services/database.service.ts";

export class kostickController {
  static async getKostickResults(req: any, res: any) {
    try {
      const { rawKostickId } = req.params;

      if (!rawKostickId) {
        try {
          const kostickResults = await databaseService.getAllKostickResults();

          return res.status(200).json({
            success: true,
            message: `successfully got kostick results`,
            results: kostickResults,
          });
        } catch (error) {
          return res.status(404).json({
            success: false,
            message: `no results found: ${error}`,
          });
        }
      } else {
        try {
          const kostickId = Number(rawKostickId);

          if (isNaN(kostickId)) {
            return res.status(400).json({
              success: false,
              message: `failed to get results`,
            });
          }
          const kostickResults =
            await databaseService.getKostickResultsById(kostickId);

          return res.status(200).json({
            success: true,
            message: `successfully got kostick results`,
            results: [kostickResults],
          });
        } catch (error) {
          return res.status(400).json({
            success: false,
            message: `bad request ${error}`,
          });
        }
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server ${error}`,
      });
    }
  }

  static async getByUserId(req: any, res: any) {
    try {
      const { userId } = req.params;

      if (isNaN(userId)) {
        return res.status(400).json({
          success: false,
          message: `Bad request`,
        });
      }

      const kostickResults = await databaseService.getKostickByUserId(userId);

      return res.status(200).json({
        success: true,
        message: "successfully go data",
        data: [kostickResults],
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: `bad request ${error}`,
      });
    }
  }
}
