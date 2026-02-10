import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Vegetable } from "@/data/vegetables";
import { useCart } from "@/context/CartContext";

interface VegetableCardProps {
  vegetable: Vegetable;
}

const VegetableCard = ({ vegetable }: VegetableCardProps) => {
  const { items, addToCart, updateQuantity } = useCart();
  const cartItem = items.find((i) => i.vegetable.id === vegetable.id);
  const qty = cartItem?.quantity || 0;

  const discountedPrice = vegetable.discount
    ? vegetable.price * (1 - vegetable.discount / 100)
    : vegetable.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative bg-card rounded-2xl border border-border p-3 shadow-card hover:shadow-card-hover transition-shadow ${
        !vegetable.inStock ? "opacity-60" : ""
      }`}
    >
      {/* Badges */}
      {vegetable.badge && (
        <span className="absolute top-2 left-2 z-10 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
          {vegetable.badge}
        </span>
      )}
      {vegetable.discount && (
        <span className="absolute top-2 right-2 z-10 bg-secondary text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
          {vegetable.discount}% OFF
        </span>
      )}

      {/* Image area */}
      <Link to={`/product/${vegetable.id}`}>
        <div className="bg-muted rounded-xl h-28 md:h-32 flex items-center justify-center mb-3 cursor-pointer hover:bg-muted/80 transition-colors">
          <span className="text-5xl md:text-6xl">{vegetable.image}</span>
        </div>
      </Link>

      {/* Info */}
      <div className="space-y-1">
        <Link to={`/product/${vegetable.id}`}>
          <h4 className="font-semibold text-sm text-card-foreground leading-tight hover:text-primary transition-colors">
            {vegetable.name}
          </h4>
        </Link>
        <p className="text-xs text-muted-foreground">per {vegetable.unit}</p>
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-base text-card-foreground">
            ₹{Math.round(discountedPrice)}
          </span>
          {vegetable.discount && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{vegetable.price}
            </span>
          )}
        </div>
      </div>

      {/* Add to cart */}
      <div className="mt-3">
        {!vegetable.inStock ? (
          <div className="text-center text-xs text-destructive font-medium py-2">
            Out of Stock
          </div>
        ) : qty === 0 ? (
          <button
            onClick={() => addToCart(vegetable)}
            className="w-full flex items-center justify-center gap-1 border-2 border-primary text-primary font-semibold text-sm py-2 rounded-xl hover:bg-accent transition-colors"
          >
            <Plus className="h-4 w-4" />
            ADD
          </button>
        ) : (
          <div className="flex items-center justify-between bg-primary rounded-xl overflow-hidden">
            <button
              onClick={() => updateQuantity(vegetable.id, qty - 1)}
              className="px-3 py-2 text-primary-foreground hover:bg-fresh-green-dark transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="font-bold text-primary-foreground text-sm">{qty}</span>
            <button
              onClick={() => addToCart(vegetable)}
              className="px-3 py-2 text-primary-foreground hover:bg-fresh-green-dark transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default VegetableCard;
