import { Router } from "express";
import { body } from "express-validator";
import { createSlot, listSlots, updateSlot } from "../controllers/slot.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();
router.use(protect);
router.get("/", listSlots);
router.post("/", authorize("SUPER_ADMIN", "STAFF"), [body("code").notEmpty(), body("level").notEmpty()], validate, createSlot);
router.patch("/:id", authorize("SUPER_ADMIN", "STAFF"), updateSlot);
export default router;
