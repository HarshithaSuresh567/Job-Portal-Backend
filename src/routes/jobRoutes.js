import express from "express";
import { postJob, getJobs } from "../controllers/jobController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import checkRole from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getJobs);

router.post(
  "/",
  authMiddleware,
  checkRole("recruiter"),
  postJob
);

export default router;
