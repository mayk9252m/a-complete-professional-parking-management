import { Router } from "express";
import { reports } from "../controllers/report.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = Router();
router.get("/", protect, authorize("SUPER_ADMIN", "STAFF"), reports);
export default router;
