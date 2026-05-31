import { Router } from "express";
import { listUsers, updateUser } from "../controllers/user.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = Router();
router.use(protect, authorize("SUPER_ADMIN"));
router.get("/", listUsers);
router.patch("/:id", updateUser);
export default router;
