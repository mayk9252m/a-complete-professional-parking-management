import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    slot: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSlot", required: true },
    plateNumber: { type: String, required: true, uppercase: true },
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true },
    status: { type: String, enum: ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"], default: "CONFIRMED" },
    amount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
