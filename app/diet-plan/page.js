"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function DietPlanPage() {
  const [dietPlan, setDietPlan] = useState({
    goal: "weight-loss",
    activityLevel: "moderate",
    dietType: "balanced",
    dailyCalories: 2000,
    proteinPercentage: 30,
    carbsPercentage: 50,
    fatPercentage: 20,
  })

  const handleInputChange = (field, value) => {
    setDietPlan((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const calculateMacros = () => {
    const protein = Math.round((dietPlan.dailyCalories * (dietPlan.proteinPercentage / 100)) / 4)
    const carbs = Math.round((dietPlan.dailyCalories * (dietPlan.carbsPercentage / 100)) / 4)
    const fat = Math.round((dietPlan.dailyCalories * (dietPlan.fatPercentage / 100)) / 9)

    return { protein, carbs, fat }
  }

  const macros = calculateMacros()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Personal Diet Plan</h1>
            <p className="text-muted-foreground">Create a customized nutrition plan based on your goals</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Goals</CardTitle>
              <CardDescription>Tell us about your fitness goals and lifestyle</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="goal">Primary Goal</Label>
                <Select value={dietPlan.goal} onValueChange={(value) => handleInputChange("goal", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weight-loss">Weight Loss</SelectItem>
                    <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="athletic">Athletic Performance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activity">Activity Level</Label>
                <Select
                  value={dietPlan.activityLevel}
                  onValueChange={(value) => handleInputChange("activityLevel", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary (Little exercise)</SelectItem>
                    <SelectItem value="light">Light (1-3 days/week)</SelectItem>
                    <SelectItem value="moderate">Moderate (3-5 days/week)</SelectItem>
                    <SelectItem value="active">Active (6-7 days/week)</SelectItem>
                    <SelectItem value="very-active">Very Active (Intense training)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="diet-type">Diet Type</Label>
                <Select value={dietPlan.dietType} onValueChange={(value) => handleInputChange("dietType", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="balanced">Balanced</SelectItem>
                    <SelectItem value="low-carb">Low Carb</SelectItem>
                    <SelectItem value="high-protein">High Protein</SelectItem>
                    <SelectItem value="keto">Keto</SelectItem>
                    <SelectItem value="vegan">Vegan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="calories">Daily Calorie Target</Label>
                <Input
                  id="calories"
                  type="number"
                  value={dietPlan.dailyCalories}
                  onChange={(e) => handleInputChange("dailyCalories", Number(e.target.value))}
                  min="1200"
                  max="5000"
                  step="100"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Macronutrient Distribution</CardTitle>
              <CardDescription>Adjust your macro percentages</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Protein</Label>
                  <span className="text-sm font-medium">{dietPlan.proteinPercentage}%</span>
                </div>
                <Input
                  type="range"
                  min="10"
                  max="50"
                  value={dietPlan.proteinPercentage}
                  onChange={(e) => handleInputChange("proteinPercentage", Number(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">{macros.protein}g per day</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Carbs</Label>
                  <span className="text-sm font-medium">{dietPlan.carbsPercentage}%</span>
                </div>
                <Input
                  type="range"
                  min="20"
                  max="70"
                  value={dietPlan.carbsPercentage}
                  onChange={(e) => handleInputChange("carbsPercentage", Number(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">{macros.carbs}g per day</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Fat</Label>
                  <span className="text-sm font-medium">{dietPlan.fatPercentage}%</span>
                </div>
                <Input
                  type="range"
                  min="10"
                  max="40"
                  value={dietPlan.fatPercentage}
                  onChange={(e) => handleInputChange("fatPercentage", Number(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">{macros.fat}g per day</p>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium mb-2">Your Daily Targets</h4>
                <div className="space-y-1 text-sm">
                  <div>Calories: {dietPlan.dailyCalories} kcal</div>
                  <div>Protein: {macros.protein}g</div>
                  <div>Carbs: {macros.carbs}g</div>
                  <div>Fat: {macros.fat}g</div>
                </div>
              </div>

              <Button className="w-full">Save Diet Plan</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
