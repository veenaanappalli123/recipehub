# RecipeHub — Milestone 2

## 1. Overview

Milestone 2 focuses on integrating a backend API into RecipeHub and connecting it to the frontend.

RecipeHub is a recipe discovery and sharing platform built with Next.js, React, TypeScript, and Tailwind CSS.

In this milestone, the application moves from hardcoded recipe data to a JSON-based data layer. API routes allow users to retrieve existing recipes and submit new recipes through the frontend.

## 2. Objectives

The main objectives of Milestone 2 are:

- Implement at least two API routes: one for reading data and one for writing data.
- Create a server-side data access layer.
- Connect the frontend to the API.
- Implement loading and error handling.
- Allow users to submit new recipes.
- Test the API and frontend integration.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Next.js 16.4.6 | Full-stack React framework |
| React 19.3.0 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4.3.3 | Styling |
| Next.js Route Handlers | Backend API |
| JSON | Local recipe storage |
| Git and GitHub | Version control |

## 4. Features Implemented

### 4.1 Recipe Listing

- Displays all available recipes.
- Retrieves recipe data through the GET API.
- Displays recipe title, description, category, cooking time, and difficulty.
- Provides links to individual recipe details.
- Includes a loading state while retrieving data.
- Displays an error message if the API request fails.

### 4.2 Recipe Details

Users can view individual recipes, including:

- Recipe title and description.
- Category.
- Cooking time.
- Difficulty level.
- Ingredients.
- Preparation instructions.

Unknown recipe IDs return a 404 response through Next.js `notFound()`.

### 4.3 Add New Recipe

A new page allows users to submit recipes through a form.

Route: `/recipes/new`

The form collects:

- Recipe title.
- Description.
- Category.
- Cooking time.
- Difficulty.
- Ingredients.
- Instructions.

Ingredients and instructions are entered as separate lines and converted into arrays before submission.

The form includes:

- Loading state during submission.
- Error handling for failed requests.
- Success message after successful creation.
- Link to the newly created recipe.

## 5. Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/recipes` | Displays all recipes |
| `/recipes/[id]` | Displays individual recipe details |
| `/recipes/new` | Form to add a new recipe |
| `/api/recipes` | Recipe API endpoint |

## 6. API Implementation

The backend is implemented using Next.js Route Handlers.

File location:

`app/api/recipes/route.ts`

### GET /api/recipes

**Purpose:** Retrieve all available recipes.

Implementation:
1. Receives a GET request.
2. Calls `getRecipes()` from the data layer.
3. Reads the recipes from the JSON file.
4. Returns the recipes as JSON.

Successful response: `200 OK`

Example response:

```json
{
  "recipes": [
    {
      "id": "masala-dosa",
      "title": "Masala Dosa",
      "description": "A crispy South Indian dosa filled with a spiced potato mixture.",
      "category": "Breakfast",
      "cookingTime": 35,
      "difficulty": "Medium",
      "ingredients": ["Dosa batter", "3 potatoes"],
      "instructions": ["Boil and mash the potatoes."]
    }
  ]
}
```

### POST /api/recipes

**Purpose:** Create a new recipe.

Implementation:
1. Receives a POST request.
2. Reads the submitted JSON body.
3. Validates the recipe fields.
4. Generates a unique ID using `randomUUID()`.
5. Calls `addRecipe()` to save the recipe.
6. Returns the newly created recipe.

Successful response: `201 Created`

The API validates:
- Title.
- Description.
- Category.
- Cooking time.
- Difficulty.
- Ingredients.
- Instructions.

Invalid input returns `400 Bad Request`.

Unexpected server errors return `500 Internal Server Error`.

Invalid JSON request bodies also return `400 Bad Request`.

## 7. Data Layer and Storage

Recipe data is stored in:

`data/recipes.json`

The server-side data access layer is implemented in:

`lib/recipes.ts`

The module uses:

- `readFile()` to read recipe data.
- `writeFile()` to save updated recipe data.
- `getRecipes()` to retrieve all recipes.
- `getRecipe(id)` to retrieve an individual recipe.
- `addRecipe(recipe)` to create and save a recipe.

The module uses `server-only` to prevent server-side data access code from being imported into Client Components.

### Recipe Data Structure

Each recipe contains:

| Field | Type |
|---|---|
| id | String |
| title | String |
| description | String |
| category | String |
| cookingTime | Number |
| difficulty | String |
| ingredients | String array |
| instructions | String array |

## 8. Frontend and Backend Integration

The frontend communicates with the backend using the Fetch API.

### Recipe Listing

File: `app/recipes/recipe-list.tsx`

The Client Component:
- Sends a GET request to `/api/recipes`.
- Stores the returned recipes using React state.
- Displays loading and error states.
- Renders the recipe cards.

### Recipe Submission

File: `app/recipes/recipe-form.tsx`

The Client Component:
- Collects user input.
- Sends a POST request to `/api/recipes`.
- Handles the response.
- Displays success or error messages.

The main recipes page remains a Server Component, while interactive functionality is isolated in Client Components.

## 9. Project Structure

```text
recipe-hub/
│
├── app/
│   ├── api/
│   │   └── recipes/
│   │       └── route.ts
│   │
│   ├── recipes/
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   ├── new/
│   │   │   └── page.tsx
│   │   ├── page.tsx
│   │   ├── recipe-list.tsx
│   │   └── recipe-form.tsx
│   │
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── data/
│   └── recipes.json
│
├── lib/
│   └── recipes.ts
│
├── public/
├── package.json
├── next.config.ts
├── tsconfig.json
└── MILESTONE_2_README.md
```

## 10. Testing and Verification

The following tests were performed:

| Test | Result |
|---|---|
| GET `/api/recipes` | Passed |
| POST `/api/recipes` | Passed |
| Recipe saved to JSON file | Passed |
| Recipe listing through GET API | Passed |
| Recipe creation through frontend form | Passed |
| Recipe detail pages | Passed |
| Loading state | Implemented |
| Error handling | Implemented |
| ESLint | Passed |
| TypeScript compilation | Passed |
| Production build | Passed |

### Commands Used

Start the development server:

```bash
npm run dev
```

Run ESLint:

```bash
npm run lint
```

Build the production application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 11. Git and Version Control

Milestone 2 was organised into three meaningful commits.

| Commit | Description |
|---|---|
| `c24a311` | feat: add server-side JSON recipe data layer |
| `39353e4` | feat: add recipe GET and POST API routes |
| `7356784` | feat: connect recipe frontend to API |

The completed work was pushed to the GitHub repository.

The following Git tags preserve the milestone history:

- `milestone-1`
- `milestone-2`

## 12. Future Improvements — Milestone 3

The next milestone will extend the backend by introducing a database.

Planned improvements include:

- PostgreSQL database integration.
- Prisma ORM.
- Database schema and entity relationships.
- Complete CRUD operations:
  - Create recipes.
  - Read recipes.
  - Update recipes.
  - Delete recipes.
- Replace JSON-based storage with database operations behind the existing `lib/` data access layer.

## 13. Conclusion

Milestone 2 successfully introduces backend API functionality into RecipeHub.

The application now supports retrieving recipes through a GET endpoint and creating new recipes through a POST endpoint. The frontend is connected to these endpoints and includes loading, success, and error handling.

The implementation establishes the foundation for the next milestone, where JSON-based storage will be replaced with a PostgreSQL database using Prisma.
