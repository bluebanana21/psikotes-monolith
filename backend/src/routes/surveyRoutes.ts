import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";

const surveyRouter = Router();

surveyRouter.post("/create-quiz", surveyController.createSurvey);

// Get quiz data like questions and stuff
surveyRouter.get("/quiz/:quizId", surveyController.getSurvey);

surveyRouter.get(
  "/get-user-scores/:userId?",
  surveyController.getUserTestScores,
);

export default surveyRouter;
