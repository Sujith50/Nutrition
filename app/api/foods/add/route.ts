import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const {
      name,
      brand,
      category,
      calories,
      protein,
      carbs,
      fat,
      fiber,
      sugar,
      sodium,
      image,
      servingSize,
      servingWeight,
    } = await request.json()

    // Validate required fields
    if (!name || calories === undefined || protein === undefined || carbs === undefined || fat === undefined) {
      return NextResponse.json(
        { error: "Missing required fields: name, calories, protein, carbs, fat" },
        { status: 400 },
      )
    }

    // Create food
    const food = await prisma.food.create({
      data: {
        name,
        brand,
        category,
        calories,
        protein,
        carbs,
        fat,
        fiber,
        sugar,
        sodium,
        image,
        servingSize,
        servingWeight,
      },
    })

    return NextResponse.json(food, { status: 201 })
  } catch (error) {
    console.error("[v0] Add food error:", error)
    return NextResponse.json({ error: "Failed to add food" }, { status: 500 })
  }
}
