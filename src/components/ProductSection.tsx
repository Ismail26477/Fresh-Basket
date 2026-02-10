import { motion } from "framer-motion";
import VegetableCard from "./VegetableCard";
import { Vegetable } from "@/data/vegetables";

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  vegetables: Vegetable[];
  emoji?: string;
}

const ProductSection = ({ title, subtitle, vegetables, emoji }: ProductSectionProps) => {
  if (vegetables.length === 0) return null;
  
  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display text-lg md:text-xl font-bold flex items-center gap-2">
              {emoji && <span>{emoji}</span>}
              {title}
            </h3>
            {subtitle && (
              <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
            )}
          </div>
          <button className="text-sm text-primary font-medium hover:underline">
            View All →
          </button>
        </div>

        <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {vegetables.map((veg) => (
            <motion.div
              key={veg.id}
              className="min-w-[150px] md:min-w-[180px] flex-shrink-0"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <VegetableCard vegetable={veg} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
