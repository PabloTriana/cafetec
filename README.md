# ☕ Cafetec Backend — API REST para Gestión de Menú, Clientes y Órdenes

Backend desarrollado en **Node.js**, **Express** y **MongoDB** para administrar el sistema de pedidos de la cafetería.  
Incluye gestión de:

- 🍽️ **Menú** (platillos, imágenes, precios, categorías)
- 🧑‍🤝‍🧑 **Clientes**
- 🧾 **Órdenes** (items, subtotales, totales, estado)
- 📸 **Uploads de imágenes** para productos

---

## 🚀 Tecnologías

- Node.js + Express
- MongoDB + Mongoose
- Socket.IO (comunicación en tiempo real)
- Multer (subida de imágenes)
- ES Modules
- REST API

---

## 📁 Estructura del Proyecto

```
src/
├── config/           # Configuraciones
├── controllers/      # Controladores
├── middlewares/      # Middlewares
├── models/          # Modelos de MongoDB
│   ├── client.model.js
│   ├── menu.model.js
│   └── order.model.js
├── routes/          # Rutas de la API
├── services/        # Lógica de negocio
├── uploads/         # Archivos subidos
├── app.js           # Configuración de Express
└── server.js        # Inicio del servidor
```

## 🗂 Modelos de Datos

### 👤 Cliente
```js
{
  nombre: String,      // Nombre del cliente
  apellido: String,    // Apellido del cliente
  email: String,       // Email (único)
  telefono: String,    // Teléfono de contacto
  direccion: String,   // Dirección de entrega
  active: Boolean      // Estado activo/inactivo
}
```

### 🍽️ Menú
```js
{
  nombre: String,      // Nombre del platillo
  descripcion: String, // Descripción detallada
  precio: Number,      // Precio unitario
  categoria: String,   // Categoría (ej: "bebidas", "postres")
  active: Boolean,     // Disponibilidad
  ingredientes: [String], // Lista de ingredientes
  imagen: String       // URL de la imagen
}
```

### 🧾 Orden
```js
{
  usuarioId: ObjectId,  // Referencia al cliente
  items: [{
    menuId: ObjectId,   // Producto del menú
    nombre: String,     // Nombre del producto
    precio: Number,     // Precio al momento de la orden
    cantidad: Number,   // Cantidad solicitada
    subtotal: Number    // Precio × Cantidad
  }],
  total: Number,        // Suma de subtotales
  estado: String,       // pendiente/en_progreso/completada
  fecha: Date,          // Fecha de creación
  active: Boolean,      // Orden activa/eliminada
  numero: Number        // Número de orden único
}
```

## 🌐 Endpoints de la API

### Clientes
- `GET /api/clients` - Listar clientes
- `GET /api/clients/:id` - Obtener cliente por ID
- `POST /api/clients` - Crear nuevo cliente
- `PATCH /api/clients/:id` - Actualizar cliente
- `DELETE /api/clients/:id` - Desactivar cliente

### Menú
- `GET /api/menu` - Listar menú
- `GET /api/menu/:id` - Obtener ítem por ID
- `POST /api/menu` - Crear nuevo ítem (con imagen)
- `PATCH /api/menu/:id` - Actualizar ítem
- `DELETE /api/menu/:id` - Eliminar ítem

### Órdenes
- `GET /api/orders` - Listar órdenes
- `GET /api/orders/:id` - Obtener orden por ID
- `POST /api/orders` - Crear nueva orden
- `PATCH /api/orders/:id` - Actualizar estado de orden
- `DELETE /api/orders/:id` - Cancelar orden

## 🚀 Iniciar el Proyecto

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Configurar variables de entorno (crear archivo `.env`):
   ```
   PORT=3010
   MONGODB_URI=tu_cadena_de_conexion_mongodb
   ```

3. Iniciar servidor:
   ```bash
   npm run dev
   ```

## 📝 Notas

- Las imágenes se guardan en `/uploads`
- Las rutas están protegidas con CORS
- Se utiliza Socket.IO para actualizaciones en tiempo real
