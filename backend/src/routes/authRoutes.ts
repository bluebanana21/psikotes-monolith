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

authRouter.post("/user-register", authController.userRegister);

authRouter.post("/login", authController.login);

authRouter.post(
  "/send-email/:userId",
  authenticateToken,
  authorizeRole(["super_admin", "admin"]),
  authController.sendEmail,
);

authRouter.post("/create-position", authController.createPosition);

authRouter.post(
  "/logout",
  authenticateToken,
  authorizeRole(["super_admin", "admin", "user"]),
  authController.logout,
);
authRouter.put(
  "/change-password",
  authenticateToken,
  authController.changePassword,
);

authRouter.get("/get-users/:userId?", authController.getUser);

export default authRouter;
