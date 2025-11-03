const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Check if foods already exist
  const existingFoods = await prisma.food.count()
  if (existingFoods > 0) {
    console.log(`⏭️  Database already has ${existingFoods} foods. Skipping seed.`)
    return
  }

  // Create sample foods with images and categories
  const foods = await prisma.food.createMany({
    data: [
      // Fruits
      {
        name: "Apple, medium",
        category: "Fruits",
        image: "/red-apple-fruit.png",
        calories: 95,
        protein: 0.5,
        carbs: 25,
        fat: 0.3,
        fiber: 4,
        sugar: 19,
        sodium: 2,
        servingSize: "1 medium apple",
        servingWeight: 182,
      },
      {
        name: "Banana, medium",
        category: "Fruits",
        image: "/yellow-banana-fruit.jpg",
        calories: 105,
        protein: 1.3,
        carbs: 27,
        fat: 0.4,
        fiber: 3,
        sugar: 14,
        sodium: 1,
        servingSize: "1 medium banana",
        servingWeight: 118,
      },
      {
        name: "Orange, medium",
        category: "Fruits",
        image: "/orange-citrus-fruit.jpg",
        calories: 62,
        protein: 1.2,
        carbs: 15,
        fat: 0.2,
        fiber: 3,
        sugar: 12,
        sodium: 0,
        servingSize: "1 medium orange",
        servingWeight: 154,
      },
      // Vegetables
      {
        name: "Broccoli, chopped",
        category: "Vegetables",
        image: "/fresh-green-broccoli-vegetable.jpg",
        calories: 25,
        protein: 3,
        carbs: 5,
        fat: 0.3,
        fiber: 2,
        sugar: 1,
        sodium: 33,
        servingSize: "1 cup chopped",
        servingWeight: 91,
      },
      {
        name: "Spinach, raw",
        category: "Vegetables",
        image: "/fresh-green-spinach-leaves.jpg",
        calories: 7,
        protein: 0.9,
        carbs: 1,
        fat: 0.1,
        fiber: 0.7,
        sugar: 0.1,
        sodium: 24,
        servingSize: "1 cup",
        servingWeight: 30,
      },
      // Proteins
      {
        name: "Chicken breast, grilled",
        category: "Proteins",
        image: "/grilled-chicken-breast-protein.jpg",
        calories: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6,
        fiber: 0,
        sugar: 0,
        sodium: 74,
        servingSize: "100g",
        servingWeight: 100,
      },
      {
        name: "Salmon, cooked",
        category: "Proteins",
        image: "/cooked-salmon-fish-fillet.jpg",
        calories: 206,
        protein: 22,
        carbs: 0,
        fat: 12,
        fiber: 0,
        sugar: 0,
        sodium: 59,
        servingSize: "100g",
        servingWeight: 100,
      },
      {
        name: "Eggs, large",
        category: "Proteins",
        image: "/fried-eggs-breakfast-protein.jpg",
        calories: 140,
        protein: 12,
        carbs: 1,
        fat: 10,
        fiber: 0,
        sugar: 1,
        sodium: 140,
        servingSize: "2 large eggs",
        servingWeight: 100,
      },
      // Grains & Carbs
      {
        name: "Brown rice, cooked",
        category: "Grains",
        image: "/cooked-brown-rice-grain.jpg",
        calories: 216,
        protein: 5,
        carbs: 45,
        fat: 1.8,
        fiber: 4,
        sugar: 0,
        sodium: 10,
        servingSize: "1 cup cooked",
        servingWeight: 195,
      },
      {
        name: "Oatmeal, cooked",
        category: "Grains",
        image: "/cooked-oatmeal-breakfast-bowl.jpg",
        calories: 154,
        protein: 6,
        carbs: 28,
        fat: 3,
        fiber: 4,
        sugar: 1,
        sodium: 9,
        servingSize: "1 cup cooked",
        servingWeight: 234,
      },
      // Dairy
      {
        name: "Greek yogurt, plain",
        category: "Dairy",
        image: "/greek-yogurt-dairy-protein.jpg",
        calories: 130,
        protein: 23,
        carbs: 9,
        fat: 0,
        fiber: 0,
        sugar: 9,
        sodium: 65,
        servingSize: "1 cup",
        servingWeight: 245,
      },
      {
        name: "Milk, 2%",
        category: "Dairy",
        image: "/glass-of-milk-dairy.jpg",
        calories: 122,
        protein: 8,
        carbs: 12,
        fat: 5,
        fiber: 0,
        sugar: 12,
        sodium: 115,
        servingSize: "1 cup",
        servingWeight: 244,
      },
      // Nuts & Seeds
      {
        name: "Almonds",
        category: "Nuts & Seeds",
        image: "/almonds-nuts-snack.jpg",
        calories: 164,
        protein: 6,
        carbs: 6,
        fat: 14,
        fiber: 4,
        sugar: 1,
        sodium: 1,
        servingSize: "28g (about 23 almonds)",
        servingWeight: 28,
      },
    ],
    skipDuplicates: true,
  })

  console.log(`✅ Created ${foods.count} foods`)
  console.log("🌱 Database seeding complete!")
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
