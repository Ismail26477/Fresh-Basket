import { motion } from "framer-motion";
import { Shield, Leaf, TrendingDown, Clock, Headphones, Truck } from "lucide-react";

const features = [
  { icon: Leaf, title: "100% Farm Fresh", desc: "Sourced directly from local farms every morning" },
  { icon: TrendingDown, title: "Wholesale Prices", desc: "Best bulk rates for hotels & restaurants" },
  { icon: Truck, title: "Same Day Delivery", desc: "Order before 10 AM, get it by afternoon" },
  { icon: Clock, title: "Daily Price Updates", desc: "Transparent pricing updated every morning" },
  { icon: Shield, title: "Quality Guarantee", desc: "Replace or refund if not satisfied" },
  { icon: Headphones, title: "Dedicated Support", desc: "WhatsApp & phone support for all orders" },
];

const WhyChooseUs = () => {
  return (
    <section className="py-12 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Why FreshBasket</span>
          <h3 className="font-display text-2xl md:text-3xl font-bold mt-2">
            Why Restaurants Choose Us
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-2xl p-5 border border-border shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center mb-3">
                <f.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <h4 className="font-display font-semibold text-sm mb-1">{f.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
