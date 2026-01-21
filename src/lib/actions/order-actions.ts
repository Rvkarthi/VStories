"use server";

import { getSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import Order from "@/lib/models/Order";
import { redirect } from "next/navigation";

export async function createOrder(items: any[], total: number) {
    const session = await getSession();
    if (!session) {
        throw new Error("Unauthorized");
    }

    await connectDB();
    const order = await Order.create({
        user: session.user.id,
        items,
        totalAmount: total,
        status: "Confirmed"
    });

    return { success: true, orderId: order._id.toString() };
}
