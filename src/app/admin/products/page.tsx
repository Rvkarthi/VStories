import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import UploadProductForm from "@/components/admin/UploadProductForm";
import { deleteProduct } from "@/lib/actions/admin-actions";
import { Trash, Edit } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default async function AdminProductsPage({ searchParams }: { searchParams: { edit?: string } }) {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 });

    const editProduct = searchParams.edit ? await Product.findById(searchParams.edit) : null;
    const initialData = editProduct ? JSON.parse(JSON.stringify(editProduct)) : null;

    return (
        <div className="flex flex-col xl:flex-row gap-8">
            <div className="flex-1">
                <h1 className="text-2xl font-bold mb-6">Product Management</h1>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 font-semibold text-gray-700">Product</th>
                                <th className="p-4 font-semibold text-gray-700">Category</th>
                                <th className="p-4 font-semibold text-gray-700">Price</th>
                                <th className="p-4 font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                            {products.map((p: any) => (
                                <tr key={p._id} className="border-b last:border-0 hover:bg-gray-50/50">
                                    <td className="p-4 flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gray-100 rounded-md relative overflow-hidden">
                                            {/* Assuming first image is valid */}
                                            {p.images?.[0] ? <Image src={p.images[0]} alt="" fill className="object-cover" /> : null}
                                        </div>
                                        <span className="font-medium">{p.name}</span>
                                    </td>
                                    <td className="p-4 text-gray-500">{p.category}</td>
                                    <td className="p-4 font-mono">₹{p.price}</td>
                                    <td className="p-4 flex gap-3">
                                        <form action={deleteProduct.bind(null, p._id)}>
                                            <button className="text-red-500 hover:text-red-700 p-1">
                                                <Trash className="w-4 h-4" />
                                            </button>
                                        </form>
                                        <Link href={`/admin/products?edit=${p._id}`} className="text-blue-500 hover:text-blue-700 p-1">
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="w-full xl:w-96">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-8">
                    <h2 className="text-lg font-bold mb-4">{initialData ? "Edit Product" : "Add New Product"}</h2>
                    <UploadProductForm key={initialData?._id || "new"} initialData={initialData} />
                </div>
            </div>
        </div>
    );
}
