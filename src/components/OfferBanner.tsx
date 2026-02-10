import { motion } from "framer-motion";
import { Zap, Timer } from "lucide-react";

const OfferBanner = () => {
  return (
    <section className="py-4">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-banner-gradient rounded-2xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="bg-secondary-foreground/10 backdrop-blur p-2.5 rounded-xl">
              <Zap className="h-6 w-6 text-secondary-foreground" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-secondary-foreground">
                Bulk Order Special! 🎉
              </h3>
              <p className="text-secondary-foreground/80 text-sm">
                Order above ₹2000 & get 10% off on your entire order
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-secondary-foreground/10 backdrop-blur px-4 py-2 rounded-full">
            <Timer className="h-4 w-4 text-secondary-foreground" />
            <span className="text-sm font-semibold text-secondary-foreground">
              Today Only
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OfferBanner;
