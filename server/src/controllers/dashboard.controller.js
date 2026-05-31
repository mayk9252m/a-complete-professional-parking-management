import Booking from "../models/Booking.js";
import ParkingSlot from "../models/ParkingSlot.js";
import Payment from "../models/Payment.js";
import Vehicle from "../models/Vehicle.js";

export async function dashboardStats(_req, res, next) {
  try {
    const [slots, parked, bookings, revenueAgg, recentVehicles] = await Promise.all([
      ParkingSlot.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Vehicle.countDocuments({ status: "PARKED" }),
      Booking.countDocuments({ status: { $in: ["PENDING", "CONFIRMED"] } }),
      Payment.aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }]),
      Vehicle.find().populate("slot").sort({ createdAt: -1 }).limit(8)
    ]);
    const slotMap = Object.fromEntries(slots.map((s) => [s._id, s.count]));
    const totalSlots = Object.values(slotMap).reduce((sum, count) => sum + count, 0);
    res.json({
      totalSlots,
      emptySlots: slotMap.EMPTY || 0,
      occupiedSlots: slotMap.OCCUPIED || 0,
      reservedSlots: slotMap.RESERVED || 0,
      parked,
      activeBookings: bookings,
      revenue: revenueAgg[0]?.total || 0,
      utilization: totalSlots ? Math.round(((slotMap.OCCUPIED || 0) / totalSlots) * 100) : 0,
      recentVehicles
    });
  } catch (error) {
    next(error);
  }
}
