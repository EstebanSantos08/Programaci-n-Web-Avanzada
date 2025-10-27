import { Router } from "express";
import {
  crearCuota,
  listarCuotas,
  obtenerCuotaPorId,
  actualizarCuota,
  eliminarCuota,
  calcularCuotaSeguro,
} from "../controllers/cuota.controller.js";

const router = Router();

/**
 * Rutas para el manejo de cuotas de seguros
 * Ejercicio 8: Compañía de seguros
 */

// Definición de rutas básicas CRUD
router.post("/", crearCuota);           // Crear nueva cuota
router.get("/", listarCuotas);          // Listar todas las cuotas

// Ruta especial para calcular cuota (DEBE estar ANTES de /:id)
router.get("/:id/calcular", calcularCuotaSeguro);

// Rutas con parámetro :id
router.get("/:id", obtenerCuotaPorId);  // Obtener cuota por ID
router.put("/:id", actualizarCuota);    // Actualizar cuota
router.delete("/:id", eliminarCuota);   // Eliminar cuota

export default router;
