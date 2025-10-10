import { useId } from "react";
import type { results, resultsFromDb } from "../interfaces/answer.interface.ts";
import { databaseService } from "../services/database.service.ts";
import { evalService } from "../services/eval.service.ts";

export class kostickController {
  // !!-- THIS FUNC IS UNUSED NOW --!!
  static async sendKostickForEval(req: any, res: any) {
    try {
      const { rawResultsId, rawUserId } = req.params;
      let rawResults: resultsFromDb;

      const resultsId = Number(rawResultsId);
      const userId = Number(rawUserId);

      if (!resultsId || isNaN(resultsId) || !userId || isNaN(userId)) {
        return res.status(400).json({
          success: false,
          message: `failed to get results`,
        });
      }

      rawResults = await databaseService.getResults(resultsId);

      if (!rawResults.results) {
        return res.status(400).json({
          success: false,
          message: "Failed to send answers",
        });
      }

      try {
        const kostickId = await evalService.evaluateAnswer(rawResults, userId);

        return res.status(201).json({
          success: true,
          messsage: "sorta works. ig",
          data: {
            kostickId: kostickId,
          },
        });
      } catch (error) {
        console.error(`Kostick eval failed ${error}`);
        return res.status(400).json({
          success: false,
          message: `kostick evaluation failed ${error}`,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server ${error}`,
      });
    }
  }

  static async getKostickResults(req: any, res: any) {
    try {
      const { rawKostickId } = req.params;
      const kostickId = Number(rawKostickId);

      if (!kostickId || isNaN(kostickId)) {
        return res.status(400).json({
          success: false,
          message: `failed to get results`,
        });
      }

      try {
        const kostickResults =
          await databaseService.getKostickResults(kostickId);

        return res.status(200).json({
          success: true,
          message: `successfully got kostick results`,
          results: kostickResults,
        });
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: `bad request ${error}`,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server ${error}`,
      });
    }
  }
}
