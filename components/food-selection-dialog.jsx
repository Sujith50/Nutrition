"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { calculateNutrition } from "@/lib/nutrition-utils";
import { useMealStore } from "@/lib/meal-store";
import { useUser } from "@/contexts/user-context";

export function FoodSelectionDialog({
  isOpen,
  onClose,
  defaultMealType = "breakfast",
}) {
  const { user } = useUser();
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("servings");
  const [mealType, setMealType] = useState(defaultMealType);
  const [selectedFood, setSelectedFood] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [foods, setFoods] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("search");
  const [newFood, setNewFood] = useState({
    name: "",
    brand: "",
    category: "",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
    fiber: "",
    sugar: "",
    sodium: "",
    servingSize: "",
    servingWeight: "",
    image: "",
  });
  const [isAddingFood, setIsAddingFood] = useState(false);
  const addFoodToMeal = useMealStore((state) => state?.addFoodToMeal);

  useEffect(() => {
    const fetchFoods = async () => {
      if (!searchQuery.trim()) {
        setFoods([]);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(
          `/api/foods/search?q=${encodeURIComponent(searchQuery)}`
        );
        const data = await response.json();
        setFoods(data);
      } catch (error) {
        console.error("[v0] Error fetching foods:", error);
        setFoods([]);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(fetchFoods, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSelectFood = (food) => {
    setSelectedFood(food);
    setQuantity("1");
    setUnit("servings");
  };

  const handleAdd = () => {
    if (selectedFood && quantity > 0) {
      addFoodToMeal(
        defaultMealType,
        selectedFood,
        Number.parseFloat(quantity),
        unit,
        user?.id
      );
      onClose();
      setSelectedFood(null);
      setSearchQuery("");
      setQuantity("1");
      setUnit("servings");
    }
  };

  const handleAddNewFood = async () => {
    if (
      !newFood.name ||
      !newFood.calories ||
      !newFood.protein ||
      !newFood.carbs ||
      !newFood.fat ||
      !newFood.image
    ) {
      alert("Please fill in all required fields");
      return;
    }

    setIsAddingFood(true);
    try {
      const response = await fetch("/api/foods/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newFood,
          calories: Number.parseFloat(newFood.calories),
          protein: Number.parseFloat(newFood.protein),
          carbs: Number.parseFloat(newFood.carbs),
          fat: Number.parseFloat(newFood.fat),
          fiber: newFood.fiber ? Number.parseFloat(newFood.fiber) : null,
          sugar: newFood.sugar ? Number.parseFloat(newFood.sugar) : null,
          sodium: newFood.sodium ? Number.parseFloat(newFood.sodium) : null,
          servingWeight: newFood.servingWeight
            ? Number.parseFloat(newFood.servingWeight)
            : null,
        }),
      });

      if (response.ok) {
        const addedFood = await response.json();
        setFoods([...foods, addedFood]);
        setNewFood({
          name: "",
          brand: "",
          image: "",
          category: "",
          calories: "",
          protein: "",
          carbs: "",
          fat: "",
          fiber: "",
          sugar: "",
          sodium: "",
          servingSize: "",
          servingWeight: "",
        });
        setActiveTab("search");
        alert("Food added successfully!");
      } else {
        alert("Failed to add food");
      }
    } catch (error) {
      console.error("[v0] Error adding food:", error);
      alert("Error adding food");
    } finally {
      setIsAddingFood(false);
    }
  };

  const numericQuantity = Number.parseFloat(quantity) || 0;
  const calculatedNutrition = selectedFood
    ? calculateNutrition(
        selectedFood.nutrition || selectedFood,
        numericQuantity,
        unit
      )
    : null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {selectedFood ? `Add ${selectedFood?.name}` : "Select Food"}
          </DialogTitle>
        </DialogHeader>

        {!selectedFood ? (
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="search" className="cursor-pointer">
                Search Foods
              </TabsTrigger>
              <TabsTrigger value="add" className="cursor-pointer">
                Add New Food
              </TabsTrigger>
            </TabsList>

            <TabsContent value="search" className="space-y-4">
              <Input
                placeholder="Search foods..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
              {isLoading && (
                <p className="text-center text-muted-foreground">Loading...</p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                {foods?.map((food) => (
                  <div
                    key={food.id}
                    className="p-3 border rounded-lg cursor-pointer hover:bg-muted transition-colors"
                    onClick={() => handleSelectFood(food)}
                  >
                    {food.image && (
                      <img
                        src={food.image || "/placeholder.svg"}
                        alt={food.name}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                    )}
                    <div className="font-medium text-sm">{food.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {food.servingSize || "100g"}
                    </div>
                    <Badge variant="outline" className="mt-1">
                      {food.calories} cal
                    </Badge>
                  </div>
                ))}
              </div>
              {!isLoading && searchQuery && foods.length === 0 && (
                <p className="text-center text-muted-foreground">
                  No foods found
                </p>
              )}
            </TabsContent>

            <TabsContent value="add" className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Food Name *</Label>
                  <Input
                    value={newFood.name}
                    onChange={(e) =>
                      setNewFood({ ...newFood, name: e.target.value })
                    }
                    placeholder="e.g., Grilled Chicken"
                  />
                </div>
                <div>
                  <Label>Brand</Label>
                  <Input
                    value={newFood.brand}
                    onChange={(e) =>
                      setNewFood({ ...newFood, brand: e.target.value })
                    }
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <Label>Category</Label>
                  <Input
                    value={newFood.category}
                    onChange={(e) =>
                      setNewFood({ ...newFood, category: e.target.value })
                    }
                    placeholder="e.g., Protein"
                  />
                </div>
                <div>
                  <Label>Serving Size</Label>
                  <Input
                    value={newFood.servingSize}
                    onChange={(e) =>
                      setNewFood({ ...newFood, servingSize: e.target.value })
                    }
                    placeholder="e.g., 100g"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <Label>Food Image link *</Label>
                  <Input
                    value={newFood.image}
                    onChange={(e) =>
                      setNewFood({ ...newFood, image: e.target.value })
                    }
                    placeholder="e.g., Food Image"
                  />
                </div>
              </div>
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Nutrition (per 100g) *</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Calories *</Label>
                    <Input
                      type="number"
                      value={newFood.calories}
                      onChange={(e) =>
                        setNewFood({ ...newFood, calories: e.target.value })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Protein (g) *</Label>
                    <Input
                      type="number"
                      value={newFood.protein}
                      onChange={(e) =>
                        setNewFood({ ...newFood, protein: e.target.value })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Carbs (g) *</Label>
                    <Input
                      type="number"
                      value={newFood.carbs}
                      onChange={(e) =>
                        setNewFood({ ...newFood, carbs: e.target.value })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Fat (g) *</Label>
                    <Input
                      type="number"
                      value={newFood.fat}
                      onChange={(e) =>
                        setNewFood({ ...newFood, fat: e.target.value })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Fiber (g)</Label>
                    <Input
                      type="number"
                      value={newFood.fiber}
                      onChange={(e) =>
                        setNewFood({ ...newFood, fiber: e.target.value })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Sugar (g)</Label>
                    <Input
                      type="number"
                      value={newFood.sugar}
                      onChange={(e) =>
                        setNewFood({ ...newFood, sugar: e.target.value })
                      }
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleAddNewFood}
                disabled={isAddingFood}
                className="w-full cursor-pointer"
              >
                {isAddingFood ? "Adding..." : "Add Food to Database"}
              </Button>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {selectedFood.category || "Food"}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {selectedFood.servingSize || "100g"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="0"
                  step="0.1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="1"
                />
              </div>
              <div>
                <Label htmlFor="unit">Unit</Label>
                <Select value={unit} onValueChange={(value) => setUnit(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="servings">Servings</SelectItem>
                    <SelectItem value="grams">Grams</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="meal">Add to Meal</Label>
              <Select
                value={mealType || defaultMealType}
                onValueChange={(value) => setMealType(value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="breakfast">Breakfast</SelectItem>
                  <SelectItem value="lunch">Lunch</SelectItem>
                  <SelectItem value="dinner">Dinner</SelectItem>
                  <SelectItem value="snacks">Snacks</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {numericQuantity > 0 && calculatedNutrition && (
              <div className="bg-muted p-3 rounded-lg">
                <h4 className="font-medium mb-2">Nutrition Preview</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>Calories: {calculatedNutrition.calories}</div>
                  <div>Protein: {calculatedNutrition.protein}g</div>
                  <div>Carbs: {calculatedNutrition.carbs}g</div>
                  <div>Fat: {calculatedNutrition.fat}g</div>
                  <div>Fiber: {calculatedNutrition.fiber}g</div>
                  <div>Sodium: {calculatedNutrition.sodium}mg</div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedFood(null);
                  setSearchQuery("");
                }}
                className="flex-1 bg-transparent"
              >
                Back
              </Button>
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAdd}
                disabled={numericQuantity <= 0}
                className="flex-1"
              >
                Add
                {/* to{" "} */}
                {/* {mealType
                  ? mealType?.charAt(0).toUpperCase()
                  : defaultMealType?.charAt(0).toUpperCase() + mealType
                  ? mealType?.slice(1)
                  : defaultMealType?.slice(1)} */}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
