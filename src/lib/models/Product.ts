import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true }, // "haircare", "skincare"
    images: [{ type: String }],
    ingredients: { type: String },
    benefits: [{ type: String }],
    variants: [{ type: String }], // "50ml", "100ml"
    isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
