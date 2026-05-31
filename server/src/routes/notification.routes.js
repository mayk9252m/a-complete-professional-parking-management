import { Router } from "express";
import { createNotification, listNotifications } from "../controllers/notification.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = Router();
router.use(protect);
router.get("/", listNotifications);
router.post("/", authorize("SUPER_ADMIN", "STAFF"), createNotification);
export default router;
