# Screen Recorder App (MERN)

A full-stack web app to record the browser screen with audio, preview, download, and upload recordings.

## 🚀 Tech Stack
- Frontend: React
- Backend: Node.js + Express
- Database: SQLite (local), can switch to PostgreSQL for production
- File Uploads: Multer (stored locally in `/uploads`)

## 📂 Setup Instructions

### Backend
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5000`

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000`

Set `REACT_APP_API_URL` in `frontend/.env` if deploying.

## 🌐 Deployment
- Frontend → Netlify / Vercel
- Backend → Render
- DB → PostgreSQL / SQLite

## 📌 Features
- Record screen + mic (max 3 mins)
- Start/Stop + live timer
- Preview + Download
- Upload to backend
- Recordings list with playback
