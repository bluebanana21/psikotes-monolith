import { Router } from "express";
import { kostickController } from "../controllers/kostick.controller.js";

const kostickRouter = Router();

// for getting kostick results (all & id)
kostickRouter.get(
  "/kostick-results/:rawKostickId?",
  kostickController.getKostickResults,
);

// for getting kostick results by user id
kostickRouter.get(
  "/kostick-user-results/:userId",
  kostickController.getByUserId,
);

export default kostickRouter;
