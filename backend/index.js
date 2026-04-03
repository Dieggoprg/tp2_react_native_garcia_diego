import express from "express";
import cors from "cors";
import "dotenv/config";
import router from "./src/routes/peliculas.routes.js";
import {connectDB} from "./src/config/database.js";



const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());    

app.use('/api', router);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
}).catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
});