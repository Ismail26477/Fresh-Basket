import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const BulkOrderCTA = () => {
  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-hero-gradient rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h40v40H0z%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M20%2020h20v20H20z%22%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
          <div className="relative z-10">
            <span className="text-4xl mb-4 block">🏨</span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
              Hotel & Restaurant Special
            </h3>
            <p className="text-primary-foreground/80 text-sm md:text-base max-w-md mx-auto mb-6">
              Get custom bulk pricing for your business. Daily delivery with dedicated account manager.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 bg-card text-card-foreground px-6 py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <Phone className="h-4 w-4" />
                Call for Bulk Rates
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-colors"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BulkOrderCTA;
