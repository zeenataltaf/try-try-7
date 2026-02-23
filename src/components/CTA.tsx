import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-16 text-center bg-orange-600 text-white">
      <h2 className="text-3xl font-bold mb-4">
        Ready to Order Delicious Food?
      </h2>

      <Link
        href="/menu"
        className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100"
      >
        Order Now
      </Link>
    </section>
  );
}
