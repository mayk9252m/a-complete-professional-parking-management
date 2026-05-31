import { Router } from "express";
import { body } from "express-validator";
import { listVehicles, vehicleEntry, vehicleExit } from "../controllers/vehicle.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();
router.use(protect);
router.get("/", authorize("SUPER_ADMIN", "STAFF"), listVehicles);
router.post(
  "/entry",
  authorize("SUPER_ADMIN", "STAFF"),
  [body("plateNumber").isLength({ min: 4 }), body("ownerName").notEmpty(), body("ownerPhone").notEmpty()],
  validate,
  vehicleEntry
);
router.post("/exit", authorize("SUPER_ADMIN", "STAFF"), [body("plateNumber").isLength({ min: 4 })], validate, vehicleExit);
export default router;
