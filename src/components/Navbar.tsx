import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Search, MapPin, Menu, X, User, LogOut, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onCartOpen: () => void;
  onSearch: (q: string) => void;
}

const Navbar = ({ onCartOpen, onSearch }: NavbarProps) => {
  const navigate = useNavigate();
  const { totalItems, totalAmount } = useCart();
  const { user, signOut } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto">
        {/* Top bar - delivery info */}
        <div className="hidden md:flex items-center justify-between py-1.5 text-xs text-muted-foreground border-b border-border">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-primary" />
            <span>Delivering within 5km radius • Fresh from farm daily</span>
          </div>
          <div className="flex items-center gap-4">
            <span>📞 +91 98765 43210</span>
            <span>🕐 6 AM - 9 PM</span>
          </div>
        </div>

        {/* Main nav */}
        <div className="flex items-center justify-between py-3 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button
              className="md:hidden p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🥬</span>
              <h1 className="font-display text-xl md:text-2xl font-bold text-primary">
                FreshBasket
              </h1>
            </div>
          </div>

          {/* Search - desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-lg mx-4"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder='Search for vegetables... e.g. "Tomato"'
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  onSearch(e.target.value);
                }}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="h-5 w-5 text-foreground" />
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-1">
                <button
                  onClick={() => navigate("/orders")}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
                >
                  <Package className="h-4 w-4" />
                  <span>Orders</span>
                </button>
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-muted-foreground"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate("/auth")}
                className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </button>
            )}

            <button
              onClick={onCartOpen}
              className="relative flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-full font-medium text-sm hover:opacity-90 transition-opacity"
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1"
                >
                  <span>{totalItems} items</span>
                  <span className="font-bold">₹{Math.round(totalAmount)}</span>
                </motion.span>
              )}
              {totalItems === 0 && <span>Cart</span>}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleSearch}
              className="md:hidden pb-3 overflow-hidden"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search vegetables..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    onSearch(e.target.value);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  autoFocus
                />
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-border overflow-hidden"
            >
              <div className="py-3 space-y-2">
                <div className="flex items-center gap-2 px-2 py-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Delivering within 5km radius</span>
                </div>
                {user ? (
                  <>
                    <button onClick={() => { navigate("/orders"); setMobileMenuOpen(false); }} className="flex items-center gap-2 px-2 py-2 text-sm w-full hover:bg-muted rounded-lg">
                      <Package className="h-4 w-4" />
                      <span>My Orders</span>
                    </button>
                    <button onClick={() => { signOut(); setMobileMenuOpen(false); }} className="flex items-center gap-2 px-2 py-2 text-sm w-full hover:bg-muted rounded-lg text-muted-foreground">
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <button onClick={() => { navigate("/auth"); setMobileMenuOpen(false); }} className="flex items-center gap-2 px-2 py-2 text-sm w-full hover:bg-muted rounded-lg">
                    <User className="h-4 w-4" />
                    <span>Login / Sign up</span>
                  </button>
                )}
                <div className="px-2 py-2 text-sm text-muted-foreground">
                  📞 +91 98765 43210 • 🕐 6 AM - 9 PM
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
