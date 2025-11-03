# Database Setup Guide

## Prerequisites
- Node.js 16+ installed
- Neon PostgreSQL account and database created
- Your Neon connection string

## Setup Steps

### 1. Configure Environment Variables
Create a `.env.local` file in the root directory with your Neon PostgreSQL URL:

\`\`\`
DATABASE_URL="postgresql://neondb_owner:npg_xd9Bz0TZGtQf@ep-small-night-a1fi62gj-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
npm install @prisma/client prisma
\`\`\`

### 3. Create Database Tables
Run Prisma migrations to create all tables:

\`\`\`bash
npx prisma migrate deploy
\`\`\`

If this is your first time, you may need to create the initial migration:
\`\`\`bash
npx prisma migrate dev --name init
\`\`\`

### 4. Seed Sample Data
Populate the database with sample foods:

\`\`\`bash
npx prisma db seed
\`\`\`

### 5. Verify Setup
View your database schema and data:

\`\`\`bash
npx prisma studio
\`\`\`

This opens a web interface at `http://localhost:5555` where you can view and manage your data.

## Database Schema

### Users
- Stores user accounts with roles (USER/ADMIN)
- Tracks creation and update timestamps

### Foods
- Comprehensive food database with nutritional information
- Includes calories, macronutrients, and micronutrients per 100g
- Supports barcode scanning

### Meals
- User meal logs with meal type (BREAKFAST, LUNCH, DINNER, SNACK)
- Linked to specific dates for daily tracking

### Meal Items
- Individual food items within meals
- Tracks quantity in grams

### Weight Entries
- User weight tracking over time
- Useful for progress monitoring

### Nutrition Goals
- User-specific daily nutrition targets
- Supports multiple active goals

## Troubleshooting

### Connection Issues
- Verify your DATABASE_URL is correct
- Check that your Neon database is active
- Ensure SSL mode is enabled in the connection string

### Migration Errors
- Delete `.env.local` and recreate it with the correct URL
- Run `npx prisma migrate reset` to reset the database (⚠️ deletes all data)

### Seed Errors
- Ensure migrations have been run first
- Check that the database tables exist with `npx prisma studio`

## Next Steps

1. Update the meal logging components to use Prisma queries
2. Create API routes for CRUD operations
3. Connect the dashboard to real database data
4. Implement user authentication with role-based access
