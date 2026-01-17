# Personal Finance Backend API Documentation

## Overview
Complete RESTful API for personal finance management built with Node.js, Express, and MongoDB (Mongoose).

## Technology Stack
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JWT Authentication
- Bcryptjs (Password Hashing)
- Joi (Validation)

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60d5ec49c1234567890123",
    "name": "John Doe",
    "email": "john@example.com",
    "currency": "USD",
    "language": "en",
    "darkMode": false
  }
}
```

### Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60d5ec49c1234567890123",
    "name": "John Doe",
    "email": "john@example.com",
    "currency": "USD",
    "language": "en",
    "darkMode": false
  }
}
```

### Get Current User
**GET** `/auth/me`
**Protected:** Yes

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "60d5ec49c1234567890123",
    "name": "John Doe",
    "email": "john@example.com",
    "currency": "USD",
    "language": "en",
    "darkMode": false,
    "enableExpected": true,
    "enableAlerts": true,
    "createdAt": "2024-01-17T10:30:00.000Z"
  }
}
```

---

## User Settings Endpoints

### Update User Settings
**PUT** `/users/settings`
**Protected:** Yes

**Request Body:**
```json
{
  "currency": "EUR",
  "language": "es",
  "darkMode": true,
  "enableExpected": true,
  "enableAlerts": false,
  "geminiApiKey": "optional-api-key"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "60d5ec49c1234567890123",
    "name": "John Doe",
    "email": "john@example.com",
    "currency": "EUR",
    "language": "es",
    "darkMode": true,
    "enableExpected": true,
    "enableAlerts": false
  }
}
```

---

## Category Endpoints

### Get All Categories
**GET** `/categories`
**Protected:** Yes

**Response (200):**
```json
{
  "success": true,
  "count": 10,
  "categories": [
    {
      "_id": "60d5ec49c1234567890123",
      "userId": "60d5ec49c1234567890120",
      "name": "Food",
      "limit": 500,
      "color": "#EF4444",
      "type": "expense",
      "isDefault": true,
      "createdAt": "2024-01-17T10:30:00.000Z",
      "updatedAt": "2024-01-17T10:30:00.000Z"
    }
  ]
}
```

### Create Category
**POST** `/categories`
**Protected:** Yes

**Request Body:**
```json
{
  "name": "Subscriptions",
  "limit": 100,
  "color": "#8B5CF6",
  "type": "expense"
}
```

**Response (201):**
```json
{
  "success": true,
  "category": {
    "_id": "60d5ec49c1234567890125",
    "userId": "60d5ec49c1234567890120",
    "name": "Subscriptions",
    "limit": 100,
    "color": "#8B5CF6",
    "type": "expense",
    "isDefault": false,
    "createdAt": "2024-01-17T10:35:00.000Z",
    "updatedAt": "2024-01-17T10:35:00.000Z"
  }
}
```

### Update Category
**PUT** `/categories/:id`
**Protected:** Yes

**Request Body:**
```json
{
  "name": "Subscriptions Updated",
  "limit": 150,
  "color": "#6366F1"
}
```

**Response (200):**
```json
{
  "success": true,
  "category": {
    "_id": "60d5ec49c1234567890125",
    "userId": "60d5ec49c1234567890120",
    "name": "Subscriptions Updated",
    "limit": 150,
    "color": "#6366F1",
    "type": "expense",
    "isDefault": false,
    "updatedAt": "2024-01-17T10:40:00.000Z"
  }
}
```

### Delete Category
**DELETE** `/categories/:id`
**Protected:** Yes

**Response (200):**
```json
{
  "success": true,
  "message": "Category deleted"
}
```

---

## Transaction Endpoints

### Get Transactions
**GET** `/transactions`
**Protected:** Yes

**Query Parameters:**
- `month` (int) - Month number (1-12)
- `year` (int) - Year
- `type` (string) - "income" or "expense"
- `nature` (string) - "actual" or "expected"
- `status` (string) - "paid", "pending", "scheduled", "canceled"
- `categoryId` (string) - Filter by category ID
- `page` (int, default: 1) - Page number for pagination
- `limit` (int, default: 10) - Items per page

**Example:**
```
GET /transactions?month=1&year=2024&type=expense&page=1&limit=20
```

**Response (200):**
```json
{
  "success": true,
  "count": 5,
  "total": 25,
  "page": 1,
  "pages": 5,
  "transactions": [
    {
      "_id": "60d5ec49c1234567890140",
      "userId": "60d5ec49c1234567890120",
      "description": "Grocery Shopping",
      "amount": 150,
      "type": "expense",
      "categoryId": {
        "_id": "60d5ec49c1234567890123",
        "name": "Food",
        "color": "#EF4444"
      },
      "date": "2024-01-15T00:00:00.000Z",
      "status": "paid",
      "nature": "actual",
      "notes": "Weekly groceries",
      "createdAt": "2024-01-17T10:30:00.000Z",
      "updatedAt": "2024-01-17T10:30:00.000Z"
    }
  ]
}
```

### Create Transaction
**POST** `/transactions`
**Protected:** Yes

**Request Body:**
```json
{
  "description": "Gas Fill-up",
  "amount": 60,
  "type": "expense",
  "categoryId": "60d5ec49c1234567890124",
  "date": "2024-01-17T00:00:00Z",
  "status": "paid",
  "nature": "actual",
  "notes": "Weekly fuel"
}
```

**Response (201):**
```json
{
  "success": true,
  "transaction": {
    "_id": "60d5ec49c1234567890141",
    "userId": "60d5ec49c1234567890120",
    "description": "Gas Fill-up",
    "amount": 60,
    "type": "expense",
    "categoryId": {
      "_id": "60d5ec49c1234567890124",
      "name": "Transport",
      "color": "#FBBF24"
    },
    "date": "2024-01-17T00:00:00.000Z",
    "status": "paid",
    "nature": "actual",
    "notes": "Weekly fuel",
    "createdAt": "2024-01-17T10:35:00.000Z",
    "updatedAt": "2024-01-17T10:35:00.000Z"
  }
}
```

### Update Transaction
**PUT** `/transactions/:id`
**Protected:** Yes

**Request Body:** (same as create)

**Response (200):** (updated transaction object)

### Delete Transaction
**DELETE** `/transactions/:id`
**Protected:** Yes

**Response (200):**
```json
{
  "success": true,
  "message": "Transaction deleted"
}
```

---

## Goal Endpoints

### Get Goals
**GET** `/goals`
**Protected:** Yes

**Query Parameters:**
- `status` (string) - "active", "completed", or "paused"
- `page` (int, default: 1)
- `limit` (int, default: 10)

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "total": 3,
  "page": 1,
  "pages": 1,
  "goals": [
    {
      "_id": "60d5ec49c1234567890150",
      "userId": "60d5ec49c1234567890120",
      "name": "Emergency Fund",
      "targetAmount": 5000,
      "currentAmount": 1500,
      "deadline": "2025-12-31T00:00:00.000Z",
      "color": "#10B981",
      "status": "active",
      "progress": 30,
      "createdAt": "2024-01-17T10:30:00.000Z",
      "updatedAt": "2024-01-17T10:30:00.000Z"
    }
  ]
}
```

### Create Goal
**POST** `/goals`
**Protected:** Yes

**Request Body:**
```json
{
  "name": "Vacation Fund",
  "targetAmount": 3000,
  "deadline": "2024-07-31T00:00:00Z",
  "color": "#3B82F6"
}
```

**Response (201):**
```json
{
  "success": true,
  "goal": {
    "_id": "60d5ec49c1234567890151",
    "userId": "60d5ec49c1234567890120",
    "name": "Vacation Fund",
    "targetAmount": 3000,
    "currentAmount": 0,
    "deadline": "2024-07-31T00:00:00.000Z",
    "color": "#3B82F6",
    "status": "active",
    "progress": 0,
    "createdAt": "2024-01-17T10:40:00.000Z",
    "updatedAt": "2024-01-17T10:40:00.000Z"
  }
}
```

### Update Goal
**PUT** `/goals/:id`
**Protected:** Yes

**Request Body:** (same as create)

**Response (200):** (updated goal object)

### Delete Goal
**DELETE** `/goals/:id`
**Protected:** Yes

**Response (200):**
```json
{
  "success": true,
  "message": "Goal deleted"
}
```

### Deposit to Goal
**POST** `/goals/:id/deposit`
**Protected:** Yes

**Request Body:**
```json
{
  "amount": 500
}
```

**Response (200):**
```json
{
  "success": true,
  "goal": {
    "_id": "60d5ec49c1234567890151",
    "userId": "60d5ec49c1234567890120",
    "name": "Vacation Fund",
    "targetAmount": 3000,
    "currentAmount": 500,
    "deadline": "2024-07-31T00:00:00.000Z",
    "color": "#3B82F6",
    "status": "active",
    "progress": 16.67,
    "updatedAt": "2024-01-17T10:45:00.000Z"
  }
}
```

### Withdraw from Goal
**POST** `/goals/:id/withdraw`
**Protected:** Yes

**Request Body:**
```json
{
  "amount": 100
}
```

**Response (200):** (updated goal with reduced currentAmount)

---

## Report Endpoints

### Get Summary
**GET** `/reports/summary`
**Protected:** Yes

**Query Parameters:**
- `month` (int, optional)
- `year` (int, optional)

**Response (200):**
```json
{
  "success": true,
  "month": 1,
  "year": 2024,
  "actual": {
    "income": 5000,
    "expenses": 1530,
    "balance": 3470
  },
  "expected": {
    "income": 800,
    "expenses": 0,
    "balance": 800
  },
  "summary": {
    "totalIncome": 5800,
    "totalExpenses": 1530,
    "totalBalance": 4270
  }
}
```

### Get Monthly Breakdown
**GET** `/reports/monthly`
**Protected:** Yes

**Query Parameters:**
- `month` (int, optional)
- `year` (int, optional)

**Response (200):**
```json
{
  "success": true,
  "month": 1,
  "year": 2024,
  "transactions": {
    "income": [...],
    "expense": [...]
  },
  "totals": {
    "income": 5000,
    "expense": 1530
  }
}
```

### Get Expected vs Actual
**GET** `/reports/expected-vs-actual`
**Protected:** Yes

**Query Parameters:**
- `month` (int, optional)
- `year` (int, optional)

**Response (200):**
```json
{
  "success": true,
  "month": 1,
  "year": 2024,
  "comparison": {
    "actual": {
      "income": 5000,
      "expenses": 1530,
      "balance": 3470
    },
    "expected": {
      "income": 800,
      "expenses": 0,
      "balance": 800
    },
    "difference": {
      "income": -4200,
      "expenses": -1530,
      "balance": -2670
    }
  }
}
```

### Get Category Summary
**GET** `/reports/categories`
**Protected:** Yes

**Query Parameters:**
- `month` (int, optional)
- `year` (int, optional)
- `type` (string, optional) - "income" or "expense"

**Response (200):**
```json
{
  "success": true,
  "month": 1,
  "year": 2024,
  "type": "expense",
  "total": 1530,
  "categories": [
    {
      "categoryId": "60d5ec49c1234567890123",
      "categoryName": "Food",
      "color": "#EF4444",
      "limit": 500,
      "total": 150,
      "count": 1,
      "percentage": "9.80"
    }
  ]
}
```

---

## Health Check

### Server Status
**GET** `/health`

**Response (200):**
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Not authorized to update this resource"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?appName=Cluster0
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

### 3. Seed Database (Optional)
```bash
npm run seed
```

### 4. Start Server
```bash
npm start
```

Server will be running at `http://localhost:5000`

---

## Project Structure
```
src/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── categoryController.js
│   ├── transactionController.js
│   ├── goalController.js
│   └── reportController.js
├── models/
│   ├── User.js
│   ├── Category.js
│   ├── Transaction.js
│   └── Goal.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── categoryRoutes.js
│   ├── transactionRoutes.js
│   ├── goalRoutes.js
│   └── reportRoutes.js
├── middlewares/
│   ├── auth.js
│   └── errorHandler.js
├── utils/
│   ├── validations.js
│   └── calculations.js
├── seeds/
│   └── seedData.js
└── app.js
```

---

## Features

✅ User Authentication (JWT)
✅ User Settings Management
✅ Category Management
✅ Transaction Tracking (Income/Expense)
✅ Goal Tracking & Management
✅ Financial Reports & Analytics
✅ Monthly & Expected vs Actual Analysis
✅ Category-wise Expense Breakdown
✅ Pagination Support
✅ Input Validation (Joi)
✅ Error Handling
✅ CORS Support
✅ Security Headers (Helmet)

---

## Security Features
- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes with middleware
- Input validation on all endpoints
- CORS enabled
- Security headers with Helmet
- MongoDB connection string from environment variables

---

## License
ISC
