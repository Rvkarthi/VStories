import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import ProductCard from "@/components/shop/ProductCard";
import Link from "next/link";

interface ShopPageProps {
    searchParams: { category?: string; sort?: string };
}

interface IProduct {
    _id: string;
    slug: string;
    name: string;
    price: number;
    category: string;
    images: string[];
}

async function getProducts(category?: string, sort?: string) {
    await connectDB();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: any = {};
    if (category) {
        query.category = category;
    }

    let productsQuery = Product.find(query);

    if (sort === "price_asc") productsQuery = productsQuery.sort({ price: 1 });
    else if (sort === "price_desc") productsQuery = productsQuery.sort({ price: -1 });
    else productsQuery = productsQuery.sort({ createdAt: -1 }); // Default new

    const products = await productsQuery.lean();
    // Serialization for Client Components
    return JSON.parse(JSON.stringify(products));
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
    const products = await getProducts(searchParams.category, searchParams.sort);

    return (
        <div className="container-width py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                <div>
                    <h1 className="h1-title text-primary mb-2 capitalize">
                        {searchParams.category ? `${searchParams.category} Collection` : "All Products"}
                    </h1>
                    <p className="text-primary/60">
                        {products.length} products found
                    </p>
                </div>

                {/* Filters / Sort */}
                <div className="flex gap-4">
                    <Link href="/shop" className={`px-4 py-2 rounded-full border ${!searchParams.category ? 'bg-primary text-white' : 'border-primary/20 text-primary'}`}>All</Link>
                    <Link href="/shop?category=haircare" className={`px-4 py-2 rounded-full border ${searchParams.category === 'haircare' ? 'bg-primary text-white' : 'border-primary/20 text-primary'}`}>Haircare</Link>
                    <Link href="/shop?category=skincare" className={`px-4 py-2 rounded-full border ${searchParams.category === 'skincare' ? 'bg-primary text-white' : 'border-primary/20 text-primary'}`}>Skincare</Link>
                </div>
            </div>

            {products.length === 0 ? (
                <div className="text-center py-20 bg-primary/5 rounded-2xl">
                    <h3 className="text-xl font-medium text-primary mb-2">No products found</h3>
                    <p className="text-sm text-primary/60">Try checking back later or select another category.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                    {products.map((product: IProduct, index: number) => (
                        <ProductCard key={product._id} product={product} index={index} />
                    ))}
                </div>
            )}
        </div>
    );
}
