"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/navigation";
import { NutritionDashboard } from "@/components/nutrition-dashboard";
import { MealLogger } from "@/components/meal-logger";
import { FoodSearch } from "@/components/food-search";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Utensils, Search, Target } from "lucide-react";
import { GoalsModal } from "@/components/goals-modal";
import { useUser } from "@/contexts/user-context";

export default function HomePage() {
  const [isGoalsModalOpen, setIsGoalsModalOpen] = useState(false);
  const { user } = useUser();
  const [goal, setGoal] = useState(null);

  useEffect(() => {
    if (!user?.id) return; // Wait until user is loaded

    const fetchGoal = async () => {
      const res = await fetch(`/api/nutrition?userId=${user.id}`);
      if (!res.ok) return;
      const data = await res.json();
      setGoal(data);
    };

    fetchGoal();
  }, [user, isGoalsModalOpen]);
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Nutrition Dashboard
          </h2>
          <p className="text-muted-foreground">
            Track your daily nutrition and reach your health goals.
          </p>
        </div>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger
              value="overview"
              className="flex items-center gap-2 cursor-pointer"
            >
              <TrendingUp className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="meals"
              className="flex items-center gap-2 cursor-pointer"
            >
              <Utensils className="h-4 w-4" />
              Meals
            </TabsTrigger>
            <TabsTrigger
              value="search"
              className="flex items-center gap-2 cursor-pointer"
            >
              <Search className="h-4 w-4" />
              Food Search
            </TabsTrigger>
            <TabsTrigger
              value="goals"
              className="flex items-center gap-2 cursor-pointer"
            >
              <Target className="h-4 w-4" />
              Goals
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <NutritionDashboard />

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>
                    Common tasks to help you track your nutrition
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    className="w-full justify-start"
                    onClick={() => {
                      const tabsList =
                        document.querySelector('[role="tablist"]');
                      const mealsTab =
                        tabsList?.querySelector('[value="meals"]');
                      mealsTab?.click();
                    }}
                  >
                    <Utensils className="w-4 h-4 mr-2" />
                    Log a Meal
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-transparent"
                    onClick={() => {
                      const tabsList =
                        document.querySelector('[role="tablist"]');
                      const searchTab =
                        tabsList?.querySelector('[value="search"]');
                      searchTab?.click();
                    }}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Search Foods
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-transparent"
                    onClick={() => {
                      window.location.href = "/progress";
                    }}
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Progress
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Meals Tab */}
          <TabsContent value="meals">
            <MealLogger />
          </TabsContent>

          {/* Food Search Tab */}
          <TabsContent value="search">
            <FoodSearch />
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals">
            <Card>
              <CardHeader>
                <CardTitle>Nutrition Goals</CardTitle>
                <CardDescription>
                  Customize your daily nutrition targets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Daily Calories
                      </label>
                      <div className="text-2xl font-bold">{goal?.calories}</div>
                      <p className="text-xs text-muted-foreground">
                        Recommended for your profile
                      </p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Protein Goal
                      </label>
                      <div className="text-2xl font-bold">{goal?.protein}g</div>
                      <p className="text-xs text-muted-foreground">
                        30% of total calories
                      </p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Carbs Goal</label>
                      <div className="text-2xl font-bold">{goal?.carbs}g</div>
                      <p className="text-xs text-muted-foreground">
                        50% of total calories
                      </p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Fat Goal</label>
                      <div className="text-2xl font-bold">{goal?.fat}g</div>
                      <p className="text-xs text-muted-foreground">
                        20% of total calories
                      </p>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button
                      className="w-full cursor-pointer"
                      onClick={() => setIsGoalsModalOpen(true)}
                    >
                      Customize Goals
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <GoalsModal
        isOpen={isGoalsModalOpen}
        onClose={() => setIsGoalsModalOpen(false)}
      />
    </div>
  );
}
