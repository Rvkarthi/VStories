"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface FeaturedProductsProps {
    products: any[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
    if (!products || products.length === 0) return null;

    return (
        <section className="py-24 bg-brand-bg relative overflow-hidden">
            <div className="container-width">
                <div className="flex justify-between items-end mb-16">
                    <div className="max-w-xl">
                        <h2 className="h2-title mb-4 text-primary">Curated for You</h2>
                        <p className="text-primary/70">Our most loved formulations, crafted with care.</p>
                    </div>
                    <Link href="/shop" className="hidden md:flex items-center gap-2 text-accent-gold hover:text-primary transition-colors font-medium group">
                        View All Products
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product, i) => (
                        <Link key={product._id} href={`/shop/${product.slug}`} className="group block">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="relative"
                            >
                                <div className={`aspect-[4/5] bg-primary/5 rounded-2xl overflow-hidden mb-6 relative`}>
                                    {product.images?.[0] ? (
                                        <Image
                                            src={product.images[0]}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-primary/10 font-bold text-6xl opacity-20 group-hover:opacity-10 transition-opacity">
                                            vstories
                                        </div>
                                    )}

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        <button className="w-full bg-white/90 backdrop-blur text-primary py-3 rounded-xl font-medium shadow-sm hover:shadow-md hover:bg-white text-sm">
                                            Quick Add — ₹{product.price}
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-xl font-semibold mb-1 text-primary group-hover:text-accent-gold transition-colors">{product.name}</h3>
                                <p className="text-sm text-primary/60 mb-2">{product.category}</p>
                                <div className="text-primary font-medium">₹{product.price}</div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/shop" className="btn-secondary inline-flex items-center gap-2">
                        View All <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
