import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const days = Number.parseInt(searchParams.get("days") || "30")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const endDate = new Date()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    // Get meals with nutrition data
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
        date: "asc",
      },
    })

    // Get weight entries
    const weightEntries = await prisma.weightEntry.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: {
        date: "asc",
      },
    })

    // Get user goals
    const userGoals = await prisma.nutritionGoal.findFirst({
      where: {
        userId,
        isActive: true,
      },
    })

    // Process daily nutrition data
    const dailyNutrition = new Map()

    meals.forEach((meal) => {
      const dateKey = meal.date.toISOString().split("T")[0]

      if (!dailyNutrition.has(dateKey)) {
        dailyNutrition.set(dateKey, {
          date: dateKey,
          calories: 0,
          protein: 0,
          carbs: 0,
          fat: 0,
          fiber: 0,
          sodium: 0,
          mealCount: 0,
        })
      }

      const dayData = dailyNutrition.get(dateKey)
      dayData.mealCount++

      meal.items.forEach((item) => {
        const multiplier = item.quantity / 100 // assuming nutrition is per 100g
        dayData.calories += item.food.calories * multiplier
        dayData.protein += item.food.protein * multiplier
        dayData.carbs += item.food.carbs * multiplier
        dayData.fat += item.food.fat * multiplier
        dayData.fiber += (item.food.fiber || 0) * multiplier
        dayData.sodium += (item.food.sodium || 0) * multiplier
      })
    })

    // Calculate analytics
    const nutritionData = Array.from(dailyNutrition.values())
    const totalDays = nutritionData.length

    const averages = nutritionData.reduce(
      (acc, day) => ({
        calories: acc.calories + day.calories,
        protein: acc.protein + day.protein,
        carbs: acc.carbs + day.carbs,
        fat: acc.fat + day.fat,
        fiber: acc.fiber + day.fiber,
        sodium: acc.sodium + day.sodium,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0 },
    )

    if (totalDays > 0) {
      Object.keys(averages).forEach((key) => {
        averages[key] = Math.round((averages[key] / totalDays) * 10) / 10
      })
    }

    // Calculate goal achievement rates
    let goalAchievements = 0
    let totalGoalChecks = 0

    if (userGoals) {
      nutritionData.forEach((day) => {
        const goals = [
          { current: day.calories, target: userGoals.calories, tolerance: 0.1 },
          { current: day.protein, target: userGoals.protein, tolerance: 0.1 },
          { current: day.carbs, target: userGoals.carbs, tolerance: 0.2 },
          { current: day.fat, target: userGoals.fat, tolerance: 0.2 },
        ]

        goals.forEach((goal) => {
          totalGoalChecks++
          const percentage = goal.current / goal.target
          if (percentage >= 1 - goal.tolerance && percentage <= 1 + goal.tolerance) {
            goalAchievements++
          }
        })
      })
    }

    const goalAchievementRate = totalGoalChecks > 0 ? Math.round((goalAchievements / totalGoalChecks) * 100) : 0

    // Calculate streak
    let streak = 0
    const today = new Date()
    for (let i = 0; i < days; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(checkDate.getDate() - i)
      const dateKey = checkDate.toISOString().split("T")[0]

      if (dailyNutrition.has(dateKey) && dailyNutrition.get(dateKey).calories > 0) {
        streak++
      } else {
        break
      }
    }

    return NextResponse.json({
      nutritionData,
      weightData: weightEntries,
      averages,
      goalAchievementRate,
      streak,
      userGoals,
      totalDays,
    })
  } catch (error) {
    console.error("Error fetching analytics:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
