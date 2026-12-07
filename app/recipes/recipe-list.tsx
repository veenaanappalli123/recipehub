
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Recipe } from "@/lib/recipes";

export default function RecipeList() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRecipes() {
      try {
        const response = await fetch("/api/recipes");

        if (!response.ok) {
          throw new Error("Unable to load recipes.");
        }

        const data: { recipes: Recipe[] } = await response.json();
        setRecipes(data.recipes);
      } catch {
        setError("Could not load recipes. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchRecipes();
  }, []);

  if (loading) {
    return <p className="py-10 text-center text-gray-600">Loading recipes...</p>;
  }

  if (error) {
    return <p className="py-10 text-center text-red-600">{error}</p>;
  }

  if (recipes.length === 0) {
    return <p className="py-10 text-center text-gray-600">No recipes found.</p>;
  }

  return (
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
  );
}
