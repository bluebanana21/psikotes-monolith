import { broadcastUpdate } from "../server/index.js";
import { dbPositionsService } from "../services/database/db.positions.service.js";

export class positionController {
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

        const results = await dbPositionsService.getPositionById(pId);

        return res.status(200).json({
          success: true,
          message: "fetched a position",
          data: results,
        });
      } else {
        const results = await dbPositionsService.getPosition();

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
      if (positionId) {
        if (isNaN(positionId)) {
          return res.status(400).json({
            success: false,
            message: "Bad request",
          });
        }
        const position =
          await dbPositionsService.getPositionWithConditionsById(positionId);

        return res.status(200).json({
          success: true,
          message: `successfully fetched data`,
          data: position,
        });
      } else {
        const positions = await dbPositionsService.getPositionWithConditions();

        return res.status(200).json({
          success: true,
          message: `successfully fetched data`,
          data: positions,
        });
      }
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

      await dbPositionsService.deletePositionCond(positionId);
      await dbPositionsService.deletePosition(positionId);

      // Broadcast position deletion
      const allPositions = await dbPositionsService.getPosition();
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
        "role",
        "desc",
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
        if (i < 26) {
          Object.assign(positionFields, { [key]: value });
        } else {
          Object.assign(conditionsFields, { [key]: value });
        }
      }

      console.log(positionFields);
      console.log(conditionsFields);

      const position = await dbPositionsService.updatePosition(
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

      const conditions = await dbPositionsService.updatePositionCond(
        positionId,
        conditionsFields,
      );

      // Broadcast position update
      const allPositions = await dbPositionsService.getPosition();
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

  static async getPositionCondition(req: any, res: any) {
    try {
      const { id } = req.params;
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: "Bad request",
        });
      }

      const results = await dbPositionsService.getPositionConditionsById(id);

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
        "role",
        "desc",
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
        if (i < 26) {
          Object.assign(positionFields, { [key]: value });
        } else {
          Object.assign(conditionsFields, { [key]: value });
        }
      }

      console.log(positionFields);
      console.log(conditionsFields);

      const position: any =
        await dbPositionsService.createPosition(positionFields);

      console.log(position);
      if (!position) {
        return res.status(400).json({
          success: false,
          message: "bad request",
        });
      }

      const conditions = await dbPositionsService.createConditions(
        position,
        conditionsFields,
      );

      // Broadcast position creation
      const allPositions = await dbPositionsService.getPosition();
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
}
