"use client";

import { Navigation } from "@/components/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  Calendar,
  Target,
  TrendingUp,
  Utensils,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { useUser } from "@/contexts/user-context";
import { useMealStore } from "@/lib/meal-store";

// Mock client data - in a real app, this would come from your database
const mockClientData = {
  1: {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    joinDate: "2024-01-15",
    lastActive: "2024-01-20",
    calorieGoal: 1800,
    currentCalories: 1650,
    streak: 12,
    status: "active",
    weeklyProgress: [
      { day: "Mon", calories: 1750, goal: 1800 },
      { day: "Tue", calories: 1820, goal: 1800 },
      { day: "Wed", calories: 1650, goal: 1800 },
      { day: "Thu", calories: 1900, goal: 1800 },
      { day: "Fri", calories: 1720, goal: 1800 },
      { day: "Sat", calories: 1680, goal: 1800 },
      { day: "Sun", calories: 1650, goal: 1800 },
    ],
    recentMeals: [
      {
        time: "8:30 AM",
        meal: "Breakfast",
        items: "Oatmeal with berries, Greek yogurt",
        calories: 420,
      },
      {
        time: "12:45 PM",
        meal: "Lunch",
        items: "Grilled chicken salad, quinoa",
        calories: 580,
      },
      {
        time: "3:15 PM",
        meal: "Snack",
        items: "Apple with almond butter",
        calories: 190,
      },
      {
        time: "7:00 PM",
        meal: "Dinner",
        items: "Salmon, roasted vegetables, brown rice",
        calories: 460,
      },
    ],
    macros: {
      protein: { current: 125, goal: 135, percentage: 93 },
      carbs: { current: 180, goal: 200, percentage: 90 },
      fat: { current: 65, goal: 70, percentage: 93 },
    },
  },
};

export default function ClientDetailPage({ params }) {
  const clientId = Number.parseInt(params.id);

  const client = mockClientData[1];
  const { user } = useUser();
  const [goal, setGoal] = useState(null);

  useEffect(() => {
    if (!params?.id) return; // Wait until user is loaded

    const fetchGoal = async () => {
      const res = await fetch(`/api/nutrition?userId=${params.id}`);
      if (!res.ok) return;
      const data = await res.json();
      setGoal(data);
    };

    fetchGoal();
  }, [params]);

  const { meals, removeFoodFromMeal, getMealNutrition, loadMealsFromDatabase } =
    useMealStore();
  useEffect(() => {
    const userId = params?.id; // replace with real user
    const today = new Date().toISOString().split("T")[0];
    loadMealsFromDatabase(userId, today);
  }, [loadMealsFromDatabase]);

  console.log(meals);
  if (!client) {
    notFound();
  }

  const calorieProgress = (client.currentCalories / goal?.calories) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Admin Dashboard
            </Button>
          </Link>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            {user?.name}
          </h2>
          <p className="text-muted-foreground">
            Detailed nutrition tracking and progress
          </p>
        </div>

        {/* Client Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Today's Progress
              </CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">
                {client.currentCalories} cal
              </div>
              <Progress value={calorieProgress} className="mb-2" />
              <p className="text-xs text-muted-foreground">
                {client.calorieGoal - client.currentCalories} cal remaining
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Current Streak
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{client.streak} days</div>
              <p className="text-xs text-muted-foreground">
                Joined {new Date(goal?.createdAt).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Badge
                variant={
                  client.status === "active"
                    ? "default"
                    : client.status === "over_goal"
                    ? "destructive"
                    : "secondary"
                }
                className="mb-2"
              >
                {client.status === "active"
                  ? "On Track"
                  : client.status === "over_goal"
                  ? "Over Goal"
                  : "Under Goal"}
              </Badge>
              <p className="text-xs text-muted-foreground">
                Last active: {new Date(goal?.updatedAt).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Macronutrient Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Macronutrient Breakdown</CardTitle>
              <CardDescription>
                Today's macro targets vs actual intake
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Protein</span>
                  <span>
                    {client.macros.protein.current}g / {goal?.protein}g
                  </span>
                </div>
                <Progress
                  value={client.macros.protein.percentage}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Carbohydrates</span>
                  <span>
                    {client.macros.carbs.current}g / {goal?.carbs}g
                  </span>
                </div>
                <Progress
                  value={client.macros.carbs.percentage}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Fat</span>
                  <span>
                    {client.macros.fat.current}g / {goal?.fat}g
                  </span>
                </div>
                <Progress
                  value={client.macros.fat.percentage}
                  className="h-2"
                />
              </div>
            </CardContent>
          </Card>

          {/* Recent Meals */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Meals</CardTitle>
              <CardDescription>
                Recent meal entries and calorie breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {meals?.breakfast?.map((meal, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Utensils className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{"breakfast"}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(meal?.addedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">
                        {meal.nutrition.calories} cal
                      </p>
                      <p className="text-xs text-muted-foreground truncate max-w-32">
                        {meal.nutrition?.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {meals?.lunch?.map((meal, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Utensils className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">lunch</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(meal?.addedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">
                        {meal.nutrition.calories} cal
                      </p>
                      <p className="text-xs text-muted-foreground truncate max-w-32">
                        {meal.nutrition?.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {meals?.dinner?.map((meal, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Utensils className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{"Dinner"}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(meal?.addedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">
                        {meal.nutrition.calories} cal
                      </p>
                      <p className="text-xs text-muted-foreground truncate max-w-32">
                        {meal.nutrition?.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {meals?.snacks?.map((meal, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Utensils className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{"snacks"}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(meal?.addedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">{meal.calories} cal</p>
                      <p className="text-xs text-muted-foreground truncate max-w-32">
                        {meal.nutrition?.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Progress Chart */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Weekly Calorie Tracking</CardTitle>
            <CardDescription>
              Daily calorie intake vs goals for the past week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {client.weeklyProgress.map((day, index) => (
                <div key={index} className="text-center">
                  <p className="text-xs text-muted-foreground mb-2">
                    {day.day}
                  </p>
                  <div className="h-32 bg-muted rounded-lg relative overflow-hidden">
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-primary/20 transition-all"
                      style={{ height: `${(day.goal / 2000) * 100}%` }}
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-primary transition-all"
                      style={{ height: `${(day.calories / 2000) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs mt-2 font-medium">{day.calories}</p>
                  <p className="text-xs text-muted-foreground">/{day.goal}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
