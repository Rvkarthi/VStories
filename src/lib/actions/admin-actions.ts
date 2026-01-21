"use server";

import { cookies } from "next/headers";
import { encrypt } from "@/lib/auth";
import connectDB from "@/lib/db";
import User from "@/lib/models/User";
import SiteConfig from "@/lib/models/SiteConfig";
import Product from "@/lib/models/Product";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import path from "path";
import fs from "fs/promises";

// --- AUTH ---

export async function adminLogin(currentState: any, formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    // Hardcode seed logic for demo purposes:
    // If email is "admin@vstories.com" and it doesn't exist, create it.
    await connectDB();

    let user = await User.findOne({ email });

    // Automatic Admin Seeding for simplicity of the demo
    if (!user && email === "admin@vstories.com") {
        const hashedPassword = await bcrypt.hash("admin123", 10);
        user = await User.create({
            email,
            password: hashedPassword,
            name: "Admin",
            role: "admin"
        });
    }

    if (!user || user.role !== "admin") {
        return { error: "Invalid admin credentials" };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return { error: "Invalid credentials" };
    }

    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const session = await encrypt({ user: { id: user._id, email: user.email, name: user.name, role: user.role }, expires });

    cookies().set("session", session, { expires, httpOnly: true });

    redirect("/admin/dashboard");
}

// --- PROMO BANNER ---

export async function updatePromoBanner(currentState: any, formData: FormData) {
    const text = formData.get("text");
    const link = formData.get("link");
    const active = formData.get("active") === "on";

    await connectDB();
    await SiteConfig.findOneAndUpdate(
        { key: "promo_banner" },
        { value: { text, link, active } },
        { upsert: true, new: true }
    );

    revalidatePath("/"); // Update home/layout
    return { message: "Banner updated successfully" };
}

// --- PRODUCTS ---

export async function createProduct(currentState: any, formData: FormData) {
    const name = formData.get("name") as string;
    const price = parseFloat(formData.get("price") as string);
    const category = formData.get("category") as string;
    const description = formData.get("description") as string;
    const isFeatured = formData.get("isFeatured") === "on";
    const imageFile = formData.get("image") as File;

    if (!imageFile || imageFile.size === 0) {
        return { error: "Image is required" };
    }

    // Save File Locally
    const buffer = Buffer.from(await imageFile.arrayBuffer());
    const filename = "product-" + Date.now() + path.extname(imageFile.name);
    const publicPath = path.join(process.cwd(), "public", "uploads");

    // Ensure dir exists
    await fs.mkdir(publicPath, { recursive: true });
    await fs.writeFile(path.join(publicPath, filename), buffer);

    const imageUrl = `/uploads/${filename}`;
    const slug = name.toLowerCase().replace(/ /g, "-") + "-" + Date.now(); // Simple slug

    await connectDB();
    await Product.create({
        name,
        price,
        category,
        description,
        slug,
        images: [imageUrl],
        variants: ["Standard"],
        ingredients: "N/A", // Default
        benefits: ["N/A"],     // Default
        isFeatured
    });

    revalidatePath("/shop");
    revalidatePath("/");
    redirect("/admin/products");
}

export async function updateProduct(currentState: any, formData: FormData) {
    const id = formData.get("id") as string;
    const name = formData.get("name") as string;
    const price = parseFloat(formData.get("price") as string);
    const category = formData.get("category") as string;
    const description = formData.get("description") as string;
    const isFeatured = formData.get("isFeatured") === "on";
    const imageFile = formData.get("image") as File;

    await connectDB();

    const updateData: any = {
        name,
        price,
        category,
        description,
        isFeatured
    };

    // If new image is uploaded
    if (imageFile && imageFile.size > 0) {
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const filename = "product-" + Date.now() + path.extname(imageFile.name);
        const publicPath = path.join(process.cwd(), "public", "uploads");

        // Ensure dir exists
        await fs.mkdir(publicPath, { recursive: true });
        await fs.writeFile(path.join(publicPath, filename), buffer);

        updateData.images = [`/uploads/${filename}`];
    }

    await Product.findByIdAndUpdate(id, updateData);

    revalidatePath("/shop");
    revalidatePath("/");
    revalidatePath("/admin/products");

    // We redirect to clear the "edit" query param and reset the form
    redirect("/admin/products");
}

/* eslint-disable-next-line @typescript-eslint/no-unused-vars */
export async function deleteProduct(id: string, _formData?: FormData) {
    await connectDB();
    await Product.findByIdAndDelete(id);
    revalidatePath("/admin/products");
    revalidatePath("/shop");
}

export async function toggleFeaturedProduct(id: string, isFeatured: boolean) {
    await connectDB();
    await Product.findByIdAndUpdate(id, { isFeatured });
    revalidatePath("/admin/home");
    revalidatePath("/");
}
