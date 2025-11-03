import { prisma } from "@/lib/prisma";
import { type NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  try {
    const updates = await request.json();

    if (!updates?.id) {
      return NextResponse.json(
        { error: "Missing 'id' field in request body" },
        { status: 400 }
      );
    }

    // Use upsert to update if exists, otherwise create new
    const user = await prisma.nutritionGoal.upsert({
      where: { id: updates.id },
      update: updates,
      create: updates,
    });

    return NextResponse.json({
      userId: user.id,
      calories: user.calories,
      protein: user.protein,
      carbs: user.carbs,
      fat: user.fat,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (error) {
    console.error("[v0] Upsert user error:", error);
    return NextResponse.json(
      { error: "Failed to update or create user" },
      { status: 500 }
    );
  }
}
export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  const goal = await prisma.nutritionGoal.findFirst({
    where: { userId: userId },
  });
  return NextResponse.json(goal || {}); // Return empty object if none
}
