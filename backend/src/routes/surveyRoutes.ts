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
  surveyController.getSurvey
);

surveyRouter.get("/quiz-test/:quizId", surveyController.getSurvey);

surveyRouter.get(
  "/get-user-scores/:userId?",
  surveyController.getUserTestScores
);

surveyRouter.post("/get-user-ass/:userId", surveyController.getAss);

surveyRouter.get("/get-module/:modulId?", surveyController.getModuleInfo);

surveyRouter.post("/create-module", surveyController.createModulInfo);

surveyRouter.patch(
  "/update-module/:modulId",
  surveyController.updateModuleInfo
);

surveyRouter.get(
  "/question-instructions/:questionId?",
  surveyController.getQuestionInstructions
);

export default surveyRouter;
