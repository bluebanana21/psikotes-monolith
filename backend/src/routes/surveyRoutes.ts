import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";
import { multipleImageUpload } from "../middleware/upload.middleware.ts";

const surveyRouter = Router();

surveyRouter.post("/create-survey", surveyController.createSurvey);
surveyRouter.get("/get-survey/:surveyId", surveyController.getSurvey);

// this one is broken
surveyRouter.get(
  "/get-survey-section/:sectionId",
  surveyController.getSurveySection,
);

export default surveyRouter;
