import mysql from "mysql2/promise";

const DB_NAME = "mercapleno";

async function executeSeed() {
  try {
    const db = await mysql.createPool({
      host: "127.0.0.1",
      user: "root",
      password: "",
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    const products = [
      ["Leche Deslactosada 1L", 3500, 50, "Lácteos", "Leche deslactosada larga vida, ideal para el desayuno"],
      ["Huevos Blancos x30", 15000, 30, "Despensa", "Cartón de huevos blancos tipo A"],
      ["Arroz Blanco Premium 1Kg", 4200, 100, "Despensa", "Arroz blanco seleccionado grano largo"],
      ["Carne Molida Res 500g", 12500, 20, "Carnes", "Carne molida magra y fresca 90% libre de grasa"],
      ["Papel Higiénico Doble Hoja x12", 18500, 40, "Aseo", "Papel higiénico suave y resistente doble hoja"],
      ["Detergente Líquido 3L", 25000, 25, "Aseo", "Detergente líquido protección color"],
      ["Queso Mozzarella Tajado 400g", 11000, 35, "Lácteos", "Queso mozzarella en prácticas tajadas"],
      ["Gaseosa Cola 2L", 6500, 60, "Bebidas", "Gaseosa sabor cola familiar"],
      ["Aceite de Girasol 900ml", 14500, 45, "Despensa", "Aceite 100% de girasol, ideal para fritar y cocinar"],
      ["Manzanas Rojas x6", 8000, 50, "Frutas", "Manzanas rojas frescas y jugosas empacadas por 6 unidades"]
    ];

    console.log("Truncating existing products...");
    await db.query("TRUNCATE TABLE productos;");
    
    console.log("Inserting supermarket mock products...");
    for (const p of products) {
      await db.query(
        "INSERT INTO productos (nombre, precio, stock, categoria, descripcion) VALUES (?, ?, ?, ?, ?)",
        p
      );
    }
    
    console.log("Seed completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err);
    process.exit(1);
  }
}

executeSeed();
