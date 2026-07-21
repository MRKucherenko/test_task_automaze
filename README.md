# ToDo Task — Test Assignment
 
A full-stack task management app built for the Junior Full-Stack Developer test assignment: create tasks, mark them done, search, filter by status, assign priority (1–10), and sort by priority.
 
## Live Demo
 
- **Frontend:** https://test-task-automaze-client.vercel.app/
- **Backend API:** https://test-task-automaze.onrender.com
> Note: the backend is on Render's free tier and spins down after 15 minutes of inactivity. The first request after idle time may take 30–60 seconds to respond.
 
## Features
 
- Create, view, and delete tasks
- Mark tasks as done / undone
- Search tasks by title
- Filter tasks by status (all / done / undone)
- Assign priority to tasks (1–10)
- Sort tasks by priority (ascending / descending)
- Responsive, mobile-first UI
## Tech Stack
 
**Backend**
- Node.js + Express 5
- MongoDB (Mongoose) — hosted on MongoDB Atlas (M0 free tier)
- Joi — request validation
- Custom error handling middleware (`AppError` + centralized error handler)
- Vitest + Supertest + mongodb-memory-server — integration tests
- Deployed on Render
**Frontend**
- Next.js (App Router) + TypeScript
- Tailwind CSS
- TanStack Query — server state, caching, mutations
- Deployed on Vercel
## Getting Started
 
### Backend
 
```bash
cd server
npm install
```
 
Create a `.env` file in `server/` (see `.env.example`):
```
DB_HOST=your_mongodb_connection_string
PORT=4001
```
 
```bash
npm run dev
```
 
The API will be available at `http://localhost:4001`. Check `GET /health` to confirm it's running.
 
### Frontend
 
```bash
cd client
npm install
```
 
Create a `.env.local` file in `client/`:
```
NEXT_PUBLIC_API_URL=http://localhost:4001
```
 
```bash
npm run dev
```
 
The app will be available at `http://localhost:3000`.
 
## Running Tests
 
```bash
cd server
npm test
```
 
11 integration tests covering task creation (including validation failures), listing with search/status filters, updates (including 404s), and deletion — run against an in-memory MongoDB instance, so they don't touch the real database.
 
## API Endpoints
 
| Method | Endpoint      | Description                                      |
|--------|---------------|---------------------------------------------------|
| GET    | `/task`       | List tasks — supports `?search=&status=&sortBy=priority&order=` |
| POST   | `/task`       | Create a task (`title`, `priority`)               |
| PATCH  | `/task/:id`   | Update a task (e.g. `{ done: true }`)              |
| DELETE | `/task/:id`   | Delete a task                                      |
 
## AI Workflow
 
I wrote all the code in this project myself — every controller, component, and route. What I used Claude for was review: I'd write my implementation, send it over, and get told what was broken, why it was broken, and what a cleaner version would look like. I'd fix it, send it again, and move to the next piece. That loop — write, review, fix — is basically how the whole thing got built, one small piece at a time rather than whole files at once. It meant more back-and-forth than just generating everything upfront, but I can actually walk through every part of this codebase and explain why it works the way it does.
 
Tests are the one place I leaned on AI more than that. I'd genuinely never written a test before this project — no Vitest, no Supertest, nothing. The recruiter's email said using AI for this part was fine, so I took that at face value: I described what each test should check (create a task, reject bad input, filter by status, 404 on a missing id, and so on), and Claude helped write the actual test code and set up the in-memory MongoDB instance for it. I read through what got written and made sure I understood it rather than just copying it in blind, but I won't pretend I wrote that file the same way I wrote the rest of the app.
 
A few calls along the way were mine, not something Claude suggested. I stuck with Node/Express instead of switching to Python, even though the recruiter's email flagged Python as the preferred option — I've never used it in a real project, and I'd rather hand in something I can defend confidently than something I half-understand. I picked MongoDB over Postgres because it's what I've actually run in production before, not something I was learning as I went. And partway through the frontend I dropped the shadcn/ui component library I'd started with, once it became clear that learning a new component API wasn't worth the time it was costing me this close to the deadline — plain HTML and Tailwind got the same result faster.
 
---