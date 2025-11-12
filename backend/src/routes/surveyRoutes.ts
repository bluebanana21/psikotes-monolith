import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";

const surveyRouter = Router();

surveyRouter.post("/create-survey", surveyController.createSurvey);

surveyRouter.get("/quiz/:surveyId", surveyController.getSurvey);

surveyRouter.get(
  "/get-user-scores/:userId?",
  surveyController.getUserTestScores,
);

// gets a section based on the id
surveyRouter.get(
  "/get-quiz-section/:sectionId",
  surveyController.getSurveySection,
);

// this ones useless
// gets a list of section by survey id (without questions or choices)
surveyRouter.get(
  "/get-quiz-by-survey/:surveyId",
  surveyController.getSectionsBySurvey,
);

export default surveyRouter;
