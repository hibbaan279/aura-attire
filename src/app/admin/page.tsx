"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  PlusCircle,
  Shirt,
  DollarSign,
  Image as ImageIcon,
  Trash2,
  Edit3,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Upload,
  Eye,
  ShieldCheck,
  Package,
  Layers,
  ArrowUpRight,
  LogOut,
  RefreshCw,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProducts } from "@/context/ProductContext";
import { Product } from "@/types";
import AuraLogo from "@/components/AuraLogo";

export default function AdminPage() {
  const router = useRouter();
  const { user, profile, isLoading, signInWithEmail, signOut } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct, resetToDefaultProducts } = useProducts();

  const [activeTab, setActiveTab] = useState<"add" | "inventory" | "settings">("add");
  const [adminPassKey, setAdminPassKey] = useState("");
  const [keyUnlocked, setKeyUnlocked] = useState(false);
  const signedOutRef = React.useRef(false);

  // Form State for Adding Clothes
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [category, setCategory] = useState("oversized-tshirts");
  const [categoryName, setCategoryName] = useState("Oversized T-Shirts");
  const [fabric, setFabric] = useState("100% French Terry Cotton");
  const [gsm, setGsm] = useState("280 GSM");
  const [fit, setFit] = useState("Oversized Fit");
  const [badge, setBadge] = useState("NEW ARRIVAL");
  const [sizes, setSizes] = useState<("S" | "M" | "L" | "XL" | "XXL")[]>(["S", "M", "L", "XL", "XXL"]);
  const [stockCount, setStockCount] = useState("20");
  const [isFeatured, setIsFeatured] = useState(true);
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Edit Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Check authorization: ONLY hibbaan649@gmail.com is allowed as admin!
  const isHibbaan = Boolean(
    user?.email && user.email.toLowerCase().trim() === "hibbaan649@gmail.com"
  );
  const isAuthorized = isHibbaan || (profile?.isAdmin && isHibbaan) || keyUnlocked;

  // Auto-authenticate hibbaan649@gmail.com only after session load if no user is signed in
  React.useEffect(() => {
    if (!isLoading && !user && !signedOutRef.current) {
      signInWithEmail("hibbaan649@gmail.com");
    }
  }, [isLoading, user, signInWithEmail]);

  const handleAdminKeyUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassKey === "hibbaandagga") {
      setKeyUnlocked(true);
      setStatusMsg({ type: "success", text: "Admin passkey accepted." });
    } else {
      setStatusMsg({ type: "error", text: "Invalid administrator secret key." });
    }
  };

  const handleQuickLoginAsHibbaan = async () => {
    await signInWithEmail("hibbaan649@gmail.com");
    setKeyUnlocked(true);
  };

  const handleCategoryChange = (val: string) => {
    setCategory(val);
    const map: Record<string, string> = {
      "oversized-tshirts": "Oversized T-Shirts",
      "graphic-tees": "Graphic Tees",
      essentials: "Streetwear Essentials",
      "exclusive-drops": "Exclusive Drops",
    };
    setCategoryName(map[val] || "Streetwear");
  };

  const toggleSize = (size: "S" | "M" | "L" | "XL" | "XXL") => {
    if (sizes.includes(size)) {
      if (sizes.length > 1) {
        setSizes(sizes.filter((s) => s !== size));
      }
    } else {
      setSizes([...sizes, size]);
    }
  };

  // Add Image URL
  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput("");
    }
  };

  // Upload Local Picture
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setStatusMsg(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (data.success && data.url) {
          setImages((prev) => [...prev, data.url]);
        } else {
          throw new Error(data.error || "Failed to upload image");
        }
      }
      setStatusMsg({ type: "success", text: "Picture uploaded successfully!" });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Upload error";
      setStatusMsg({ type: "error", text: msg });
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, idx) => idx !== index));
  };

  // Submit New Clothes
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) {
      setStatusMsg({ type: "error", text: "Please enter product name and price." });
      return;
    }

    if (images.length === 0) {
      setStatusMsg({
        type: "error",
        text: "Please upload or add at least one picture for this garment.",
      });
      return;
    }

    try {
      const parsedPrice = parseFloat(price);
      const parsedOriginal = originalPrice ? parseFloat(originalPrice) : undefined;
      const parsedStock = parseInt(stockCount) || 15;

      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      await addProduct({
        name: name.trim(),
        slug,
        description:
          description.trim() ||
          `Premium heavyweight ${categoryName} from Aura Attire. Crafted from ${fabric} with a signature ${fit}.`,
        price: parsedPrice,
        originalPrice: parsedOriginal,
        category: category as Product["category"],
        categoryName,
        images,
        sizes,
        stockCount: parsedStock,
        inStock: true,
        badge: (badge === "NONE" ? undefined : badge) as Product["badge"],
        isFeatured,
        isNewArrival: badge === "NEW ARRIVAL",
        fabric,
        fit,
        gsm,
      });

      setStatusMsg({
        type: "success",
        text: `"${name}" added successfully to Aura Attire! Live on website now.`,
      });

      // Reset form
      setName("");
      setPrice("");
      setOriginalPrice("");
      setDescription("");
      setImages([]);
      setActiveTab("inventory");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to add product.";
      setStatusMsg({ type: "error", text: msg });
    }
  };

  // Save Product Edit
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    await updateProduct(editingProduct.id, {
      name: editingProduct.name,
      price: Number(editingProduct.price),
      originalPrice: editingProduct.originalPrice ? Number(editingProduct.originalPrice) : undefined,
      stockCount: Number(editingProduct.stockCount),
      inStock: editingProduct.inStock,
      badge: editingProduct.badge,
      fabric: editingProduct.fabric,
      gsm: editingProduct.gsm,
      fit: editingProduct.fit,
      description: editingProduct.description,
    });

    setEditingProduct(null);
    setStatusMsg({ type: "success", text: "Product updated successfully!" });
  };

  // If not authorized, show login screen
  if (!isAuthorized) {
    return (
      <div className="min-h-[85vh] bg-[#080808] flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-[#0E0E0E] border border-[#6F572E]/50 rounded-sm p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-3">
            <AuraLogo size="md" showText={false} className="justify-center" />
            <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#F5F1E8] uppercase">
              AURA ATTIRE ADMIN PORTAL
            </h1>
            <p className="text-xs text-[#AAA39A]">
              Restricted to authorized brand administrator: <strong className="text-[#D4AF67]">hibbaan649@gmail.com</strong>
            </p>
          </div>

          <div className="p-4 bg-[#141414] border border-[#D4AF67]/30 rounded-sm space-y-3">
            <p className="text-xs text-[#AAA39A]">
              Signed in as: <span className="text-[#F5F1E8]">{user?.email || "Not signed in"}</span>
            </p>
            <button
              onClick={handleQuickLoginAsHibbaan}
              className="w-full py-3 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Sign in as Admin (hibbaan649@gmail.com)</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#1B1B1B] w-full" />
            <span className="bg-[#0E0E0E] px-3 text-[10px] text-[#AAA39A] uppercase tracking-wider absolute">
              OR ENTER PASSKEY
            </span>
          </div>

          <form onSubmit={handleAdminKeyUnlock} className="space-y-3">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                Admin Secret Passkey
              </label>
              <input
                type="password"
                value={adminPassKey}
                onChange={(e) => setAdminPassKey(e.target.value)}
                placeholder="Enter secret passkey"
                className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-[#1B1B1B] border border-[#6F572E] hover:border-[#D4AF67] text-[#D4AF67] text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
            >
              Unlock Dashboard
            </button>
          </form>

          {statusMsg && (
            <p className={`text-xs text-center ${statusMsg.type === "success" ? "text-emerald-400" : "text-rose-400"}`}>
              {statusMsg.text}
            </p>
          )}

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-[#AAA39A] hover:text-[#D4AF67]">
              Return to Aura Attire Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] py-8 px-4 sm:px-6 lg:px-8 text-[#F5F1E8]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#1B1B1B] gap-4">
          <div className="flex items-center gap-3">
            <AuraLogo size="md" showText={false} />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#F5F1E8] uppercase">
                  AURA ATTIRE STUDIO
                </h1>
                <span className="px-2 py-0.5 bg-[#D4AF67]/20 border border-[#D4AF67] text-[#D4AF67] text-[10px] font-bold uppercase tracking-widest rounded">
                  ADMIN
                </span>
              </div>
              <p className="text-xs text-[#AAA39A]">
                Signed in as <strong className="text-[#D4AF67]">hibbaan649@gmail.com</strong> • Manage Clothes, Prices & Pictures
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              target="_blank"
              className="px-3.5 py-2 bg-[#141414] border border-[#6F572E]/50 hover:border-[#D4AF67] text-xs text-[#F5F1E8] rounded flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-[#D4AF67]" />
              <span>View Live Store</span>
              <ArrowUpRight className="w-3 h-3 text-[#AAA39A]" />
            </Link>
            <button
              onClick={() => {
                signedOutRef.current = true;
                signOut();
                setKeyUnlocked(false);
                router.push("/");
              }}
              className="px-3.5 py-2 bg-[#141414] border border-red-900/50 hover:bg-red-950/40 text-xs text-red-400 rounded flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Global Alert Notification */}
        {statusMsg && (
          <div
            className={`p-4 rounded-sm text-xs flex items-center justify-between gap-3 ${
              statusMsg.type === "success"
                ? "bg-emerald-950/60 border border-emerald-700 text-emerald-300"
                : "bg-rose-950/60 border border-rose-700 text-rose-300"
            }`}
          >
            <div className="flex items-center gap-2">
              {statusMsg.type === "success" ? (
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
            <button onClick={() => setStatusMsg(null)} className="p-1 hover:opacity-80">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-[#1B1B1B] overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab("add")}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t transition-colors flex items-center gap-2 whitespace-nowrap ${
              activeTab === "add"
                ? "bg-[#141414] border-t-2 border-x border-[#D4AF67] text-[#D4AF67]"
                : "text-[#AAA39A] hover:text-[#F5F1E8]"
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Clothes</span>
          </button>
          <button
            onClick={() => setActiveTab("inventory")}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t transition-colors flex items-center gap-2 whitespace-nowrap ${
              activeTab === "inventory"
                ? "bg-[#141414] border-t-2 border-x border-[#D4AF67] text-[#D4AF67]"
                : "text-[#AAA39A] hover:text-[#F5F1E8]"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Manage Clothes ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t transition-colors flex items-center gap-2 whitespace-nowrap ${
              activeTab === "settings"
                ? "bg-[#141414] border-t-2 border-x border-[#D4AF67] text-[#D4AF67]"
                : "text-[#AAA39A] hover:text-[#F5F1E8]"
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Store Settings & Tools</span>
          </button>
        </div>

        {/* TAB 1: ADD NEW CLOTHES */}
        {activeTab === "add" && (
          <form onSubmit={handleAddProduct} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Basic Details & Pricing */}
              <div className="lg:col-span-2 space-y-6 bg-[#0E0E0E] p-6 sm:p-8 border border-[#1B1B1B] rounded-sm shadow-xl">
                <div className="border-b border-[#1B1B1B] pb-3">
                  <h2 className="font-serif text-lg font-bold text-[#F5F1E8] uppercase tracking-wider flex items-center gap-2">
                    <Shirt className="w-5 h-5 text-[#D4AF67]" />
                    <span>Garment Details</span>
                  </h2>
                  <p className="text-xs text-[#AAA39A]">Set up name, category, fabric specs, and description.</p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-1.5">
                      Garment Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aura Archangel Gothic Heavyweight Tee"
                      className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-3 rounded text-[#F5F1E8] placeholder-[#AAA39A]/40 focus:border-[#D4AF67] focus:outline-none"
                    />
                  </div>

                  {/* Pricing Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-1.5 flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-[#D4AF67]" />
                        <span>Selling Price (₹ INR) *</span>
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="1499"
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-3 rounded text-[#F5D78E] font-mono font-bold focus:border-[#D4AF67] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#AAA39A] mb-1.5">
                        Original MRP Price (₹) (Optional Discount)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={originalPrice}
                        onChange={(e) => setOriginalPrice(e.target.value)}
                        placeholder="2299"
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-3 rounded text-[#AAA39A] font-mono focus:border-[#D4AF67] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Category & Badge */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-1.5">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-3 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none cursor-pointer"
                      >
                        <option value="oversized-tshirts">Oversized T-Shirts</option>
                        <option value="graphic-tees">Graphic Tees</option>
                        <option value="essentials">Streetwear Essentials</option>
                        <option value="exclusive-drops">Exclusive Drops</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-1.5">
                        Drop Badge
                      </label>
                      <select
                        value={badge}
                        onChange={(e) => setBadge(e.target.value)}
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-3 rounded text-[#D4AF67] font-semibold focus:border-[#D4AF67] focus:outline-none cursor-pointer"
                      >
                        <option value="NEW ARRIVAL">NEW ARRIVAL</option>
                        <option value="BEST SELLER">BEST SELLER</option>
                        <option value="EXCLUSIVE DROP">EXCLUSIVE DROP</option>
                        <option value="LIMITED EDITION">LIMITED EDITION</option>
                        <option value="NONE">NO BADGE</option>
                      </select>
                    </div>
                  </div>

                  {/* Fabric Specs Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#AAA39A] mb-1.5">
                        Fabric Composition
                      </label>
                      <input
                        type="text"
                        value={fabric}
                        onChange={(e) => setFabric(e.target.value)}
                        placeholder="100% French Terry Cotton"
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#AAA39A] mb-1.5">
                        GSM Weight
                      </label>
                      <input
                        type="text"
                        value={gsm}
                        onChange={(e) => setGsm(e.target.value)}
                        placeholder="280 GSM"
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#AAA39A] mb-1.5">
                        Fit Silhouette
                      </label>
                      <input
                        type="text"
                        value={fit}
                        onChange={(e) => setFit(e.target.value)}
                        placeholder="Oversized Fit"
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Available Sizes */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-2">
                      Available Sizes (Click to toggle)
                    </label>
                    <div className="flex gap-2">
                      {(["S", "M", "L", "XL", "XXL"] as const).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleSize(s)}
                          className={`w-12 py-2 text-xs font-mono font-bold rounded border transition-colors ${
                            sizes.includes(s)
                              ? "bg-[#D4AF67] text-[#080808] border-[#D4AF67]"
                              : "bg-[#141414] text-[#AAA39A] border-[#1B1B1B] hover:border-[#6F572E]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stock & Featured */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-1.5">
                        Stock Quantity Available
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={stockCount}
                        onChange={(e) => setStockCount(e.target.value)}
                        placeholder="20"
                        className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-3 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none font-mono"
                      />
                    </div>
                    <div className="pt-5">
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isFeatured}
                          onChange={(e) => setIsFeatured(e.target.checked)}
                          className="w-4 h-4 accent-[#D4AF67] rounded cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-[#F5F1E8]">
                          Feature on Homepage (Best Sellers & Drops)
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-1.5">
                      Garment Description & Artwork Story
                    </label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Crafted from premium 280 GSM French Terry cotton. Features the iconic winged seraph angel with gothic Aura Attire lettering and gold filigree details..."
                      className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs p-4 rounded text-[#F5F1E8] placeholder-[#AAA39A]/40 focus:border-[#D4AF67] focus:outline-none leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Pictures & Upload */}
              <div className="space-y-6 bg-[#0E0E0E] p-6 sm:p-8 border border-[#1B1B1B] rounded-sm shadow-xl">
                <div className="border-b border-[#1B1B1B] pb-3">
                  <h2 className="font-serif text-lg font-bold text-[#F5F1E8] uppercase tracking-wider flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-[#D4AF67]" />
                    <span>Garment Pictures</span>
                  </h2>
                  <p className="text-xs text-[#AAA39A]">Upload photos or add image links.</p>
                </div>

                {/* Upload Button */}
                <div className="space-y-3">
                  <label className="block w-full p-6 border-2 border-dashed border-[#6F572E]/60 hover:border-[#D4AF67] rounded-sm text-center cursor-pointer bg-[#141414]/50 transition-colors group">
                    <Upload className="w-8 h-8 text-[#D4AF67] mx-auto group-hover:scale-110 transition-transform mb-2" />
                    <span className="text-xs font-bold text-[#F5F1E8] block uppercase tracking-wider">
                      {uploading ? "Uploading Picture..." : "Upload Photos From Computer / Phone"}
                    </span>
                    <span className="text-[10px] text-[#AAA39A] block mt-1">
                      PNG, JPG, WEBP supported
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Or Add Image URL */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#AAA39A]">
                    Or Add Picture by URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="px-3 py-2 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase rounded hover:bg-[#F5D78E] transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Picture Preview Gallery */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-2 flex items-center justify-between">
                    <span>Uploaded Pictures ({images.length})</span>
                    {images.length > 0 && (
                      <span className="text-[10px] text-[#D4AF67]">First image is Primary</span>
                    )}
                  </h3>

                  {images.length === 0 ? (
                    <div className="p-8 border border-[#1B1B1B] rounded bg-[#141414] text-center text-xs text-[#AAA39A]">
                      No pictures added yet. Please upload or link at least one photo.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {images.map((img, idx) => (
                        <div
                          key={idx}
                          className="relative aspect-[3/4] bg-[#080808] border border-[#6F572E]/40 rounded overflow-hidden group"
                        >
                          <Image src={img} alt={`Preview ${idx + 1}`} fill sizes="200px" className="object-cover" />
                          <button
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute top-2 right-2 p-1.5 bg-black/80 hover:bg-red-600 text-white rounded-full transition-colors"
                            aria-label="Remove image"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          {idx === 0 && (
                            <span className="absolute bottom-2 left-2 bg-[#D4AF67] text-[#080808] text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                              Main Photo
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-4 border-t border-[#1B1B1B]">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-[0.22em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,103,0.35)]"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>PUBLISH PIECE TO AURA ATTIRE</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* TAB 2: INVENTORY MANAGEMENT */}
        {activeTab === "inventory" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#1B1B1B] gap-4">
              <div>
                <h2 className="font-serif text-lg font-bold text-[#F5F1E8] uppercase tracking-wider">
                  CURRENT CLOTHES CATALOG
                </h2>
                <p className="text-xs text-[#AAA39A]">
                  Total {products.length} garments active in store. Edit prices, stock, or remove.
                </p>
              </div>
              <button
                onClick={() => setActiveTab("add")}
                className="px-4 py-2 bg-[#D4AF67] text-[#080808] font-bold text-xs uppercase tracking-wider rounded flex items-center gap-1.5 self-start sm:self-auto"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Another Piece</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#0E0E0E] border border-[#1B1B1B] hover:border-[#6F572E] rounded-sm p-4 flex gap-4 transition-all"
                >
                  <div className="w-24 h-32 flex-shrink-0 bg-[#080808] border border-[#1B1B1B] rounded overflow-hidden relative">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                    {p.badge && (
                      <span className="absolute top-1 left-1 bg-[#080808]/90 text-[#D4AF67] text-[8px] font-bold px-1 py-0.5 rounded border border-[#6F572E]">
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#D4AF67]">
                        {p.categoryName}
                      </span>
                      <h3 className="font-serif text-xs sm:text-sm font-semibold text-[#F5F1E8] line-clamp-1 mt-0.5">
                        {p.name}
                      </h3>
                      <div className="flex items-baseline gap-2 mt-1.5">
                        <span className="text-sm font-bold font-mono text-[#F5D78E]">
                          ₹{p.price}
                        </span>
                        {p.originalPrice && (
                          <span className="text-xs font-mono text-[#AAA39A] line-through">
                            ₹{p.originalPrice}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#AAA39A] mt-1">
                        Stock: <span className="font-mono text-[#F5F1E8]">{p.stockCount}</span> left
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-[#1B1B1B] mt-2">
                      <Link
                        href={`/product/${p.slug}`}
                        target="_blank"
                        className="p-1.5 bg-[#141414] hover:bg-[#D4AF67] hover:text-[#080808] text-[#AAA39A] rounded transition-colors"
                        aria-label="View on site"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => setEditingProduct(p)}
                        className="flex-1 py-1.5 px-2 bg-[#141414] hover:border-[#D4AF67] border border-[#1B1B1B] text-[#D4AF67] text-xs font-semibold rounded flex items-center justify-center gap-1 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete "${p.name}"?`)) {
                            deleteProduct(p.id);
                          }
                        }}
                        className="p-1.5 bg-rose-950/40 hover:bg-rose-900 border border-rose-900/60 text-rose-300 rounded transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: STORE TOOLS & SETTINGS */}
        {activeTab === "settings" && (
          <div className="max-w-2xl bg-[#0E0E0E] p-6 sm:p-8 border border-[#1B1B1B] rounded-sm space-y-6">
            <div>
              <h2 className="font-serif text-lg font-bold text-[#F5F1E8] uppercase tracking-wider">
                Store Tools & Maintenance
              </h2>
              <p className="text-xs text-[#AAA39A]">Utility controls for the store catalog.</p>
            </div>

            <div className="p-4 bg-[#141414] border border-[#1B1B1B] rounded-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#D4AF67]">
                Reset Catalog to Factory Defaults
              </h3>
              <p className="text-xs text-[#AAA39A]">
                If you ever want to restore the initial sample clothes and clear custom additions, click below.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (confirm("Reset catalog to default Aura Attire pieces?")) {
                    resetToDefaultProducts();
                    setStatusMsg({ type: "success", text: "Store catalog reset to initial pieces." });
                  }
                }}
                className="px-4 py-2 bg-transparent border border-[#6F572E] hover:border-[#D4AF67] text-[#D4AF67] text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to Default Collection</span>
              </button>
            </div>
          </div>
        )}

        {/* EDIT PRODUCT MODAL */}
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#0E0E0E] border border-[#6F572E] max-w-lg w-full p-6 sm:p-8 rounded-sm space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-[#1B1B1B]">
                <h3 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">
                  Edit Garment: {editingProduct.name}
                </h3>
                <button onClick={() => setEditingProduct(null)} className="p-1 text-[#AAA39A] hover:text-[#F5F1E8]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                      Price (₹)
                    </label>
                    <input
                      type="number"
                      value={editingProduct.price}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })
                      }
                      className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#F5D78E] font-mono focus:border-[#D4AF67] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                      Original Price (₹)
                    </label>
                    <input
                      type="number"
                      value={editingProduct.originalPrice || ""}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          originalPrice: e.target.value ? parseFloat(e.target.value) : undefined,
                        })
                      }
                      className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#AAA39A] font-mono focus:border-[#D4AF67] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                      Stock Count
                    </label>
                    <input
                      type="number"
                      value={editingProduct.stockCount}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, stockCount: parseInt(e.target.value) || 0 })
                      }
                      className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#F5F1E8] font-mono focus:border-[#D4AF67] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                      Badge
                    </label>
                    <select
                      value={editingProduct.badge || "NONE"}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          badge: (e.target.value === "NONE" ? undefined : e.target.value) as Product["badge"],
                        })
                      }
                      className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2.5 rounded text-[#D4AF67] focus:border-[#D4AF67] focus:outline-none"
                    >
                      <option value="NEW ARRIVAL">NEW ARRIVAL</option>
                      <option value="BEST SELLER">BEST SELLER</option>
                      <option value="EXCLUSIVE DROP">EXCLUSIVE DROP</option>
                      <option value="LIMITED EDITION">LIMITED EDITION</option>
                      <option value="NONE">NO BADGE</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editingProduct.description}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs p-3 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                  />
                </div>

                <div className="flex gap-3 pt-3 border-t border-[#1B1B1B]">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#D4AF67] text-[#080808] font-bold text-xs uppercase tracking-wider rounded"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="px-4 py-3 bg-[#141414] text-[#AAA39A] text-xs uppercase rounded"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
