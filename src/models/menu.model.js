import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: false },
    precio: { type: Number, required: true },
    categoria: { type: String, required: true },
    active: { type: String, default: true },
    ingredientes: { type: Array, required: false },
    imagen: { type: String, required: false },
}, {
    collection: "menu",
    timestamps: true
})

export default mongoose.model("Menu", menuSchema);