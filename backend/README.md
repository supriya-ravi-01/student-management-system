# Student Management REST API

A REST API to register, retrieve, update and delete students. Built with Node.js, Express.js and MySQL.

## Endpoints

| Method | URL | What it does |
| --- | --- | --- |
| GET | /api/health | Checks the server and the database connection |
| POST | /api/students | Register a student |
| GET | /api/students | List students. Optional: `search`, `department`, `page`, `limit` |
| GET | /api/students/:id | Get one student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

### Student JSON
```json
{
  "name": "Ananya Rao",
  "regNo": "111424205011",
  "email": "ananya.rao@example.com",
  "phone": "9840012345",
  "department": "Information Technology",
  "year": "3rd year"
}
```
Departments: Information Technology, Computer Science, AI and Data Science, Electronics and Communication, Electrical and Electronics, Mechanical, Civil.
Years: 1st year, 2nd year, 3rd year, 4th year.

### Status codes
`200` OK, `201` created, `400` invalid data, `404` student not found, `409` duplicate register number or email, `503` database not reachable.

## Run it

1. Install Node.js (LTS) and MySQL Server.
2. Copy `.env.example` to `.env` and enter your MySQL password.
3. Install and set up:
   ```bash
   npm install
   npm run db:init
   npm run dev
   ```
4. Open http://localhost:5000/api/health. It should show `{"status":"ok","database":"connected"}`.

## Test with Postman
Import `postman/Student-API.postman_collection.json` and run the requests in order.

## Project structure
```
server.js                      app setup, health check
src/config/db.js               MySQL connection pool
src/routes/students.js         URL routes
src/controllers/               register / retrieve / update / delete logic
src/middleware/errorHandler.js clean JSON errors
src/utils/validate.js          input validation
scripts/initDb.js              creates the database and table
schema.sql                     the same table as plain SQL
```
