import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import HomePageManager from "../../../components/admin/HomePageManager";

export default async function AdminHomePage() {
    await connectDB();
    const products = await Product.find().sort({ category: 1, name: 1 });
    const serializedProducts = JSON.parse(JSON.stringify(products));

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Home Page Management</h1>
            <p className="mb-8 text-gray-500">Select products to appear in the "Curated for You" section on the home page.</p>

            <HomePageManager products={serializedProducts} />
        </div>
    );
}
