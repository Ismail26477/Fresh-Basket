import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import CategoryBar from "@/components/CategoryBar";
import OfferBanner from "@/components/OfferBanner";
import VegetableCard from "@/components/VegetableCard";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import ProductSection from "@/components/ProductSection";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import BulkOrderCTA from "@/components/BulkOrderCTA";
import SEOContent from "@/components/SEOContent";
import { vegetables, getBestsellers, getDeals, getPremium } from "@/data/vegetables";
import { motion } from "framer-motion";

const Index = () => {
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVegetables = useMemo(() => {
    let result = vegetables;
    if (selectedCategory !== "all") {
      result = result.filter((v) => v.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((v) => v.name.toLowerCase().includes(q));
    }
    return result;
  }, [selectedCategory, searchQuery]);

  const bestsellers = useMemo(() => getBestsellers(), []);
  const deals = useMemo(() => getDeals(), []);
  const premium = useMemo(() => getPremium(), []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCartOpen={() => setCartOpen(true)} onSearch={setSearchQuery} />
      <HeroBanner />
      <OfferBanner />

      {/* Horizontal sections */}
      <ProductSection title="Today's Deals" subtitle="Grab discounts before they're gone!" vegetables={deals} emoji="🔥" />
      <ProductSection title="Bestsellers" subtitle="Most ordered by hotels & restaurants" vegetables={bestsellers} emoji="⭐" />

      <CategoryBar selected={selectedCategory} onSelect={setSelectedCategory} />

      {/* Full Vegetable Grid */}
      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold">
              {selectedCategory === "all" ? "All Vegetables" : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
              <span className="text-muted-foreground text-sm font-normal ml-2">
                ({filteredVegetables.length} items)
              </span>
            </h3>
            <span className="text-xs text-muted-foreground">
              Updated today at 6:00 AM
            </span>
          </div>

          {filteredVegetables.length === 0 ? (
            <div className="text-center py-16">
              <span className="text-5xl">🔍</span>
              <p className="mt-4 text-muted-foreground">No vegetables found. Try a different search.</p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4"
            >
              {filteredVegetables.map((veg) => (
                <VegetableCard key={veg.id} vegetable={veg} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <ProductSection title="Premium & Exotic" subtitle="Restaurant-grade specialty vegetables" vegetables={premium} emoji="✨" />

      <HowItWorks />
      <WhyChooseUs />
      <BulkOrderCTA />
      <Testimonials />

      {/* Trust section */}
      <section className="bg-accent/50 py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { emoji: "🚚", label: "Free Delivery", sub: "Above ₹500" },
              { emoji: "🌱", label: "100% Fresh", sub: "Farm to door" },
              { emoji: "💰", label: "Best Prices", sub: "Updated daily" },
              { emoji: "📦", label: "Bulk Orders", sub: "Hotels & restaurants" },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <span className="text-3xl">{item.emoji}</span>
                <p className="font-display font-semibold text-sm">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SEOContent />

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => { setCartOpen(false); navigate("/checkout"); }} />
    </div>
  );
};

export default Index;
