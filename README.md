This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# RecipeHub – Recipe Discovery and Sharing Platform

RecipeHub is a full-stack web application built with Next.js, TypeScript, PostgreSQL and Prisma. It allows users to discover recipes, view recipe details and create new recipes.

## Technologies Used

- Next.js 16
- React
- TypeScript
- PostgreSQL 17
- Prisma ORM 7
- Docker and Docker Compose
- Tailwind CSS

## Features

- Browse all available recipes.
- View individual recipe details.
- Create new recipes.
- Store recipe information in PostgreSQL.
- Organize recipes by category.
- Manage recipes through REST API endpoints.
- Validate incoming recipe data.
- Handle API errors with appropriate HTTP status codes.

## Project Structure

```text
recipe-hub/
├── app/
│   ├── api/
│   │   └── recipes/
│   │       ├── route.ts
│   │       └── [id]/
│   │           └── route.ts
│   ├── recipes/
│   │   ├── [id]/
│   │   ├── new/
│   │   ├── page.tsx
│   │   ├── recipe-form.tsx
│   │   └── recipe-list.tsx
│   ├── layout.tsx
│   └── page.tsx
├── data/
│   └── recipes.json
├── lib/
│   ├── prisma.ts
│   └── recipes.ts
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── compose.yaml
├── prisma.config.ts
├── .env.example
├── package.json
└── README.md
```

## Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Docker Desktop
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd recipe-hub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local `.env` file using the example:

```bash
cp .env.example .env
```

On Windows, you can also manually copy `.env.example` and rename the copy to `.env`.

The environment configuration contains:

```env
POSTGRES_PASSWORD=change_me
DATABASE_URL="postgresql://postgres:change_me@localhost:55432/recipehub?schema=public"
```

The database credentials in `.env` must match the configuration in `compose.yaml`.

### 4. Start PostgreSQL

Start the database using Docker Compose:

```bash
docker compose up -d
```

Check that the database container is running:

```bash
docker compose ps
```

### 5. Apply database migrations

Create the database tables using the committed Prisma migrations:

```bash
npx prisma migrate deploy
```

Generate the Prisma Client:

```bash
npx prisma generate
```

### 6. Seed the database

Populate the database with the initial recipe data:

```bash
npx prisma db seed
```

The seed script creates the initial categories and recipes. It can be executed again without duplicating existing recipes.

### 7. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/recipes` | Retrieve all recipes |
| POST | `/api/recipes` | Create a recipe |
| GET | `/api/recipes/[id]` | Retrieve a recipe by ID |
| PUT | `/api/recipes/[id]` | Update a recipe |
| DELETE | `/api/recipes/[id]` | Delete a recipe |

### HTTP Status Codes

- `200` – Successful request.
- `201` – Resource created successfully.
- `204` – Resource deleted successfully.
- `400` – Malformed request.
- `404` – Resource not found.
- `409` – Resource conflict.
- `422` – Invalid input data.
- `500` – Internal server error.

## Database Models

The application uses Prisma ORM with PostgreSQL.

- **Recipe:** Stores recipe details, cooking time, difficulty, ingredients and instructions.
- **Category:** Organizes recipes into categories.
- **Review:** Stores reviews associated with recipes.

Relationships:

- One category can contain multiple recipes.
- One recipe can have multiple reviews.

## Development Commands

Start the development server:

```bash
npm run dev
```

Run TypeScript checks:

```bash
npx tsc --noEmit
```

Run the production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Database Management

Stop the PostgreSQL container:

```bash
docker compose down
```

Restart the database:

```bash
docker compose up -d
```

To stop the database and delete its persistent volume (this permanently deletes the local database data):

```bash
docker compose down -v
```

## Environment and Security

- The `.env` file contains local database credentials and must never be committed.
- `.env.example` provides the environment variable template.
- The generated Prisma Client is generated locally using `npx prisma generate`.
- Database migrations are committed to the repository so the database can be recreated.

## Production Build

Verify the application before submission:

```bash
npx tsc --noEmit
npm run build
```

---

**Project:** RecipeHub – Recipe Discovery and Sharing Platform  
**Course:** EPITA – BSc Computer Science  
**Milestone:** 3 – PostgreSQL and Prisma Integration
