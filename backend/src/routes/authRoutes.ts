import { Router } from "express";
import authenticateToken from "../middleware/token.middleware.js";
import { authController } from "../controllers/auth.controllers.js";
import authorizeRole from "../middleware/role.middleware.js";

const authRouter = Router();

authRouter.post(
  "/register",
  authenticateToken,
  authorizeRole(["super_admin"]),
  authController.register,
);

authRouter.post("/login", authController.login);

authRouter.post(
  "/logout",
  authenticateToken,
  authorizeRole(["super_admin", "admin", "user"]),
  authController.logout,
);

authRouter.post("/send-OTP", authController.sendOTPMail);
authRouter.post("/verify-OTP", authController.verifyOTP);

authRouter.patch("/change-password", authController.changePassword);

authRouter.post("/invitations/validate", authController.validate);
authRouter.post("/admin-password", authController.adminPassword)

export default authRouter;
