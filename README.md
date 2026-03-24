# E-Commerce Web Application

A full-stack e-commerce application built with Node.js, Express, PostgreSQL, React, and TailwindCSS.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Running the Project](#running-the-project)
- [Demo Accounts](#demo-accounts)
- [Features](#features)
- [Project Structure](#project-structure)

---

## Tech Stack

| Layer    | Technologies                                          |
| -------- | ----------------------------------------------------- |
| Backend  | Node.js, Express, PostgreSQL, JWT Auth, bcrypt        |
| Frontend | React 18, Vite, TypeScript, TailwindCSS, Zustand, React Router v6 |

---

## Prerequisites

Make sure the following are installed before proceeding:

- [Node.js](https://nodejs.org/) v18 or higher
- [PostgreSQL](https://www.postgresql.org/) v14 or higher
- npm (comes with Node.js)

---

## Running the Project

Follow these steps in order.

### Step 1 — Clone the repository

```bash
git clone https://github.com/ChakerBelhadjAmor/E_commerce_react-.git
cd Ecommerce
```

### Step 2 — Set up the database

Open a terminal and run the following commands to create and populate the database:

```bash
createdb ecommerce
psql -d ecommerce -f backend/src/db/schema.sql
psql -d ecommerce -f backend/src/db/seed.sql
```

### Step 3 — Configure environment variables

Copy the example environment file:

```bash
cp backend/.env.example backend/.env
```

Open `backend/.env` and fill in your values:

```
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/ecommerce
JWT_SECRET=your_secret_key_here
PORT=4000
```

> Replace `your_user` and `your_password` with your actual PostgreSQL credentials.

### Step 4 — Install dependencies

Run the following in two separate steps:

```bash
# Install backend dependencies
cd backend
npm install
```

```bash
# Install frontend dependencies
cd frontend
npm install
```

### Step 5 — Start the development servers

You need two terminals running at the same time.

**Terminal 1 — Backend**

```bash
cd backend
npm run dev
```

The backend will be available at `http://localhost:4000`

**Terminal 2 — Frontend**

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

Open `http://localhost:5173` in your browser to use the application.

---

## Demo Accounts

Use these accounts to test the application after seeding the database:

| Role     | Email            | Password    |
| -------- | ---------------- | ----------- |
| Admin    | admin@store.com  | admin123    |
| Customer | jane@example.com | customer123 |

---

## Features

**Shopping**
- Browse products with search, category filters, price filters, and sorting
- View full product detail pages with reviews and related products
- Add and remove items from the cart, adjust quantities
- Slide-in cart drawer for quick access

**Orders**
- Place orders directly from the cart (no payment required)
- View order history and order details from the user dashboard

**Admin**
- Revenue statistics and order management
- Product and category CRUD operations

**Authentication**
- JWT-based login and registration
- Role-based access control (admin vs. customer)

**Design**
- Responsive, mobile-first layout
- Bottom navigation bar on mobile screens

---

## Project Structure

```
Ecommerce/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Route handler logic
│   │   ├── routes/         # Express route definitions
│   │   ├── middleware/     # Authentication middleware
│   │   ├── db/             # Database config, schema.sql, seed.sql
│   │   └── index.js        # Application entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── store/          # Zustand state stores
│   │   ├── api/            # Axios instance and API calls
│   │   ├── App.tsx         # Route definitions
│   │   └── main.tsx        # Application entry point
│   ├── index.html
│   └── package.json
└── README.md
```
