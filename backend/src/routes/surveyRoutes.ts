import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";
import authorizeQuiz, {
  authorizeQuizDynamic,
} from "../middleware/quiz.middleware.ts";

const surveyRouter = Router();

surveyRouter.post("/create-quiz", surveyController.createSurvey);

// Get quiz data like questions and stuff
surveyRouter.get(
  "/quiz/:quizId",
  authorizeQuizDynamic,
  surveyController.getSurvey,
);

surveyRouter.get(
  "/get-user-scores/:userId?",
  surveyController.getUserTestScores,
);

surveyRouter.post("/get-user-ass/:userId", surveyController.getAss);

export default surveyRouter;
