import { Router } from "express";
import { body } from "express-validator";
import { createBooking, listBookings } from "../controllers/booking.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();
router.use(protect);
router.get("/", listBookings);
router.post(
  "/",
  authorize("SUPER_ADMIN", "STAFF", "USER"),
  [body("slot").notEmpty(), body("plateNumber").isLength({ min: 4 }), body("startsAt").isISO8601(), body("endsAt").isISO8601()],
  validate,
  createBooking
);
export default router;
