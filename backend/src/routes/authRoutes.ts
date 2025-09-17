import { Router } from "express";
import authenticateToken from "../middleware/token.middleware.ts";
import { authController } from "../controllers/auth.controllers.ts";

const authRouter = Router();

authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login);
authRouter.put(
  "/change-password",
  authenticateToken,
  authController.changePassword,
);

export default authRouter;
