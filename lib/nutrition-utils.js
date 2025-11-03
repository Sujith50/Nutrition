// Default daily nutrition goals (can be customized per user)
export const DEFAULT_DAILY_GOALS = {
  calories: 2000,
  protein: 150, // grams
  carbs: 250, // grams
  fat: 67, // grams
  fiber: 25, // grams
  sodium: 2300, // mg
};

// Calculate nutrition for a specific quantity
export function calculateNutrition(baseNutrition, quantity, unit = "servings") {
  let multiplier = quantity;

  if (unit === "grams") {
    multiplier = quantity / baseNutrition.servingWeight;
  }

  return {
    calories: Math.round(baseNutrition.calories * multiplier),
    protein: Math.round(baseNutrition.protein * multiplier * 10) / 10,
    carbs: Math.round(baseNutrition.carbs * multiplier * 10) / 10,
    fat: Math.round(baseNutrition.fat * multiplier * 10) / 10,
    fiber: Math.round(baseNutrition.fiber * multiplier * 10) / 10,
    sugar: Math.round(baseNutrition.sugar * multiplier * 10) / 10,
    sodium: Math.round(baseNutrition.sodium * multiplier),
    servingSize: baseNutrition.servingSize,
    servingWeight: baseNutrition.servingWeight,
  };
}

// Sum multiple nutrition entries
export function sumNutrition(nutritionEntries) {
  return nutritionEntries.reduce(
    (total, nutrition) => ({
      calories: total.calories + nutrition.calories,
      protein: Math.round((total.protein + nutrition.protein) * 10) / 10,
      carbs: Math.round((total.carbs + nutrition.carbs) * 10) / 10,
      fat: Math.round((total.fat + nutrition.fat) * 10) / 10,
      fiber: Math.round((total.fiber + nutrition.fiber) * 10) / 10,
      sugar: Math.round((total.sugar + nutrition.sugar) * 10) / 10,
      sodium: total.sodium + nutrition.sodium,
      servingSize: "Total",
      servingWeight: 0,
    }),
    {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 0,
      servingSize: "Total",
      servingWeight: 0,
    }
  );
}

// Calculate percentage of daily goal
export function calculateGoalPercentage(current, goal) {
  return Math.round((current / goal) * 100);
}

// Get nutrition status (under, good, over)
export function getNutritionStatus(current, goal, tolerance = 0.1) {
  const percentage = current / goal;

  if (percentage < 1 - tolerance) return "under";
  if (percentage > 1 + tolerance) return "over";
  return "good";
}
