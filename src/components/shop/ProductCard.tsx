"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

interface ProductCardProps {
    product: {
        _id: string;
        slug: string;
        name: string;
        price: number;
        category: string;
        images?: string[];
        image?: string;
    };
    index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
    const { addItem } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addItem({
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.images?.[0] || "",
            slug: product.slug,
            variant: "Standard"
        });
    };

    return (
        <Link href={`/shop/${product.slug}`} className="group block h-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="h-full flex flex-col"
            >
                <div className="relative aspect-[4/5] bg-brand-bg/50 rounded-2xl overflow-hidden mb-4 border border-primary/5">
                    {/* Image */}
                    {product.images && product.images[0] ? (
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-primary/20 font-bold text-4xl opacity-30">
                            {product.name.charAt(0)}
                        </div>
                    )}

                    {/* Hover Actions */}
                    <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <button
                            onClick={handleAddToCart}
                            className="bg-primary text-white p-3 rounded-full shadow-lg hover:bg-accent-gold transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-medium text-primary group-hover:text-accent-gold transition-colors line-clamp-1">{product.name}</h3>
                        <p className="text-sm text-primary/60">{product.category}</p>
                    </div>
                    <p className="font-semibold text-primary">₹{product.price}</p>
                </div>
            </motion.div>
        </Link>
    );
}
