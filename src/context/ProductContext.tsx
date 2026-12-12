"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/types";
import { sampleProducts } from "@/data/mockData";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface ProductContextType {
  products: Product[];
  isLoaded: boolean;
  addProduct: (product: Omit<Product, "id"> & { id?: string }) => Promise<Product>;
  updateProduct: (id: string, updated: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  getProductBySlug: (slug: string) => Product | undefined;
  resetToDefaultProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load products on mount
  useEffect(() => {
    async function loadProducts() {
      // 1. Try Supabase if configured
      if (isSupabaseConfigured && supabase) {
        try {
          const { data, error } = await supabase.from("products").select("*");
          if (!error && data && data.length > 0) {
            const mapped: Product[] = (data as Record<string, unknown>[]).map((d) => ({
              id: String(d.id),
              name: String(d.name || ""),
              slug: String(d.slug || ""),
              description: String(d.description || ""),
              price: Number(d.price),
              originalPrice: d.original_price ? Number(d.original_price) : undefined,
              category: (d.category_id as Product["category"]) || "oversized-tshirts",
              categoryName: String(d.category_name || "Streetwear"),
              images: Array.isArray(d.images) && d.images.length > 0 ? (d.images as string[]) : [sampleProducts[0].images[0]],
              sizes: (d.sizes as Product["sizes"]) || ["S", "M", "L", "XL"],
              inStock: typeof d.in_stock === "boolean" ? d.in_stock : true,
              stockCount: Number(d.stock_count) || 10,
              badge: (d.badge as Product["badge"]) || undefined,
              isFeatured: Boolean(d.is_featured),
              isNewArrival: Boolean(d.is_new_arrival),
              fabric: String(d.fabric || "Heavyweight Cotton"),
              fit: String(d.fit || "Oversized Fit"),
              gsm: String(d.gsm || "280 GSM"),
            }));
            setProducts(mapped);
            setIsLoaded(true);
            return;
          }
        } catch {
          // Fall back to local storage
        }
      }

      // 2. Check local storage
      try {
        const saved = localStorage.getItem("aura_store_products");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProducts(parsed);
            setIsLoaded(true);
            return;
          }
        }
      } catch {
        // Ignore local storage error
      }

      // 3. Fallback to sample products
      setProducts(sampleProducts);
      setIsLoaded(true);
    }

    loadProducts();
  }, []);

  // Sync to local storage
  const saveLocally = (updated: Product[]) => {
    try {
      localStorage.setItem("aura_store_products", JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const addProduct = async (newProdData: Omit<Product, "id"> & { id?: string }): Promise<Product> => {
    const slug =
      newProdData.slug ||
      newProdData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const newProduct: Product = {
      ...newProdData,
      id: newProdData.id || `aura-${Date.now()}`,
      slug,
      images: newProdData.images.length > 0 ? newProdData.images : [sampleProducts[0].images[0]],
      sizes: newProdData.sizes.length > 0 ? newProdData.sizes : ["S", "M", "L", "XL"],
      inStock: newProdData.inStock ?? true,
      stockCount: newProdData.stockCount ?? 15,
    };

    // If Supabase is active, persist to database
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from("products").insert([
          {
            id: newProduct.id,
            name: newProduct.name,
            slug: newProduct.slug,
            description: newProduct.description,
            price: newProduct.price,
            original_price: newProduct.originalPrice,
            category_id: newProduct.category,
            fabric: newProduct.fabric,
            fit: newProduct.fit,
            gsm: newProduct.gsm,
            badge: newProduct.badge,
            is_featured: newProduct.isFeatured,
            is_new_arrival: newProduct.isNewArrival,
            in_stock: newProduct.inStock,
            stock_count: newProduct.stockCount,
            images: newProduct.images,
            sizes: newProduct.sizes,
          },
        ]);
      } catch (err) {
        console.error("Supabase insert error:", err);
      }
    }

    const updatedList = [newProduct, ...products];
    setProducts(updatedList);
    saveLocally(updatedList);
    return newProduct;
  };

  const updateProduct = async (id: string, updatedFields: Partial<Product>) => {
    const updatedList = products.map((p) => {
      if (p.id === id) {
        return { ...p, ...updatedFields };
      }
      return p;
    });

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from("products").update(updatedFields).eq("id", id);
      } catch (err) {
        console.error("Supabase update error:", err);
      }
    }

    setProducts(updatedList);
    saveLocally(updatedList);
  };

  const deleteProduct = async (id: string) => {
    const updatedList = products.filter((p) => p.id !== id);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from("products").delete().eq("id", id);
      } catch (err) {
        console.error("Supabase delete error:", err);
      }
    }

    setProducts(updatedList);
    saveLocally(updatedList);
  };

  const getProductBySlug = (slug: string) => {
    return products.find((p) => p.slug === slug);
  };

  const resetToDefaultProducts = () => {
    setProducts(sampleProducts);
    try {
      localStorage.removeItem("aura_store_products");
    } catch {
      // Ignore
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        isLoaded,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductBySlug,
        resetToDefaultProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};

