import { Router } from "express";
import { listPayments } from "../controllers/payment.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = Router();
router.get("/", protect, authorize("SUPER_ADMIN", "STAFF"), listPayments);
export default router;
