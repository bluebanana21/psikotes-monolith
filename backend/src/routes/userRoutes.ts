import { Router } from "express";
import { userController } from "../controllers/user.controllers";
import { surveyController } from "../controllers/survey.controllers";
import { clientController } from "../controllers/client.controller";
import { positionController } from "../controllers/position.controller";

const userRouter = Router();

userRouter.post("/create-client", clientController.createClient);

userRouter.get("/get-clients/:clientId?", clientController.getClient);

userRouter.delete("/delete-client/:clientId", clientController.deleteClient);

userRouter.patch("/update-client/:clientId", clientController.updateClient);

userRouter.post("/create-P-C", positionController.createPositionWConditions);

userRouter.get("/get-positions/:pId?", positionController.getPosition);

userRouter.get(
  "/get-position-detail/:positionId",
  positionController.getPositionWConditions,
);

userRouter.delete(
  "/delete-position/:positionId",
  positionController.deletePosition,
);

userRouter.patch(
  "/update-position/:positionId",
  positionController.updatePosition,
);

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

userRouter.patch("/put-violations/:userId", userController.increaseViolations);

// userRouter.patch(
//   "/update-image-profile/:userId",
//   userController.updateProfileImage
// );

export default userRouter;
