import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { vegetables } from "@/data/vegetables";

const faqs = [
  { q: "What are the benefits of buying fresh vegetables online?", a: "Buying fresh vegetables online saves time and effort while offering access to a wide variety of everyday and seasonal produce. It allows better meal planning, reduces frequent market visits, and ensures essential vegetables are always available for daily cooking." },
  { q: "Are fresh vegetables bought online suitable for Indian cooking?", a: "Yes, fresh vegetables available online are well suited for Indian cooking. Common staples like onion, ginger, green chilli, coriander, pumpkin, cucumber, and lemon are widely used across Indian cuisines for curries, dals, sabzis, chutneys, and salads." },
  { q: "How should fresh vegetables be stored after purchase?", a: "Root vegetables like onion and ginger should be stored in cool, dry places. Leafy greens such as coriander are best refrigerated, while vegetables like cucumber, bell pepper, and sweet corn stay fresh longer when kept chilled and washed before use." },
  { q: "Can I order vegetables in bulk for hotels and restaurants?", a: "Absolutely! FreshBasket is built for bulk buyers like hotels, restaurants, and caterers. You can order any quantity and get special pricing on large orders. Contact us for customised bulk pricing." },
  { q: "What is the minimum order value for free delivery?", a: "Orders above ₹500 qualify for free delivery. For orders below ₹500, a nominal delivery charge of ₹30 is applied." },
  { q: "How do fresh vegetables support a healthy lifestyle?", a: "Fresh vegetables are naturally rich in fibre, vitamins, and minerals that support digestion, immunity, and overall wellbeing. Including a variety of vegetables in daily meals helps maintain balanced nutrition for individuals and families." },
];

const SEOContent = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showFullContent, setShowFullContent] = useState(false);

  const topVegetables = vegetables.slice(0, 10);

  return (
    <section className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        {/* Price List Table */}
        <div className="mb-10">
          <h2 className="font-display text-xl font-bold mb-4">Fresh Vegetables Price List</h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">#</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Fresh Vegetables</th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">Price</th>
                </tr>
              </thead>
              <tbody>
                {topVegetables.map((veg, idx) => (
                  <tr key={veg.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-2.5 text-muted-foreground">{idx + 1}.</td>
                    <td className="px-4 py-2.5 font-medium">{veg.image} {veg.name}</td>
                    <td className="px-4 py-2.5 text-right font-bold">₹{veg.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Prices updated daily at 6:00 AM. Last updated: {new Date().toLocaleDateString("en-IN")}</p>
        </div>

        {/* SEO Content */}
        <div className="mb-10">
          <h2 className="font-display text-xl font-bold mb-3">Buy Fresh Vegetables Online</h2>
          <div className={`prose prose-sm max-w-none text-muted-foreground space-y-4 ${!showFullContent ? "max-h-48 overflow-hidden relative" : ""}`}>
            <p>Fresh vegetables form the foundation of everyday Indian cooking. From simple dal-chawal meals to elaborate festive spreads, vegetables bring colour, nutrition, and flavour to every plate. Choosing to buy fresh vegetables online helps modern households save time while ensuring a consistent supply of quality produce for daily meals.</p>
            <p>When you buy fresh vegetables online, you can explore a wide range of seasonal and everyday produce without stepping out of your home. From leafy greens to root vegetables, from salad staples to cooking essentials, everything is available in one place.</p>
            
            <h3 className="font-display font-bold text-foreground text-base">Why Fresh Vegetables Are Essential for a Balanced Diet</h3>
            <p>Fresh vegetables play a critical role in maintaining overall health. They are naturally rich in vitamins, minerals, fibre, and antioxidants that support digestion, immunity, and long-term wellness. Including a variety of vegetables in daily meals ensures balanced nutrition for people of all ages.</p>
            <p>Green leafy vegetables such as coriander bunches add essential micronutrients, while root vegetables like onion and ginger form the base of countless Indian recipes. Vegetables like pumpkin, cucumber, and sweet corn offer versatility.</p>

            <h3 className="font-display font-bold text-foreground text-base">Exploring the Variety of Fresh Vegetables Online</h3>
            <p>Buying fresh vegetables online opens up access to a wide assortment of produce, catering to diverse cooking styles and dietary preferences. Whether you are planning everyday meals or experimenting with new recipes, the range available online allows flexibility and convenience.</p>

            <h4 className="font-semibold text-foreground">Everyday Cooking Vegetables for Indian Kitchens</h4>
            <p>Indian cooking relies heavily on a set of staple vegetables that are used daily. These include onions, green chillies, ginger, coriander, and lemons. Onion is essential for gravies, stir-fries, and snacks, while green chilli adds heat and depth to dishes.</p>

            <h4 className="font-semibold text-foreground">Fresh Leafy and Aromatic Vegetables</h4>
            <p>Leafy and aromatic vegetables are indispensable in Indian households. Coriander leaves, mint, and other greens add freshness and balance to meals. Coriander bunches are used in chutneys, salads, curries, and rice preparations.</p>

            <h4 className="font-semibold text-foreground">Seasonal and Specialty Vegetables</h4>
            <p>Seasonal vegetables like pumpkin and sweet corn bring variety to meals throughout the year. Pumpkin is widely used in curries, sabzis, and festive dishes, while sweet corn adds sweetness and texture to both Indian and global recipes.</p>

            <h3 className="font-display font-bold text-foreground text-base">Fresh Vegetables for Festive and Special Occasions</h3>
            <p>Indian festivals and family gatherings often involve elaborate meals prepared with fresh vegetables. From pumpkin curries to coriander-based garnishes, vegetables play a key role in festive menus. Buying fresh vegetables online helps households prepare for special occasions without last-minute stress.</p>

            <h3 className="font-display font-bold text-foreground text-base">Storage and Usage Tips</h3>
            <p>Root vegetables like onion and ginger should be stored in cool, dry places. Coriander bunches and green chillies should be kept refrigerated. Cucumber, bell peppers, lemon, and sweet corn stay fresh longer when stored in the refrigerator. Buying fresh vegetables online and storing them correctly ensures better taste and reduced waste.</p>
            
            {!showFullContent && (
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card to-transparent" />
            )}
          </div>
          <button
            onClick={() => setShowFullContent(!showFullContent)}
            className="flex items-center gap-1 text-primary font-medium text-sm mt-3 hover:underline"
          >
            {showFullContent ? "View less" : "View more details"}
            {showFullContent ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="font-display text-xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-medium text-sm pr-4">{faq.q}</span>
                  {expandedFaq === idx ? <ChevronUp className="h-4 w-4 flex-shrink-0 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 flex-shrink-0 text-muted-foreground" />}
                </button>
                {expandedFaq === idx && (
                  <div className="px-4 pb-4 text-sm text-muted-foreground">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SEOContent;
