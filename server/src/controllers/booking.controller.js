import Booking from "../models/Booking.js";
import ParkingSlot from "../models/ParkingSlot.js";

export async function listBookings(_req, res, next) {
  try {
    const bookings = await Booking.find().populate("user slot").sort({ startsAt: -1 });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
}

export async function createBooking(req, res, next) {
  try {
    const slot = await ParkingSlot.findOneAndUpdate({ _id: req.body.slot, status: "EMPTY" }, { status: "RESERVED" }, { new: true });
    if (!slot) return res.status(409).json({ message: "Requested slot is unavailable" });
    const hours = Math.ceil((new Date(req.body.endsAt) - new Date(req.body.startsAt)) / 3600000);
    const booking = await Booking.create({ ...req.body, user: req.user._id, amount: Math.max(hours, 1) * slot.hourlyRate });
    res.status(201).json(await booking.populate("user slot"));
  } catch (error) {
    next(error);
  }
}
