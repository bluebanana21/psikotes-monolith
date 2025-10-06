import { Router } from "express";
import { answerController } from "../controllers/answer.controllers.ts";
import authorizeRole from "../middleware/role.middleware.ts";
import authenticateToken from "../middleware/token.middleware.ts";

const answerRouter = Router();

answerRouter.post("/send-test/:surveyId", answerController.testSendAnswers);
answerRouter.post(
  "/send-answers/:surveyId",
  authenticateToken,
  authorizeRole(["user", "super_admin"]),
  answerController.sendAnswers,
);

export default answerRouter;