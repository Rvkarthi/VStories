"use client";

import { useFormState } from "react-dom";
import { login, register } from "@/lib/actions/auth-actions";
import { useState } from "react";
import { motion } from "framer-motion";

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [state, formAction] = useFormState(isLogin ? login : register, null);

    return (
        <div className="min-h-screen flex items-center justify-center bg-brand-bg relative overflow-hidden">
            {/* Decorative BG */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute top-40 -left-20 w-72 h-72 bg-accent-gold/10 rounded-full blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white/50 backdrop-blur-lg p-8 rounded-2xl shadow-xl z-10 border border-white/40"
            >
                <h2 className="text-3xl font-bold text-primary mb-2 text-center">{isLogin ? "Welcome Back" : "Join vstories"}</h2>
                <p className="text-center text-primary/60 mb-8 max-w-xs mx-auto">
                    {isLogin ? "Sign in to access your cart and orders." : "Create an account to start your journey."}
                </p>

                <form action={formAction} className="space-y-6">
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-primary mb-1">Name</label>
                            <input name="name" type="text" required className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white/60 focus:outline-none focus:border-primary transition-colors" placeholder="Your Name" />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-primary mb-1">Email</label>
                        <input name="email" type="email" required className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white/60 focus:outline-none focus:border-primary transition-colors" placeholder="hello@example.com" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-primary mb-1">Password</label>
                        <input name="password" type="password" required className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-white/60 focus:outline-none focus:border-primary transition-colors" placeholder="••••••••" />
                    </div>

                    {state?.error && <p className="text-red-500 text-sm text-center">{state.error}</p>}

                    <button type="submit" className="w-full btn-primary">
                        {isLogin ? "Sign In" : "Create Account"}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-primary/70">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={() => setIsLogin(!isLogin)} className="font-semibold underline hover:text-accent-gold transition-colors">
                        {isLogin ? "Sign Up" : "Log In"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
