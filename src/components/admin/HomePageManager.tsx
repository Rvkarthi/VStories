"use client";

import { toggleFeaturedProduct } from "@/lib/actions/admin-actions";
import { useState } from "react";
import Image from "next/image";

interface Product {
    _id: string;
    name: string;
    category: string;
    price: number;
    images?: string[];
    isFeatured?: boolean;
}

export default function HomePageManager({ products }: { products: Product[] }) {
    // Group products by category for better organization
    const grouped = products.reduce((acc, product) => {
        const cat = product.category || "Uncategorized";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(product);
        return acc;
    }, {} as Record<string, Product[]>);

    return (
        <div className="space-y-8">
            {Object.entries(grouped).map(([category, items]) => (
                <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                        <h3 className="font-bold text-gray-700 capitalize">{category}</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {items.map((product) => (
                            <ProductRow key={product._id} product={product} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

function ProductRow({ product }: { product: Product }) {
    const [loading, setLoading] = useState(false);
    const [featured, setFeatured] = useState(product.isFeatured || false);

    const handleToggle = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.checked;
        setFeatured(newValue); // Optimistic UI
        setLoading(true);
        try {
            await toggleFeaturedProduct(product._id, newValue);
        } catch (error) {
            console.error(error);
            setFeatured(!newValue); // Revert on failure
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg relative overflow-hidden flex-shrink-0">
                    {product.images?.[0] ? (
                        <Image src={product.images[0]} alt="" fill className="object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300 font-bold text-xs">
                            {product.name.charAt(0)}
                        </div>
                    )}
                </div>
                <div>
                    <h4 className="font-medium text-gray-900">{product.name}</h4>
                    <p className="text-xs text-gray-500">₹{product.price}</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <span className={`text-xs font-medium transition-colors ${featured ? "text-accent-gold" : "text-gray-400"}`}>
                    {featured ? "Featured" : "Hidden"}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={featured}
                        disabled={loading}
                        onChange={handleToggle}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent-gold/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-gold"></div>
                </label>
            </div>
        </div>
    );
}
