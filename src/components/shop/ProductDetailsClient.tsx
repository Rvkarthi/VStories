"use client";

import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { Minus, Plus, Star } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ProductDetailsProps {
    product: any;
}

export default function ProductDetailsClient({ product }: ProductDetailsProps) {
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0] || "");
    const [activeTab, setActiveTab] = useState("description");

    const handleAddToCart = () => {
        addItem({
            productId: product._id,
            name: product.name,
            price: product.price, // In real app, variant might change price
            image: product.images?.[0] || "",
            slug: product.slug,
            variant: selectedVariant,
        });
        // Maybe show toast? For now just simple feedback via button state could be added
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* Gallery Section */}
            <div className="space-y-4">
                <div className="aspect-[4/5] bg-brand-bg rounded-2xl overflow-hidden relative border border-primary/5">
                    {product.images && product.images[0] ? (
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    ) : (
                        <>
                            <div className="absolute inset-0 bg-primary/5" />
                            <div className="absolute inset-0 flex items-center justify-center text-primary/10 font-bold text-6xl opacity-30">
                                {product.name}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Info Section */}
            <div>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex text-accent-gold mb-2">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                        <span className="text-primary/40 text-sm ml-2">(42 reviews)</span>
                    </div>

                    <h1 className="h1-title text-primary mb-2">{product.name}</h1>
                    <p className="text-2xl font-medium text-primary mb-6">₹{product.price}</p>

                    <p className="text-primary/80 leading-relaxed mb-8">{product.description}</p>

                    {/* Variants */}
                    {product.variants && product.variants.length > 0 && (
                        <div className="mb-8">
                            <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-3 block">Size</span>
                            <div className="flex gap-3">
                                {product.variants.map((v: string) => (
                                    <button
                                        key={v}
                                        onClick={() => setSelectedVariant(v)}
                                        className={`px-4 py-2 rounded-full border transition-all ${selectedVariant === v
                                            ? "border-primary bg-primary text-white"
                                            : "border-primary/20 text-primary hover:border-primary"
                                            }`}
                                    >
                                        {v}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-4 mb-8">
                        <div className="flex items-center border border-primary/20 rounded-full px-4 gap-4">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-primary hover:text-accent-gold">
                                <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-4 text-center text-primary font-medium">{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)} className="text-primary hover:text-accent-gold">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 btn-primary"
                        >
                            Add to Cart
                        </button>
                    </div>

                    {/* Accordion / Details */}
                    <div className="border-t border-primary/10 pt-6">
                        <div className="flex gap-8 border-b border-primary/10 pb-4 mb-4">
                            <button
                                onClick={() => setActiveTab("description")}
                                className={`text-sm font-semibold uppercase tracking-wider pb-4 -mb-4 border-b-2 transition-colors ${activeTab === "description" ? "border-primary text-primary" : "border-transparent text-primary/40"}`}
                            >
                                Ingredients
                            </button>
                            <button
                                onClick={() => setActiveTab("benefits")}
                                className={`text-sm font-semibold uppercase tracking-wider pb-4 -mb-4 border-b-2 transition-colors ${activeTab === "benefits" ? "border-primary text-primary" : "border-transparent text-primary/40"}`}
                            >
                                Benefits
                            </button>
                        </div>

                        <div className="min-h-[100px] text-primary/70 leading-relaxed">
                            {activeTab === "description" ? (
                                <p>{product.ingredients}</p>
                            ) : (
                                <ul className="list-disc pl-5 space-y-1">
                                    {product.benefits?.map((b: string) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
