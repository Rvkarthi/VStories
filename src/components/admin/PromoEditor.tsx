"use client";

import { useFormState } from "react-dom";
import { updatePromoBanner } from "@/lib/actions/admin-actions";

export default function PromoEditor({ initialData }: { initialData: any }) {
    const [state, formAction] = useFormState(updatePromoBanner, null);

    return (
        <form action={formAction} className="space-y-4">
            <div>
                <label className="block text-sm font-medium mb-1">Banner Text</label>
                <input
                    name="text"
                    defaultValue={initialData?.text}
                    required
                    className="w-full border rounded p-2 text-sm"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Link URL (Optional)</label>
                <input
                    name="link"
                    defaultValue={initialData?.link}
                    className="w-full border rounded p-2 text-sm"
                    placeholder="/shop"
                />
            </div>

            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    name="active"
                    defaultChecked={initialData?.active}
                    id="active"
                />
                <label htmlFor="active" className="text-sm font-medium">Show Banner</label>
            </div>

            {state?.message && <p className="text-green-600 text-sm">{state.message}</p>}

            <button className="bg-primary text-white px-4 py-2 rounded text-sm hover:bg-opacity-90">
                Save Changes
            </button>
        </form>
    );
}
