"use client";

import { useFormState } from "react-dom";
import { createProduct, updateProduct } from "@/lib/actions/admin-actions";
import { useEffect } from "react";

interface UploadProductFormProps {
    initialData?: any;
}

export default function UploadProductForm({ initialData }: UploadProductFormProps) {
    // Select action based on mode
    const action = initialData ? updateProduct : createProduct;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [state, formAction] = useFormState(action as any, null);

    return (
        <form action={formAction} className="space-y-4">
            {initialData && <input type="hidden" name="id" value={initialData._id} />}

            <div>
                <label className="block text-xs font-medium mb-1 uppercase text-gray-500">Name</label>
                <input
                    name="name"
                    required
                    defaultValue={initialData?.name || ""}
                    className="w-full border rounded p-2 text-sm"
                    placeholder="e.g. Saffron Face Mist"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-medium mb-1 uppercase text-gray-500">Price (₹)</label>
                    <input
                        name="price"
                        type="number"
                        required
                        defaultValue={initialData?.price || ""}
                        className="w-full border rounded p-2 text-sm"
                        placeholder="999"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium mb-1 uppercase text-gray-500">Category</label>
                    <select
                        name="category"
                        defaultValue={initialData?.category || "haircare"}
                        className="w-full border rounded p-2 text-sm"
                    >
                        <option value="haircare">Haircare</option>
                        <option value="skincare">Skincare</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-xs font-medium mb-1 uppercase text-gray-500">Description</label>
                <textarea
                    name="description"
                    required
                    rows={3}
                    defaultValue={initialData?.description || ""}
                    className="w-full border rounded p-2 text-sm"
                    placeholder="Product details..."
                />
            </div>

            <div>
                <label className="block text-xs font-medium mb-1 uppercase text-gray-500">
                    Product Image {initialData && "(Leave empty to keep existing)"}
                </label>
                <input
                    name="image"
                    type="file"
                    accept="image/*"
                    required={!initialData}
                    className="w-full text-sm border rounded p-2 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                />
            </div>



            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {(state as any)?.error && <p className="text-red-500 text-xs">{(state as any).error}</p>}

            <div className="flex gap-2">
                <button className="flex-1 bg-accent-gold text-white py-2 rounded text-sm hover:bg-opacity-90 font-medium">
                    {initialData ? "Update Product" : "Add Product"}
                </button>
                {initialData && (
                    <a href="/admin/products" className="px-4 py-2 border rounded text-sm hover:bg-gray-50 flex items-center justify-center">
                        Cancel
                    </a>
                )}
            </div>
        </form>
    );
}
