import { motion } from "framer-motion";
import { Clock, Truck, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-vegetables.jpg";

const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Hero image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Fresh vegetables"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>

      <div className="container mx-auto relative z-10 py-12 md:py-20 px-4">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <Leaf className="h-3 w-3" />
              Farm Fresh Daily
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground leading-tight mb-3">
              Fresh Vegetables,
              <br />
              <span className="text-secondary">Delivered Fast</span>
            </h2>
            <p className="text-primary-foreground/80 text-sm md:text-base mb-6 max-w-md">
              Order farm-fresh vegetables for your hotel, restaurant or home. Bulk orders welcome. Delivery within 5km radius.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity">
                Order Now →
              </button>
              <button className="bg-primary-foreground/10 backdrop-blur text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-colors">
                View Today's Prices
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            {[
              { icon: Clock, text: "Order before 10 AM" },
              { icon: Truck, text: "Same day delivery" },
              { icon: Leaf, text: "100% Fresh guarantee" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-primary-foreground/70 text-xs md:text-sm"
              >
                <Icon className="h-4 w-4 text-secondary" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
