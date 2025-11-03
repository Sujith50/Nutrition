"use client";

import { Trash2, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMealStore } from "@/lib/meal-store";
import { useEffect, useState } from "react";
import { FoodSelectionDialog } from "@/components/food-selection-dialog"; // Import FoodSelectionDialog
import { useUser } from "@/contexts/user-context";

export function MealLogger() {
  const { user } = useUser();
  const { meals, removeFoodFromMeal, getMealNutrition, loadMealsFromDatabase } =
    useMealStore();
  const [selectedMealType, setSelectedMealType] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const userId = user?.id; // replace with real user
    const today = new Date().toISOString().split("T")[0];
    loadMealsFromDatabase(userId, today);
  }, [loadMealsFromDatabase]);

  const mealTypes = [
    { key: "breakfast", label: "Breakfast", recommendedTime: "7-9 AM" },
    { key: "lunch", label: "Lunch", recommendedTime: "12-1 PM" },
    { key: "dinner", label: "Dinner", recommendedTime: "6-8 PM" },
    { key: "snacks", label: "Snacks", recommendedTime: "Anytime" },
  ];

  const handleAddFood = (mealType) => {
    setSelectedMealType(mealType);
    setIsDialogOpen(true);
  };

  const isMealMissed = (mealType) => {
    const now = new Date();
    const hour = now.getHours();

    if (mealType === "breakfast" && hour > 10 && meals.breakfast.length === 0)
      return true;
    if (mealType === "lunch" && hour > 14 && meals.lunch.length === 0)
      return true;
    if (mealType === "dinner" && hour > 20 && meals.dinner.length === 0)
      return true;
    return false;
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Today's Meals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mealTypes.map(({ key, label, recommendedTime }) => {
              const mealEntries = meals[key];
              const mealNutrition = getMealNutrition(key);
              const missed = isMealMissed(key);
              console.log(mealEntries, key);

              return (
                <div
                  key={key}
                  className={`border rounded-lg p-4 ${
                    missed ? "border-destructive bg-destructive/5" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{label}</h3>
                      {mealEntries.length > 0 && (
                        <Badge variant="outline">
                          {mealNutrition.calories} cal
                        </Badge>
                      )}
                      {missed && <Badge variant="destructive">Missed</Badge>}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="cursor-pointer"
                      onClick={() => handleAddFood(key)}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Food
                    </Button>
                  </div>

                  {mealEntries.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No foods logged yet • Recommended: {recommendedTime}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {mealEntries.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between p-2 bg-muted rounded"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-sm">
                              {entry.foodName}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {entry.quantity} {entry.unit} •{" "}
                              {entry.nutrition.calories} cal
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-xs text-muted-foreground">
                              P: {entry.nutrition.protein}g C:{" "}
                              {entry.nutrition.carbs}g F: {entry.nutrition.fat}g
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeFoodFromMeal(key, entry.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <FoodSelectionDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        defaultMealType={selectedMealType}
      />
    </>
  );
}
