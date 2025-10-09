import { Router } from "express";
import { kostickController } from "../controllers/kostick.controller.ts";

const kostickRouter = Router();

kostickRouter.post(
  "/kostick-results/:rawResultsId/:rawUserId",
  kostickController.sendKostickForEval,
);

kostickRouter.get(
  "/user-kostick-results/:rawKostickId",
  kostickController.getKostickResults,
);

export default kostickRouter;
