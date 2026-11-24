import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RecipeHub | Discover Recipes",
    template: "%s | RecipeHub",
  },
  description:
    "Discover, explore, and share delicious recipes with RecipeHub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen`}
      >
        <header className="border-b border-orange-100 bg-white">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <Link href="/" className="text-2xl font-bold text-orange-600">
              RecipeHub
            </Link>

            <div className="flex gap-6 text-sm font-medium text-gray-700">
              <Link href="/" className="hover:text-orange-600">
                Home
              </Link>
              <Link href="/recipes" className="hover:text-orange-600">
                Recipes
              </Link>
            </div>
          </nav>
        </header>

        {children}

        <footer className="mt-16 border-t border-orange-100 bg-white py-6 text-center text-sm text-gray-500">
          © 2026 RecipeHub. Made for food lovers.
        </footer>
      </body>
    </html>
  );
}
