"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin");

    return (
        <>
            {!isAdmin && <Navbar />}
            <main className={`min-h-screen ${isAdmin ? 'bg-gray-50' : 'pt-20'}`}>
                {children}
            </main>
            {!isAdmin && <Footer />}
        </>
    );
}
