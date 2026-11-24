export type Recipe = {
  id: string;
  title: string;
  description: string;
  category: string;
  cookingTime: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
};

export const recipes: Recipe[] = [
  {
    id: "masala-dosa",
    title: "Masala Dosa",
    description:
      "A crispy South Indian dosa filled with a spiced potato mixture.",
    category: "Breakfast",
    cookingTime: 35,
    difficulty: "Medium",
    ingredients: [
      "Dosa batter",
      "3 potatoes",
      "1 onion",
      "Mustard seeds",
      "Curry leaves",
      "Turmeric",
      "Salt",
    ],
    instructions: [
      "Boil and mash the potatoes.",
      "Sauté mustard seeds, curry leaves, and onion.",
      "Add potatoes, turmeric, and salt. Mix well.",
      "Spread dosa batter on a hot pan.",
      "Cook until crispy, add the potato filling, and fold.",
    ],
  },
  {
    id: "paneer-butter-masala",
    title: "Paneer Butter Masala",
    description:
      "A rich and creamy Indian curry made with paneer and tomato gravy.",
    category: "Main Course",
    cookingTime: 40,
    difficulty: "Medium",
    ingredients: [
      "200g paneer",
      "3 tomatoes",
      "1 onion",
      "Ginger and garlic",
      "Butter",
      "Cream",
      "Garam masala",
    ],
    instructions: [
      "Chop the onion and tomatoes.",
      "Cook them with ginger and garlic.",
      "Blend the mixture into a smooth sauce.",
      "Add butter, spices, and paneer.",
      "Finish with cream and simmer for a few minutes.",
    ],
  },
  {
    id: "vegetable-pulao",
    title: "Vegetable Pulao",
    description:
      "A fragrant one-pot rice dish cooked with vegetables and Indian spices.",
    category: "Main Course",
    cookingTime: 30,
    difficulty: "Easy",
    ingredients: [
      "1 cup basmati rice",
      "Mixed vegetables",
      "1 onion",
      "Ginger and garlic",
      "Whole spices",
      "Salt",
    ],
    instructions: [
      "Wash and soak the rice.",
      "Sauté onion, ginger, garlic, and whole spices.",
      "Add the vegetables and cook briefly.",
      "Add rice, water, and salt.",
      "Cover and cook until the rice is fluffy.",
    ],
  },
];

export function getRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === id);
}
