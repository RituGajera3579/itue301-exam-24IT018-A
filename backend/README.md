# MediSlot – Clinic Appointment Booking System

MediSlot is a web-based clinic appointment booking system that allows patients to view doctors, book appointments, and manage their appointments online.

## Project Information

- **Project Name:** MediSlot
- **Roll Number:** 24IT018
- **Batch:** A
- **Technology:** MERN Stack

## Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Node-Cache

## Features

### Frontend
- User Login
- Protected Routes
- Role-Based Access
- Doctor Panel with Lazy Loading
- Appointment Booking Interface
- My Appointments Page
- Appointment Status Filters

### Backend
- User Registration and Login APIs
- Password Hashing using bcrypt
- JWT-Based Authentication
- Doctor Management APIs
- Appointment Booking API
- Appointment Cancellation API
- Appointment Conflict Checking
- Request Logging Middleware

### Database
- MongoDB Database
- User Model
- Doctor Model
- Appointment Model
- Mongoose Schema Validation

## Project Structure

```text
MediSlot/
│
├── backend/
│   ├── config/
│   │   └── cache.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── requestLogger.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── doctorRoutes.js
│   │   └── appointmentRoutes.js
│   ├── createUser.js
│   ├── seed.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/RituGajera3579/itue301-exam-24IT018-A.git
```

### 2. Open Project Folder

```bash
cd itue301-exam-24IT018-A
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/medislot
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | User login |
| GET | `/api/doctors` | Get all doctors |
| POST | `/api/doctors` | Add doctor |
| POST | `/api/appointments` | Book appointment |
| GET | `/api/appointments` | Get patient appointments |
| PATCH | `/api/appointments/:id/cancel` | Cancel appointment |

## Database Collections

- users
- doctors
- appointments

## Running Seed Data

To insert sample doctors:

```bash
cd backend
node seed.js
```

To create a test patient:

```bash
node createUser.js
```

## Security

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Protected routes restrict unauthorized access.
- Role-based authorization is implemented.
- Environment variables are stored in `.env`.

## Author

**Ritu Gajera**

- Roll Number: 24IT018
- Batch: A

**Project:** MediSlot – Clinic Appointment Booking System