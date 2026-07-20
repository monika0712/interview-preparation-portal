# Interview Preparation Portal (MERN Stack)

A full-stack interview prep tracker built with MongoDB, Express, React, and Node.js.
100% free to run — no paid APIs or services required.

## Features

- JWT authentication (register / login / logout)
- Forgot password via a security question (no email service needed)
- Dashboard with total/solved questions, bookmarks, and a progress bar
- Interview Questions: add, edit, delete, search, filter by subject/difficulty/company, bookmark, mark solved
- Subjects: React, Node.js, Express.js, MongoDB, JavaScript, Java, SQL, HTML, CSS, Bootstrap, Angular
- Company-wise tagging (TCS, Infosys, Accenture, Capgemini, Cognizant, Wipro, IBM, Tech Mahindra, Persistent, Others)
- Notes per subject
- Mock Test: pick a subject, question count, and duration, then answer multiple-choice questions — get a **real, server-graded score** plus a full paper review showing every question with your answer and the correct answer highlighted
- Profile page (bio, skills, college, experience)
- Admin panel: manage users (promote/demote/delete) and manage all questions

## Tech Stack

**Frontend:** React (Vite), React Router, Redux Toolkit, Axios, Formik, Yup, CSS Modules, React Icons
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
**Database:** MongoDB (local or MongoDB Atlas free tier)

## Project Structure

```
interview-prep-portal/
├── backend/
│   ├── config/db.js
│   ├── models/            # User, Question, Subject, Note, Bookmark, Result
│   ├── middleware/         # auth (JWT), admin
│   ├── controllers/
│   ├── routes/
│   ├── utils/              # generateToken, seedData
│   └── server.js
└── frontend/
    └── src/
        ├── app/store.js
        ├── api/axiosInstance.js
        ├── features/        # auth, dashboard, questions, subjects, notes, mocktest, profile, admin
        └── components/       # Navbar, Sidebar, Layout, ProtectedRoute
```

## Getting Started

### 1. Prerequisites

- Node.js 18+ installed
- MongoDB running locally, **or** a free MongoDB Atlas cluster (https://www.mongodb.com/cloud/atlas/register)

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your `MONGO_URI` and a `JWT_SECRET` (any long random string):

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/interview_prep
JWT_SECRET=change_this_to_a_long_random_secret
JWT_EXPIRE=7d
```

Seed the database with the 11 subjects, **74 real interview questions** (across all subjects, tagged with companies and difficulty), **5 sample notes**, and a **demo admin account**:

```bash
npm run seed
```

You'll see output like:
```
Seeded 11 subjects
Created demo account -> email: demo@interviewprep.com / password: demo1234
Seeded 74 interview questions
Seeded 5 notes
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000/api`.

### 3. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:5173` and is already configured to talk to the backend on port 5000 (see `vite.config.js` proxy and `VITE_API_URL`).

### 4. Log In

You have two options:

**Option A — Use the seeded demo account (fastest way to see real content):**
- Email: `demo@interviewprep.com`
- Password: `demo1234`
- This account is an admin and already owns all 74 seeded questions and 5 notes, so the Dashboard, Questions, Subjects, and Notes pages are populated immediately.

**Option B — Create your own account:**
1. Open `http://localhost:5173/register`
2. Sign up (choose a security question for password resets)
3. You'll still see all the seeded questions/notes/subjects (they're shared data), but your personal solved/bookmark counts start at zero.

### 5. Making Yourself an Admin

The demo account above is already an admin. If you registered your own account and want admin access too, either:

- Use MongoDB Compass / mongosh to set `role: "admin"` on your user document, **or**
- Run this in `mongosh`:
  ```js
  use interview_prep
  db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
  ```

Once you're an admin, log out and back in — you'll see the **Admin** link in the sidebar.

## Deployment (all free tiers)

- **Frontend:** Deploy the `frontend` folder to [Vercel](https://vercel.com) (framework preset: Vite). Set `VITE_API_URL` to your deployed backend URL.
- **Backend:** Deploy the `backend` folder to [Render](https://render.com) (Node web service). Set the same environment variables from `.env.example`. Root directory: `backend`, build command: `npm install`, start command: `npm start`.
- **Database:** [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) free M0 cluster — use its connection string as `MONGO_URI`.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Log in, returns JWT |
| POST | /api/auth/forgot-password/question | Get security question |
| POST | /api/auth/forgot-password/reset | Reset password |
| GET | /api/questions | List/search/filter questions |
| POST | /api/questions | Create question |
| PUT | /api/questions/:id | Update question |
| DELETE | /api/questions/:id | Delete question |
| PUT | /api/questions/:id/solve | Toggle solved |
| GET/POST | /api/bookmarks | List / toggle bookmarks |
| GET | /api/subjects | List subjects |
| GET/POST/PUT/DELETE | /api/notes | Notes CRUD |
| GET | /api/mocktest/start | Get random questions for a test |
| POST | /api/mocktest/submit | Submit test result |
| GET | /api/dashboard | Dashboard stats |
| GET/PUT | /api/profile | View/update profile |
| GET/DELETE/PUT | /api/admin/* | Admin-only user & question management |

## Resume Description

> Developed a full-stack Interview Preparation Portal using the MERN stack featuring JWT authentication, Redux Toolkit state management, REST APIs, React Router, Formik-based forms, progress tracking, bookmarks, mock tests, and MongoDB integration. Implemented responsive UI with reusable React components and CRUD operations.

## Notes on Design Choices

- Mock tests are **proper multiple-choice**: pick one of 4 options per question, and the server grades everything against the real stored answer — never trusting the client's score. After submitting, you get a full paper review with every question, your answer, the correct answer, and a short explanation.
- Only questions with all 4 MCQ options filled in are eligible for Mock Test. When adding/editing a question, fill in the "MCQ Options" section and mark the correct one to make it mock-test-ready; leave it blank to keep the question as browse-only (still shows in the Questions list with its written answer).
- Password reset uses a **security question** instead of email, so the whole project runs with zero third-party services or API keys.
- Any logged-in user can add/edit/delete their own questions and notes; admins can manage everything.

## Next Steps / Ideas to Extend

- Add pagination to the question list for large datasets
- Add charts (e.g. Recharts) to the Progress Tracker for weak/strong subjects
- Add image upload for profile photos (e.g. via Cloudinary's free tier)
- Add a comments/discussion thread per question
