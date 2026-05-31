export function calculateFee(entryTime, exitTime, hourlyRate = 25) {
  const baseRate = Number(process.env.BASE_RATE || 40);
  const durationMs = Math.max(new Date(exitTime) - new Date(entryTime), 15 * 60 * 1000);
  const durationHours = Math.ceil(durationMs / (60 * 60 * 1000));
  const amount = baseRate + durationHours * hourlyRate;
  return { baseRate, hourlyRate, durationHours, amount };
}

export function makeReceiptNo() {
  return `PM-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`;
}
