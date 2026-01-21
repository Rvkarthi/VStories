import { getPromoBanner } from "@/lib/actions/config-actions";
import PromoEditor from "@/components/admin/PromoEditor";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import Order from "@/lib/models/Order";
import User from "@/lib/models/User";

export default async function AdminDashboard() {
    const currentPromo = await getPromoBanner();

    await connectDB();
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();
    const userCount = await User.countDocuments();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 uppercase font-semibold">Total Orders</p>
                    <p className="text-4xl font-bold mt-2">{orderCount}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 uppercase font-semibold">Total Products</p>
                    <p className="text-4xl font-bold mt-2">{productCount}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 uppercase font-semibold">Registered Users</p>
                    <p className="text-4xl font-bold mt-2">{userCount}</p>
                </div>
            </div>

            {/* Configurations */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-2xl">
                <h2 className="text-xl font-bold mb-4">Promo Banner Configuration</h2>
                <PromoEditor initialData={currentPromo} />
            </div>
        </div>
    );
}
