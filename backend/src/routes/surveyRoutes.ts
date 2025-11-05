import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";

const surveyRouter = Router();

surveyRouter.post("/create-survey", surveyController.createSurvey);
surveyRouter.get("/get-survey/:surveyId", surveyController.getSurvey);

surveyRouter.get("/amongass/:userId?");

surveyRouter.get(
  "/get-user-scores/:userId?",
  surveyController.getUserTestScores,
);

// gets a section based on the id
surveyRouter.get(
  "/get-survey-section/:sectionId",
  surveyController.getSurveySection,
);

export default surveyRouter;
