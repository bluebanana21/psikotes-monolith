import { Router } from "express";
import { surveyController } from "../controllers/survey.controllers.ts";
import upload from "../config/upload.conf.ts";
import multer from "multer";

const surveyRouter = Router();

surveyRouter.post(
  "/create-survey",
  upload.fields,
  surveyController.createSurvey,
);
surveyRouter.get("/get-survey/:surveyId", surveyController.getSurvey);

export default surveyRouter;
