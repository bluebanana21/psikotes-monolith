import { Router } from "express";
import { userController } from "../controllers/user.controllers";

const userRouter = Router();

userRouter.get("/get-positions/:pId?", userController.getPosition);

userRouter.get(
  "/get-position-condition/:id?",
  userController.getPositionCondition,
);

userRouter.post("/create-position", userController.createPosition);

userRouter.post(
  "/create-position-conditions",
  userController.createPositionConditions,
);

userRouter.post("/create-P-C", userController.createPositionWConditions);

userRouter.get("/get-users/:userId?", userController.getUser);

userRouter.post("/user-register", userController.userRegister);
export default userRouter;
