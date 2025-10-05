import { Router } from "express";
import { kostickController } from "../controllers/kostick.controller.ts";

const kostickRouter = Router();

kostickRouter.post("/kostick-results", kostickController.sendKostickForEval);

export default kostickRouter;
