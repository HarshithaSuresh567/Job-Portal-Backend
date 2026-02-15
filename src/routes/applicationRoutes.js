import express from "express";
import { applyJob } from "../controllers/applicationController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import checkRole from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
  "/:jobId",
  authMiddleware,
  checkRole("candidate"),
  applyJob
);

export default router;
