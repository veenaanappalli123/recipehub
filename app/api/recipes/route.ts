
import { randomUUID } from "node:crypto";
import { addRecipe, getRecipes } from "@/lib/recipes";
import type { Recipe } from "@/lib/recipes";

export async function GET() {
  try {
    const recipes = await getRecipes();

    return Response.json({ recipes }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch recipes:", error);

    return Response.json(
      { error: "Unable to fetch recipes." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null) {
      return Response.json(
        { error: "Invalid recipe data." },
        { status: 400 },
      );
    }

    const data = body as Record<string, unknown>;

    const {
      title,
      description,
      category,
      cookingTime,
      difficulty,
      ingredients,
      instructions,
    } = data;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof cookingTime !== "number" ||
      !Number.isFinite(cookingTime) ||
      cookingTime <= 0 ||
      typeof difficulty !== "string" ||
      !difficulty.trim() ||
      !Array.isArray(ingredients) ||
      ingredients.length === 0 ||
      !ingredients.every(
        (item: unknown) => typeof item === "string" && item.trim(),
      ) ||
      !Array.isArray(instructions) ||
      instructions.length === 0 ||
      !instructions.every(
        (item: unknown) => typeof item === "string" && item.trim(),
      )
    ) {
      return Response.json(
        { error: "Please provide valid recipe information." },
        { status: 400 },
      );
    }

    const newRecipe: Recipe = {
      id: randomUUID(),
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      cookingTime,
      difficulty: difficulty.trim(),
      ingredients: ingredients.map((item: string) => item.trim()),
      instructions: instructions.map((item: string) => item.trim()),
    };

    const recipe = await addRecipe(newRecipe);

    return Response.json(
      {
        message: "Recipe created successfully.",
        recipe,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json(
        { error: "Invalid JSON in request body." },
        { status: 400 },
      );
    }

    console.error("Failed to create recipe:", error);

    return Response.json(
      { error: "Unable to create recipe." },
      { status: 500 },
    );
  }
}
