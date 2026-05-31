import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    plateNumber: { type: String, required: true, uppercase: true, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ownerName: { type: String, required: true },
    ownerPhone: { type: String, required: true },
    vehicleType: { type: String, enum: ["CAR", "BIKE", "EV", "VIP", "ACCESSIBLE"], default: "CAR" },
    fastagId: { type: String },
    qrToken: { type: String },
    slot: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSlot" },
    entryTime: { type: Date },
    exitTime: { type: Date },
    status: { type: String, enum: ["PARKED", "EXITED", "RESERVED"], default: "PARKED" },
    paymentStatus: { type: String, enum: ["PENDING", "PAID", "WAIVED"], default: "PENDING" }
  },
  { timestamps: true }
);

vehicleSchema.index({ plateNumber: 1, status: 1 });

export default mongoose.model("Vehicle", vehicleSchema);
