import Link from "next/link";
import { LayoutDashboard, Package, LogOut, Home } from "lucide-react";
import { logout } from "@/lib/actions/auth-actions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-gray-100 font-sans text-gray-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-xl flex flex-col fixed inset-y-0">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-800">vstories<span className="text-accent-gold">.</span></h2>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Admin</span>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-600 hover:text-gray-900 font-medium">
                        <LayoutDashboard className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-600 hover:text-gray-900 font-medium">
                        <Package className="w-5 h-5" /> Products
                    </Link>
                    <Link href="/admin/home" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-600 hover:text-gray-900 font-medium">
                        <Home className="w-5 h-5" /> Home Page
                    </Link>
                </nav>

                <div className="p-4 border-t">
                    <form action={logout}>
                        <button className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg text-red-500 hover:bg-red-50 font-medium">
                            <LogOut className="w-5 h-5" /> Logout
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
}
