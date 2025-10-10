import type { results, resultsFromDb } from "../interfaces/answer.interface.ts";
import { databaseService } from "../services/database.service.ts";
import { evalService } from "../services/eval.service.ts";

export class kostickController {
  static async sendKostickForEval(req: any, res: any) {
    try {
      const { rawResultsId } = req.params;
      let rawResults: resultsFromDb;

      const resultsId = Number(rawResultsId);

      if (!resultsId || isNaN(resultsId)) {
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
        const kostickId = await evalService.evaluateAnswer(rawResults);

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
}
