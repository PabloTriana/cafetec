import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    apellido: { type: String, required: true },
    email: { type: String, required: false },
    telefono: { type: String, required: false },
    direccion: { type: String, required: false },
    active: {type: String, default: true},
}, {
    collection: "clients",
    timestamps: true
})

export default mongoose.model("Client", clientSchema);