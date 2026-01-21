import { getSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import Order from "@/lib/models/Order";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Package } from "lucide-react";

interface OrderItem {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    variant?: string;
}

interface IOrder {
    _id: string;
    createdAt: string;
    status: string;
    totalAmount: number;
    items: OrderItem[];
}

async function getOrders(): Promise<IOrder[]> {
    const session = await getSession();
    if (!session) return redirect("/auth/login");

    await connectDB();
    const orders = await Order.find({ user: session.user.id }).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(orders));
}

export default async function OrdersPage() {
    const orders = await getOrders();

    return (
        <div className="container-width py-12 md:py-20">
            <h1 className="h1-title text-primary mb-8">Your Orders</h1>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-primary/5 rounded-2xl">
                    <Package className="w-16 h-16 text-primary/20 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-primary mb-2">No orders yet</h3>
                    <Link href="/shop" className="text-accent-gold hover:underline">Start shopping</Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/5">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 border-b border-primary/10 pb-4">
                                <div>
                                    <p className="text-sm text-primary/60 uppercase tracking-widest font-semibold mb-1">Order ID: {order._id}</p>
                                    <p className="text-xs text-primary/40">{new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div className="mt-2 md:mt-0">
                                    <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-medium">{order.status}</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-6">
                                {order.items.map((item, i) => (
                                    <div key={i} className="flex justify-between items-center text-sm text-primary/80">
                                        <span>{item.quantity}x {item.name} <span className="text-primary/40 text-xs">({item.variant})</span></span>
                                        <span>₹{item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end pt-4 border-t border-primary/10">
                                <p className="text-lg font-bold text-primary">Total: ₹{order.totalAmount}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
