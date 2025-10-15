import { Router } from "express";
import { kostickController } from "../controllers/kostick.controller.ts";

const kostickRouter = Router();

kostickRouter.get(
  "/user-kostick-results/:rawKostickId?",
  kostickController.getKostickResults,
);

export default kostickRouter;
