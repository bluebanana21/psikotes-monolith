import { Router } from "express";
import { CIFTController } from "../controllers/CIFT.controllers.ts";

const CIFTRouter = Router();

// for getting CIFT reviews (all & id)
CIFTRouter.get("/CIFT-reviews/:reviewId?", CIFTController.getCIFTResults);

// for getting CIFT reviews by user id
CIFTRouter.get("/CIFT-user-reviews/:userId", CIFTController.getByUserId);

export default CIFTRouter;
