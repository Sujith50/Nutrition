# Nutrition Tracking System - Setup Guide

## Database Setup

### 1. Configure Environment Variables

Create a `.env.local` file in the root directory with your Neon PostgreSQL connection string:

\`\`\`env
DATABASE_URL="postgresql://neondb_owner:npg_xd9Bz0TZGtQf@ep-small-night-a1fi62gj-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Generate Prisma Client

\`\`\`bash
npm run db:generate
\`\`\`

### 4. Run Database Migrations

\`\`\`bash
npm run db:push
\`\`\`

This will create all the necessary tables in your PostgreSQL database.

### 5. Seed Initial Data

\`\`\`bash
npx prisma db seed
\`\`\`

This will populate the database with initial food items, categories, and nutrition data.

### 6. Verify Database Setup

\`\`\`bash
npm run db:studio
\`\`\`

This opens Prisma Studio where you can view and manage your database.

## Features

### Authentication
- User registration and login with Prisma-based authentication
- Password hashing with bcryptjs
- User profiles with nutrition goals

### Food Database
- Pre-populated food database with 13+ common foods
- Add custom foods with nutrition information
- Search foods by name, category, or nutrition values
- Food images for visual identification

### Meal Tracking
- Log meals by type (breakfast, lunch, dinner, snacks)
- Track nutrition per meal
- View daily nutrition summary
- Customize daily nutrition goals

### Admin Dashboard
- View all users and their nutrition data
- Monitor client progress
- Track meal compliance

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `PATCH /api/users/[id]` - Update user profile

### Foods
- `GET /api/foods/search?q=query` - Search foods
- `POST /api/foods/add` - Add new food to database
- `GET /api/foods` - Get all foods

### Meals
- `POST /api/meals` - Create meal entry
- `GET /api/meals?userId=id` - Get user meals
- `DELETE /api/meals/[id]` - Delete meal

## Development

Start the development server:

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Troubleshooting

### Database Connection Issues
- Verify your DATABASE_URL is correct
- Check that your Neon database is active
- Ensure your IP is whitelisted in Neon

### Migration Errors
- Run `npm run db:push` to sync schema
- Check Prisma logs for detailed errors

### Seed Errors
- Ensure database is properly migrated first
- Check that food data doesn't already exist
