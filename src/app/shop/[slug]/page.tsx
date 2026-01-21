import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import ProductDetailsClient from "@/components/shop/ProductDetailsClient";
import { notFound } from "next/navigation";

interface PageProps {
    params: { slug: string };
}

async function getProduct(slug: string) {
    await connectDB();
    const product = await Product.findOne({ slug }).lean();
    if (!product) return null;
    return JSON.parse(JSON.stringify(product));
}

export default async function ProductPage({ params }: PageProps) {
    const product = await getProduct(params.slug);

    if (!product) {
        notFound();
    }

    return (
        <div className="container-width py-12 md:py-20">
            <ProductDetailsClient product={product} />
        </div>
    );
}
