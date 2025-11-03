"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useProgressStore } from "@/lib/progress-store"

export function ProgressCharts() {
  const { getProgressForDateRange, getWeightForDateRange } = useProgressStore()

  // Get last 30 days of data
  const endDate = new Date().toISOString().split("T")[0]
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - 29)
  const startDateStr = startDate.toISOString().split("T")[0]

  const nutritionData = useMemo(() => {
    const progress = getProgressForDateRange(startDateStr, endDate)
    return progress.map((day) => ({
      date: new Date(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      calories: day.nutrition.calories,
      protein: day.nutrition.protein,
      carbs: day.nutrition.carbs,
      fat: day.nutrition.fat,
      fiber: day.nutrition.fiber,
    }))
  }, [getProgressForDateRange, startDateStr, endDate])

  const weightData = useMemo(() => {
    const weights = getWeightForDateRange(startDateStr, endDate)
    return weights.map((entry) => ({
      date: new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      weight: entry.weight,
    }))
  }, [getWeightForDateRange, startDateStr, endDate])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Calorie Intake Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={nutritionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="calories" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Macronutrient Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={nutritionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="protein" stroke="#82ca9d" strokeWidth={2} name="Protein (g)" />
              <Line type="monotone" dataKey="carbs" stroke="#ffc658" strokeWidth={2} name="Carbs (g)" />
              <Line type="monotone" dataKey="fat" stroke="#ff7300" strokeWidth={2} name="Fat (g)" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {weightData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Weight Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
