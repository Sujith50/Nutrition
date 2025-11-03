"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  DEFAULT_DAILY_GOALS,
  calculateGoalPercentage,
  getNutritionStatus,
} from "@/lib/nutrition-utils";
import { useMealStore } from "@/lib/meal-store";
import { useUser } from "@/contexts/user-context";
import { useEffect, useState } from "react";

export function NutritionDashboard() {
  const { user } = useUser();
  const getTotalNutrition = useMealStore((state) => state.getTotalNutrition);
  const currentNutrition = getTotalNutrition();
  const [goals, setGoals] = useState();

  useEffect(() => {
    // define async function inside useEffect
    const fetchGoals = async () => {
      if (!user?.id) return;

      try {
        const res = await fetch(`/api/nutrition?userId=${user.id}`);
        const data = await res.json();
        setGoals(data || DEFAULT_DAILY_GOALS);
      } catch (err) {
        console.error("Failed to fetch goals:", err);
      }
    };

    fetchGoals(); // call the async function
  }, [user]);

  const nutritionItems = [
    {
      name: "Calories",
      current: currentNutrition.calories,
      goal: goals?.calories,
      unit: "",
    },
    {
      name: "Protein",
      current: currentNutrition.protein,
      goal: goals?.protein,
      unit: "g",
    },
    {
      name: "Carbs",
      current: currentNutrition.carbs,
      goal: goals?.carbs,
      unit: "g",
    },
    {
      name: "Fat",
      current: currentNutrition.fat,
      goal: goals?.fat,
      unit: "g",
    },
    {
      name: "Fiber",
      current: currentNutrition.fiber,
      goal: goals?.fiber,
      unit: "g",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {nutritionItems?.map((item, i) => {
          const percentage = calculateGoalPercentage(item.current, item.goal);
          const status = getNutritionStatus(item.current, item.goal);

          return (
            <div key={i}>
              <div className="flex justify-between items-center text-sm mb-2">
                <div className="flex items-center gap-2">
                  <span>{item?.name}</span>
                  {status === "over" && (
                    <Badge variant="destructive" className="text-xs">
                      Over
                    </Badge>
                  )}
                  {status === "good" && (
                    <Badge variant="default" className="text-xs">
                      Good
                    </Badge>
                  )}
                </div>
                <span>
                  {item.current}
                  {item.unit} / {item.goal}
                  {item.unit}
                </span>
              </div>
              <Progress
                value={Math.min(percentage, 100)}
                className={status === "over" ? "bg-destructive/20" : ""}
              />
              <div className="text-xs text-muted-foreground mt-1">
                {percentage}% of daily goal
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
