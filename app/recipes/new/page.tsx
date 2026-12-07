
import type { Metadata } from "next";
import Link from "next/link";
import RecipeForm from "../recipe-form";

export const metadata: Metadata = {
  title: "Add a Recipe",
  description: "Share a new recipe with RecipeHub.",
};

export default function NewRecipePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/recipes"
        className="font-medium text-orange-600 hover:text-orange-700"
      >
        ← Back to Recipes
      </Link>

      <div className="mb-8 mt-8">
        <p className="font-semibold uppercase tracking-widest text-orange-600">
          Share your creation
        </p>

        <h1 className="mt-2 text-4xl font-bold text-gray-900">
          Add a New Recipe
        </h1>

        <p className="mt-3 text-gray-600">
          Share your favourite dish with the RecipeHub community.
        </p>
      </div>

      <RecipeForm />
    </main>
  );
}
