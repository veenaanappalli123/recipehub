
import "dotenv/config";

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

type SeedRecipe = {
  id: string;
  title: string;
  description: string;
  category: string;
  cookingTime: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
};

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const filePath = resolve(process.cwd(), "data/recipes.json");
  const fileContent = await readFile(filePath, "utf-8");
  const recipes = JSON.parse(fileContent) as SeedRecipe[];

  for (const recipe of recipes) {
    const category = await prisma.category.upsert({
      where: {
        name: recipe.category,
      },
      update: {},
      create: {
        name: recipe.category,
      },
    });

    await prisma.recipe.upsert({
      where: {
        id: recipe.id,
      },
      update: {
        title: recipe.title,
        description: recipe.description,
        cookingTime: recipe.cookingTime,
        difficulty: recipe.difficulty,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        categoryId: category.id,
      },
      create: {
        id: recipe.id,
        title: recipe.title,
        description: recipe.description,
        cookingTime: recipe.cookingTime,
        difficulty: recipe.difficulty,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        categoryId: category.id,
      },
    });

    console.log(`Seeded: ${recipe.title}`);
  }

  console.log(`Successfully seeded ${recipes.length} recipes.`);
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
