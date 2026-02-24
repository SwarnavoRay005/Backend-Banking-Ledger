# 🏦 Backend Banking Ledger System

A secure and scalable backend banking ledger module developed using **Node.js, Express, MongoDB, and Mongoose**.
This system implements account management, authentication, and an immutable financial ledger architecture to maintain data integrity and accurate balance tracking.

The project follows real-world banking design principles where transactions are stored permanently and balances are calculated using aggregation pipelines.

---

## 🚀 Features

* User Authentication (Register / Login / Logout)
* JWT-based Authorization
* Email validation using Regex
* Nodemailer integration for email services
* Account Creation and Management
* Immutable Ledger System (No updates/deletes allowed)
* Transaction Recording
* Aggregation Pipeline for Balance Calculation
* Secure Data Handling

---

## 🧱 Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* Nodemailer

---

## 📂 Project Architecture

```
 ├── models/
 │    ├── user.model.js
 │    ├── account.model.js
 │    ├── ledger.model.js
 │    └── transaction.model.js
 │
 ├── controllers/
 ├── routes/
 ├── middleware/
 ├── utils/
 └── index.js
```

---

## 🧩 Data Models

### 👤 User Model

* Email (validated with Regex)
* Password (hashed)
* Authentication fields

### 💳 Account Model

* User reference
* Currency
* Status (active / frozen / closed)

### 📒 Ledger Model

* Debit / Credit entries
* Immutable financial records
* Used for balance aggregation

### 💸 Transaction Model

* Tracks transaction metadata
* Connects accounts and ledger entries

---

## 🔐 Security Design

* Ledger entries are **immutable** to prevent financial manipulation.
* JWT authentication protects private routes.
* Passwords are securely hashed.
* Email format validation prevents invalid registrations.

---

## ⚙️ API Functionalities

### Authentication

* Register User
* Login User
* Logout User

### Account

* Create Account
* Get Account Balance (Aggregation Pipeline)

### Ledger

* Record Transactions
* Prevent modification of ledger data

---

## 📊 Balance Calculation Logic

Account balances are not stored directly.
Instead, balances are computed using MongoDB aggregation:

* Sum of all credit entries
* Sum of all debit entries
* Balance = Total Credit − Total Debit

This ensures the ledger remains the single source of truth.

---

## 🛠️ Installation

Clone the repository:

```
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

Install dependencies:

```
npm install
```

Run the server:

```
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```
MONGODB_URI=your_mongodb_uri
DB_NAME=your_database_name
JWT_SECRET_KEY=your_jwt_secret
CLIENT_ID=your_client_ID (for email)
REFRESH_TOKEN=your_refresh_token
CLIENT_SECRET=your_client_secret
EMAIL_USER=your_email
```

---

## ▶️ Usage

1. Register a new user.
2. Login to receive JWT token.
3. Create an account.
4. Perform ledger transactions.
5. Fetch real-time account balance.

---

## 📌 Design Principles

* Financial Data Integrity
* Immutable Ledger Records
* Aggregation-driven balance calculation
* Separation of concerns (Models, Controllers, Routes)

---

## 🔮 Future Improvements

* Role-based access control
* Multi-currency wallet support
* Admin dashboard
* Transaction history pagination
* Rate limiting and advanced logging

---

## 👨‍💻 Author

Backend Banking Ledger System developed as a structured financial backend project demonstrating secure authentication, ledger architecture, and MongoDB aggregation usage.
