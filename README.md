# Flight Manager Application

This is a full-stack Flight Booking Application built for an internship assignment. It features flight searching with autocomplete, booking management, and user authentication.

## Features
- **Flight Search**: Search for flights between major global and Indian cities.
- **Autocomplete**: Intelligent location suggestions for "From" and "To" fields.
- **Case-Insensitive Search**: Search logic handles various capitalizations.
- **Future Dates**: Database seeded with flights through 2026.
- **User Authentication**: Login and Registration functionality.

## Tech Stack
- **Frontend**: React, Vite, TypeScript, TailwindCSS
- **Backend**: Node.js, Express, TypeScript, TypeORM
- **Database**: PostgreSQL

## Prerequisites
- Node.js (v14 or higher)
- PostgreSQL installed and running

## Setup Instructions

### 1. Database Setup
Ensure your PostgreSQL service is running. The application expects a database named `flight_booking`.

### 2. Backend Setup
Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `backend` directory with your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=root  # Replace with your password
DB_NAME=flight_booking
JWT_SECRET=your_secret_key
PORT=3000
```

Run the seed scripts to populate the database:
```bash
# Seed flight data (Global & Domestic)
npx ts-node src/seed.ts

# Seed default user
npx ts-node src/seed-user.ts
```

Start the server:
```bash
npm run dev
```
The backend will run on `http://localhost:3000`.

### 3. Frontend Setup
Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
The application will be accessible at `http://localhost:5173`.

## Usage Guide

### Login Credentials
A default admin account has been created for testing:
- **Email**: `admin@example.com`
- **Password**: `password123`

### Sample Flights to Search
The database is populated with flights from **December 2025 to December 2026**. Here are some specific routes you can test:

| From | To | Date | Airline |
| :--- | :--- | :--- | :--- |
| **Bangkok** | **Delhi** | **2026-05-15** | Thai Airways |
| **Toronto** | **London** | **2026-06-20** | Air Canada |
| **Bhopal** | **Mumbai** | **2026-07-10** | IndiGo |
| **Lucknow** | **Delhi** | **2026-02-14** | IndiGo |
| **New York** | **London** | *(Any date in 2026)* | British Airways |

> **Note**: The search is case-insensitive, and the autocomplete will help you find valid cities.

## Project Structure
- `backend/`: Express server, API routes, and database entities.
- `frontend/`: React application, components, and pages.
