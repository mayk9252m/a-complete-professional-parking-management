import Payment from "../models/Payment.js";

export async function listPayments(_req, res, next) {
  try {
    const payments = await Payment.find().populate("vehicle slot").sort({ paidAt: -1 });
    res.json(payments);
  } catch (error) {
    next(error);
  }
}
