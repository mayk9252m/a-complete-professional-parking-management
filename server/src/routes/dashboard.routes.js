import { Router } from "express";
import { dashboardStats } from "../controllers/dashboard.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();
router.get("/", protect, dashboardStats);
export default router;
