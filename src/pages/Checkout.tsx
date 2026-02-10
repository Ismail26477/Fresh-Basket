import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Clock, CreditCard, Banknote, ShieldCheck, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { deliverySlots } from "@/data/vegetables";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const [selectedSlot, setSelectedSlot] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod" | "">("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    landmark: "",
    pincode: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const deliveryCharge = totalAmount >= 500 ? 0 : 30;
  const finalAmount = totalAmount + deliveryCharge;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = "Enter your full name";
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.trim())) errs.phone = "Enter valid 10-digit mobile number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = "Enter valid email";
    if (!form.address.trim() || form.address.trim().length < 10) errs.address = "Enter complete delivery address";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode.trim())) errs.pincode = "Enter valid 6-digit pincode";
    if (!selectedSlot) errs.slot = "Select a delivery slot";
    if (!paymentMethod) errs.payment = "Select a payment method";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;

    if (!user) {
      navigate("/auth");
      return;
    }

    const orderItems = items.map((item) => ({
      id: item.vegetable.id,
      name: item.vegetable.name,
      price: item.vegetable.discount
        ? item.vegetable.price * (1 - item.vegetable.discount / 100)
        : item.vegetable.price,
      quantity: item.quantity,
      unit: item.vegetable.unit,
      image: item.vegetable.image,
    }));

    const { error } = await supabase.from("orders").insert([{
      user_id: user.id,
      items: JSON.parse(JSON.stringify(orderItems)),
      total_amount: finalAmount,
      delivery_charge: deliveryCharge,
      payment_method: paymentMethod,
      delivery_date: new Date().toISOString().split("T")[0],
      delivery_slot: selectedSlot,
      customer_name: form.name.trim(),
      customer_phone: form.phone.trim(),
      customer_address: form.address.trim(),
      customer_city: "",
      customer_pincode: form.pincode.trim(),
      notes: form.notes.trim() || null,
    }]);

    if (!error) {
      setOrderPlaced(true);
      clearCart();
    }
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar onCartOpen={() => {}} onSearch={() => {}} />
        <div className="container mx-auto px-4 py-20 text-center">
          <span className="text-6xl block mb-4">🛒</span>
          <h2 className="font-display text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some fresh vegetables to place an order</p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm"
          >
            ← Back to Shop
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar onCartOpen={() => {}} onSearch={() => {}} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container mx-auto px-4 py-16 text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">Order Placed! 🎉</h2>
          <p className="text-muted-foreground mb-2">
            Your order has been placed successfully. We'll deliver your fresh vegetables on time.
          </p>
          <p className="text-sm text-primary font-medium mb-6">
            Order confirmation sent to your phone via WhatsApp
          </p>
          <div className="bg-muted/50 rounded-xl p-4 mb-6 text-left text-sm space-y-1.5">
            <p><span className="text-muted-foreground">Order ID:</span> <span className="font-mono font-bold">FB{Date.now().toString().slice(-8)}</span></p>
            <p><span className="text-muted-foreground">Delivery Slot:</span> <span className="font-medium">{deliverySlots.find(s => s.id === selectedSlot)?.label}</span></p>
            <p><span className="text-muted-foreground">Payment:</span> <span className="font-medium">{paymentMethod === "cod" ? "Cash on Delivery" : "Razorpay (Online)"}</span></p>
            <p><span className="text-muted-foreground">Amount:</span> <span className="font-bold">₹{Math.round(finalAmount)}</span></p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCartOpen={() => {}} onSearch={() => {}} />

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </button>

        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Checkout</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Details */}
            <div className="bg-card rounded-2xl border border-border p-5 md:p-6">
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Delivery Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    maxLength={100}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Mobile Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                    placeholder="10-digit mobile number"
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                  {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium mb-1 block">Email (optional)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="email@example.com"
                    maxLength={255}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium mb-1 block">Delivery Address *</label>
                  <textarea
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Full address with area, street, building name..."
                    rows={3}
                    maxLength={500}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                  />
                  {errors.address && <p className="text-xs text-destructive mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Landmark</label>
                  <input
                    type="text"
                    value={form.landmark}
                    onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                    placeholder="Near temple, school, etc."
                    maxLength={200}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Pincode *</label>
                  <input
                    type="text"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })}
                    placeholder="6-digit pincode"
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                  {errors.pincode && <p className="text-xs text-destructive mt-1">{errors.pincode}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium mb-1 block">Order Notes (optional)</label>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="e.g., Medium size tomatoes, extra green chillies"
                    maxLength={300}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Slot */}
            <div className="bg-card rounded-2xl border border-border p-5 md:p-6">
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Delivery Slot (Today)
              </h3>
              {errors.slot && <p className="text-xs text-destructive mb-3">{errors.slot}</p>}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {deliverySlots.map((slot) => (
                  <button
                    key={slot.id}
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slot.id)}
                    className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      selectedSlot === slot.id
                        ? "border-primary bg-accent text-accent-foreground"
                        : slot.available
                        ? "border-border bg-card hover:border-primary/50 text-card-foreground"
                        : "border-border bg-muted/50 text-muted-foreground opacity-50 cursor-not-allowed"
                    }`}
                  >
                    {slot.label}
                    {!slot.available && (
                      <span className="block text-[10px] text-destructive mt-0.5">Full</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-card rounded-2xl border border-border p-5 md:p-6">
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Payment Method
              </h3>
              {errors.payment && <p className="text-xs text-destructive mb-3">{errors.payment}</p>}
              <div className="space-y-3">
                <button
                  onClick={() => setPaymentMethod("razorpay")}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                    paymentMethod === "razorpay"
                      ? "border-primary bg-accent"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    paymentMethod === "razorpay" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}>
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Pay Online (Razorpay)</p>
                    <p className="text-xs text-muted-foreground">UPI, Cards, Net Banking, Wallets</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "razorpay" ? "border-primary" : "border-border"
                  }`}>
                    {paymentMethod === "razorpay" && <div className="w-3 h-3 rounded-full bg-primary" />}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod("cod")}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                    paymentMethod === "cod"
                      ? "border-primary bg-accent"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    paymentMethod === "cod" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}>
                    <Banknote className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Cash on Delivery</p>
                    <p className="text-xs text-muted-foreground">Pay when you receive your order</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "cod" ? "border-primary" : "border-border"
                  }`}>
                    {paymentMethod === "cod" && <div className="w-3 h-3 rounded-full bg-primary" />}
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right - Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-card rounded-2xl border border-border p-5 space-y-4">
              <h3 className="font-display font-bold text-lg">Order Summary</h3>
              
              <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1">
                {items.map((item) => {
                  const price = item.vegetable.discount
                    ? item.vegetable.price * (1 - item.vegetable.discount / 100)
                    : item.vegetable.price;
                  return (
                    <div key={item.vegetable.id} className="flex items-center gap-2 text-sm">
                      <span className="text-lg">{item.vegetable.image}</span>
                      <div className="flex-1 min-w-0">
                        <p className="truncate font-medium">{item.vegetable.name}</p>
                        <p className="text-xs text-muted-foreground">{item.quantity} × ₹{Math.round(price)}</p>
                      </div>
                      <span className="font-bold">₹{Math.round(price * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border pt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                  <span className="font-medium">₹{Math.round(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={deliveryCharge === 0 ? "text-primary font-medium" : "font-medium"}>
                    {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between font-display font-bold text-xl pt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{Math.round(finalAmount)}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                {paymentMethod === "razorpay"
                  ? `Pay ₹${Math.round(finalAmount)} with Razorpay`
                  : paymentMethod === "cod"
                  ? `Place Order • ₹${Math.round(finalAmount)} COD`
                  : `Place Order • ₹${Math.round(finalAmount)}`}
              </button>

              <div className="flex items-center gap-2 justify-center text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>Secure checkout • 100% safe</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
