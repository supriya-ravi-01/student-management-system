# Student Management System (Full Stack)

Register, search, edit and delete students. React.js frontend, Node.js and Express.js backend, MySQL database.

```
Browser (React)  --->  Express API  --->  MySQL
  frontend/              backend/          students table
```

## Features
- Register a student with a validated form (checked in the browser and again on the server)
- Duplicate register numbers and emails are rejected by the database and shown on the form
- Search by name, register number, email or phone, filter by department, and page through results
- Edit a student (the form fills in) and delete with a confirmation dialog
- Loading, empty and error messages, and a responsive layout for desktop and mobile

## Run it on your laptop

You need Node.js (LTS) and MySQL Server.

1. Backend settings: in `backend`, copy `.env.example` to `.env` and enter your MySQL password.
2. Install everything (from this folder):
   ```bash
   npm run install:all
   ```
3. Create the database and table, and add a few sample students:
   ```bash
   npm run db:init
   npm run db:seed
   ```
4. Start the backend (terminal 1):
   ```bash
   npm run dev:backend
   ```
   Check http://localhost:5000/api/health. It should show `"database":"connected"`.
5. Start the frontend (terminal 2):
   ```bash
   npm run dev:frontend
   ```
   Open http://localhost:5173.

## API

| Method | URL | Purpose |
| --- | --- | --- |
| GET | /api/health | Server and database check |
| POST | /api/students | Register a student |
| GET | /api/students?search=&department=&page=&limit= | List, search, filter |
| GET | /api/students/:id | One student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

A Postman collection is in `backend/postman`.

## Deploy (live demo)

Three parts need to be online: the MySQL database, the backend, and the frontend. Free plans change, so check each service's current free tier.

1. Database: create a cloud MySQL database (for example Aiven, TiDB Cloud or Railway). Note its host, port, user, password and database name.
2. Backend (for example Render, Web Service, root directory `backend`):
   - Build command `npm install`, start command `npm start`.
   - Environment variables: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_SSL=true` if the database needs SSL.
   - Create the table once by running `npm run db:init` on your laptop with the cloud details in `backend/.env`.
3. Frontend (for example Vercel or Netlify, root directory `frontend`):
   - Build command `npm run build`, output folder `dist`.
   - Environment variable `VITE_API_URL` set to your backend address, with no trailing slash.
4. Back on the backend, set `CORS_ORIGIN` to your frontend address and redeploy.

## Structure
```
backend/
  server.js, src/ (routes, controllers, middleware, utils, config), scripts/, schema.sql, postman/
frontend/
  src/App.jsx, src/api.js, src/components/, src/hooks/, src/utils/
```
