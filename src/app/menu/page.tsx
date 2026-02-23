"use client";

import { useState } from "react";
import { foods } from "@/data/foods";
import FoodCard from "@/components/FoodCards";

const categories = ["All", "Fast Food", "Desi", "BBQ", "Desserts"];

export default function Menu() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = foods.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      category === "All" ||
      f.name.toLowerCase().includes(category.toLowerCase());
    return matchesSearch && matchesCat;
  });

  return (
    <main className="min-h-screen bg-[url('/desi-pattern.png')] bg-repeat py-12 px-6">
      <h1 className="text-4xl font-bold text-center text-orange-700 mb-10">
        Our Menu
      </h1>

      {/* SEARCH */}
      <div className="max-w-xl mx-auto mb-6">
        <input
          placeholder="Search food..."
          className="w-full p-3 rounded-xl border shadow"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* CATEGORY FILTER */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full border ${
              category === c
                ? "bg-orange-500 text-white"
                : "bg-white hover:bg-orange-100"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* FOOD GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {filtered.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </main>
  );
}