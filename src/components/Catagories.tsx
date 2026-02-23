export default function Categories() {
  const categories = ["Fast Food", "BBQ", "Desi", "Desserts"];

  return (
    <section className="bg-white py-14">
      <h2 className="text-3xl font-bold text-center mb-8">
        Browse Categories
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {categories.map((cat) => (
          <div
            key={cat}
            className="px-6 py-3 bg-orange-100 hover:bg-orange-200 rounded-full font-medium cursor-pointer transition"
          >
            {cat}
          </div>
        ))}
      </div>
    </section>
  );
}
