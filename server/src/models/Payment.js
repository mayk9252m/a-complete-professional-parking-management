import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    slot: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSlot" },
    receiptNo: { type: String, required: true, unique: true },
    method: { type: String, enum: ["CASH", "CARD", "UPI", "FASTAG", "WALLET"], default: "FASTAG" },
    baseRate: { type: Number, required: true },
    hourlyRate: { type: Number, required: true },
    durationHours: { type: Number, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["PAID", "PENDING", "FAILED"], default: "PAID" },
    paidAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
