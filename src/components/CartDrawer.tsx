import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout?: () => void;
}

const CartDrawer = ({ open, onClose, onCheckout }: CartDrawerProps) => {
  const { items, updateQuantity, removeFromCart, clearCart, totalAmount } = useCart();

  const deliveryCharge = totalAmount >= 500 ? 0 : 30;
  const finalAmount = totalAmount + deliveryCharge;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <h3 className="font-display font-bold text-lg">Your Cart</h3>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-destructive hover:underline"
                  >
                    Clear all
                  </button>
                )}
                <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <span className="text-6xl mb-4">🛒</span>
                  <p className="font-display font-semibold text-lg text-card-foreground">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Add fresh vegetables to get started!
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-4 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-medium text-sm"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => {
                  const price = item.vegetable.discount
                    ? item.vegetable.price * (1 - item.vegetable.discount / 100)
                    : item.vegetable.price;
                  return (
                    <motion.div
                      key={item.vegetable.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center gap-3 bg-muted/50 rounded-xl p-3"
                    >
                      <span className="text-3xl">{item.vegetable.image}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-card-foreground truncate">
                          {item.vegetable.name}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          ₹{Math.round(price)} / {item.vegetable.unit}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 bg-card border border-border rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.vegetable.id, item.quantity - 1)
                          }
                          className="p-1.5 hover:bg-muted rounded-l-lg"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-sm font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.vegetable.id, item.quantity + 1)
                          }
                          className="p-1.5 hover:bg-muted rounded-r-lg"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="text-right min-w-[50px]">
                        <span className="font-bold text-sm">
                          ₹{Math.round(price * item.quantity)}
                        </span>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.vegetable.id)}
                        className="p-1 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border p-4 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{Math.round(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className={deliveryCharge === 0 ? "text-primary font-medium" : "font-medium"}>
                      {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                    </span>
                  </div>
                  {deliveryCharge > 0 && (
                    <p className="text-xs text-primary">
                      Add ₹{Math.round(500 - totalAmount)} more for free delivery!
                    </p>
                  )}
                  <div className="flex justify-between font-display font-bold text-lg pt-2 border-t border-border">
                    <span>Total</span>
                    <span>₹{Math.round(finalAmount)}</span>
                  </div>
                </div>
                <button
                  onClick={onCheckout}
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Proceed to Checkout • ₹{Math.round(finalAmount)}
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  💳 Pay via Razorpay or Cash on Delivery
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
