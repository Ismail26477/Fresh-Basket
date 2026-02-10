import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { vegetables } from "@/data/vegetables";
import { ArrowLeft, Package, RefreshCw, Download, Clock, CheckCircle, Truck, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  image: string;
}

interface Order {
  id: string;
  items: OrderItem[];
  total_amount: number;
  delivery_charge: number;
  payment_method: string;
  payment_status: string;
  order_status: string;
  delivery_date: string;
  delivery_slot: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  created_at: string;
}

const statusConfig: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  placed: { icon: Clock, color: "text-yellow-600", label: "Placed" },
  confirmed: { icon: CheckCircle, color: "text-blue-600", label: "Confirmed" },
  preparing: { icon: Package, color: "text-orange-600", label: "Preparing" },
  out_for_delivery: { icon: Truck, color: "text-primary", label: "Out for Delivery" },
  delivered: { icon: CheckCircle, color: "text-green-600", label: "Delivered" },
  cancelled: { icon: XCircle, color: "text-destructive", label: "Cancelled" },
};

const Orders = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/auth"); return; }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setOrders(data as unknown as Order[]);
    setLoading(false);
  };

  const handleRepeatOrder = (order: Order) => {
    order.items.forEach((item) => {
      const veg = vegetables.find((v) => v.id === item.id);
      if (veg && veg.inStock) addToCart(veg, item.quantity);
    });
    navigate("/");
  };

  const generateInvoice = (order: Order) => {
    const invoiceLines = order.items.map(
      (item) => `${item.name} | ${item.quantity} ${item.unit} | ₹${Math.round(item.price * item.quantity)}`
    );

    const content = `
FRESHBASKET - TAX INVOICE
========================================
Invoice No: FB-${order.id.slice(0, 8).toUpperCase()}
Date: ${new Date(order.created_at).toLocaleDateString("en-IN")}
----------------------------------------
Customer: ${order.customer_name}
Phone: ${order.customer_phone}
Address: ${order.customer_address}
Delivery: ${order.delivery_date} | ${order.delivery_slot}
========================================
ITEMS:
${invoiceLines.join("\n")}
========================================
Subtotal:        ₹${Math.round(order.total_amount - order.delivery_charge)}
Delivery:        ₹${Math.round(order.delivery_charge)}
----------------------------------------
TOTAL:           ₹${Math.round(order.total_amount)}
Payment:         ${order.payment_method === "cod" ? "Cash on Delivery" : "Online (Razorpay)"}
Status:          ${order.payment_status}
========================================
Thank you for ordering from FreshBasket!
📞 +91 98765 43210
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FreshBasket-Invoice-${order.id.slice(0, 8).toUpperCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCartOpen={() => {}} onSearch={() => {}} />

      <div className="container mx-auto px-4 py-6 max-w-3xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Shop
        </button>

        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">My Orders</h2>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-muted-foreground mt-4">Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl block mb-4">📦</span>
            <h3 className="font-display text-xl font-bold mb-2">No orders yet</h3>
            <p className="text-muted-foreground mb-6">Start shopping for fresh vegetables!</p>
            <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm">
              Browse Vegetables
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const status = statusConfig[order.order_status] || statusConfig.placed;
              const StatusIcon = status.icon;
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card rounded-2xl border border-border p-4 md:p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">#{order.id.slice(0, 8).toUpperCase()}</p>
                    </div>
                    <div className={`flex items-center gap-1.5 text-sm font-medium ${status.color}`}>
                      <StatusIcon className="h-4 w-4" />
                      {status.label}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {order.items.slice(0, 5).map((item, i) => (
                      <span key={i} className="text-xl" title={item.name}>{item.image}</span>
                    ))}
                    {order.items.length > 5 && (
                      <span className="text-sm text-muted-foreground self-center">+{order.items.length - 5} more</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm mb-3">
                    <span className="text-muted-foreground">{order.items.length} items</span>
                    <span className="font-display font-bold text-lg">₹{Math.round(order.total_amount)}</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRepeatOrder(order)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-accent text-accent-foreground py-2.5 rounded-xl text-sm font-medium hover:bg-accent/80 transition-colors"
                    >
                      <RefreshCw className="h-3.5 w-3.5" /> Repeat Order
                    </button>
                    <button
                      onClick={() => generateInvoice(order)}
                      className="flex items-center justify-center gap-1.5 border border-border px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" /> Invoice
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Orders;
