import type { results } from "../interfaces/answer.interface.ts";
import { evalService } from "../services/eval.service.ts";

export class kostickController {
  static async sendKostickForEval(req: any, res: any) {
    try {
      let rawResults!: results;
      try {
        rawResults = req.body;
      } catch (error) {
        res.status(400).json({
          succss: false,
          message: `Invalid data format: ${error}`,
        });
      }

      if (!rawResults.answers) {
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
        });
      } catch (error) {
        console.error(`Kostick eval failed ${error}`);
        return res.status(400).json({
          success: false,
          message: `kostick evaluation failed ${error}`,
        });
      }
    } catch (error) {
      return res.statsi(500).json({
        success: false,
        message: `internal server ${error}`,
      });
    }
  }
}
