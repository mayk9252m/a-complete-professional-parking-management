import ParkingSlot from "../models/ParkingSlot.js";

export async function allocateSlot(vehicleType = "CAR") {
  const preferredTypes = vehicleType === "EV" ? ["EV", "CAR"] : [vehicleType, "CAR"];
  const slot = await ParkingSlot.findOne({
    status: "EMPTY",
    type: { $in: preferredTypes }
  }).sort({ level: 1, code: 1 });
  if (!slot) {
    const error = new Error("No empty slot available for this vehicle type");
    error.statusCode = 409;
    throw error;
  }
  slot.status = "OCCUPIED";
  slot.lastDetectedAt = new Date();
  await slot.save();
  return slot;
}

export async function releaseSlot(slotId) {
  if (!slotId) return null;
  return ParkingSlot.findByIdAndUpdate(
    slotId,
    { status: "EMPTY", lastDetectedAt: new Date() },
    { new: true }
  );
}
