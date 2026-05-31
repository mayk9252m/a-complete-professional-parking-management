import Notification from "../models/Notification.js";

export async function listNotifications(_req, res, next) {
  try {
    res.json(await Notification.find().sort({ createdAt: -1 }).limit(25));
  } catch (error) {
    next(error);
  }
}

export async function createNotification(req, res, next) {
  try {
    res.status(201).json(await Notification.create(req.body));
  } catch (error) {
    next(error);
  }
}
