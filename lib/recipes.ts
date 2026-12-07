import "server-only";

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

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

const recipesFilePath = path.join(
  process.cwd(),
  "data",
  "recipes.json",
);

export async function getRecipes(): Promise<Recipe[]> {
  const fileContents = await readFile(recipesFilePath, "utf-8");
  return JSON.parse(fileContents) as Recipe[];
}

export async function getRecipe(id: string): Promise<Recipe | undefined> {
  const allRecipes = await getRecipes();
  return allRecipes.find((recipe) => recipe.id === id);
}

export async function addRecipe(recipe: Recipe): Promise<Recipe> {
  const allRecipes = await getRecipes();

  allRecipes.push(recipe);

  await writeFile(
    recipesFilePath,
    JSON.stringify(allRecipes, null, 2),
    "utf-8",
  );

  return recipe;
}
