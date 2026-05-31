import ParkingSlot from "../models/ParkingSlot.js";

export async function listSlots(req, res, next) {
  try {
    const slots = await ParkingSlot.find().sort({ level: 1, code: 1 });
    res.json(slots);
  } catch (error) {
    next(error);
  }
}

export async function createSlot(req, res, next) {
  try {
    const slot = await ParkingSlot.create(req.body);
    res.status(201).json(slot);
  } catch (error) {
    next(error);
  }
}

export async function updateSlot(req, res, next) {
  try {
    const slot = await ParkingSlot.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!slot) return res.status(404).json({ message: "Slot not found" });
    res.json(slot);
  } catch (error) {
    next(error);
  }
}
