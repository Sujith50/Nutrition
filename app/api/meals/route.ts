import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const date = searchParams.get("date")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const startDate = date ? new Date(date) : new Date()
    startDate.setHours(0, 0, 0, 0)

    const endDate = new Date(startDate)
    endDate.setHours(23, 59, 59, 999)

    const meals = await prisma.meal.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        items: {
          include: {
            food: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    })

    return NextResponse.json(meals)
  } catch (error) {
    console.error("Error fetching meals:", error)
    return NextResponse.json({ error: "Failed to fetch meals" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, name, mealType, date, items } = body

    if (!userId || !name || !mealType || !items) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const meal = await prisma.meal.create({
      data: {
        userId,
        name,
        mealType,
        date: new Date(date || new Date()),
        items: {
          create: items.map((item: any) => ({
            foodId: item.foodId,
            quantity: item.quantity,
          })),
        },
      },
      include: {
        items: {
          include: {
            food: true,
          },
        },
      },
    })

    return NextResponse.json(meal)
  } catch (error) {
    console.error("Error creating meal:", error)
    return NextResponse.json({ error: "Failed to create meal" }, { status: 500 })
  }
}
