/* ... existing imports ... */
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { decrypt } from "@/lib/auth";

export async function middleware(request: NextRequest) {
    const session = request.cookies.get("session")?.value;
    const path = request.nextUrl.pathname;

    // Verify Session
    const payload = session ? await decrypt(session) : null;

    // Protected Admin Routes
    if (path.startsWith("/admin")) {
        // Allow login page access
        if (path === "/admin/login") {
            if (payload && payload.user?.role === "admin") {
                return NextResponse.redirect(new URL("/admin/dashboard", request.url));
            }
            return NextResponse.next();
        }

        // Block other admin routes if not admin
        if (!payload || payload.user?.role !== "admin") {
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }
    }

    // Protected User Routes
    if (path.startsWith("/cart") || path.startsWith("/orders")) {
        if (!payload) {
            return NextResponse.redirect(new URL("/auth/login", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/cart/:path*", "/orders/:path*", "/admin/:path*"],
};
