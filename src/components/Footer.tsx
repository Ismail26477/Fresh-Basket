import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🥬</span>
              <h3 className="font-display text-xl font-bold text-primary">FreshBasket</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted partner for farm-fresh vegetables. Serving hotels, restaurants & homes daily within 5km radius.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-3">Contact Us</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Local Vegetable Market, Main Road</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Mon - Sat: 6 AM - 9 PM</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="hover:text-primary cursor-pointer transition-colors">Today's Prices</p>
              <p className="hover:text-primary cursor-pointer transition-colors">Bulk Order Enquiry</p>
              <p className="hover:text-primary cursor-pointer transition-colors">Delivery Areas</p>
              <p className="hover:text-primary cursor-pointer transition-colors">Terms & Conditions</p>
            </div>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center text-xs text-muted-foreground">
          © 2026 FreshBasket. All rights reserved. Made with 💚
        </div>
      </div>
    </footer>
  );
};

export default Footer;
