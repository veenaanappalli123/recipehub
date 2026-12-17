
import { revalidatePath } from "next/cache";
import {
  deleteRecipe,
  getRecipe,
  updateRecipe,
} from "@/lib/recipes";
import type { RecipeInput } from "@/lib/recipes";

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

function isPrismaError(error: unknown, code: string): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext,
) {
  const { id } = await params;

  try {
    const recipe = await getRecipe(id);

    if (!recipe) {
      return Response.json(
        { error: "Recipe not found." },
        { status: 404 },
      );
    }

    return Response.json({ recipe }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch recipe:", error);

    return Response.json(
      { error: "Unable to fetch recipe." },
      { status: 500 },
    );
  }
}

export async function PUT(
  request: Request,
  { params }: RouteContext,
) {
  const { id } = await params;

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

  const recipeInput: RecipeInput = {
    title: (title as string).trim(),
    description: (description as string).trim(),
    category: (category as string).trim(),
    cookingTime: cookingTime as number,
    difficulty: (difficulty as string).trim(),
    ingredients: (ingredients as string[]).map((item) => item.trim()),
    instructions: (instructions as string[]).map((item) => item.trim()),
  };

  try {
    const recipe = await updateRecipe(id, recipeInput);

    revalidatePath("/recipes");
    revalidatePath(`/recipes/${id}`);

    return Response.json(
      {
        message: "Recipe updated successfully.",
        recipe,
      },
      { status: 200 },
    );
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return Response.json(
        { error: "Recipe not found." },
        { status: 404 },
      );
    }

    if (isPrismaError(error, "P2002")) {
      return Response.json(
        { error: "A recipe with this information already exists." },
        { status: 409 },
      );
    }

    console.error("Failed to update recipe:", error);

    return Response.json(
      { error: "Unable to update recipe." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: RouteContext,
) {
  const { id } = await params;

  try {
    await deleteRecipe(id);

    revalidatePath("/recipes");
    revalidatePath(`/recipes/${id}`);

    return new Response(null, { status: 204 });
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return Response.json(
        { error: "Recipe not found." },
        { status: 404 },
      );
    }

    console.error("Failed to delete recipe:", error);

    return Response.json(
      { error: "Unable to delete recipe." },
      { status: 500 },
    );
  }
}
