use("smart_parking_management");

db.users.deleteMany({});
db.parkingslots.deleteMany({});
db.vehicles.deleteMany({});
db.bookings.deleteMany({});
db.payments.deleteMany({});
db.notifications.deleteMany({});

db.users.insertMany([
  { name: "Aarav Sharma", email: "superadmin@parkpro.com", password: "$2a$12$replace-with-seed-script-hash", phone: "+91 98765 10001", role: "SUPER_ADMIN", status: "ACTIVE", createdAt: new Date(), updatedAt: new Date() },
  { name: "Nisha Patel", email: "staff@parkpro.com", password: "$2a$12$replace-with-seed-script-hash", phone: "+91 98765 10002", role: "STAFF", status: "ACTIVE", createdAt: new Date(), updatedAt: new Date() },
  { name: "Rohan Mehta", email: "user@parkpro.com", password: "$2a$12$replace-with-seed-script-hash", phone: "+91 98765 10003", role: "USER", status: "ACTIVE", createdAt: new Date(), updatedAt: new Date() }
]);

const slots = [];
["B1", "B2", "P1"].forEach((level) => {
  for (let i = 1; i <= 12; i += 1) {
    slots.push({
      code: `${level}-${String(i).padStart(2, "0")}`,
      level,
      type: i % 10 === 0 ? "EV" : i % 7 === 0 ? "VIP" : i % 5 === 0 ? "BIKE" : "CAR",
      status: i <= 3 && level === "B1" ? "OCCUPIED" : i === 4 && level === "B1" ? "RESERVED" : "EMPTY",
      hourlyRate: i % 10 === 0 ? 45 : 25,
      sensorId: `S-${level}-${i}`,
      cameraId: `CAM-${level}`,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }
});
db.parkingslots.insertMany(slots);

db.notifications.insertMany([
  { title: "B1 occupancy rising", message: "Basement level B1 crossed 80% utilization.", severity: "WARNING", audience: "STAFF", readBy: [], createdAt: new Date(), updatedAt: new Date() },
  { title: "Camera integration ready", message: "CCTV placeholder streams are mapped to levels B1, B2 and P1.", severity: "INFO", audience: "ADMINS", readBy: [], createdAt: new Date(), updatedAt: new Date() }
]);

print("Smart parking database initialized. Run npm run seed for hashed demo passwords and relational sample records.");
