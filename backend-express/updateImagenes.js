import mysql from "mysql2/promise";

const DB_NAME = "mercapleno";

async function updateImages() {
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

    const updates = [
      { name: "Leche Deslactosada 1L", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80" },
      { name: "Huevos Blancos x30", img: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500&q=80" },
      { name: "Arroz Blanco Premium 1Kg", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80" },
      { name: "Carne Molida Res 500g", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&q=80" },
      { name: "Papel Higiénico Doble Hoja x12", img: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=500&q=80" },
      { name: "Detergente Líquido 3L", img: "https://images.unsplash.com/photo-1584824388190-64293f019082?w=500&q=80" },
      { name: "Queso Mozzarella Tajado 400g", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500&q=80" },
      { name: "Gaseosa Cola 2L", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80" },
      { name: "Aceite de Girasol 900ml", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80" },
      { name: "Manzanas Rojas x6", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=500&q=80" }
    ];

    try {
      console.log("Ensuring 'imagen' column exists...");
      await db.query("ALTER TABLE productos ADD COLUMN imagen VARCHAR(255);");
    } catch (e) {
      // Ignore error if column already exists
      console.log("Column 'imagen' might already exist.");
    }

    console.log("Updating product images...");
    for (const update of updates) {
      await db.query(
        "UPDATE productos SET imagen = ? WHERE nombre = ?",
        [update.img, update.name]
      );
    }
    
    console.log("Images updated successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Update failed:", err);
    process.exit(1);
  }
}

updateImages();
