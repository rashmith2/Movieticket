# 🎬 Movie Ticket Booking System (Backend)

A backend RESTful API for a **Movie Ticket Booking System** built using **Node.js**, **Express.js**, **PostgreSQL**, and **Redis** following the **MVC Architecture**.

This project was developed as part of the **Advanced Backend System Design & AI-driven Data Systems Assignment**.

---

# 📌 Features

- RESTful APIs
- MVC Architecture
- PostgreSQL Database
- Redis Caching
- Redis Seat Locking (Concurrency Control)
- Event-Driven Booking Confirmation
- AI Movie Recommendation using Google Gemini
- Proper Error Handling
- Logging
- Input Validation

---

# 🛠 Tech Stack

| Technology | Usage |
|------------|------|
| Node.js | Runtime |
| Express.js | Backend Framework |
| PostgreSQL | Relational Database |
| Redis | Cache & Seat Lock |
| ioredis | Redis Client |
| Google Gemini API | AI Recommendation |
| express-validator | Validation |
| dotenv | Environment Variables |
| Winston | Logging |

---

# 📁 Project Structure

```
Movie-Ticket-Booking-System
│
├── src
│
├── config
│   ├── db.js
│   └── redis.js
│
├── controllers
│   ├── aiController.js
│   ├── bookingController.js
│   └── movieController.js
│
├── events
│   └── bookingEvent.js
│
├── middleware
│   ├── errorHandler.js
│   └── logger.js
│
├── models
│   ├── bookingModel.js
│   └── movieModel.js
│
├── routes
│   ├── aiRoutes.js
│   ├── bookingRoutes.js
│   └── movieRoutes.js
│
├── services
│   ├── aiService.js
│   ├── bookingService.js
│   └── movieService.js
│
├── utils
│
├── app.js
└── server.js
│
├── .env
├── package.json
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/movie-ticket-booking-system.git

cd movie-ticket-booking-system
```

---

## Install Dependencies

```bash
npm install
```

---

## Install Required Packages

```bash
npm install express pg ioredis dotenv cors express-validator uuid winston @google/genai
```

---

## Install Development Dependencies

```bash
npm install --save-dev nodemon
```

---

# Configure Environment Variables

Create a `.env` file.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=movie_booking

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

# Start PostgreSQL

Create Database

```
movie_booking
```

---

# Start Redis

If Redis is installed as Windows Service, simply ensure the service is running.

Verify:

```bash
redis-cli ping
```

Output

```
PONG
```

---

# Start Server

```bash
npm run dev
```

Expected Output

```
Server Running on Port 5000

PostgreSQL Connected Successfully

Redis Connected Successfully
```

---

# Database Schema

## Movies

| Column | Type |
|----------|------|
| movie_id | SERIAL |
| title | VARCHAR |
| genre | VARCHAR |
| duration | INT |
| language | VARCHAR |

---

## Shows

| Column | Type |
|----------|------|
| show_id | SERIAL |
| movie_id | INT |
| theatre_name | VARCHAR |
| show_time | TIMESTAMP |
| ticket_price | DECIMAL |

---

## Seats

| Column | Type |
|----------|------|
| seat_id | SERIAL |
| show_id | INT |
| seat_number | VARCHAR |
| seat_status | VARCHAR |

---

## Bookings

| Column | Type |
|----------|------|
| booking_id | SERIAL |
| user_id | INT |
| show_id | INT |
| booking_time | TIMESTAMP |
| booking_status | VARCHAR |

---

## Booking Seats

| Column | Type |
|----------|------|
| booking_seat_id | SERIAL |
| booking_id | INT |
| seat_id | INT |

---

# API Endpoints

---

## 1. Get Movies and Shows

### GET

```
/api/movies
```

### Response

```json
{
    "success": true,
    "count": 5,
    "data":[]
}
```

---

## 2. Get Available Seats

### GET

```
/api/bookings/seats/:showId
```

Example

```
/api/bookings/seats/1
```

### Response

```json
{
    "success": true,
    "totalSeats":20,
    "data":[]
}
```

---

## 3. Lock Seats

### POST

```
/api/bookings/lock
```

Body

```json
{
    "user_id":101,
    "show_id":1,
    "seat_ids":[1,2,3]
}
```

Response

```json
{
    "success":true,
    "message":"Seats Locked Successfully"
}
```

---

## 4. Book Tickets

### POST

```
/api/bookings
```

Body

```json
{
    "user_id":101,
    "show_id":1,
    "seat_ids":[1,2]
}
```

Response

```json
{
    "success":true,
    "booking_id":1,
    "message":"Booking Successful"
}
```

---

## 5. Cancel Booking

### DELETE

```
/api/bookings/:bookingId
```

Example

```
/api/bookings/1
```

Response

```json
{
    "success":true,
    "message":"Booking Cancelled Successfully"
}
```

---

## 6. Booking Confirmation Event

Triggered automatically after successful booking.

Console Output

```
=================================
BOOKING CONFIRMATION EVENT
=================================

Booking ID : 1

User ID : 101

Show ID : 1

Seats : 1,2

Booking Confirmed Successfully

=================================
```

---

## 7. AI Movie Recommendation

### GET

```
/api/ai/recommend/:userId
```

Example

```
/api/ai/recommend/101
```

Response

```json
{
    "success":true,
    "recommendation":"..."
}
```

---

# Redis Usage

## Cache

```
movies_and_shows

available_seats_1
```

---

## Seat Lock

```
seat_lock:1:5
```

Meaning

```
Show ID = 1

Seat ID = 5
```

Expires after

```
300 Seconds
```

---

# Event Driven Architecture

```
Book Ticket

↓

Save Booking

↓

Release Seat Lock

↓

Emit Event

↓

Booking Confirmation
```

---

# AI Recommendation Flow

```
User

↓

Booking History

↓

Available Movies

↓

Google Gemini

↓

Movie Recommendation
```

---

# Concurrency Control

Redis is used to prevent multiple users from booking the same seat simultaneously.

Workflow

```
User A Locks Seat

↓

Redis Stores Lock

↓

User B Requests Same Seat

↓

Redis Rejects Request

↓

Lock Expires after 5 Minutes
```

---

# Error Handling

Implemented for

- Invalid Booking
- Invalid Show
- Seat Already Locked
- Booking Not Found
- Database Errors
- Redis Errors

---

# Logging

The project logs

- Database Connection
- Redis Connection
- Booking Events
- Errors
- API Execution

---

# Assignment Requirements Covered

✅ MVC Architecture

✅ RESTful APIs

✅ PostgreSQL

✅ Redis Caching

✅ Redis Seat Locking

✅ Event Driven Programming

✅ AI Integration

✅ Logging

✅ Error Handling

---

# Future Improvements

- JWT Authentication
- User Registration
- Admin Dashboard
- Online Payment Gateway
- Email Notifications
- SMS Notifications
- WebSocket Live Seat Updates
- Docker Deployment
- Unit Testing
- CI/CD Pipeline

---

# Author

**Deekshith Shetty**

Backend Project

Movie Ticket Booking System

Node.js | Express | PostgreSQL | Redis | Google Gemini