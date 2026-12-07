
import Link from "next/link";
import type { Metadata } from "next";
import RecipeList from "./recipe-list";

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

      <div className="mb-8">
        <Link
          href="/recipes/new"
          className="inline-block rounded-full bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
        >
          + Add a Recipe
        </Link>
      </div>

      <RecipeList />
    </main>
  );
}
