"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-[url('/hero-food.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-2xl px-6">
        <h1 className="text-5xl font-extrabold mb-4">
          Taste the Tradition 🍛
        </h1>
        <p className="text-lg mb-6">
          Fresh ingredients, authentic flavors, and food made with love.
        </p>

        <Link
          href="/menu"
          className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-semibold transition"
        >
          Explore Menu
        </Link>
      </div>
    </section>
  );
}
