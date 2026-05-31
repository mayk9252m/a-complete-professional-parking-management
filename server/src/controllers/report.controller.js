import Payment from "../models/Payment.js";
import Vehicle from "../models/Vehicle.js";

export async function reports(req, res, next) {
  try {
    const days = Number(req.query.days || 30);
    const since = new Date(Date.now() - days * 86400000);
    const [revenueByDay, vehicleTypes] = await Promise.all([
      Payment.aggregate([
        { $match: { paidAt: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$paidAt" } }, revenue: { $sum: "$amount" }, transactions: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      Vehicle.aggregate([{ $group: { _id: "$vehicleType", count: { $sum: 1 } } }])
    ]);
    res.json({ revenueByDay, vehicleTypes });
  } catch (error) {
    next(error);
  }
}
