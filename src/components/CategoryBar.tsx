import { motion } from "framer-motion";
import { categories } from "@/data/vegetables";
import categoryLeafy from "@/assets/category-leafy.jpg";
import categoryTomatoes from "@/assets/category-tomatoes.jpg";
import categoryRoots from "@/assets/category-roots.jpg";
import categoryExotic from "@/assets/category-exotic.jpg";

const categoryImages: Record<string, string> = {
  leafy: categoryLeafy,
  fruits: categoryTomatoes,
  roots: categoryRoots,
  exotic: categoryExotic,
};

interface CategoryBarProps {
  selected: string;
  onSelect: (id: string) => void;
}

const CategoryBar = ({ selected, onSelect }: CategoryBarProps) => {
  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <h3 className="font-display text-lg font-bold mb-4">Shop by Category</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => {
            const isActive = selected === cat.id;
            const img = categoryImages[cat.id];
            return (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect(cat.id)}
                className={`flex-shrink-0 flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all min-w-[80px] ${
                  isActive
                    ? "border-primary bg-accent"
                    : "border-transparent bg-card hover:bg-muted"
                }`}
              >
                {img ? (
                  <div className="w-14 h-14 rounded-xl overflow-hidden">
                    <img src={img} alt={cat.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <span className="text-3xl">{cat.icon}</span>
                )}
                <span
                  className={`text-xs font-medium whitespace-nowrap ${
                    isActive ? "text-accent-foreground font-semibold" : "text-muted-foreground"
                  }`}
                >
                  {cat.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryBar;
