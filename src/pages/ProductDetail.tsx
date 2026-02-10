import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Plus, Minus, ArrowLeft, Clock, Truck, ShieldCheck, Star, Leaf, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { vegetables } from "@/data/vegetables";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, addToCart, updateQuantity } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  const vegetable = vegetables.find((v) => v.id === id);

  if (!vegetable) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar onCartOpen={() => setCartOpen(true)} onSearch={() => {}} />
        <div className="container mx-auto px-4 py-20 text-center">
          <span className="text-6xl block mb-4">🔍</span>
          <h2 className="font-display text-2xl font-bold mb-2">Product Not Found</h2>
          <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm mt-4">
            ← Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const cartItem = items.find((i) => i.vegetable.id === vegetable.id);
  const qty = cartItem?.quantity || 0;
  const discountedPrice = vegetable.discount
    ? vegetable.price * (1 - vegetable.discount / 100)
    : vegetable.price;

  // Related products from same category
  const related = vegetables.filter((v) => v.category === vegetable.category && v.id !== vegetable.id).slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCartOpen={() => setCartOpen(true)} onSearch={() => {}} />

      <div className="container mx-auto px-4 py-4 md:py-8 max-w-6xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <span className="capitalize">{vegetable.category}</span>
          <span>/</span>
          <span className="text-foreground font-medium">{vegetable.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left - Product Image */}
          <div>
            <div className="bg-muted rounded-2xl aspect-square flex items-center justify-center border border-border">
              <span className="text-[120px] md:text-[180px]">{vegetable.image}</span>
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="space-y-5">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{vegetable.name}</h1>
              <p className="text-muted-foreground mt-1">per {vegetable.unit}</p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold text-foreground">₹{Math.round(discountedPrice)}</span>
              {vegetable.discount && (
                <>
                  <span className="text-lg text-muted-foreground line-through">MRP ₹{vegetable.price}</span>
                  <span className="bg-secondary text-secondary-foreground text-xs font-bold px-2.5 py-1 rounded-md">
                    {vegetable.discount}% OFF
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-muted-foreground">(Inclusive of all taxes)</p>

            {/* Add to cart */}
            <div className="pt-2">
              {!vegetable.inStock ? (
                <div className="text-center text-destructive font-medium py-3 bg-destructive/10 rounded-xl">Out of Stock</div>
              ) : qty === 0 ? (
                <button
                  onClick={() => addToCart(vegetable)}
                  className="bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold text-base hover:opacity-90 transition-opacity"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="inline-flex items-center bg-primary rounded-xl overflow-hidden">
                  <button onClick={() => updateQuantity(vegetable.id, qty - 1)} className="px-5 py-3.5 text-primary-foreground hover:bg-primary/80 transition-colors">
                    <Minus className="h-5 w-5" />
                  </button>
                  <span className="font-bold text-primary-foreground text-lg px-4">{qty}</span>
                  <button onClick={() => addToCart(vegetable)} className="px-5 py-3.5 text-primary-foreground hover:bg-primary/80 transition-colors">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Why shop from us */}
            <div className="border-t border-border pt-6 mt-6">
              <h3 className="font-display font-bold text-lg mb-4">Why shop from FreshBasket?</h3>
              <div className="space-y-4">
                {[
                  { icon: Truck, title: "Fast Delivery", desc: "Get items delivered to your doorstep within your selected time slot." },
                  { icon: Star, title: "Best Prices & Offers", desc: "Best price destination with daily updated rates directly from the farm." },
                  { icon: Leaf, title: "100% Fresh Guarantee", desc: "All produce is sourced fresh daily from local farms." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="border-t border-border pt-6">
              <h3 className="font-display font-bold text-lg mb-3">Product Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1.5 border-b border-border">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium capitalize">{vegetable.category}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-border">
                  <span className="text-muted-foreground">Unit</span>
                  <span className="font-medium">per {vegetable.unit}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-border">
                  <span className="text-muted-foreground">Availability</span>
                  <span className={`font-medium ${vegetable.inStock ? "text-primary" : "text-destructive"}`}>
                    {vegetable.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
                {vegetable.badge && (
                  <div className="flex justify-between py-1.5 border-b border-border">
                    <span className="text-muted-foreground">Tag</span>
                    <span className="font-medium">{vegetable.badge}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Say Yes to Fresh */}
            <div className="border-t border-border pt-6">
              <h3 className="font-display font-bold text-lg mb-4">Say Yes to Fresh! 🌿</h3>
              <div className="space-y-4">
                {[
                  { icon: Leaf, title: "Sourced Fresh Daily", desc: "Our vegetables are sourced daily from local farms for optimal freshness." },
                  { icon: CheckCircle, title: "Daily Quality Checks", desc: "Fresh produce undergoes daily quality checks before being delivered." },
                  { icon: ShieldCheck, title: "Safe & Hygienic Packaging", desc: "Produce is packed and stored safely with hygiene to ensure freshness." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-12 mb-8">
            <h3 className="font-display text-xl font-bold mb-4">You might also like</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {related.map((veg) => {
                const relCartItem = items.find((i) => i.vegetable.id === veg.id);
                const relQty = relCartItem?.quantity || 0;
                const relPrice = veg.discount ? veg.price * (1 - veg.discount / 100) : veg.price;
                return (
                  <div key={veg.id} className="bg-card rounded-2xl border border-border p-3 shadow-card hover:shadow-card-hover transition-shadow">
                    {veg.discount && (
                      <span className="inline-block bg-secondary text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full mb-2">
                        {veg.discount}% OFF
                      </span>
                    )}
                    <Link to={`/product/${veg.id}`}>
                      <div className="bg-muted rounded-xl h-24 flex items-center justify-center mb-2 cursor-pointer">
                        <span className="text-4xl">{veg.image}</span>
                      </div>
                    </Link>
                    <Link to={`/product/${veg.id}`} className="block">
                      <h4 className="font-semibold text-xs leading-tight hover:text-primary transition-colors">{veg.name}</h4>
                    </Link>
                    <p className="text-[10px] text-muted-foreground">{veg.unit}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div>
                        <span className="font-bold text-sm">₹{Math.round(relPrice)}</span>
                        {veg.discount && <span className="text-[10px] text-muted-foreground line-through ml-1">₹{veg.price}</span>}
                      </div>
                      {relQty === 0 ? (
                        <button onClick={() => addToCart(veg)} className="border-2 border-primary text-primary text-xs font-semibold px-3 py-1 rounded-lg hover:bg-accent transition-colors">
                          ADD
                        </button>
                      ) : (
                        <div className="flex items-center bg-primary rounded-lg overflow-hidden">
                          <button onClick={() => updateQuantity(veg.id, relQty - 1)} className="px-2 py-1 text-primary-foreground"><Minus className="h-3 w-3" /></button>
                          <span className="text-xs font-bold text-primary-foreground px-1">{relQty}</span>
                          <button onClick={() => addToCart(veg)} className="px-2 py-1 text-primary-foreground"><Plus className="h-3 w-3" /></button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
