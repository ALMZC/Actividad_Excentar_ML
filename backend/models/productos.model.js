import { Schema, model } from "mongoose";

const Esqueleto_de_tabla = new Schema({
  producto: String,
  stock: Number,
  precio: Number,
});

export const Tabla = new model("Tabla_de_productos", Esqueleto_de_tabla);
