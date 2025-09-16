import { Router } from "express";
import { authController } from "../controllers/auth.controllers.ts";

const authRouter = Router();

authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login);
authRouter.post("/change-password", authController.changePassword);

export default authRouter;
