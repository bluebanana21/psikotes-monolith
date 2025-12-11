import { Router } from "express";
import { userController } from "../controllers/user.controllers";
import { surveyController } from "../controllers/survey.controllers";

const userRouter = Router();

userRouter.post("/create-client", userController.createClient);

userRouter.get("/get-clients/:clientId?", userController.getClient);

userRouter.delete("/delete-client/:clientId", userController.deleteClient);

userRouter.patch("/update-client/:clientId", userController.updateClient);

userRouter.post("/create-P-C", userController.createPositionWConditions);

userRouter.get("/get-positions/:pId?", userController.getPosition);

userRouter.get(
  "/get-position-detail/:positionId",
  userController.getPositionWConditions,
);

userRouter.delete(
  "/delete-position/:positionId",
  userController.deletePosition,
);

userRouter.patch("/update-position/:positionId", userController.updatePosition);

userRouter.get("/get-users/:userId?", userController.getUser);

userRouter.delete("/delete-user/:userId", userController.deleteUser);

userRouter.patch("/update-user/:userId", userController.updateUserAdminSide);

userRouter.post("/user-register", userController.userRegister);

userRouter.get("/get-CIFT-count", userController.getCIFTCount);

userRouter.get("/get-kostick-count", userController.getKostickCount);

userRouter.get(
  "/get-total-keterangan/:keterangan",
  userController.getKeteranganCount,
);

export default userRouter;
