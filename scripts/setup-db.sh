#!/bin/bash

# Setup script for Neon PostgreSQL database with Prisma

echo "🚀 Setting up Nutrition Tracker Database..."
echo ""

# Check if .env.local exists
if [ ! -f .env ]; then
  echo "❌ Error: .env.local file not found!"
  echo "Please create .env.local with your DATABASE_URL"
  exit 1
fi

echo "📦 Installing Prisma dependencies..."
npm install @prisma/client prisma

echo ""
echo "🔄 Running Prisma migrations..."
npx prisma migrate deploy

echo ""
echo "🌱 Seeding database with initial data..."
npx prisma db seed

echo ""
echo "✅ Database setup complete!"
echo ""
echo "📊 View your database with:"
echo "   npx prisma studio"
