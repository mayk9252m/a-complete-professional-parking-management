$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$screens = Join-Path $root "docs\screenshots"
New-Item -ItemType Directory -Force -Path $screens | Out-Null

Add-Type -AssemblyName System.Drawing

function New-Screenshot($name, $title, $subtitle, $accent) {
  $bmp = New-Object Drawing.Bitmap 1440, 900
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = "AntiAlias"
  $bg = [Drawing.Color]::FromArgb(238,243,248)
  $nav = [Drawing.Color]::FromArgb(15,23,34)
  $card = [Drawing.Color]::White
  $accentColor = [Drawing.ColorTranslator]::FromHtml($accent)
  $g.Clear($bg)
  $g.FillRectangle((New-Object Drawing.SolidBrush $nav), 0, 0, 270, 900)
  $g.FillRectangle((New-Object Drawing.SolidBrush $accentColor), 32, 34, 44, 44)
  $fontTitle = New-Object Drawing.Font "Segoe UI", 32, ([Drawing.FontStyle]::Bold)
  $fontH = New-Object Drawing.Font "Segoe UI", 18, ([Drawing.FontStyle]::Bold)
  $font = New-Object Drawing.Font "Segoe UI", 14
  $white = New-Object Drawing.SolidBrush ([Drawing.Color]::White)
  $text = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(19,34,56))
  $muted = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(95,111,130))
  $g.DrawString("ParkPro", $fontH, $white, 92, 43)
  $g.DrawString($title, $fontTitle, $text, 320, 42)
  $g.DrawString($subtitle, $font, $muted, 324, 92)
  for ($i=0; $i -lt 4; $i++) {
    $x = 320 + ($i * 260)
    $g.FillRectangle((New-Object Drawing.SolidBrush $card), $x, 145, 230, 118)
    $g.FillRectangle((New-Object Drawing.SolidBrush $accentColor), $x, 145, 8, 118)
    $g.DrawString(@("Total Slots","Available","Occupied","Revenue")[$i], $font, $muted, $x+24, 166)
    $g.DrawString(@("36","22","10","₹1.28L")[$i], $fontTitle, $text, $x+24, 194)
  }
  $g.FillRectangle((New-Object Drawing.SolidBrush $card), 320, 305, 690, 430)
  $g.DrawString("Analytics / Workflow Area", $fontH, $text, 350, 330)
  for ($i=0; $i -lt 7; $i++) {
    $h = 80 + (($i * 37) % 220)
    $g.FillRectangle((New-Object Drawing.SolidBrush $accentColor), 370 + ($i * 82), 690 - $h, 42, $h)
  }
  $g.FillRectangle((New-Object Drawing.SolidBrush $card), 1040, 305, 330, 430)
  $g.DrawString("Live Status", $fontH, $text, 1070, 330)
  for ($i=0; $i -lt 8; $i++) {
    $brush = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(245,248,251))
    $g.FillRectangle($brush, 1070, 382 + ($i * 38), 250, 26)
    $g.DrawString("B1-" + ($i+1).ToString("00") + "  " + @("EMPTY","OCCUPIED","RESERVED")[$i%3], $font, $muted, 1080, 382 + ($i * 38))
  }
  $path = Join-Path $screens $name
  $bmp.Save($path, [Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

New-Screenshot "01-login.png" "Login / Register" "Secure access for super admin, staff, and vehicle owners." "#155eef"
New-Screenshot "02-admin-dashboard.png" "Admin Dashboard" "Real-time slot, revenue, vehicle, and booking statistics." "#0f766e"
New-Screenshot "03-staff-dashboard.png" "Staff Dashboard" "Operational queue for entry, exit, QR scan, and receipt workflows." "#2563eb"
New-Screenshot "04-slot-management.png" "Parking Slot Management" "Empty, occupied, reserved, EV, VIP, and maintenance status detection." "#16a34a"
New-Screenshot "05-vehicle-entry-exit.png" "Vehicle Entry / Exit" "Automatic allocation, QR/FASTag scanning placeholder, and fee calculation." "#ef4444"
New-Screenshot "06-reports-analytics.png" "Reports & Analytics" "Daily, weekly, and monthly revenue and utilization charts." "#f59e0b"
New-Screenshot "07-user-management.png" "User Management" "Role-based administration for super admin, staff, and users." "#7c3aed"
New-Screenshot "08-settings-billing.png" "Settings & Billing" "Billing, receipt preview, alerts, backup, and restore controls." "#0f766e"

$pdfPath = Join-Path $root "docs\Project_Report.pdf"
$content = @"
%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
5 0 obj << /Length 760 >> stream
BT
/F1 22 Tf
72 730 Td
(Smart Parking Management System) Tj
/F1 12 Tf
0 -34 Td
(Project Report) Tj
0 -28 Td
(ParkPro is a MERN-based parking management platform with secure authentication,) Tj
0 -18 Td
(role-based dashboards, automatic slot allocation, vehicle entry and exit,) Tj
0 -18 Td
(QR and FASTag workflow placeholders, billing, receipts, reporting,) Tj
0 -18 Td
(notifications, CCTV placeholders, and data backup and restore.) Tj
0 -34 Td
(Architecture: React frontend, Node.js and Express REST API, MongoDB database,) Tj
0 -18 Td
(MVC controllers, Mongoose models, middleware, and services.) Tj
0 -34 Td
(Core Modules:) Tj
0 -18 Td
(- Login and role-based access control) Tj
0 -18 Td
(- Admin and staff dashboards) Tj
0 -18 Td
(- Slot management and empty/full detection) Tj
0 -18 Td
(- Vehicle entry, exit, search, billing, and receipt generation) Tj
0 -18 Td
(- Booking, reports, history, notifications, settings, backup and restore) Tj
ET
endstream endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000311 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
1120
%%EOF
"@
Set-Content -Path $pdfPath -Value $content -Encoding ASCII
Write-Host "Generated screenshots and report PDF."
