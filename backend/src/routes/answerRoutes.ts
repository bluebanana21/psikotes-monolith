import { Router } from "express";
import { answerController } from "../controllers/answer.controllers.ts";
import authorizeRole from "../middleware/role.middleware.ts";
import authenticateToken from "../middleware/token.middleware.ts";

const answerRouter = Router();

answerRouter.post(
  "/send-quiz/:quizId",
  authenticateToken,
  authorizeRole(["user", "super_admin"]),
  answerController.testSendAnswers,
);

answerRouter.post("/alt-send-quiz", answerController.altSendAnswers)

export default answerRouter;
