import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [{
        productId: { type: String, required: true },
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
        variant: { type: String },
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, default: "Pending" }, // Pending, Confirmed
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
