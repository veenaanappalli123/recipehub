import type { Metadata } from "next";
import Link from "next/link";
import { recipes } from "@/lib/recipes";

export const metadata: Metadata = {
  title: "All Recipes",
  description: "Explore delicious recipes on RecipeHub.",
};

export default function RecipesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <p className="font-semibold uppercase tracking-widest text-orange-600">
          Explore
        </p>
        <h1 className="mt-2 text-4xl font-bold text-gray-900">
          Discover Recipes
        </h1>
        <p className="mt-3 text-gray-600">
          Find something delicious to prepare today.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <article
            key={recipe.id}
            className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
              {recipe.category}
            </span>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              {recipe.title}
            </h2>

            <p className="mt-3 min-h-16 text-sm leading-6 text-gray-600">
              {recipe.description}
            </p>

            <div className="mt-4 flex gap-4 text-sm text-gray-500">
              <span>{recipe.cookingTime} min</span>
              <span>{recipe.difficulty}</span>
            </div>

            <Link
              href={`/recipes/${recipe.id}`}
              className="mt-6 inline-block font-semibold text-orange-600 hover:text-orange-700"
            >
              View Recipe →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
