import {foods} from "@/data/foods";
import FoodCard from "./FoodCards";

export default function Featured() {
  const featured = foods.slice(0, 3);

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center text-orange-600">
        Chef Specials
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {featured.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </section>
  );
}
