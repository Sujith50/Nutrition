"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Target, Calendar } from "lucide-react"
import { useProgressStore } from "@/lib/progress-store"

export function ProgressSummary() {
  const { getStreakCount, getGoalAchievementRate, getWeeklyAverage, currentWeight, userGoals } = useProgressStore()

  const streak = getStreakCount()
  const achievementRate7Days = getGoalAchievementRate(7)
  const achievementRate30Days = getGoalAchievementRate(30)
  const weeklyAverage = getWeeklyAverage(new Date().toISOString().split("T")[0])

  const stats = [
    {
      title: "Current Streak",
      value: `${streak} days`,
      icon: Calendar,
      description: "Days with logged meals",
    },
    {
      title: "7-Day Goal Rate",
      value: `${achievementRate7Days}%`,
      icon: Target,
      description: "Nutrition goals achieved",
    },
    {
      title: "30-Day Goal Rate",
      value: `${achievementRate30Days}%`,
      icon: TrendingUp,
      description: "Overall goal achievement",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                </div>
                <stat.icon className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {weeklyAverage && (
        <Card>
          <CardHeader>
            <CardTitle>Weekly Average</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Calories</span>
                  <span>
                    {weeklyAverage.calories} / {userGoals.calories}
                  </span>
                </div>
                <Progress value={(weeklyAverage.calories / userGoals.calories) * 100} />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Protein</span>
                  <span>
                    {weeklyAverage.protein}g / {userGoals.protein}g
                  </span>
                </div>
                <Progress value={(weeklyAverage.protein / userGoals.protein) * 100} />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Carbs</span>
                  <span>
                    {weeklyAverage.carbs}g / {userGoals.carbs}g
                  </span>
                </div>
                <Progress value={(weeklyAverage.carbs / userGoals.carbs) * 100} />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Fat</span>
                  <span>
                    {weeklyAverage.fat}g / {userGoals.fat}g
                  </span>
                </div>
                <Progress value={(weeklyAverage.fat / userGoals.fat) * 100} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {currentWeight && userGoals.targetWeight && (
        <Card>
          <CardHeader>
            <CardTitle>Weight Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{currentWeight} kg</p>
                <p className="text-sm text-muted-foreground">Current weight</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold">{userGoals.targetWeight} kg</p>
                <p className="text-sm text-muted-foreground">Target weight</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress to goal</span>
                <span>{Math.abs(currentWeight - userGoals.targetWeight).toFixed(1)} kg to go</span>
              </div>
              <Progress
                value={Math.min(
                  100,
                  Math.max(
                    0,
                    (1 -
                      Math.abs(currentWeight - userGoals.targetWeight) /
                        Math.abs(currentWeight - userGoals.targetWeight)) *
                      100,
                  ),
                )}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
