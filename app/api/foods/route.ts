import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    let foods
    if (search) {
      foods = await prisma.food.findMany({
        where: {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { brand: { contains: search, mode: "insensitive" } },
          ],
        },
        take: limit,
        orderBy: { name: "asc" },
      })
    } else {
      foods = await prisma.food.findMany({
        take: limit,
        orderBy: { name: "asc" },
      })
    }

    return NextResponse.json(foods)
  } catch (error) {
    console.error("Error fetching foods:", error)
    return NextResponse.json({ error: "Failed to fetch foods" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, brand, barcode, calories, protein, carbs, fat, fiber, sugar, sodium } = body

    if (!name || calories === undefined || protein === undefined || carbs === undefined || fat === undefined) {
      return NextResponse.json({ error: "Missing required nutrition fields" }, { status: 400 })
    }

    const food = await prisma.food.create({
      data: {
        name,
        brand,
        barcode,
        calories,
        protein,
        carbs,
        fat,
        fiber: fiber || 0,
        sugar: sugar || 0,
        sodium: sodium || 0,
      },
    })

    return NextResponse.json(food)
  } catch (error) {
    console.error("Error creating food:", error)
    return NextResponse.json({ error: "Failed to create food" }, { status: 500 })
  }
}
