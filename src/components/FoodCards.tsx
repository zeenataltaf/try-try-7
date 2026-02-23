"use client";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import type { Food } from "@/types";

export default function FoodCard({ food }: { food: Food }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-3xl shadow-md hover:shadow-2xl overflow-hidden transition"
    >
      <div className="relative h-44 w-full">
        <Image
          src={food.image}
          alt={food.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-lg">{food.name}</h3>

        <div className="flex justify-between items-center mt-3">
          <span className="text-orange-600 font-bold text-lg">
            ${food.price}
          </span>

          <button
            onClick={() => addToCart(food)}
            className="bg-orange-500 text-white px-4 py-1.5 rounded-lg hover:bg-orange-600 transition"
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}