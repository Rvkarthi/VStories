import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-primary text-brand-bg py-16">
            <div className="container-width grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold">vstories</h3>
                    <p className="text-brand-bg/80 text-sm leading-relaxed max-w-xs">
                        Premium herbal care for your hair and skin. Rooted in nature, backed by science.
                    </p>
                </div>

                <div>
                    <h4 className="text-lg font-semibold mb-6 text-accent-gold">Shop</h4>
                    <ul className="space-y-3 text-sm text-brand-bg/80">
                        <li><Link href="/shop?category=haircare" className="hover:text-white transition-colors">Haircare</Link></li>
                        <li><Link href="/shop?category=skincare" className="hover:text-white transition-colors">Skincare</Link></li>
                        <li><Link href="/shop?sort=new" className="hover:text-white transition-colors">New Arrivals</Link></li>
                        <li><Link href="/shop?sort=bestsellers" className="hover:text-white transition-colors">Bestsellers</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-semibold mb-6 text-accent-gold">Company</h4>
                    <ul className="space-y-3 text-sm text-brand-bg/80">
                        <li><Link href="/story" className="hover:text-white transition-colors">Our Story</Link></li>
                        <li><Link href="/journal" className="hover:text-white transition-colors">Journal</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                        <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-semibold mb-6 text-accent-gold">Stay Connected</h4>
                    <div className="flex gap-4 mb-8">
                        <a href="#" className="p-2 bg-brand-bg/10 rounded-full hover:bg-accent-gold hover:text-primary transition-all">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-2 bg-brand-bg/10 rounded-full hover:bg-accent-gold hover:text-primary transition-all">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-2 bg-brand-bg/10 rounded-full hover:bg-accent-gold hover:text-primary transition-all">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>
                    <div className="space-y-2">
                        <p className="text-xs text-brand-bg/60">Subscribe to our newsletter</p>
                        <div className="flex border-b border-brand-bg/30 pb-2">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-transparent border-none outline-none text-brand-bg w-full placeholder:text-brand-bg/40 text-sm"
                            />
                            <button className="text-xs uppercase font-bold tracking-widest text-accent-gold hover:text-white transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-width mt-16 pt-8 border-t border-brand-bg/10 flex flex-col md:flex-row justify-between items-center text-xs text-brand-bg/60">
                <p>&copy; {new Date().getFullYear()} vstories. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
