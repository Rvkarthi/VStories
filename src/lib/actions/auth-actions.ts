"use server";

import { cookies } from "next/headers";
import { encrypt } from "@/lib/auth";
import connectDB from "@/lib/db";
import User from "@/lib/models/User";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function login(currentState: any, formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    await connectDB();
    const user = await User.findOne({ email });

    if (!user) {
        return { error: "Invalid credentials" };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return { error: "Invalid credentials" };
    }

    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const session = await encrypt({ user: { id: user._id, email: user.email, name: user.name }, expires });

    cookies().set("session", session, { expires, httpOnly: true });

    redirect("/shop"); // Default redirect
}

export async function register(currentState: any, formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    await connectDB();
    const existing = await User.findOne({ email });
    if (existing) {
        return { error: "User already exists" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const session = await encrypt({ user: { id: user._id, email: user.email, name: user.name }, expires });

    cookies().set("session", session, { expires, httpOnly: true });

    redirect("/shop");
}

export async function logout() {
    cookies().set("session", "", { expires: new Date(0) });
    redirect("/auth/login");
}
