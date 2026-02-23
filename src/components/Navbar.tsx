"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-orange-500 text-white shadow-lg sticky top-0 z-50"
    >
      <div className="flex justify-between items-center max-w-6xl mx-auto px-6 py-4">
        <h1 className="font-extrabold text-2xl">🍽 Foodies</h1>

        <div className="flex gap-6 items-center font-medium">
          <Link href="/">Home</Link>
          <Link href="/menu">Menu</Link>

          {/* CART BADGE */}
          <Link href="/cart" className="relative">
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-4 bg-white text-orange-600 text-xs font-bold px-2 py-0.5 rounded-full shadow">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}