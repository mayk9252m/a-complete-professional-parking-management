import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "docs", "Project_Report.pdf");

const streamText = [
  "BT",
  "/F1 22 Tf",
  "72 730 Td",
  "(Smart Parking Management System) Tj",
  "/F1 12 Tf",
  "0 -34 Td",
  "(Project Report) Tj",
  "0 -28 Td",
  "(ParkPro is a MERN-based parking platform for commercial operations.) Tj",
  "0 -18 Td",
  "(It includes secure authentication, RBAC dashboards, slot allocation,) Tj",
  "0 -18 Td",
  "(vehicle entry and exit, QR and FASTag placeholders, billing, receipts,) Tj",
  "0 -18 Td",
  "(reports, alerts, CCTV placeholders, and backup and restore utilities.) Tj",
  "0 -34 Td",
  "(Architecture: React frontend, Node.js and Express REST API, MongoDB,) Tj",
  "0 -18 Td",
  "(Mongoose models, MVC controllers, middleware, routes, and services.) Tj",
  "0 -34 Td",
  "(Core Modules:) Tj",
  "0 -18 Td",
  "(- Login and role-based access control) Tj",
  "0 -18 Td",
  "(- Admin and staff dashboards) Tj",
  "0 -18 Td",
  "(- Parking slot management and empty/full detection) Tj",
  "0 -18 Td",
  "(- Vehicle search, entry, exit, billing, and receipt generation) Tj",
  "0 -18 Td",
  "(- Booking, reports, history, notifications, settings, backup and restore) Tj",
  "ET"
].join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  `<< /Length ${Buffer.byteLength(streamText)} >>\nstream\n${streamText}\nendstream`
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((object, index) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
});
const xrefOffset = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i < offsets.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
fs.writeFileSync(out, pdf, "ascii");
console.log(`Wrote ${out}`);
