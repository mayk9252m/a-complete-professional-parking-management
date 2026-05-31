import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB, printMongoConnectionHelp } from "../config/db.js";
import Booking from "../models/Booking.js";
import Notification from "../models/Notification.js";
import ParkingSlot from "../models/ParkingSlot.js";
import Payment from "../models/Payment.js";
import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";

dotenv.config();

try {
  await connectDB();
  await Promise.all([User.deleteMany(), ParkingSlot.deleteMany(), Vehicle.deleteMany(), Booking.deleteMany(), Payment.deleteMany(), Notification.deleteMany()]);

  const [superAdmin, staff, user] = await User.create([
    { name: "Aarav Sharma", email: "superadmin@parkpro.com", password: "Admin@123", phone: "+91 98765 10001", role: "SUPER_ADMIN" },
    { name: "Nisha Patel", email: "staff@parkpro.com", password: "Staff@123", phone: "+91 98765 10002", role: "STAFF" },
    { name: "Rohan Mehta", email: "user@parkpro.com", password: "User@123", phone: "+91 98765 10003", role: "USER" }
  ]);

  const slots = [];
  for (const level of ["B1", "B2", "P1"]) {
    for (let i = 1; i <= 12; i += 1) {
      slots.push({
        code: `${level}-${String(i).padStart(2, "0")}`,
        level,
        type: i % 10 === 0 ? "EV" : i % 7 === 0 ? "VIP" : i % 5 === 0 ? "BIKE" : "CAR",
        status: i <= 3 && level === "B1" ? "OCCUPIED" : i === 4 && level === "B1" ? "RESERVED" : "EMPTY",
        hourlyRate: i % 10 === 0 ? 45 : 25,
        sensorId: `S-${level}-${i}`,
        cameraId: `CAM-${level}`
      });
    }
  }
  const createdSlots = await ParkingSlot.create(slots);
  const occupiedSlots = createdSlots.filter((slot) => slot.status === "OCCUPIED");

  const vehicles = await Vehicle.create([
    { plateNumber: "DL01AB1234", owner: user._id, ownerName: "Rohan Mehta", ownerPhone: user.phone, vehicleType: "CAR", fastagId: "FTG-98301", slot: occupiedSlots[0]._id, entryTime: new Date(Date.now() - 2 * 3600000) },
    { plateNumber: "MH12XY4477", ownerName: "Priya Nair", ownerPhone: "+91 98222 22111", vehicleType: "EV", fastagId: "FTG-81221", slot: occupiedSlots[1]._id, entryTime: new Date(Date.now() - 4 * 3600000) },
    { plateNumber: "KA03MN9021", ownerName: "Vikram Rao", ownerPhone: "+91 98111 77222", vehicleType: "BIKE", slot: occupiedSlots[2]._id, entryTime: new Date(Date.now() - 45 * 60000) }
  ]);

  await Booking.create({
    user: user._id,
    slot: createdSlots.find((slot) => slot.status === "RESERVED")._id,
    plateNumber: "DL01AB1234",
    startsAt: new Date(Date.now() + 3 * 3600000),
    endsAt: new Date(Date.now() + 6 * 3600000),
    amount: 75
  });

  await Payment.create([
    { vehicle: vehicles[0]._id, slot: occupiedSlots[0]._id, receiptNo: "PM-20260504-A1001", method: "FASTAG", baseRate: 40, hourlyRate: 25, durationHours: 2, amount: 90, status: "PAID" },
    { vehicle: vehicles[1]._id, slot: occupiedSlots[1]._id, receiptNo: "PM-20260504-A1002", method: "UPI", baseRate: 40, hourlyRate: 45, durationHours: 4, amount: 220, status: "PAID" }
  ]);

  await Notification.create([
    { title: "B1 occupancy rising", message: "Basement level B1 crossed 80% utilization.", severity: "WARNING", audience: "STAFF" },
    { title: "Camera integration ready", message: "CCTV placeholder streams are mapped to levels B1, B2 and P1.", severity: "INFO", audience: "ADMINS" }
  ]);

  console.log("Seed data inserted successfully.");
  await mongoose.disconnect();
} catch (error) {
  printMongoConnectionHelp(error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
}
