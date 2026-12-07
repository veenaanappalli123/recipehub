
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, getRecipes } from "@/lib/recipes";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const recipes = await getRecipes();

  return recipes.map((recipe) => ({
    id: recipe.id,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipe(id);

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    };
  }

  return {
    title: recipe.title,
    description: recipe.description,
  };
}

export default async function RecipeDetailPage({ params }: Props) {
  const { id } = await params;
  const recipe = await getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <Link
        href="/recipes"
        className="font-medium text-orange-600 hover:text-orange-700"
      >
        ← Back to Recipes
      </Link>

      <div className="mt-8 rounded-3xl bg-orange-50 p-8 sm:p-12">
        <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-orange-700">
          {recipe.category}
        </span>

        <h1 className="mt-6 text-4xl font-bold text-gray-900">
          {recipe.title}
        </h1>

        <p className="mt-4 text-lg leading-8 text-gray-600">
          {recipe.description}
        </p>

        <div className="mt-6 flex gap-6 text-sm font-medium text-gray-700">
          <span>Cooking time: {recipe.cookingTime} minutes</span>
          <span>Difficulty: {recipe.difficulty}</span>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">Ingredients</h2>
        <ul className="mt-5 list-inside list-disc space-y-3 text-gray-700">
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">Instructions</h2>
        <ol className="mt-5 list-inside list-decimal space-y-4 text-gray-700">
          {recipe.instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
