import { Tabla } from "../models/productos.model.js";

Tabla.create({
  producto: "Pegamento en barra",
  stock: 50,
  precio: 10.50,
});

Tabla.create({
  producto: "Libreta de cuadro grande",
  stock: 114,
  precio: 29,
});

Tabla.create({
  producto: "Sacapuntas",
  stock: 45,
  precio: 12,
});

export const test = () => console.log("Llamando el controlador en app");