# Database Setup File

Database name: `smart_parking_management`

## Option 1: Seed Script

```bash
copy server\.env.example server\.env
npm run seed
```

## Option 2: Mongo Shell Import

```bash
mongosh database/mongo-init.js
```

## Collections

- `users`
- `parkingslots`
- `vehicles`
- `bookings`
- `payments`
- `notifications`

The seed data includes demo users, parking slots, occupied vehicles, one booking, receipts, and system alerts.
