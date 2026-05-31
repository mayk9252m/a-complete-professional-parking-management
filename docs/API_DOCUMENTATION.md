# API Documentation

Base URL: `http://localhost:5000/api`

All protected endpoints require:

```http
Authorization: Bearer <jwt-token>
```

## Authentication

### POST `/auth/register`

Creates a vehicle owner account.

```json
{
  "name": "Vehicle Owner",
  "email": "owner@example.com",
  "password": "User@123",
  "phone": "+91 99999 99999",
  "role": "USER"
}
```

### POST `/auth/login`

Returns a JWT and public user profile.

```json
{
  "email": "superadmin@parkpro.com",
  "password": "Admin@123"
}
```

### GET `/auth/me`

Returns the authenticated user.

## Dashboard

### GET `/dashboard`

Returns real-time totals for slots, parked vehicles, active bookings, revenue, utilization, and recent vehicles.

## Parking Slots

### GET `/slots`

Lists all parking slots.

### POST `/slots`

Roles: `SUPER_ADMIN`, `STAFF`

```json
{
  "code": "B3-01",
  "level": "B3",
  "type": "CAR",
  "hourlyRate": 25,
  "sensorId": "S-B3-01",
  "cameraId": "CAM-B3"
}
```

### PATCH `/slots/:id`

Updates status, pricing, sensor, or camera metadata.

## Vehicle Entry and Exit

### GET `/vehicles?search=DL01`

Searches vehicles by plate number.

### POST `/vehicles/entry`

Automatically allocates an empty slot and generates a QR token.

```json
{
  "plateNumber": "DL01AB1234",
  "ownerName": "Rohan Mehta",
  "ownerPhone": "+91 98765 10003",
  "vehicleType": "CAR",
  "fastagId": "FTG-98301"
}
```

### POST `/vehicles/exit`

Calculates fees, creates a receipt, marks payment paid, and releases the slot.

```json
{
  "plateNumber": "DL01AB1234",
  "method": "FASTAG"
}
```

## Bookings

### GET `/bookings`

Lists reservations.

### POST `/bookings`

```json
{
  "slot": "<slot-id>",
  "plateNumber": "DL01AB1234",
  "startsAt": "2026-05-04T12:00:00.000Z",
  "endsAt": "2026-05-04T15:00:00.000Z"
}
```

## Payments

### GET `/payments`

Lists receipts and billing history.

## Reports

### GET `/reports?days=30`

Returns revenue-by-day and vehicle-type analytics.

## Users

### GET `/users`

Role: `SUPER_ADMIN`

### PATCH `/users/:id`

Updates role, status, or profile details.

## Notifications

### GET `/notifications`

Lists alerts.

### POST `/notifications`

Roles: `SUPER_ADMIN`, `STAFF`

```json
{
  "title": "B1 occupancy rising",
  "message": "Basement level B1 crossed 80% utilization.",
  "severity": "WARNING",
  "audience": "STAFF"
}
```
