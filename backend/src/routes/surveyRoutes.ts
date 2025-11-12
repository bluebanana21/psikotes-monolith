import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";

const surveyRouter = Router();

surveyRouter.post("/create-quiz", surveyController.createSurvey);

surveyRouter.get("/quiz/:quizId", surveyController.getSurvey);

surveyRouter.get("/amongass/:userId?");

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
// gets a list of section by quiz id (without questions or choices)
surveyRouter.get(
  "/get-quiz-by-quiz/:surveyId",
  surveyController.getSectionsBySurvey,
);

export default surveyRouter;
