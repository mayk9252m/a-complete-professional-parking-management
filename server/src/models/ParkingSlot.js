import mongoose from "mongoose";

const parkingSlotSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    level: { type: String, required: true },
    type: { type: String, enum: ["CAR", "BIKE", "EV", "VIP", "ACCESSIBLE"], default: "CAR" },
    status: { type: String, enum: ["EMPTY", "OCCUPIED", "RESERVED", "MAINTENANCE"], default: "EMPTY" },
    hourlyRate: { type: Number, default: 25 },
    sensorId: { type: String },
    cameraId: { type: String },
    lastDetectedAt: { type: Date }
  },
  { timestamps: true }
);

export default mongoose.model("ParkingSlot", parkingSlotSchema);
