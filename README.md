# Deific Digital - Admin Panel

## Setup & Run

```bash
cd deific-admin
npm install
npm run dev
```

Admin panel: http://localhost:5173

## Features
- 🔐 Secure Admin Login (JWT)
- 📝 Blog Management (Create/Edit/Delete/Publish)
- 💼 Job Management (Post/Edit/Delete)
- 📬 Inquiry Management (View/Mark Read/Delete)
- 📊 Dashboard with stats

## Backend URL Change
src/api.js mein BASE_URL change karein:
const BASE_URL = 'http://your-domain.com/api';

## Build for Production
npm run build
