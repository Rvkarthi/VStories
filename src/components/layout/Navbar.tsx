"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, User, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/components/providers/CartProvider";
import Image from "next/image";
import { getPromoBanner } from "@/lib/actions/config-actions";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const [mounted, setMounted] = useState(false);
    const [promo, setPromo] = useState<any>(null);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
            setSearchOpen(false);
        }
    };

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);

        // Fetch Promo
        getPromoBanner().then(setPromo);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Shop All", href: "/shop" },
        { name: "Haircare", href: "/shop?category=haircare" },
        { name: "Skincare", href: "/shop?category=skincare" },
    ];

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center">
                {/* Promo Banner */}
                {promo && promo.active && (
                    <div className="w-full bg-[#869D57] text-white text-[10px] md:text-xs font-bold tracking-wide text-center py-2 px-4 shadow-sm z-[51]">
                        {promo.text}
                    </div>
                )}

                <motion.nav
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={cn(
                        "w-full transition-all duration-500",
                        scrolled || mobileMenuOpen
                            ? "bg-brand-bg/95 backdrop-blur-md py-3 shadow-sm"
                            : "bg-transparent py-4"
                    )}
                >
                    <div className="container-width flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="relative z-50 group flex items-center">
                            <div className="relative w-32 h-12 md:w-40 md:h-14">
                                {/* Using object-contain to ensure the logo isn't cut off */}
                                <Image
                                    src="/logo.png"
                                    alt="vstories"
                                    fill
                                    className="object-contain mix-blend-multiply"
                                    priority
                                />
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-primary hover:text-primary-light font-medium text-sm tracking-wide transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gold transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))}
                        </div>

                        <div className="hidden md:flex items-center gap-6">
                            <div className="relative flex items-center">
                                <AnimatePresence>
                                    {searchOpen && (
                                        <motion.form
                                            initial={{ width: 0, opacity: 0 }}
                                            animate={{ width: 200, opacity: 1 }}
                                            exit={{ width: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            onSubmit={handleSearch}
                                            className="absolute right-8 overflow-hidden"
                                        >
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder="Search..."
                                                autoFocus
                                                className="w-full bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full py-1.5 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent-gold shadow-sm"
                                            />
                                        </motion.form>
                                    )}
                                </AnimatePresence>
                                <button
                                    onClick={() => setSearchOpen(!searchOpen)}
                                    className={`text-primary hover:text-accent-gold transition-colors ${searchOpen ? 'text-accent-gold' : ''}`}
                                >
                                    {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
                                </button>
                            </div>
                            <Link href="/auth/login" className="text-primary hover:text-accent-gold transition-colors">
                                <User className="w-5 h-5" />
                            </Link>
                            <Link href="/cart" className="text-primary hover:text-accent-gold transition-colors relative">
                                <ShoppingBag className="w-5 h-5" />
                                {mounted && cartCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-2 -right-2 w-4 h-4 bg-accent-gold text-white text-[10px] flex items-center justify-center rounded-full"
                                    >
                                        {cartCount}
                                    </motion.span>
                                )}
                            </Link>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="md:hidden relative z-50 text-primary"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </motion.nav>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="fixed inset-0 bg-brand-bg z-40 flex flex-col justify-center items-center gap-8 md:hidden mt-[40px]" // mt adjusted for top bar roughly
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-3xl font-light text-primary hover:text-accent-gold transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex gap-8 mt-8">
                            <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                                <User className="w-8 h-8 text-primary" />
                            </Link>
                            <Link href="/cart" onClick={() => setMobileMenuOpen(false)} className="relative">
                                <ShoppingBag className="w-8 h-8 text-primary" />
                                {mounted && cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-gold text-white text-xs flex items-center justify-center rounded-full">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
