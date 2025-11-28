# Aiven MySQL Backend Integration Guide

## Overview

This guide walks you through setting up the Node.js backend connected to Aiven MySQL for user registration and financial profile management.

## Prerequisites

- Node.js >= 16
- Access to your Aiven MySQL service details
- Aiven CA certificate downloaded locally

## Setup Instructions

### 1. Download Aiven CA Certificate

1. Go to your Aiven Console (https://console.aiven.io)
2. Navigate to your MySQL service
3. Click **Connection info**
4. Under **CA Certificate**, click **Download** and save as `aiven-ca.pem` in your project root

Verify the certificate exists:
\`\`\`bash
ls -la aiven-ca.pem
\`\`\`

### 2. Configure Environment Variables

1. Copy `.env.example` to `.env`:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

2. Fill in your Aiven credentials from the Connection Info tab:
   \`\`\`env
   DB_HOST=your-actual-host.aivencloud.com
   DB_PORT=28852
   DB_USER=avnadmin
   DB_PASS=your-actual-password
   DB_NAME=defaultdb
   AIVEN_CA_PATH=./aiven-ca.pem
   \`\`\`

### 3. Install Dependencies

Ensure `mysql2` and `zod` are installed:
\`\`\`bash
npm install mysql2 zod
# or
pnpm add mysql2 zod
\`\`\`

### 4. Run Database Migrations

Create the `users`, `financial_profiles`, and `transactions` tables:

**Using Node/tsx:**
\`\`\`bash
npx tsx scripts/run-migrations.ts
\`\`\`

**Or manually using MySQL client:**
\`\`\`bash
mysql -h your-host.aivencloud.com -u avnadmin -p defaultdb < migrations/001_init_schema.sql
\`\`\`

You should see:
\`\`\`
✓ Migrations completed successfully!
\`\`\`

### 5. Start the Development Server

\`\`\`bash
npm run dev
# or
pnpm dev
\`\`\`

Server runs on `http://localhost:3000`

## API Endpoints

### POST /api/auth/register

Register a new user and create their financial profile.

**Request Body:**
\`\`\`json
{
  "name": "John Doe",
  "email": "john@example.com",
  "initial_balance": 5000,
  "avg_monthly_income": 3500,
  "income_frequency": "biweekly",
  "currency": "USD"
}
\`\`\`

**Response (Success - 201):**
\`\`\`json
{
  "ok": true,
  "userId": 1,
  "profileId": 1
}
\`\`\`

**Response (Error - 400):**
\`\`\`json
{
  "ok": false,
  "error": "Validation error: Invalid email address"
}
\`\`\`

### GET /api/auth/users

Fetch all registered users with their financial profiles.

**Response:**
\`\`\`json
{
  "ok": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "initial_balance": 5000,
      "avg_monthly_income": 3500,
      "income_frequency": "biweekly",
      "currency": "USD",
      "created_at": "2025-01-15T10:30:00.000Z"
    }
  ]
}
\`\`\`

## Testing with cURL

### Register a user:
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "initial_balance": 5000,
    "avg_monthly_income": 3500,
    "income_frequency": "biweekly",
    "currency": "USD"
  }'
\`\`\`

### Fetch all users:
\`\`\`bash
curl http://localhost:3000/api/auth/users
\`\`\`

## Testing with Postman

1. Import `postman-collection.json` into Postman
2. Update the base URL if needed (default: `http://localhost:3000`)
3. Run the **Register User** request
4. Run the **Get All Users** request to verify

## Database Schema

### users table
- `id` (INT, PK, AUTO_INCREMENT)
- `name` (VARCHAR 255, NOT NULL)
- `email` (VARCHAR 255, UNIQUE, NOT NULL)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### financial_profiles table
- `id` (INT, PK, AUTO_INCREMENT)
- `user_id` (INT, FK → users.id)
- `initial_balance` (DECIMAL 12,2)
- `avg_monthly_income` (DECIMAL 12,2)
- `income_frequency` (VARCHAR 50) - Options: daily, weekly, biweekly, monthly, variable
- `currency` (VARCHAR 3) - Default: USD
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### transactions table (for future use)
- `id` (INT, PK, AUTO_INCREMENT)
- `user_id` (INT, FK → users.id)
- `merchant` (VARCHAR 255)
- `category` (VARCHAR 100)
- `amount` (DECIMAL 12,2)
- `type` (ENUM: income, expense)
- `description` (TEXT)
- `date` (DATE)
- `created_at` (TIMESTAMP)

## Security Notes

✓ **No hardcoded credentials** - All DB config from environment variables  
✓ **SSL/TLS enabled** - Uses AIVEN_CA_PATH for secure connections  
✓ **Parameterized queries** - Prevents SQL injection  
✓ **Connection pooling** - Efficient resource management  
✓ **Input validation** - Zod schema validation on all inputs  
✓ **Duplicate handling** - Gracefully handles duplicate emails  

## Troubleshooting

### Error: "CA certificate not found"
- Ensure `aiven-ca.pem` is in your project root
- Check `AIVEN_CA_PATH` in `.env` points to the correct location

### Error: "Unknown database"
- Verify `DB_NAME` in `.env` matches your Aiven database (usually `defaultdb`)

### Error: "Access denied for user"
- Check `DB_USER` and `DB_PASS` in `.env`
- Verify credentials in Aiven Console

### Error: "Connection refused"
- Ensure dev server is running (`npm run dev`)
- Check `DB_HOST` and `DB_PORT` are correct from Aiven Connection Info

## Next Steps

1. Integrate registration endpoint with your frontend login/onboarding flow
2. Add JWT-based authentication for session management
3. Create additional endpoints for transactions CRUD operations
4. Implement user profile update endpoints
5. Add financial analytics queries leveraging the transactions table

## Support

For Aiven-specific issues, refer to: https://aiven.io/help
For Next.js API routes: https://nextjs.org/docs/app/building-your-application/routing/route-handlers
