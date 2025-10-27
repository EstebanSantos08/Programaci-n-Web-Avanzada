import Cuota from "../models/cuota.model.js";

/**
 * Controlador para gestionar las operaciones de cuotas de seguros
 * Ejercicio 8: Compañía de seguros
 */

// Crear una nueva cuota de seguro
export const crearCuota = async (req, res) => {
  try {
    const { nombreCliente, monto } = req.body;
    
    // Validar que se hayan enviado los datos obligatorios
    if (!nombreCliente || monto == null) {
      return res
        .status(400)
        .json({ error: "Faltan datos obligatorios (nombreCliente y monto)" });
    }

    // Validar que el monto sea mayor a 0
    if (monto <= 0) {
      return res
        .status(400)
        .json({ error: "El monto debe ser mayor a 0" });
    }

    // Crear el registro en la base de datos
    const nuevaCuota = await Cuota.create({
      nombreCliente,
      monto,
    });
    
    res.status(201).json(nuevaCuota);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al crear la cuota", error: error.message });
  }
};

// Listar todas las cuotas
export const listarCuotas = async (req, res) => {
  try {
    const cuotas = await Cuota.findAll();
    res.json(cuotas);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener las cuotas", error: error.message });
  }
};

// Buscar cuota por ID
export const obtenerCuotaPorId = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el id de la URL
    const cuota = await Cuota.findByPk(id);
    
    if (!cuota) {
      return res.status(404).json({ mensaje: "Cuota no encontrada" });
    }
    
    res.json(cuota);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener la cuota", error: error.message });
  }
};

// Actualizar cuota por ID
export const actualizarCuota = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombreCliente, monto } = req.body;
    
    const cuota = await Cuota.findByPk(id);
    
    if (!cuota) {
      return res.status(404).json({ mensaje: "Cuota no encontrada" });
    }

    // Validar que el monto sea mayor a 0 si se está actualizando
    if (monto != null && monto <= 0) {
      return res
        .status(400)
        .json({ error: "El monto debe ser mayor a 0" });
    }

    await cuota.update({ nombreCliente, monto });
    res.json(cuota);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al actualizar la cuota", error: error.message });
  }
};

// Eliminar cuota por ID
export const eliminarCuota = async (req, res) => {
  try {
    const { id } = req.params;
    const cuota = await Cuota.findByPk(id);
    
    if (!cuota) {
      return res.status(404).json({ mensaje: "Cuota no encontrada" });
    }
    
    await cuota.destroy();
    res.json({ mensaje: "Cuota eliminada correctamente" });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al eliminar la cuota", error: error.message });
  }
};

/**
 * Calcular cuota de seguro
 * Ejercicio 8: Si monto < $50,000 → 3%, si monto >= $50,000 → 2%
 */
export const calcularCuotaSeguro = async (req, res) => {
  try {
    const cuota = await Cuota.findByPk(req.params.id);
    
    if (!cuota) {
      return res.status(404).json({ mensaje: "Cuota no encontrada" });
    }

    // Usar el método del modelo para calcular la cuota
    const resultado = cuota.calcularCuota();
    
    res.json({
      id: cuota.id,
      nombreCliente: cuota.nombreCliente,
      ...resultado,
    });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al calcular la cuota", error: error.message });
  }
};
