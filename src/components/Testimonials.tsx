import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Hotel Taj Palace",
    text: "FreshBasket has transformed our kitchen supply chain. Prices are transparent and delivery is always on time!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Sharma's Restaurant",
    text: "We order daily for our restaurant. The quality is consistently excellent and the bulk discounts save us a lot.",
    rating: 5,
  },
  {
    name: "Mohammed Ali",
    role: "Ali Catering Services",
    text: "No more phone calls and WhatsApp confusion. Everything is clear, professional, and trackable.",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="py-12 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Testimonials</span>
          <h3 className="font-display text-2xl md:text-3xl font-bold mt-2">
            Trusted by 500+ Hotels & Restaurants
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-muted/50 rounded-2xl p-6 border border-border"
            >
              <Quote className="h-6 w-6 text-primary/30 mb-3" />
              <p className="text-sm text-card-foreground leading-relaxed mb-4">
                "{t.text}"
              </p>
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${idx < t.rating ? "text-secondary fill-secondary" : "text-border"}`}
                  />
                ))}
              </div>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
