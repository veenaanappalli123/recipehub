import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <section className="rounded-3xl bg-orange-50 px-8 py-16 text-center">
        <p className="mb-4 font-semibold uppercase tracking-widest text-orange-600">
          Welcome to RecipeHub
        </p>

        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Discover recipes.
          <span className="text-orange-600"> Create memories.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
          Find inspiration for your next meal, explore new flavours, and
          discover recipes shared by food lovers.
        </p>

        <Link
          href="/recipes"
          className="mt-8 inline-block rounded-full bg-orange-600 px-8 py-3 font-semibold text-white transition hover:bg-orange-700"
        >
          Explore Recipes
        </Link>
      </section>

      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          What is RecipeHub?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
          RecipeHub is a place to discover delicious recipes, learn how to
          prepare them, and eventually share your own creations and reviews.
        </p>
      </section>
    </main>
  );
}
