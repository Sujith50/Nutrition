// food-database.js
// Fetch-based version — pulls foods from your database instead of local JSON

// Search foods from your backend database
export async function searchFoods(query) {
  if (!query.trim()) return [];

  try {
    const response = await fetch(
      `/api/foods/search?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      console.error("[v0] Failed to fetch foods:", response.statusText);
      return [];
    }

    const data = await response.json();
    return data; // Array of food objects from DB
  } catch (error) {
    console.error("[v0] Error searching foods:", error);
    return [];
  }
}

// Get a single food by ID from the database
export async function getFoodById(id) {
  try {
    const response = await fetch(`/api/foods/${id}`);

    if (!response.ok) {
      console.error("[v0] Failed to fetch food:", response.statusText);
      return null;
    }

    const food = await response.json();
    return food;
  } catch (error) {
    console.error("[v0] Error fetching food by ID:", error);
    return null;
  }
}

// Get foods by category from the database
export async function getFoodsByCategory(category) {
  try {
    const response = await fetch(
      `/api/foods/category/${encodeURIComponent(category)}`
    );

    if (!response.ok) {
      console.error(
        "[v0] Failed to fetch foods by category:",
        response.statusText
      );
      return [];
    }

    const foods = await response.json();
    return foods;
  } catch (error) {
    console.error("[v0] Error fetching foods by category:", error);
    return [];
  }
}

// Get all categories from the database
export async function getCategories() {
  try {
    const response = await fetch(`/api/foods/categories`);

    if (!response.ok) {
      console.error("[v0] Failed to fetch categories:", response.statusText);
      return [];
    }

    const categories = await response.json();
    return categories;
  } catch (error) {
    console.error("[v0] Error fetching categories:", error);
    return [];
  }
}
