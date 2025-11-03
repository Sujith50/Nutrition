import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get("q") || ""
    const category = searchParams.get("category")
    const maxCalories = searchParams.get("maxCalories")
    const minProtein = searchParams.get("minProtein")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    // Build where clause for filtering
    const where: any = {}

    if (query) {
      where.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { brand: { contains: query, mode: "insensitive" } },
      ]
    }

    if (maxCalories) {
      where.calories = { lte: Number.parseFloat(maxCalories) }
    }

    if (minProtein) {
      where.protein = { gte: Number.parseFloat(minProtein) }
    }

    // Search foods from database
    const foods = await prisma.food.findMany({
      where,
      take: limit,
      orderBy: [{ name: "asc" }],
    })

    return NextResponse.json(foods)
  } catch (error) {
    console.error("[v0] Food search error:", error)
    return NextResponse.json({ error: "Search failed" }, { status: 500 })
  }
}
