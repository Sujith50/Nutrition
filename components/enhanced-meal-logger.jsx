"use client";

import { useState, useEffect } from "react";
import { Trash2, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export function EnhancedMealLogger() {
  const [meals, setMeals] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMealType, setSelectedMealType] = useState("BREAKFAST");
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState("100");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { toast } = useToast();

  const mealTypes = [
    { key: "BREAKFAST", label: "Breakfast" },
    { key: "LUNCH", label: "Lunch" },
    { key: "DINNER", label: "Dinner" },
    { key: "SNACK", label: "Snacks" },
  ];

  // Mock user ID - in real app, get from auth context
  const userId = "user_1";

  useEffect(() => {
    fetchMeals();
    fetchFoods();
  }, []);

  const fetchMeals = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const response = await fetch(`/api/meals?userId=${userId}&date=${today}`);
      if (response.ok) {
        const data = await response.json();
        setMeals(data);
      }
    } catch (error) {
      console.error("Error fetching meals:", error);
      toast({
        title: "Error",
        description: "Failed to load meals",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchFoods = async (search = "") => {
    try {
      const response = await fetch(`/api/foods?search=${search}&limit=20`);
      if (response.ok) {
        const data = await response.json();
        setFoods(data);
      }
    } catch (error) {
      console.error("Error fetching foods:", error);
    }
  };

  const addFoodToMeal = async () => {
    if (!selectedFood || !quantity) return;

    try {
      const response = await fetch("/api/meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          name: selectedMealType.toLowerCase(),
          mealType: selectedMealType,
          date: new Date().toISOString(),
          items: [
            {
              foodId: selectedFood.id,
              quantity: Number.parseFloat(quantity),
            },
          ],
        }),
      });

      if (response.ok) {
        await fetchMeals();
        setIsAddDialogOpen(false);
        setSelectedFood(null);
        setQuantity("100");
        toast({
          title: "Success",
          description: "Food added to meal",
        });
      }
    } catch (error) {
      console.error("Error adding food:", error);
      toast({
        title: "Error",
        description: "Failed to add food",
        variant: "destructive",
      });
    }
  };

  const removeMeal = async (mealId) => {
    try {
      const response = await fetch(`/api/meals/${mealId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        await fetchMeals();
        toast({
          title: "Success",
          description: "Meal removed",
        });
      }
    } catch (error) {
      console.error("Error removing meal:", error);
      toast({
        title: "Error",
        description: "Failed to remove meal",
        variant: "destructive",
      });
    }
  };

  const calculateMealNutrition = (meal) => {
    return meal.items.reduce(
      (total, item) => {
        const multiplier = item.quantity / 100; // assuming nutrition is per 100g
        return {
          calories: total.calories + item.food.calories * multiplier,
          protein: total.protein + item.food.protein * multiplier,
          carbs: total.carbs + item.food.carbs * multiplier,
          fat: total.fat + item.food.fat * multiplier,
        };
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  const getMealsByType = (mealType) => {
    return meals.filter((meal) => meal.mealType === mealType);
  };

  if (loading) {
    return <div>Loading meals...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Meals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mealTypes.map(({ key, label }) => {
            const mealsByType = getMealsByType(key);
            const totalNutrition = mealsByType.reduce(
              (total, meal) => {
                const mealNutrition = calculateMealNutrition(meal);
                return {
                  calories: total.calories + mealNutrition.calories,
                  protein: total.protein + mealNutrition.protein,
                  carbs: total.carbs + mealNutrition.carbs,
                  fat: total.fat + mealNutrition.fat,
                };
              },
              { calories: 0, protein: 0, carbs: 0, fat: 0 }
            );

            return (
              <div key={key} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{label}</h3>
                    {mealsByType.length > 0 && (
                      <Badge variant="outline">
                        {Math.round(totalNutrition.calories)} cal
                      </Badge>
                    )}
                  </div>
                  <Dialog
                    open={isAddDialogOpen}
                    onOpenChange={setIsAddDialogOpen}
                  >
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedMealType(key)}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add Food
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Food to {label}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="search">Search Foods</Label>
                          <Input
                            id="search"
                            placeholder="Search for foods..."
                            value={searchQuery}
                            onChange={(e) => {
                              setSearchQuery(e.target.value);
                              fetchFoods(e.target.value);
                            }}
                          />
                        </div>

                        {foods.length > 0 && (
                          <div className="max-h-48 overflow-y-auto space-y-2">
                            {foods.map((food) => (
                              <div
                                key={food.id}
                                className={`p-2 border rounded cursor-pointer hover:bg-accent ${
                                  selectedFood?.id === food.id
                                    ? "bg-accent"
                                    : ""
                                }`}
                                onClick={() => setSelectedFood(food)}
                              >
                                <div className="font-medium">{food.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {food.calories} cal • P: {food.protein}g • C:{" "}
                                  {food.carbs}g • F: {food.fat}g
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {selectedFood && (
                          <div>
                            <Label htmlFor="quantity">Quantity (grams)</Label>
                            <Input
                              id="quantity"
                              type="number"
                              value={quantity}
                              onChange={(e) => setQuantity(e.target.value)}
                              placeholder="100"
                            />
                          </div>
                        )}

                        <Button
                          onClick={addFoodToMeal}
                          disabled={!selectedFood || !quantity}
                          className="w-full"
                        >
                          Add to {label}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {mealsByType.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No foods logged yet
                  </p>
                ) : (
                  <div className="space-y-2">
                    {mealsByType.map((meal) => {
                      const mealNutrition = calculateMealNutrition(meal);
                      return (
                        <div key={meal.id} className="p-2 bg-muted rounded">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="font-medium text-sm">
                                {meal.items
                                  .map((item) => item.food.name)
                                  .join(", ")}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {Math.round(mealNutrition.calories)} cal • P:{" "}
                                {Math.round(mealNutrition.protein)}g • C:{" "}
                                {Math.round(mealNutrition.carbs)}g • F:{" "}
                                {Math.round(mealNutrition.fat)}g
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeMeal(meal.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
