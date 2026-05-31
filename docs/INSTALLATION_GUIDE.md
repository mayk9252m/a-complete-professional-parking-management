# Installation Guide

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- MongoDB Community Server or MongoDB Atlas

## Setup

```bash
npm install
npm run install:all
copy server\.env.example server\.env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_parking_management
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

## Seed Database

Start MongoDB first. The fastest local option is Docker:

```bash
npm run mongo:up
```

If you use MongoDB Atlas, set `MONGO_URI` in `server/.env` instead.

```bash
npm run seed
```

If you see `connect ECONNREFUSED 127.0.0.1:27017`, MongoDB is not running on your machine or the URI points to the wrong host.

## Run Development Servers

```bash
npm run dev
```

Open:

- Client: http://localhost:5173
- API: http://localhost:5000/api/health

## White Screen Troubleshooting

If the browser shows a blank white screen after changing auth or API settings:

1. Hard refresh the page with `Ctrl + F5`.
2. Open DevTools, go to Application > Local Storage, and delete `parking_user` and `parking_token`.
3. Restart the dev servers:

```bash
npm run dev
```

The app also includes a dashboard error boundary with a reset button for stale sessions.

## Backup and Restore

```bash
npm run backup
npm run restore -- server/backups/parking-backup-file.json
```

## Production Build

```bash
npm run build
```

Deploy the `client/dist` folder to a static host and the `server` folder to a Node.js host. Configure `VITE_API_URL` on the frontend and `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` on the backend.
