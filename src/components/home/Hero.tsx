"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <div ref={ref} className="relative h-screen w-full flex items-center justify-center mt-5 overflow-hidden bg-[#EFE9DC] p-30">
            {/* Background Parallax */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0"
            >
                {/* Abstract Organic Shape / Gradient as placeholder for Hero Image */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#3A5D20_0%,_#1D3515_80%)] opacity-20 filter blur-3xl transform scale-150 animate-spin-slow" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-green/20 rounded-full blur-[100px]" />

                {/* If we had a real image, we'd put it here with object-cover */}
                {/* <Image src="/hero.jpg" alt="Hero" fill className="object-cover opacity-80" priority /> */}
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container-width text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="block text-accent-gold uppercase tracking-[0.2em] mb-4 text-sm font-semibold">
                        Pure & Organic
                    </span>
                    <h1 className="h1-title mb-6 leading-tight text-primary">
                        Revitalize Your Hair <br className="hidden md:block" /> with Nature&apos;s Touch.
                    </h1>
                    <p className="text-lg md:text-xl text-primary/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Experience the healing power of Ayurveda infused with modern science.
                        Handcrafted for strength, shine, and serenity.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link href="/shop" className="btn-primary">
                            Shop Collections
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest text-primary/60">Explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary/60 to-transparent" />
            </motion.div>
        </div>
    );
}
