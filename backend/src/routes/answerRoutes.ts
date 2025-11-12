import { Router } from "express";
import { answerController } from "../controllers/answer.controllers.ts";
import authorizeRole from "../middleware/role.middleware.ts";
import authenticateToken from "../middleware/token.middleware.ts";

const answerRouter = Router();

answerRouter.post(
  "/send-quiz/:surveyId",
  authenticateToken,
  authorizeRole(["user", "super_admin"]),
  answerController.testSendAnswers,
);

// THIS FUNC IS UNUSED. DONT FORGET TO PUT THE MIDDLEWARE IN THE ROUTE ABOVE ^
//answerRouter.post(
//  "/send-answers/:surveyId",
//  authenticateToken,
//  authorizeRole(["user", "super_admin"]),
//  answerController.sendAnswers,
//);

export default answerRouter;
