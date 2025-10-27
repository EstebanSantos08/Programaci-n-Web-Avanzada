import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import cuotaRoutes from "./routes/cuota.routes.js";

/**
 * Servidor principal de la API REST
 * Ejercicio 8: Cálculo de Cuotas de Seguros
 * Autor: Esteban Santos
 */

dotenv.config();
const app = express();

// Middleware (para manejar JSON y CORS)
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware para logging de peticiones
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Ruta de bienvenida
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "API REST - Sistema de Cuotas de Seguros",
    autor: "Esteban Santos",
    version: "1.0.0",
    descripcion: "API para calcular cuotas de seguros según el monto de la fianza",
    ejercicio: "Ejercicio 8",
    endpoints: {
      cuotas: "/api/cuotas",
      calcular: "/api/cuotas/:id/calcular"
    },
    reglas: {
      "monto < $50,000": "Cuota = 3% del monto",
      "monto >= $50,000": "Cuota = 2% del monto"
    }
  });
});

// Registrar rutas
app.use("/api/cuotas", cuotaRoutes);

// Middleware para rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Ruta no encontrada",
    message: `La ruta ${req.url} no existe en esta API`,
    endpoints_disponibles: {
      raiz: "/",
      cuotas: "/api/cuotas"
    }
  });
});

// Middleware para manejo de errores global
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(500).json({
    success: false,
    error: "Error interno del servidor",
    message: err.message
  });
});

// Conexión a la BD y arranque del servidor
const iniciarServidor = async () => {
  try {
    await sequelize.authenticate();
    console.log("✓ Conexión a la base de datos establecida correctamente");
    
    await sequelize.sync(); // Crea tablas si no existen
    console.log("✓ Tablas sincronizadas");
    
    const PORT = process.env.PORT || 3000;
    
    app.listen(PORT, () => {
      console.log("\n╔═══════════════════════════════════════════════════════╗");
      console.log("║   API REST - Sistema de Cuotas de Seguros             ║");
      console.log("║   Ejercicio 8 - Esteban Santos                         ║");
      console.log("╚═══════════════════════════════════════════════════════╝");
      console.log(`\n✓ Servidor ejecutándose en http://localhost:${PORT}`);
      console.log(`✓ Ambiente: ${process.env.NODE_ENV || 'development'}`);
      console.log("\nEndpoints disponibles:");
      console.log(`  → GET    http://localhost:${PORT}/`);
      console.log(`  → GET    http://localhost:${PORT}/api/cuotas`);
      console.log(`  → POST   http://localhost:${PORT}/api/cuotas`);
      console.log(`  → GET    http://localhost:${PORT}/api/cuotas/:id`);
      console.log(`  → PUT    http://localhost:${PORT}/api/cuotas/:id`);
      console.log(`  → DELETE http://localhost:${PORT}/api/cuotas/:id`);
      console.log(`  → GET    http://localhost:${PORT}/api/cuotas/:id/calcular`);
      console.log("\nReglas de negocio:");
      console.log("  • Monto < $50,000  → Cuota = 3%");
      console.log("  • Monto >= $50,000 → Cuota = 2%");
      console.log("\nPresiona Ctrl+C para detener el servidor");
      console.log("═════════════════════════════════════════════════════════\n");
    });
  } catch (error) {
    console.error("❌ Error al conectar con la base de datos:", error.message);
    console.error("\n⚠️  Verifica que:");
    console.error("  1. MySQL esté ejecutándose");
    console.error("  2. Las credenciales en .env sean correctas");
    console.error("  3. La base de datos exista o pueda ser creada\n");
  }
};

iniciarServidor();
