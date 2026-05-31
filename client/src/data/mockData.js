export const stats = {
  totalSlots: 36,
  emptySlots: 22,
  occupiedSlots: 10,
  reservedSlots: 4,
  parked: 10,
  activeBookings: 4,
  revenue: 128450,
  utilization: 38
};

export const slots = Array.from({ length: 36 }, (_, index) => {
  const status = index < 10 ? "OCCUPIED" : index < 14 ? "RESERVED" : index === 33 ? "MAINTENANCE" : "EMPTY";
  return {
    _id: String(index + 1),
    code: `${index < 12 ? "B1" : index < 24 ? "B2" : "P1"}-${String((index % 12) + 1).padStart(2, "0")}`,
    level: index < 12 ? "B1" : index < 24 ? "B2" : "P1",
    type: index % 10 === 0 ? "EV" : index % 7 === 0 ? "VIP" : index % 5 === 0 ? "BIKE" : "CAR",
    status,
    hourlyRate: index % 10 === 0 ? 45 : 25
  };
});

export const vehicles = [
  { _id: "v1", plateNumber: "DL01AB1234", ownerName: "Rohan Mehta", ownerPhone: "+91 98765 10003", vehicleType: "CAR", status: "PARKED", paymentStatus: "PENDING", slot: { code: "B1-01" }, entryTime: new Date(Date.now() - 7200000).toISOString() },
  { _id: "v2", plateNumber: "MH12XY4477", ownerName: "Priya Nair", ownerPhone: "+91 98222 22111", vehicleType: "EV", status: "PARKED", paymentStatus: "PENDING", slot: { code: "B1-02" }, entryTime: new Date(Date.now() - 14400000).toISOString() },
  { _id: "v3", plateNumber: "KA03MN9021", ownerName: "Vikram Rao", ownerPhone: "+91 98111 77222", vehicleType: "BIKE", status: "EXITED", paymentStatus: "PAID", slot: { code: "B1-03" }, entryTime: new Date(Date.now() - 10800000).toISOString() }
];

export const users = [
  { _id: "u1", name: "Aarav Sharma", email: "superadmin@parkpro.com", role: "SUPER_ADMIN", status: "ACTIVE" },
  { _id: "u2", name: "Nisha Patel", email: "staff@parkpro.com", role: "STAFF", status: "ACTIVE" },
  { _id: "u3", name: "Rohan Mehta", email: "user@parkpro.com", role: "USER", status: "ACTIVE" }
];

export const payments = [
  { receiptNo: "PM-20260504-A1001", method: "FASTAG", amount: 90, durationHours: 2, status: "PAID", vehicle: { plateNumber: "DL01AB1234" } },
  { receiptNo: "PM-20260504-A1002", method: "UPI", amount: 220, durationHours: 4, status: "PAID", vehicle: { plateNumber: "MH12XY4477" } }
];

export const revenueByDay = [
  { _id: "Mon", revenue: 18200, transactions: 93 },
  { _id: "Tue", revenue: 21300, transactions: 101 },
  { _id: "Wed", revenue: 19750, transactions: 88 },
  { _id: "Thu", revenue: 24800, transactions: 117 },
  { _id: "Fri", revenue: 28400, transactions: 132 },
  { _id: "Sat", revenue: 33800, transactions: 156 },
  { _id: "Sun", revenue: 26600, transactions: 120 }
];
