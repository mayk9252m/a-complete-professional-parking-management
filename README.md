# Smart Parking Management System

A complete professional MERN parking management system with role-based dashboards, slot allocation, vehicle entry/exit, bookings, billing, reports, QR/FASTag placeholders, alerts, and backup/restore tooling.

## Tech Stack

- Frontend: React.js, Vite, Recharts, Lucide icons
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Architecture: MVC REST API with services, middleware, models, controllers, and routes
- Auth: JWT + bcrypt password hashing

## Demo Login Accounts

| Role | Email | Password |
| --- | --- | --- | 


| Super Admin | superadmin@parkpro.com | Admin@123 |
| Staff/Admin | staff@parkpro.com | Staff@123 |
| Vehicle Owner/User | user@parkpro.com | User@123 |

## Quick Start

```bash
npm run seed
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000/api

If you already use MongoDB Atlas, set `MONGO_URI` in `server/.env` and skip `npm run mongo:up`.

See [docs/INSTALLATION_GUIDE.md](docs/INSTALLATION_GUIDE.md) for full setup instructions.

If localhost shows a blank page after changing database/auth settings, clear `parking_user` and `parking_token` from browser Local Storage or use the in-app reset screen.

## Included Deliverables

- Full source code for client and server
- MongoDB seed files and import script in `database/`
- API documentation in `docs/API_DOCUMENTATION.md`
- Installation guide in `docs/INSTALLATION_GUIDE.md`
- Project report PDF in `docs/Project_Report.pdf`
- Screenshots in `docs/screenshots/`
- ZIP package generated at the project root
