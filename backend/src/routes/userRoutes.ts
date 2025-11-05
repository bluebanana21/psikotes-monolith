import { Router } from "express";
import { userController } from "../controllers/user.controllers";

const userRouter = Router();

userRouter.get("/get-positions/:pId?", userController.getPosition);

userRouter.post("/create-position", userController.createPosition);

userRouter.get("/get-users/:userId?", userController.getUser);

userRouter.post("/user-register", userController.userRegister);
export default userRouter;
