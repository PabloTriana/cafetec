import "dotenv/config";
import { connectDB } from './config/database.js';
import server from './app.js'

//Conexion con la base de datos
connectDB();

server.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
})