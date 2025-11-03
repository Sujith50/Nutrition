"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { searchFoods } from "@/lib/food-database";
import { FoodSelectionDialog } from "./food-selection-dialog";

export function FoodSearch() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSearch = async (searchQuery) => {
    setQuery(searchQuery);
    const results = await searchFoods(searchQuery);
    console.log(results);

    setSearchResults(results?.slice(0, 10)); // Limit to 10 results
  };

  const handleFoodSelect = (food) => {
    setSelectedFood(food);
    setIsDialogOpen(true);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Foods
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for foods (e.g., chicken, apple, rice)..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {searchResults.length > 0 && (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {searchResults.map((food) => (
                <div
                  key={food.id}
                  className="p-3 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{food.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {food.servingSize}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="secondary">{food.category}</Badge>
                        <Badge variant="outline">{food.calories} cal</Badge>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right text-sm text-muted-foreground">
                        <div>P: {food.protein}g</div>
                        <div>C: {food.carbs}g</div>
                        <div>F: {food.fat}g</div>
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

          {query && searchResults.length === 0 && (
            <p className="text-center text-muted-foreground py-4">
              No foods found matching "{query}"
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
