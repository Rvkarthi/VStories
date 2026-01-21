import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";

export async function GET() {
    await connectDB();

    // Check if products exist
    const count = await Product.countDocuments();
    if (count > 0) {
        return NextResponse.json({ message: "Products already seeded", count });
    }

    const products = [
        {
            name: "Revive Root Oil",
            slug: "revive-root-oil",
            description: "A potent blend of Bhringraj and Amla to strengthen roots and reduce hair fall. Infused with hibiscus for deep conditioning.",
            price: 1299,
            category: "haircare",
            images: ["/images/product-oil.jpg"], // Placeholder paths
            ingredients: "Bhringraj, Amla, Hibiscus, Coconut Oil, Sesame Oil",
            benefits: ["Strengthens Roots", "Reduces Hair Fall", "Deep Conditioning"],
            variants: ["100ml", "200ml"],
            isFeatured: true
        },
        {
            name: "Silk Shine Serum",
            slug: "silk-shine-serum",
            description: "Lightweight, non-sticky serum enriched with Moroccan Argan oil and Jojoba. Tames frizz and adds a glassy shine.",
            price: 899,
            category: "haircare",
            images: ["/images/product-serum.jpg"],
            ingredients: "Argan Oil, Jojoba Oil, Vitamin E",
            benefits: ["Frizz Control", "Heat Protection", "Instant Shine"],
            variants: ["30ml", "50ml"],
            isFeatured: true
        },
        {
            name: "Glow Face Elixir",
            slug: "glow-face-elixir",
            description: "A luxurious saffron-infused face oil that brightens complexion and fades dark spots. Formulated with 24k gold flakes.",
            price: 1549,
            category: "skincare",
            images: ["/images/product-face-oil.jpg"],
            ingredients: "Saffron, Turmeric, Rosehip Oil, 24k Gold",
            benefits: ["Brightening", "Anti-Aging", "Hydration"],
            variants: ["15ml", "30ml"],
            isFeatured: true
        },
        {
            name: "Neem & Basil Cleanser",
            slug: "neem-basil-cleanser",
            description: "Gentle purifying face wash for acne-prone skin. Removes impurities without stripping natural oils.",
            price: 649,
            category: "skincare",
            images: ["/images/product-cleanser.jpg"],
            ingredients: "Neem, Basil, Tea Tree, Aloe Vera",
            benefits: ["Acne Control", "Deep Cleansing", "Soothing"],
            variants: ["100ml"],
            isFeatured: false
        },
        {
            name: "Hibiscus Hair Mask",
            slug: "hibiscus-hair-mask",
            description: "Intense repair mask for damaged hair. Restores elasticity and prevents breakage.",
            price: 999,
            category: "haircare",
            images: ["/images/product-mask.jpg"],
            ingredients: "Hibiscus, Shea Butter, Keratin",
            benefits: ["Damage Repair", "Softness", "Split End Reduction"],
            variants: ["200g"],
            isFeatured: false
        },
    ];

    await Product.insertMany(products);

    return NextResponse.json({ message: "Seeding successful", count: products.length });
}
