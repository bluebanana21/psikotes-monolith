import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";
import authorizeQuiz, {
  authorizeQuizDynamic,
} from "../middleware/quiz.middleware.ts";
import { altController } from "../controllers/alt.controller.ts";

const surveyRouter = Router();

surveyRouter.post("/create-quiz", surveyController.createSurvey);
surveyRouter.post("/create-quiz-alt", altController.createQuizAlt);
// surveyRouter.get("/view-quiz-alt", surveyController.getSurvey);

// Get quiz data like questions and stuff
surveyRouter.get(
  "/quiz/:quizId?",
  // authorizeQuizDynamic,
  surveyController.getSurvey,
);

surveyRouter.get("/quiz-test/:quizId", surveyController.getSurvey);

surveyRouter.get(
  "/get-user-scores/:userId?",
  surveyController.getUserTestScores,
);

surveyRouter.post("/get-user-ass/:userId", surveyController.getAss);

surveyRouter.get("/get-module/:modulId?", surveyController.getModuleInfo);

surveyRouter.get("/test-module/:moduleToken", surveyController.altModuleInfo);

surveyRouter.post("/create-module", surveyController.createModulInfo);

surveyRouter.patch(
  "/update-module/:modulId",
  surveyController.updateModuleInfo,
);

// Get instruction question per survey
surveyRouter.get(
  "/question-instructions/:questionId?",
  surveyController.getQuestionInstructions,
);

// Get specific instruction question
surveyRouter.get(
  "/question-instructions-by-quiz/:quizId",
  surveyController.getQuestionInstructionsByQuizId,
);

surveyRouter.patch(
  "/question-instructions/:questionId",
  surveyController.updateInstructions,
);

export default surveyRouter;
