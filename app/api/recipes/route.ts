
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { addRecipe, getRecipes } from "@/lib/recipes";
import type { Recipe } from "@/lib/recipes";

function isValidRecipe(data: Record<string, unknown>): boolean {
  const {
    title,
    description,
    category,
    cookingTime,
    difficulty,
    ingredients,
    instructions,
  } = data;

  return (
    typeof title === "string" &&
    title.trim().length > 0 &&
    typeof description === "string" &&
    description.trim().length > 0 &&
    typeof category === "string" &&
    category.trim().length > 0 &&
    typeof cookingTime === "number" &&
    Number.isInteger(cookingTime) &&
    cookingTime > 0 &&
    typeof difficulty === "string" &&
    difficulty.trim().length > 0 &&
    Array.isArray(ingredients) &&
    ingredients.length > 0 &&
    ingredients.every(
      (item: unknown) =>
        typeof item === "string" && item.trim().length > 0,
    ) &&
    Array.isArray(instructions) &&
    instructions.length > 0 &&
    instructions.every(
      (item: unknown) =>
        typeof item === "string" && item.trim().length > 0,
    )
  );
}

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
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON in request body." },
      { status: 400 },
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body)
  ) {
    return Response.json(
      { error: "Invalid recipe data." },
      { status: 400 },
    );
  }

  const data = body as Record<string, unknown>;

  if (!isValidRecipe(data)) {
    return Response.json(
      {
        error: "Please provide valid recipe information.",
        fields: {
          title: "Required non-empty text.",
          description: "Required non-empty text.",
          category: "Required non-empty text.",
          cookingTime: "Must be a positive integer.",
          difficulty: "Required non-empty text.",
          ingredients: "Must contain non-empty strings.",
          instructions: "Must contain non-empty strings.",
        },
      },
      { status: 422 },
    );
  }

  const {
    title,
    description,
    category,
    cookingTime,
    difficulty,
    ingredients,
    instructions,
  } = data;

  const newRecipe: Recipe = {
    id: randomUUID(),
    title: (title as string).trim(),
    description: (description as string).trim(),
    category: (category as string).trim(),
    cookingTime: cookingTime as number,
    difficulty: (difficulty as string).trim(),
    ingredients: (ingredients as string[]).map((item) => item.trim()),
    instructions: (instructions as string[]).map((item) => item.trim()),
  };

  try {
    const recipe = await addRecipe(newRecipe);

    revalidatePath("/recipes");
    revalidatePath(`/recipes/${recipe.id}`);

    return Response.json(
      {
        message: "Recipe created successfully.",
        recipe,
      },
      { status: 201 },
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return Response.json(
        { error: "A recipe with this information already exists." },
        { status: 409 },
      );
    }

    console.error("Failed to create recipe:", error);

    return Response.json(
      { error: "Unable to create recipe." },
      { status: 500 },
    );
  }
}
