"use client";

import { useFormState } from "react-dom";
import { adminLogin } from "@/lib/actions/admin-actions";

export default function AdminLogin() {
    const [state, formAction] = useFormState(adminLogin, null);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin Portal</h1>
                <form action={formAction} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input name="email" type="email" placeholder="admin@vstories.com" required className="w-full border rounded p-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input name="password" type="password" placeholder="admin123" required className="w-full border rounded p-2" />
                    </div>
                    {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}
                    <button className="w-full bg-gray-900 text-white py-2 rounded">Login</button>
                </form>
                <p className="text-xs text-gray-500 mt-4 text-center">Use admin@vstories.com / admin123</p>
            </div>
        </div>
    );
}
