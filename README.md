# Task Management System (MERN)

This repository contains a minimal MERN (MongoDB, Express, React, Node) Task Management System where users can create, assign, and track tasks with prioritization, due dates, and collaboration (comments).

Structure
- server: Express API (Node + Mongoose)
- client: React app (Vite)

Quick start
1. Install MongoDB and run it (or use Atlas).
2. Start backend:
   - cd server
   - npm install
   - copy `.env.example` to `.env` and set MONGO_URI and JWT_SECRET
   - npm run dev
3. Start frontend:
   - cd client
   - npm install
   - npm run dev

Notes
- This is a lightweight starter. You may want to add better validation, error handling, and production configuration.
