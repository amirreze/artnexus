# Art Nexus Backend

Secure, scalable Node.js + Express + TypeScript backend for luxury artist management.

## Features

- **Secure Authentication** – JWT, bcrypt, role-based access (admin, director, artist)
- **Admin Dashboard API** – Statistics, application review workflow, artist CRM
- **Production Security** – Helmet, rate limiting, input validation, secure headers, audit logging
- **Type Safety** – Full TypeScript with strict mode
- **Error Handling** – Centralized, structured logging with Winston
- **MongoDB Models** – Rich Artist and Application schemas with proper relationships

## Tech Stack

- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Winston Logging
- Zod-ready validation layer

## Project Structure

```
src/
├── controllers/     # Business logic
├── middleware/      # Auth, error, rate limiting, logging
├── models/          # Mongoose schemas (User, Artist, Application)
├── routes/          # API route definitions
├── types/           # TypeScript interfaces
├── utils/           # Reusable utilities
├── server.ts        # Application entry point
└── config/
```

## Getting Started

1. Copy `.env.example` to `.env` and configure values
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Security Notes

- Change all secrets in production
- Never commit `.env`
- Admin accounts should be created manually in the database for maximum security
- All admin routes are protected by `adminOrDirector` middleware

---

**Backend is now ready for frontend integration or further expansion (file uploads, email service, analytics, etc.).**
