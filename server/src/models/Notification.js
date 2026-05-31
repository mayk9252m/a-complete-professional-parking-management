import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    severity: { type: String, enum: ["INFO", "WARNING", "CRITICAL", "SUCCESS"], default: "INFO" },
    audience: { type: String, enum: ["ALL", "STAFF", "ADMINS", "USER"], default: "STAFF" },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
