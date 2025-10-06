import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";
import { multipleImageUpload } from "../middleware/upload.middleware.ts";

const surveyRouter = Router();

surveyRouter.post(
  "/create-survey",
  multipleImageUpload,

  surveyController.createSurvey,
);
surveyRouter.get("/get-survey/:surveyId", surveyController.getSurvey);

export default surveyRouter;
