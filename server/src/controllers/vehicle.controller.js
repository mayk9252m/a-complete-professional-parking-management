import QRCode from "qrcode";
import Vehicle from "../models/Vehicle.js";
import Payment from "../models/Payment.js";
import { calculateFee, makeReceiptNo } from "../services/billing.service.js";
import { allocateSlot, releaseSlot } from "../services/parking.service.js";

export async function listVehicles(req, res, next) {
  try {
    const query = req.query.search
      ? { plateNumber: new RegExp(req.query.search, "i") }
      : {};
    const vehicles = await Vehicle.find(query).populate("slot owner").sort({ createdAt: -1 }).limit(100);
    res.json(vehicles);
  } catch (error) {
    next(error);
  }
}

export async function vehicleEntry(req, res, next) {
  try {
    const slot = await allocateSlot(req.body.vehicleType);
    const qrToken = `${req.body.plateNumber}-${Date.now()}`;
    const qrCode = await QRCode.toDataURL(qrToken);
    const vehicle = await Vehicle.create({
      ...req.body,
      plateNumber: req.body.plateNumber.toUpperCase(),
      slot: slot._id,
      entryTime: new Date(),
      qrToken
    });
    res.status(201).json({ vehicle: await vehicle.populate("slot"), qrCode });
  } catch (error) {
    next(error);
  }
}

export async function vehicleExit(req, res, next) {
  try {
    const vehicle = await Vehicle.findOne({ plateNumber: req.body.plateNumber.toUpperCase(), status: "PARKED" }).populate("slot");
    if (!vehicle) return res.status(404).json({ message: "Parked vehicle not found" });
    const exitTime = new Date();
    const fee = calculateFee(vehicle.entryTime, exitTime, vehicle.slot?.hourlyRate);
    const payment = await Payment.create({
      vehicle: vehicle._id,
      slot: vehicle.slot?._id,
      receiptNo: makeReceiptNo(),
      method: req.body.method || "FASTAG",
      ...fee
    });
    vehicle.exitTime = exitTime;
    vehicle.status = "EXITED";
    vehicle.paymentStatus = "PAID";
    await vehicle.save();
    await releaseSlot(vehicle.slot?._id);
    res.json({ vehicle, payment });
  } catch (error) {
    next(error);
  }
}
