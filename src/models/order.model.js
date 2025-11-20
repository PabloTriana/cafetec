import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
    menuId: { type: mongoose.Schema.Types.ObjectId, ref: 'Menu' },
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    cantidad: { type: Number, required: true },
    subtotal: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    items: [ItemSchema],
    total: { type: Number, required: true },
    estado: { type: String, required: true, default: 'pendiente' },
    fecha: { type: Date, required: true, default: Date.now },
    numero: { type: Number },
    active: { type: String, default: true },
}, {
    collection: "orders",
    timestamps: true
});

export default mongoose.model("Order", orderSchema);