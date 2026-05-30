import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { test } from "./backend/controllers/productos.controllers.js";

//Conexion a la base de datos
dotenv.config();
mongoose
  .connect(process.env.url_bd)
  .then(() => console.log("Todo funciona bien en la BD"))
  .catch((error) => console.log("No esta funcionando la BD"));

//Creacion de un servidor local
const app = express();
app.use(cors());

app.listen(4000, () =>
  console.log("Esta funcionando el servidor, no escucha borroso"),
);

test();
