
import "server-only";

import { prisma } from "./prisma";

export type Recipe = {
  id: string;
  title: string;
  description: string;
  category: string;
  cookingTime: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
};

export type RecipeInput = Omit<Recipe, "id">;

function formatRecipe(recipe: {
  id: string;
  title: string;
  description: string;
  cookingTime: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
  category: { name: string };
}): Recipe {
  return {
    id: recipe.id,
    title: recipe.title,
    description: recipe.description,
    category: recipe.category.name,
    cookingTime: recipe.cookingTime,
    difficulty: recipe.difficulty,
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
  };
}

export async function getRecipes(): Promise<Recipe[]> {
  const recipes = await prisma.recipe.findMany({
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  return recipes.map(formatRecipe);
}

export async function getRecipe(
  id: string,
): Promise<Recipe | undefined> {
  const recipe = await prisma.recipe.findUnique({
    where: { id },
    include: {
      category: true,
    },
  });

  return recipe ? formatRecipe(recipe) : undefined;
}

export async function addRecipe(
  recipe: Recipe,
): Promise<Recipe> {
  const category = await prisma.category.upsert({
    where: {
      name: recipe.category,
    },
    update: {},
    create: {
      name: recipe.category,
    },
  });

  const createdRecipe = await prisma.recipe.create({
    data: {
      id: recipe.id,
      title: recipe.title,
      description: recipe.description,
      cookingTime: recipe.cookingTime,
      difficulty: recipe.difficulty,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
      categoryId: category.id,
    },
    include: {
      category: true,
    },
  });

  return formatRecipe(createdRecipe);
}

export async function updateRecipe(
  id: string,
  recipe: RecipeInput,
): Promise<Recipe> {
  const category = await prisma.category.upsert({
    where: {
      name: recipe.category,
    },
    update: {},
    create: {
      name: recipe.category,
    },
  });

  const updatedRecipe = await prisma.recipe.update({
    where: { id },
    data: {
      title: recipe.title,
      description: recipe.description,
      cookingTime: recipe.cookingTime,
      difficulty: recipe.difficulty,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
      categoryId: category.id,
    },
    include: {
      category: true,
    },
  });

  return formatRecipe(updatedRecipe);
}

export async function deleteRecipe(id: string): Promise<void> {
  await prisma.recipe.delete({
    where: { id },
  });
}
