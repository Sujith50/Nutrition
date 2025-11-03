"use client";

import { useState, useCallback, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FoodSelectionDialog } from "./food-selection-dialog";

export function EnhancedFoodSearch() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [maxCalories, setMaxCalories] = useState("");
  const [minProtein, setMinProtein] = useState("");

  const handleSearch = useCallback(async (searchQuery, calories, protein) => {
    if (!searchQuery.trim() && !calories && !protein) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("q", searchQuery);
      if (calories) params.append("maxCalories", calories);
      if (protein) params.append("minProtein", protein);

      const response = await fetch(`/api/foods/search?${params}`);
      const data = await response.json();
      setSearchResults(data.slice(0, 15));
    } catch (error) {
      console.error("[v0] Search error:", error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(query, maxCalories, minProtein);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, maxCalories, minProtein, handleSearch]);

  const handleFoodSelect = (food) => {
    setSelectedFood(food);
    setIsDialogOpen(true);
  };

  const clearFilters = () => {
    setMaxCalories("");
    setMinProtein("");
    setQuery("");
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Foods
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for foods (e.g., chicken, apple, rice)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {showFilters && (
            <div className="grid grid-cols-2 gap-3 p-3 bg-muted rounded-lg">
              <div>
                <label className="text-sm font-medium">Max Calories</label>
                <Input
                  type="number"
                  placeholder="e.g., 500"
                  value={maxCalories}
                  onChange={(e) => setMaxCalories(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Min Protein (g)</label>
                <Input
                  type="number"
                  placeholder="e.g., 20"
                  value={minProtein}
                  onChange={(e) => setMinProtein(e.target.value)}
                  className="mt-1"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="col-span-2 bg-transparent"
              >
                Clear Filters
              </Button>
            </div>
          )}

          {isLoading && (
            <p className="text-center text-muted-foreground py-4">
              Searching...
            </p>
          )}

          {!isLoading && searchResults.length > 0 && (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {searchResults.map((food) => (
                <div
                  key={food.id}
                  className="p-3 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{food.name}</h4>
                      {food.brand && (
                        <p className="text-sm text-muted-foreground">
                          {food.brand}
                        </p>
                      )}
                      <div className="flex gap-2 mt-2">
                        <Badge variant="secondary">{food.calories} cal</Badge>
                        <Badge variant="outline">P: {food.protein}g</Badge>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right text-sm text-muted-foreground">
                        <div>C: {food.carbs}g</div>
                        <div>F: {food.fat}g</div>
                        {food.fiber && <div>Fiber: {food.fiber}g</div>}
                      </div>
                      <Button size="sm" onClick={() => handleFoodSelect(food)}>
                        Select
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && query && searchResults.length === 0 && (
            <p className="text-center text-muted-foreground py-4">
              No foods found matching your search
            </p>
          )}

          {!isLoading && !query && !maxCalories && !minProtein && (
            <p className="text-center text-muted-foreground py-4">
              Start typing to search for foods
            </p>
          )}
        </CardContent>
      </Card>

      <FoodSelectionDialog
        food={selectedFood}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  );
}
