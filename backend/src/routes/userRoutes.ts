import { Router } from "express";
import { userController } from "../controllers/user.controllers";

const userRouter = Router();

userRouter.get("/get-positions", userController.getPosition);

export default userRouter;
