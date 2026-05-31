import fs from "node:fs/promises";
import path from "node:path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Booking from "../models/Booking.js";
import Notification from "../models/Notification.js";
import ParkingSlot from "../models/ParkingSlot.js";
import Payment from "../models/Payment.js";
import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";

dotenv.config();
await connectDB();
const backup = {
  exportedAt: new Date().toISOString(),
  users: await User.find().lean(),
  slots: await ParkingSlot.find().lean(),
  vehicles: await Vehicle.find().lean(),
  bookings: await Booking.find().lean(),
  payments: await Payment.find().lean(),
  notifications: await Notification.find().lean()
};
await fs.mkdir("backups", { recursive: true });
const file = path.join("backups", `parking-backup-${Date.now()}.json`);
await fs.writeFile(file, JSON.stringify(backup, null, 2));
console.log(`Backup written to ${file}`);
await mongoose.disconnect();
