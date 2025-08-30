
# Note App (Full-Stack-Note-Taking-Application)

This is a minimal full-stack note-taking application scaffold:
- Frontend: React + TypeScript (client/)
- Backend: Express + TypeScript (server/)
- Database: MongoDB (mongoose)

Features implemented in this scaffold:
- Email + OTP signup flow (in-memory OTP store for demo)
- Google OAuth placeholders (requires configuring credentials)
- JWT authentication for protected notes endpoints
- Create & delete notes (protected routes)
- Basic input validation and error handling
- Mobile-friendly simple UI (closely match your design idea — further styling expected)

## Quick start (local)

Requirements: Node 18+, npm, MongoDB (local or Atlas)

1. Install server dependencies
   ```bash
   cd server
   npm install
   ```

2. Install client dependencies
   ```bash
   cd ../client
   npm install
   ```

3. Create `.env` in `server/` (example):
   ```env
   PORT=4000
   MONGO_URI=mongodb://localhost:27017/note_app
   JWT_SECRET=replace_with_secure_random
   GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
   ```

4. Run server (dev)
   ```bash
   cd server
   npm run dev
   ```

5. Run client
   ```bash
   cd client
   npm start
   ```

## Notes
- This is a scaffold designed for rapid iteration. Replace the in-memory OTP store with a persistent/email provider before production.