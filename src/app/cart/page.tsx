"use client";

import { useCart } from "@/components/providers/CartProvider";
import { createOrder } from "@/lib/actions/order-actions";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CartPage() {
    const { items, updateQuantity, removeItem, cartTotal, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            const result = await createOrder(items, cartTotal);
            if (result.success) {
                clearCart();
                router.push("/orders");
            }
        } catch (e) {
            console.error("Order failed", e);
            // Show error?
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-2xl font-bold text-primary mb-4">Your cart is empty</h2>
                <p className="text-primary/60 mb-8">Looks like you haven&apos;t added anything yet.</p>
                <Link href="/shop" className="btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container-width py-12 md:py-20">
            <h1 className="h1-title text-primary mb-12">Your Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Items */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => (
                        <motion.div
                            layout
                            key={`${item.productId}-${item.variant}`}
                            className="flex gap-6 p-6 bg-brand-bg md:bg-white/50 md:backdrop-blur-sm rounded-2xl border border-primary/5 items-center"
                        >
                            <div className="w-24 h-24 bg-primary/5 rounded-xl flex-shrink-0 flex items-center justify-center text-xs text-primary/40 font-bold overflow-hidden relative">
                                {item.image ? (
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    item.name.charAt(0)
                                )}
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-primary text-lg">{item.name}</h3>
                                    <button onClick={() => removeItem(item.productId, item.variant)} className="text-primary/40 hover:text-red-500 transition-colors">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                                <p className="text-sm text-primary/60 mb-4">{item.variant}</p>

                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-4 bg-primary/5 rounded-full px-3 py-1">
                                        <button onClick={() => updateQuantity(item.productId, item.variant, item.quantity - 1)} className="p-1 hover:text-accent-gold"><Minus className="w-4 h-4" /></button>
                                        <span className="font-medium w-4 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.productId, item.variant, item.quantity + 1)} className="p-1 hover:text-accent-gold"><Plus className="w-4 h-4" /></button>
                                    </div>
                                    <span className="font-semibold text-primary text-lg">₹{item.price * item.quantity}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-primary/5 sticky top-24">
                        <h3 className="text-xl font-bold text-primary mb-6">Order Summary</h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-primary/80">
                                <span>Subtotal</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <div className="flex justify-between text-primary/80">
                                <span>Shipping</span>
                                <span className="text-accent-gold font-medium">Free</span>
                            </div>
                            <div className="h-px bg-primary/10 my-4" />
                            <div className="flex justify-between text-primary font-bold text-xl">
                                <span>Total</span>
                                <span>₹{cartTotal}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={loading}
                            className="w-full btn-primary flex justify-center items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? "Processing..." : "Place Order"}
                            {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                        </button>
                        <p className="text-xs text-center text-primary/40 mt-4">Safe & Secure Checkout. No payment required for demo.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
