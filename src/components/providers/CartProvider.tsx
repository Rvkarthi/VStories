"use client";

import { createContext, useContext, useEffect, useState } from "react";

export interface CartItem {
    productId: string;
    name: string;
    price: number;
    image: string;
    slug: string;
    variant?: string;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    addItem: (item: Omit<CartItem, "quantity">) => void;
    removeItem: (id: string, variant?: string) => void;
    updateQuantity: (id: string, variant: string | undefined, quantity: number) => void;
    cartCount: number;
    cartTotal: number;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem("vstories-cart");
        if (saved) {
            try {
                setItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to local storage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("vstories-cart", JSON.stringify(items));
        }
    }, [items, isLoaded]);

    const addItem = (newItem: Omit<CartItem, "quantity">) => {
        setItems((prev) => {
            const existing = prev.find(
                (i) => i.productId === newItem.productId && i.variant === newItem.variant
            );
            if (existing) {
                return prev.map((i) =>
                    i.productId === newItem.productId && i.variant === newItem.variant
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            }
            return [...prev, { ...newItem, quantity: 1 }];
        });
    };

    const removeItem = (id: string, variant?: string) => {
        setItems((prev) => prev.filter((i) => !(i.productId === id && i.variant === variant)));
    };

    const updateQuantity = (id: string, variant: string | undefined, quantity: number) => {
        if (quantity < 1) return;
        setItems((prev) =>
            prev.map((i) =>
                i.productId === id && i.variant === variant ? { ...i, quantity } : i
            )
        );
    };

    const clearCart = () => setItems([]);

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{ items, addItem, removeItem, updateQuantity, cartCount, cartTotal, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
};
