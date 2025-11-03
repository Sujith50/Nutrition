"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { calculateNutrition, sumNutrition } from "./nutrition-utils";
import { useProgressStore } from "./progress-store";

export const useMealStore = create()(
  persist(
    (set, get) => ({
      meals: {
        breakfast: [],
        lunch: [],
        dinner: [],
        snacks: [],
      },
      selectedDate: new Date().toISOString().split("T")[0],
      isLoading: false,
      error: null,

      addFoodToMeal: async (mealType, food, quantity, unit, userId) => {
        const nutrition = calculateNutrition(
          food.nutrition || food,
          quantity,
          unit
        );
        const entry = {
          id: `${food.id}-${Date.now()}-${Math.random()}`,
          foodId: food.id,
          foodName: food.name,
          quantity,
          unit,
          nutrition,
          addedAt: new Date(),
        };

        set((state) => ({
          meals: {
            ...state.meals,
            [mealType]: [...state.meals[mealType], entry],
          },
        }));

        const totalNutrition = get().getTotalNutrition();
        const today = new Date().toISOString().split("T")[0];
        useProgressStore.getState().saveDailyProgress(today, totalNutrition);
        try {
          const { meals, selectedDate } = get();
          const mealTypes = ["breakfast", "lunch", "dinner", "snacks"];

          for (const mealType of mealTypes) {
            const mealEntries = meals[mealType];
            if (mealEntries.length > 0) {
              await fetch("/api/meals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  userId,
                  name: mealType.charAt(0).toUpperCase() + mealType.slice(1),
                  mealType: mealType.toUpperCase(),
                  date: new Date(),
                  items: mealEntries.map((entry) => ({
                    foodId: entry.foodId,
                    quantity: entry.quantity,
                  })),
                }),
              });
            }
          }

          set({ isLoading: false });
          return true;
        } catch (error) {
          console.error("[v0] Error saving meals to database:", error);
          set({ error: "Failed to save meals", isLoading: false });
          return false;
        }
      },

      removeFoodFromMeal: async (mealType, entryId) => {
        console.log(mealType, entryId);

        set((state) => ({
          meals: {
            ...state.meals,
            [mealType]: state.meals[mealType].filter(
              (entry) => entry.id !== entryId
            ),
          },
        }));

        setTimeout(() => {
          const totalNutrition = get().getTotalNutrition();
          const today = new Date().toISOString().split("T")[0];
          useProgressStore.getState().saveDailyProgress(today, totalNutrition);
        }, 0);
        try {
          const response = await fetch(`/api/meals/${entryId}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ entryId }), // send which food to remove
          });

          if (!response.ok) {
            console.error(
              "[v0] Failed to delete food from database:",
              response.statusText
            );
          }
        } catch (error) {
          console.error("[v0] Error deleting food from database:", error);
        }
      },

      saveMealsToDatabase: async (userId) => {
        set({ isLoading: true, error: null });
        try {
          const { meals, selectedDate } = get();
          const mealTypes = ["breakfast", "lunch", "dinner", "snacks"];

          for (const mealType of mealTypes) {
            const mealEntries = meals[mealType];
            if (mealEntries.length > 0) {
              await fetch("/api/meals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  userId,
                  name: mealType.charAt(0).toUpperCase() + mealType.slice(1),
                  mealType: mealType.toUpperCase(),
                  date: selectedDate,
                  items: mealEntries.map((entry) => ({
                    foodId: entry.foodId,
                    quantity: entry.quantity,
                  })),
                }),
              });
            }
          }

          set({ isLoading: false });
          return true;
        } catch (error) {
          console.error("[v0] Error saving meals to database:", error);
          set({ error: "Failed to save meals", isLoading: false });
          return false;
        }
      },

      loadMealsFromDatabase: async (userId, date) => {
        set({ isLoading: true, error: null });
        try {
          const response = await fetch(
            `/api/meals?userId=${userId}&date=${date}`
          );
          if (!response.ok) throw new Error("Failed to fetch meals");

          const dbMeals = await response.json();
          console.log(dbMeals, date, userId);

          const meals = {
            breakfast: [],
            lunch: [],
            dinner: [],
            snacks: [],
          };

          dbMeals.forEach((meal) => {
            const mealType = meal.mealType.toLowerCase();
            meal.items.forEach((item) => {
              meals[mealType].push({
                id: item.id,
                foodId: item.foodId,
                foodName: item.food.name,
                quantity: item.quantity,
                unit: "grams",
                nutrition: item.food,
                addedAt: new Date(meal.createdAt),
              });
            });
          });

          set({ meals, isLoading: false });
          return true;
        } catch (error) {
          console.error("[v0] Error loading meals from database:", error);
          set({ error: "Failed to load meals", isLoading: false });
          return false;
        }
      },

      getTotalNutrition: () => {
        const { meals } = get();
        const allEntries = [
          ...meals.breakfast,
          ...meals.lunch,
          ...meals.dinner,
          ...meals.snacks,
        ];
        return sumNutrition(allEntries.map((entry) => entry.nutrition));
      },

      getMealNutrition: (mealType) => {
        const { meals } = get();
        return sumNutrition(meals[mealType].map((entry) => entry.nutrition));
      },

      setSelectedDate: (date) => {
        set({ selectedDate: date });
      },

      clearMeals: () => {
        set({
          meals: {
            breakfast: [],
            lunch: [],
            dinner: [],
            snacks: [],
          },
        });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: "meal-storage",
    }
  )
);
