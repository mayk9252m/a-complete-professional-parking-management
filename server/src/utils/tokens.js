import jwt from "jsonwebtoken";

export function signToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET || "development-secret",
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}
