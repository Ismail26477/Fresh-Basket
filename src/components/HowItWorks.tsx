import { motion } from "framer-motion";
import { ClipboardList, Truck, CreditCard, CheckCircle } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Browse & Select", desc: "Check today's fresh stock and prices" },
  { icon: CreditCard, title: "Place Order", desc: "Add to cart and checkout in seconds" },
  { icon: Truck, title: "We Deliver", desc: "Same-day delivery to your doorstep" },
  { icon: CheckCircle, title: "Enjoy Fresh!", desc: "Farm-fresh vegetables, guaranteed" },
];

const HowItWorks = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">How it works</span>
          <h3 className="font-display text-2xl md:text-3xl font-bold mt-2">
            Order in 4 Simple Steps
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="relative mx-auto mb-4">
                <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto">
                  <step.icon className="h-7 w-7 text-accent-foreground" />
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 left-[calc(100%+8px)] w-[calc(100%-32px)] border-t-2 border-dashed border-border" />
                )}
              </div>
              <span className="text-xs font-bold text-primary mb-1 block">Step {i + 1}</span>
              <h4 className="font-display font-semibold text-sm mb-1">{step.title}</h4>
              <p className="text-xs text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
