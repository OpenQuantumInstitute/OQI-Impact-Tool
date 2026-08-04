import express from "express";
import {
  getProjectSdgTargets,
  replaceProjectSdgTargets,
} from "../controllers/projectSdgTargetController";
import requireAuth from "../middleware/requireAuth";

const router = express.Router();

router.get("/:projectId", requireAuth, getProjectSdgTargets);
router.put("/:projectId", requireAuth, replaceProjectSdgTargets);

export default router;