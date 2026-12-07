
"use client";

import { useState } from "react";
import Link from "next/link";
import type { FormEvent } from "react";

type CreatedRecipe = {
  id: string;
  title: string;
};

export default function RecipeForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [cookingTime, setCookingTime] = useState("30");
  const [difficulty, setDifficulty] = useState("Easy");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [createdRecipe, setCreatedRecipe] = useState<CreatedRecipe | null>(
    null,
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setCreatedRecipe(null);

    try {
      const response = await fetch("/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          category,
          cookingTime: Number(cookingTime),
          difficulty,
          ingredients: ingredients
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          instructions: instructions
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create recipe.");
      }

      setCreatedRecipe({
        id: data.recipe.id,
        title: data.recipe.title,
      });

      setTitle("");
      setDescription("");
      setCategory("");
      setCookingTime("30");
      setDifficulty("Easy");
      setIngredients("");
      setInstructions("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-orange-100 bg-white p-8 shadow-sm"
    >
      <div>
        <label htmlFor="title" className="mb-2 block font-semibold text-gray-700">
          Recipe title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="e.g. Vegetable Biryani"
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block font-semibold text-gray-700"
        >
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="Describe your recipe..."
        />
      </div>

      <div>
        <label
          htmlFor="category"
          className="mb-2 block font-semibold text-gray-700"
        >
          Category
        </label>
        <input
          id="category"
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="e.g. Breakfast"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cookingTime"
            className="mb-2 block font-semibold text-gray-700"
          >
            Cooking time (minutes)
          </label>
          <input
            id="cookingTime"
            type="number"
            min="1"
            value={cookingTime}
            onChange={(event) => setCookingTime(event.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <div>
          <label
            htmlFor="difficulty"
            className="mb-2 block font-semibold text-gray-700"
          >
            Difficulty
          </label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="ingredients"
          className="mb-2 block font-semibold text-gray-700"
        >
          Ingredients
        </label>
        <textarea
          id="ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
          required
          rows={5}
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder={"Enter one ingredient per line:\n2 tomatoes\n1 onion\nSalt"}
        />
      </div>

      <div>
        <label
          htmlFor="instructions"
          className="mb-2 block font-semibold text-gray-700"
        >
          Instructions
        </label>
        <textarea
          id="instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
          required
          rows={5}
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder={"Enter one step per line:\nChop the vegetables.\nHeat the pan.\nCook until ready."}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      {createdRecipe && (
        <p role="status" className="text-sm font-medium text-green-700">
          Recipe created successfully!{" "}
          <Link
            href={`/recipes/${createdRecipe.id}`}
            className="underline"
          >
            View {createdRecipe.title}
          </Link>
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Creating recipe..." : "Add Recipe"}
      </button>
    </form>
  );
}
