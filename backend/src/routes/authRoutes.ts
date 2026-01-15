import { Router } from "express";
import authenticateToken from "../middleware/token.middleware.ts";
import { authController } from "../controllers/auth.controllers.ts";
import authorizeRole from "../middleware/role.middleware.ts";

const authRouter = Router();

authRouter.post(
  "/register",
  authenticateToken,
  authorizeRole(["super_admin"]),
  authController.register,
);

authRouter.post("/login", authController.login);

// authRouter.post(
//   "/send-email/:userId",
//   authenticateToken,
//   authorizeRole(["super_admin", "admin"]),
//   authController.sendEmail,
// );

authRouter.post(
  "/logout",
  authenticateToken,
  authorizeRole(["super_admin", "admin", "user"]),
  authController.logout,
);

authRouter.post("/send-OTP", authController.sendOTPMail);
authRouter.post("/verify-OTP", authController.verifyOTP);

authRouter.patch("/change-password", authController.changePassword);

export default authRouter;
