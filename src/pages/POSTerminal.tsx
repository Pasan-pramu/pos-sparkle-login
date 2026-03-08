import { useState, useEffect } from "react";
import { ArrowLeft, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ProductCatalog from "@/components/pos/ProductCatalog";
import OrderCart from "@/components/pos/OrderCart";
import SuccessModal from "@/components/pos/SuccessModal";
import type { Product, ProductVariant, CartItem, Customer } from "@/data/posData";

const POSTerminal = () => {
  const navigate = useNavigate();
  const [priceTier, setPriceTier] = useState<"Retail" | "Wholesale">("Retail");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [clock, setClock] = useState(new Date());
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const addToCart = (product: Product, variant: ProductVariant) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.variantId === variant.id);
      if (existing) {
        return prev.map((i) =>
          i.variantId === variant.id
            ? { ...i, qty: i.qty + 1, lineTotal: (i.qty + 1) * i.unitPrice }
            : i
        );
      }
      const price = priceTier === "Retail" ? variant.retailPrice : variant.wholesalePrice;
      return [...prev, {
        productId: product.id, variantId: variant.id, name: product.name,
        flavor: variant.flavor, size: variant.size, qty: 1, unitPrice: price, lineTotal: price,
      }];
    });
  };

  const updateQty = (variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((i) => {
        if (i.variantId !== variantId) return i;
        const newQty = Math.max(1, i.qty + delta);
        return { ...i, qty: newQty, lineTotal: newQty * i.unitPrice };
      })
    );
  };

  const removeItem = (variantId: string) => {
    setCartItems((prev) => prev.filter((i) => i.variantId !== variantId));
  };

  const changePriceTier = (tier: "Retail" | "Wholesale") => {
    setPriceTier(tier);
    // Recalculate prices in cart — simplified: we'd need variant data, skip for demo
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) setShowSuccess(true);
  };

  const handleNewSale = () => {
    setShowSuccess(false);
    setCartItems([]);
    setSelectedCustomer(null);
  };

  const grandTotal = cartItems.reduce((s, i) => s + i.lineTotal, 0);

  return (
    <div className="h-screen flex flex-col bg-pos-page overflow-hidden">
      {/* Top Bar */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-red-500 via-blue-500 to-green-500" />
        <div className="bg-pos-topbar border-b border-pos-border px-4 h-12 flex items-center gap-4 shadow-sm dark:shadow-none">
          <button onClick={() => navigate("/dashboard")} className="text-pos-text-secondary hover:text-pos-text transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-pos-text text-sm font-medium">Branch 01 — Colombo</span>
          </div>
          <div className="ml-auto flex items-center gap-4 text-sm">
            <span className="text-pos-muted hidden sm:block">Cashier: <span className="text-white">Nimal P.</span></span>
            <span className="text-pos-accent font-mono tabular-nums">
              {clock.toLocaleTimeString("en-LK", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
          </div>
        </div>
      </div>

      {/* Two Panel Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left - Products */}
        <div className="flex-1 lg:w-[60%] overflow-hidden">
          <ProductCatalog priceTier={priceTier} onAddToCart={addToCart} />
        </div>

        {/* Right - Cart (desktop) */}
        <div className="hidden lg:flex lg:w-[40%] border-l border-[hsl(216_44%_24%)]">
          <OrderCart
            items={cartItems}
            priceTier={priceTier}
            onPriceTierChange={changePriceTier}
            onUpdateQty={updateQty}
            onRemoveItem={removeItem}
            onCheckout={handleCheckout}
            onHold={() => {}}
            selectedCustomer={selectedCustomer}
            onSelectCustomer={setSelectedCustomer}
          />
        </div>

        {/* Mobile Cart Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileCartOpen(!mobileCartOpen)}
            className="w-full bg-pos-card border-t border-[hsl(216_44%_24%)] px-4 py-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="bg-pos-accent text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-semibold">
                {cartItems.length}
              </span>
              <span className="text-white text-sm font-medium">Cart Total</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold tabular-nums">LKR {grandTotal.toLocaleString()}</span>
              <ChevronUp size={16} className={`text-gray-400 transition-transform ${mobileCartOpen ? "rotate-180" : ""}`} />
            </div>
          </button>

          <AnimatePresence>
            {mobileCartOpen && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "70vh" }}
                exit={{ height: 0 }}
                className="overflow-hidden border-t border-[hsl(216_44%_24%)]"
              >
                <div className="h-full overflow-y-auto">
                  <div className="w-12 h-1 bg-gray-600 rounded-full mx-auto my-2" />
                  <OrderCart
                    items={cartItems}
                    priceTier={priceTier}
                    onPriceTierChange={changePriceTier}
                    onUpdateQty={updateQty}
                    onRemoveItem={removeItem}
                    onCheckout={handleCheckout}
                    onHold={() => {}}
                    selectedCustomer={selectedCustomer}
                    onSelectCustomer={setSelectedCustomer}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <SuccessModal
            invoiceNo={`INV-2024-${String(Math.floor(Math.random() * 9000) + 1000)}`}
            customerName={selectedCustomer?.name || "Walk-in Customer"}
            total={grandTotal}
            paymentSummary="Cash"
            onClose={handleNewSale}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default POSTerminal;
