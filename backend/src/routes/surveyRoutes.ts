import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";
import { multipleImageUpload } from "../middleware/upload.middleware.ts";

const surveyRouter = Router();

surveyRouter.post("/create-survey", surveyController.createSurvey);
surveyRouter.get("/get-survey/:surveyId", surveyController.getSurvey);

surveyRouter.get(
  "/get-user-scores/:userId?",
  surveyController.getUserTestScores,
);

// gets a section based on the id
surveyRouter.get(
  "/get-survey-section/:sectionId",
  surveyController.getSurveySection,
);

// gets a list of section by survey id (without questions or choices)
surveyRouter.get(
  "/get-section-by-survey/:surveyId",
  surveyController.getSectionsBySurvey,
);

export default surveyRouter;
