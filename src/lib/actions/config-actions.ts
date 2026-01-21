"use server";

import connectDB from "@/lib/db";
import SiteConfig from "@/lib/models/SiteConfig";

export async function getPromoBanner() {
    await connectDB();
    const config = await SiteConfig.findOne({ key: "promo_banner" }).lean();

    if (!config) {
        return {
            text: "Product Of The Month : Milk Drops Brightening Serum | Use code HURRY20 & Get FLAT 20% OFF",
            link: "/shop",
            active: true
        };
    }

    return config.value; // { text, link, active }
}
