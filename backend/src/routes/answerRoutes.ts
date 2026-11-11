import { Router } from "express";
import { answerController } from "../controllers/answer.controllers.js";
import authorizeRole from "../middleware/role.middleware.js";
import authenticateToken from "../middleware/token.middleware.js";

const answerRouter = Router();

answerRouter.post(
  "/send-quiz/:quizId",
  authenticateToken,
  authorizeRole(["user", "super_admin"]),
  answerController.testSendAnswers,
);

answerRouter.post("/alt-send-quiz", answerController.altSendAnswers);

export default answerRouter;
