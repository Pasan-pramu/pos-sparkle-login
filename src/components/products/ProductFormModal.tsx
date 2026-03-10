import { useState, useEffect } from "react";
import { X, Plus, Upload, Sparkles } from "lucide-react";
import { PMProduct, PMVariant, PM_CATEGORIES, PM_BRANDS } from "@/data/productManagementData";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  open: boolean;
  onClose: () => void;
  product?: PMProduct | null;
  onSave: (product: PMProduct) => void;
}

const generateSKU = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";
  return (
    chars[Math.floor(Math.random() * 26)] +
    chars[Math.floor(Math.random() * 26)] +
    chars[Math.floor(Math.random() * 26)] +
    "-" +
    nums[Math.floor(Math.random() * 10)] +
    nums[Math.floor(Math.random() * 10)] +
    nums[Math.floor(Math.random() * 10)] +
    nums[Math.floor(Math.random() * 10)]
  );
};

const ProductFormModal = ({ open, onClose, product, onSave }: Props) => {
  const isEdit = !!product;
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [retailPrice, setRetailPrice] = useState(0);
  const [wholesalePrice, setWholesalePrice] = useState(0);
  const [reorderLevel, setReorderLevel] = useState(10);
  const [active, setActive] = useState(true);
  const [visibleOnPOS, setVisibleOnPOS] = useState(true);
  const [hasVariants, setHasVariants] = useState(false);
  const [sizes, setSizes] = useState<string[]>([]);
  const [flavors, setFlavors] = useState<string[]>([]);
  const [sizeInput, setSizeInput] = useState("");
  const [flavorInput, setFlavorInput] = useState("");
  const [branch1Stock, setBranch1Stock] = useState(0);
  const [branch2Stock, setBranch2Stock] = useState(0);
  const [branch3Stock, setBranch3Stock] = useState(0);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setSku(product.sku);
      setBrand(product.brand);
      setCategory(product.category);
      setDescription(product.description);
      setRetailPrice(product.retailPrice);
      setWholesalePrice(product.wholesalePrice);
      setReorderLevel(product.reorderLevel);
      setActive(product.active);
      setVisibleOnPOS(product.visibleOnPOS);
      const uniqueSizes = [...new Set(product.variants.map(v => v.size))];
      const uniqueFlavors = [...new Set(product.variants.map(v => v.flavor))];
      setSizes(uniqueSizes);
      setFlavors(uniqueFlavors);
      setHasVariants(product.variants.length > 1);
    } else {
      setName(""); setSku(""); setBrand(""); setCategory(""); setDescription("");
      setRetailPrice(0); setWholesalePrice(0); setReorderLevel(10);
      setActive(true); setVisibleOnPOS(true); setHasVariants(false);
      setSizes([]); setFlavors([]);
      setBranch1Stock(0); setBranch2Stock(0); setBranch3Stock(0);
    }
  }, [product, open]);

  const addSize = () => {
    if (sizeInput.trim() && !sizes.includes(sizeInput.trim())) {
      setSizes([...sizes, sizeInput.trim()]);
      setSizeInput("");
    }
  };

  const addFlavor = () => {
    if (flavorInput.trim() && !flavors.includes(flavorInput.trim())) {
      setFlavors([...flavors, flavorInput.trim()]);
      setFlavorInput("");
    }
  };

  const handleSave = () => {
    const variants: PMVariant[] = hasVariants && sizes.length > 0 && flavors.length > 0
      ? sizes.flatMap(size =>
          flavors.map(flavor => ({
            id: `${Date.now()}-${size}-${flavor}`,
            flavor,
            size,
            sku: `${sku}-${flavor.substring(0, 2).toUpperCase()}-${size}`,
            retailPrice,
            wholesalePrice,
            stock: 0,
            branch1Qty: 0,
            branch2Qty: 0,
            branch3Qty: 0,
            enabled: true,
          }))
        )
      : [{
          id: `${Date.now()}-default`,
          flavor: "N/A",
          size: "Standard",
          sku,
          retailPrice,
          wholesalePrice,
          stock: 0,
          branch1Qty: branch1Stock,
          branch2Qty: branch2Stock,
          branch3Qty: branch3Stock,
          enabled: true,
        }];

    onSave({
      id: product?.id || `pm-${Date.now()}`,
      name,
      sku,
      category,
      brand,
      description,
      retailPrice,
      wholesalePrice,
      reorderLevel,
      active,
      visibleOnPOS,
      images: product?.images || [],
      variants: product?.variants || variants,
      createdAt: product?.createdAt || new Date().toISOString().split("T")[0],
    });
    onClose();
  };

  if (!open) return null;

  const categories = PM_CATEGORIES.filter(c => c !== "All");
  const brands = PM_BRANDS.filter(b => b !== "All");

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="w-full h-full md:h-auto md:max-w-3xl md:max-h-[90vh] overflow-y-auto bg-pos-card rounded-none md:rounded-2xl border border-[hsl(216_44%_24%)] shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-[hsl(216_44%_24%)] bg-pos-card md:rounded-t-2xl">
            <h2 className="text-white text-lg font-bold">{isEdit ? "Edit Product" : "Add New Product"}</h2>
            <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(216_44%_24%)] transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-5 space-y-6">
            {/* Section 1: Basic Info */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-pos-accent/20 flex items-center justify-center text-pos-accent text-xs">1</span>
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">Product Name *</label>
                  <input value={name} onChange={e => setName(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent transition-colors" placeholder="e.g. ISO 100 Whey Protein" />
                </div>
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">SKU *</label>
                  <div className="flex gap-2">
                    <input value={sku} onChange={e => setSku(e.target.value)} className="flex-1 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-pos-accent transition-colors" placeholder="DYM-ISO100" />
                    <button onClick={() => setSku(generateSKU())} className="px-3 py-2 rounded-lg bg-pos-accent/10 text-pos-accent text-xs border border-pos-accent/20 hover:bg-pos-accent/20 transition-colors whitespace-nowrap">
                      <Sparkles size={14} />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">Brand *</label>
                  <select value={brand} onChange={e => setBrand(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent transition-colors">
                    <option value="">Select brand</option>
                    {brands.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">Category *</label>
                  <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent transition-colors">
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-pos-muted text-xs mb-1 block">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent transition-colors resize-none" placeholder="Product description..." />
                </div>
                <div className="md:col-span-2">
                  <label className="text-pos-muted text-xs mb-1 block">Product Images</label>
                  <div className="border-2 border-dashed border-[hsl(216_44%_24%)] rounded-xl p-8 text-center hover:border-pos-accent/40 transition-colors cursor-pointer">
                    <Upload size={28} className="mx-auto text-gray-500 mb-2" />
                    <p className="text-pos-muted text-sm">Drag & drop images here, or click to browse</p>
                    <p className="text-gray-600 text-xs mt-1">Max 3 images, PNG/JPG</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Pricing */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-pos-accent/20 flex items-center justify-center text-pos-accent text-xs">2</span>
                Pricing
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[hsl(220_40%_8%)] rounded-xl p-4 border-2 border-pos-accent/30">
                  <label className="text-pos-accent text-xs font-medium mb-2 block">RETAIL PRICE (LKR)</label>
                  <input type="number" value={retailPrice || ""} onChange={e => setRetailPrice(Number(e.target.value))} className="w-full bg-transparent text-white text-2xl font-bold focus:outline-none tabular-nums" placeholder="0" />
                </div>
                <div className="bg-[hsl(220_40%_8%)] rounded-xl p-4 border-2 border-purple-500/30">
                  <label className="text-purple-400 text-xs font-medium mb-2 block">WHOLESALE PRICE (LKR)</label>
                  <input type="number" value={wholesalePrice || ""} onChange={e => setWholesalePrice(Number(e.target.value))} className="w-full bg-transparent text-white text-2xl font-bold focus:outline-none tabular-nums" placeholder="0" />
                </div>
              </div>
            </div>

            {/* Section 3: Variants */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-pos-accent/20 flex items-center justify-center text-pos-accent text-xs">3</span>
                Variants
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <Switch checked={hasVariants} onCheckedChange={setHasVariants} className="data-[state=checked]:bg-pos-accent" />
                <span className="text-gray-300 text-sm">This product has variants</span>
              </div>
              {hasVariants && (
                <div className="space-y-4 bg-[hsl(220_40%_8%)] rounded-xl p-4 border border-[hsl(216_44%_24%)]">
                  {/* Sizes */}
                  <div>
                    <label className="text-pos-muted text-xs mb-2 block">Sizes</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {sizes.map(s => (
                        <span key={s} className="flex items-center gap-1 text-xs bg-pos-accent/10 text-pos-accent px-2 py-1 rounded-full border border-pos-accent/20">
                          {s}
                          <button onClick={() => setSizes(sizes.filter(x => x !== s))} className="text-pos-accent/60 hover:text-white">×</button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input value={sizeInput} onChange={e => setSizeInput(e.target.value)} onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSize())} className="flex-1 bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent" placeholder="e.g. 1kg, 2lb, 500g" />
                      <button onClick={addSize} className="px-3 py-2 rounded-lg bg-pos-accent/10 text-pos-accent text-xs border border-pos-accent/20 hover:bg-pos-accent/20">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  {/* Flavors */}
                  <div>
                    <label className="text-pos-muted text-xs mb-2 block">Flavors</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {flavors.map(f => (
                        <span key={f} className="flex items-center gap-1 text-xs bg-purple-500/10 text-purple-400 px-2 py-1 rounded-full border border-purple-500/20">
                          {f}
                          <button onClick={() => setFlavors(flavors.filter(x => x !== f))} className="text-purple-400/60 hover:text-white">×</button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input value={flavorInput} onChange={e => setFlavorInput(e.target.value)} onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addFlavor())} className="flex-1 bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent" placeholder="e.g. Chocolate, Vanilla" />
                      <button onClick={addFlavor} className="px-3 py-2 rounded-lg bg-purple-500/10 text-purple-400 text-xs border border-purple-500/20 hover:bg-purple-500/20">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  {/* Matrix Preview */}
                  {sizes.length > 0 && flavors.length > 0 && (
                    <div>
                      <label className="text-pos-muted text-xs mb-2 block">Generated Variants ({sizes.length * flavors.length})</label>
                      <div className="overflow-x-auto">
                        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${sizes.length + 1}, minmax(0, 1fr))` }}>
                          <div className="text-xs text-gray-500 p-1" />
                          {sizes.map(s => <div key={s} className="text-xs text-pos-accent font-medium p-1 text-center">{s}</div>)}
                          {flavors.map(f => (
                            <>
                              <div key={`lbl-${f}`} className="text-xs text-purple-400 font-medium p-1 truncate">{f}</div>
                              {sizes.map(s => (
                                <div key={`${f}-${s}`} className="text-[10px] bg-pos-card border border-[hsl(216_44%_24%)] rounded p-1.5 text-center text-gray-300">
                                  {f.substring(0, 3)}-{s}
                                </div>
                              ))}
                            </>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Section 4: Stock & Reorder */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-pos-accent/20 flex items-center justify-center text-pos-accent text-xs">4</span>
                Stock & Reorder
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">Reorder Level</label>
                  <input type="number" value={reorderLevel} onChange={e => setReorderLevel(Number(e.target.value))} className="w-full md:w-48 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent" />
                </div>
                {!isEdit && !hasVariants && (
                  <div>
                    <label className="text-pos-muted text-xs mb-2 block">Initial Stock per Branch</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { label: "Branch 1", color: "border-red-500/40", value: branch1Stock, set: setBranch1Stock },
                        { label: "Branch 2", color: "border-blue-500/40", value: branch2Stock, set: setBranch2Stock },
                        { label: "Branch 3", color: "border-green-500/40", value: branch3Stock, set: setBranch3Stock },
                      ].map(b => (
                        <div key={b.label} className={`bg-[hsl(220_40%_8%)] rounded-lg p-3 border-2 ${b.color}`}>
                          <label className="text-gray-400 text-xs mb-1 block">{b.label}</label>
                          <input type="number" value={b.value} onChange={e => b.set(Number(e.target.value))} className="w-full bg-transparent text-white text-lg font-bold focus:outline-none tabular-nums" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Section 5: Status */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-pos-accent/20 flex items-center justify-center text-pos-accent text-xs">5</span>
                Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-[hsl(220_40%_8%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
                  <div>
                    <p className="text-white text-sm font-medium">Active</p>
                    <p className="text-pos-muted text-xs">Product is available for ordering</p>
                  </div>
                  <Switch checked={active} onCheckedChange={setActive} className="data-[state=checked]:bg-green-500" />
                </div>
                <div className="flex items-center justify-between bg-[hsl(220_40%_8%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
                  <div>
                    <p className="text-white text-sm font-medium">Visible on POS</p>
                    <p className="text-pos-muted text-xs">Show in POS terminal product catalog</p>
                  </div>
                  <Switch checked={visibleOnPOS} onCheckedChange={setVisibleOnPOS} className="data-[state=checked]:bg-pos-accent" />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 flex items-center justify-end gap-3 p-5 border-t border-[hsl(216_44%_24%)] bg-pos-card rounded-b-2xl">
            <button onClick={onClose} className="px-4 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 text-sm hover:bg-[hsl(216_44%_24%)] hover:text-white transition-colors">
              Cancel
            </button>
            <button className="px-4 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 text-sm hover:bg-[hsl(216_44%_24%)] hover:text-white transition-colors">
              Save as Draft
            </button>
            <button onClick={handleSave} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity glow-btn">
              {isEdit ? "Update Product →" : "Save & Publish →"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductFormModal;
